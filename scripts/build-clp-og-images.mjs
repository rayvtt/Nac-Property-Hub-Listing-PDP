#!/usr/bin/env node
/**
 * build-clp-og-images.mjs — generate a bespoke 1200×630 social-share card per CLP.
 *
 * "Three Heroes" layout (v2):
 *   ┌──────────┬──────────┬──────────┬─────────────────┐
 *   │          │          │          │  NAC wordmark   │
 *   │  hero 1  │  hero 2  │  hero 3  │  Country name   │
 *   │  (top 3  │  (price- │  (sorted)│  Tagline        │
 *   │  listings│   sorted │          │  Stats          │
 *   │   in CLP)│          │          │  PROPERTY · CODE│
 *   └──────────┴──────────┴──────────┴─────────────────┘
 *      60% width (3 vertical cards on left)              40% width (text on right)
 *
 * Hero URLs are extracted from `style="background-image:url('…')"` on the
 * `.cl-card-img` divs in the CLP HTML. Each remote image is fetched, encoded
 * as a base64 data URI, and embedded into the SVG so resvg can rasterise it
 * without network access at render time.
 *
 * Fallback: when a CLP has 0 listings (typical for newly-launched countries
 * or while a Notion-bug regression is in flight), the script falls back to
 * the v1 "Constellation Atlas" — country silhouette + city pins — so the
 * card still renders something meaningful.
 *
 *   node scripts/build-clp-og-images.mjs            # all CLPs
 *   node scripts/build-clp-og-images.mjs vn         # one slug
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as cheerio from 'cheerio';
import { Resvg } from '@resvg/resvg-js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const COUNTRY_DIR = path.join(ROOT, 'country');
const OUT_DIR = path.join(ROOT, 'og-images');
const FONT_DIR = path.join(__dirname, 'fonts');

// CLP typography (matches country/_template-clp.html CSS vars). Vendored TTFs
// in scripts/fonts/ so resvg can render them in CI without network access.
const FF_DISPLAY = "'Cormorant Garamond', Georgia, 'Times New Roman', serif";
const FF_MONO = "'JetBrains Mono', ui-monospace, 'SF Mono', Menlo, monospace";

const W = 1200, H = 630;
// NAC brand palette (matches country/_template-clp.html CSS variables)
const GOLD = '#C4922C';      // --gold
const GOLD_SOFT = '#E8BF72'; // lighter gold accent
const GOLD_GLOW = '#F4E4BF'; // --gold-soft
const CREAM = '#FAFAF7';     // pure cream (logo background, etc.)
const BONE = '#EDE3CC';      // warm bone — full-canvas background
const ONYX = '#1a1612';      // warm dark — body text, logo recolour
const INK = '#3a342c';       // softer body text (taglines secondary line)

// NAC wordmark / logo on the dark theme — fetched once, embedded into every SVG.
// Logo lives on whichever side we put it on. We fetch the light-tone source
// (gold gradient) and recolour it to NAC navy via a color-matrix filter so
// it reads as a single solid brand mark on the white panel.
const NAC_LOGO_URL = 'https://nomadassetcollective.com/wp-content/uploads/2026/05/OTG-Passport-Icons-4.png';
let NAC_LOGO_DATAURI = null;

const COUNTRY_CODE_FROM_SLUG = {
  ae: 'AE', au: 'AU', cy: 'CY', gr: 'GR', my: 'MY', pa: 'PA',
  sg: 'SG', th: 'TH', tr: 'TR', uk: 'UK', vn: 'VN',
};

const esc = (s) => String(s ?? '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&apos;');

// cheerio runs with decodeEntities:false, so tagline HTML arrives still
// entity-encoded ("Invest &amp; reside"). Decode before esc() re-encodes it,
// otherwise the card prints a literal "&amp;" (every CLP card did, 12-2026).
const decodeEntities = (s) => String(s ?? '')
  .replace(/&nbsp;/g, ' ')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&(?:#39|apos);/g, "'")
  .replace(/&amp;/g, '&');

const stripInline = (s) => decodeEntities(String(s ?? '')
  .replace(/<\/?(?:strong|em|b|i)\b[^>]*>/gi, ''))
  .replace(/\s+/g, ' ').trim();

// CLP taglines wrap a tight headline phrase in <strong>…</strong> followed by
// an em-dash and supporting copy ("<strong>Asia's golden coast</strong> —
// branded residences from JW Marriott…"). On the OG card we only want the
// punchy headline — the rest is too long for the right panel anyway. Fall
// back to the full text if no <strong> wrapper is found.
function extractHeadline(html) {
  if (!html) return '';
  const m = String(html).match(/<strong[^>]*>([\s\S]*?)<\/strong>/i);
  return stripInline(m ? m[1] : html);
}

function wrapText(text, maxChars) {
  const words = text.split(' ');
  const lines = [];
  let cur = '';
  for (const w of words) {
    const next = cur ? cur + ' ' + w : w;
    if (next.length > maxChars && cur) { lines.push(cur); cur = w; }
    else cur = next;
  }
  if (cur) lines.push(cur);
  return lines;
}

// Pick the largest font size at which a single-line tagline fits inside a
// width budget. Estimates char width as `size * factor`; Cormorant Garamond
// italic averages ~0.48em per glyph. Capped at `baseSize`, floored at `minSize`
// so very long taglines stay legible (no 6pt micro-print).
function fitSingleLineFontSize(text, maxWidth, baseSize = 28, minSize = 18, charFactor = 0.48) {
  if (!text) return baseSize;
  const chars = text.length;
  const wAtBase = chars * baseSize * charFactor;
  if (wAtBase <= maxWidth) return baseSize;
  const fitted = Math.floor(maxWidth / (chars * charFactor));
  return Math.max(minSize, fitted);
}

// Pull a background-image URL out of a `style="background-image:url('…')"` blob.
function extractBgUrl(styleAttr) {
  if (!styleAttr) return '';
  const m = styleAttr.match(/background-image\s*:\s*url\(['"]?([^'")]+)['"]?\)/i);
  return m ? m[1] : '';
}

function extractModel(html, slug) {
  const $ = cheerio.load(html, { decodeEntities: false });
  const code = COUNTRY_CODE_FROM_SLUG[slug] || slug.toUpperCase();

  const nameVi = $('.cl-name [data-vi]').first().text().trim()
    || $('.cl-hero-name [data-vi]').first().text().trim();
  const nameEn = $('.cl-name [data-en]').first().text().trim()
    || $('.cl-hero-name [data-en]').first().text().trim()
    || ($('title').text().split('·')[0] || '').trim();

  const taglineEn = extractHeadline($('.cl-hero-tag [data-en]').first().html() || '');
  const taglineVi = extractHeadline($('.cl-hero-tag [data-vi]').first().html() || '');

  // Pool of candidate listings (top-N by price, the order sync-notion-clp emits
  // collection cards). Grab up to 8 so buildOne can fall back to the next
  // listing if any of the first three image fetches fail — guarantees all
  // three slots populate even when 1-2 CDN images 404 or time out.
  const heroes = [];
  $('#cl-collection-track .cl-card').each((_, el) => {
    if (heroes.length >= 8) return false;
    const $card = $(el);
    const imgUrl = extractBgUrl($card.find('.cl-card-img').attr('style'))
      || extractBgUrl($card.find('.cl-card-img-wrap').attr('style'));
    const cityName = $card.find('.cl-card-chip.city').first().text().trim();
    if (imgUrl) heroes.push({ imgUrl, cityName });
  });

  // Fallback atlas data for the empty case.
  const svgEl = $('.cl-atlas-map svg').first();
  const viewBox = svgEl.attr('viewBox') || '0 0 320 420';
  const coastPath = $('.cl-map-coast').attr('d') || '';
  const pins = [];
  $('.cl-pin-group .cl-pin-core').each((_, el) => {
    const cx = parseFloat($(el).attr('cx'));
    const cy = parseFloat($(el).attr('cy'));
    if (Number.isFinite(cx) && Number.isFinite(cy)) pins.push({ cx, cy });
  });
  const cityNames = [];
  $('.cl-pin-group .cl-pin-lbl').each((_, el) => {
    const t = $(el).text().trim();
    if (t) cityNames.push(t);
  });

  const plaqueVals = $('.cl-plaque .cl-plaque-row-val')
    .map((_, el) => $(el).text().trim()).get();

  return {
    slug, code, nameVi, nameEn, taglineEn, taglineVi,
    heroes,
    viewBox, coastPath, pins, cityNames,
    listings: plaqueVals[0] || '',
    cities: plaqueVals[1] || '',
    entry: plaqueVals[2] || '',
  };
}

// Fetch a remote image and return a `data:image/...;base64,…` URI. Retries
// transient errors with simple backoff (250ms, 750ms) before giving up, since
// the CDN occasionally 502s or times out under load — that intermittent
// failure was leaving empty hero slots on the OG card.
async function fetchAsDataUri(url, attempt = 1) {
  try {
    const res = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(8000) });
    if (!res.ok) {
      // 5xx is worth a retry; 404 isn't.
      if (res.status >= 500 && attempt < 3) {
        await new Promise(r => setTimeout(r, attempt * 500));
        return fetchAsDataUri(url, attempt + 1);
      }
      return null;
    }
    let buf = Buffer.from(await res.arrayBuffer());
    if (!buf.length) return null;
    // resvg only rasterises PNG / JPEG / GIF. A WebP or AVIF hero (several WP
    // uploads are .webp) was embedded as-is and rendered as an empty panel —
    // the Cyprus card showed two blank Limassol slots (12-2026). Sniff the real
    // bytes and transcode anything else to JPEG; if that is impossible, return
    // null so the caller moves on to the next candidate instead.
    let ct = sniffImage(buf);
    if (!ct) {
      buf = await toJpeg(buf);
      if (!buf) return null;
      ct = 'image/jpeg';
    }
    return `data:${ct};base64,${buf.toString('base64')}`;
  } catch {
    if (attempt < 3) {
      await new Promise(r => setTimeout(r, attempt * 500));
      return fetchAsDataUri(url, attempt + 1);
    }
    return null;
  }
}

function sniffImage(buf) {
  if (buf.length < 4) return null;
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return 'image/png';
  if (buf[0] === 0xff && buf[1] === 0xd8) return 'image/jpeg';
  if (buf.slice(0, 3).toString('ascii') === 'GIF') return 'image/gif';
  return null; // WebP, AVIF, SVG, HTML error page… — not drawable by resvg
}

let sharpMod;
async function toJpeg(buf) {
  if (sharpMod === undefined) {
    try { sharpMod = (await import('sharp')).default; }
    catch { sharpMod = null; console.warn('  ⚠ sharp unavailable — WebP/AVIF heroes will be skipped'); }
  }
  if (!sharpMod) return null;
  try { return await sharpMod(buf).rotate().jpeg({ quality: 86 }).toBuffer(); }
  catch { return null; }
}

// Walk the candidate pool, fetching each until we have N successful images.
// Skips over failed candidates instead of leaving null slots in the output.
async function fetchHeroDataUris(candidates, n) {
  const out = [];
  for (const c of candidates) {
    if (out.length >= n) break;
    const uri = await fetchAsDataUri(c.imgUrl);
    if (uri) out.push({ ...c, dataUri: uri });
  }
  return out;
}

const COMMON_DEFS = `
  <defs>
    <linearGradient id="bgFade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${BONE}"/>
      <stop offset="100%" stop-color="#E5DAC0"/>
    </linearGradient>
    <pattern id="grain" x="0" y="0" width="3" height="3" patternUnits="userSpaceOnUse">
      <rect width="3" height="3" fill="${BONE}"/>
      <circle cx="1" cy="1" r="0.4" fill="${ONYX}" opacity="0.02"/>
    </pattern>
    <linearGradient id="cardVeil" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#000" stop-opacity="0"/>
      <stop offset="65%" stop-color="#000" stop-opacity="0"/>
      <stop offset="100%" stop-color="${ONYX}" stop-opacity="0.82"/>
    </linearGradient>
    <radialGradient id="goldGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${GOLD}" stop-opacity="0.32"/>
      <stop offset="60%" stop-color="${GOLD}" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="${GOLD}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="pinHalo" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${GOLD}" stop-opacity="0.65"/>
      <stop offset="100%" stop-color="${GOLD}" stop-opacity="0"/>
    </radialGradient>
    <!-- Drive every opaque pixel of the logo to warm onyx (#1a1612) while
         keeping its alpha intact — recolours the gold-gradient source into
         a single solid brand mark that reads cleanly on the bone background. -->
    <filter id="onify" color-interpolation-filters="sRGB">
      <feColorMatrix type="matrix" values="0 0 0 0 0.102
                                           0 0 0 0 0.086
                                           0 0 0 0 0.070
                                           0 0 0 1 0"/>
    </filter>
  </defs>`;

// ──────────────────────────────────────────────────────────────────────────
// Layout helpers — text panel on the right (shared by both variants)
// ──────────────────────────────────────────────────────────────────────────
// Format an integer as a small editorial roman numeral up to 3999. Used for
// the year and the "Vol." caption on the right panel so the OG card reads
// like a magazine masthead rather than a sales sheet.
function toRoman(n) {
  if (!Number.isFinite(n) || n <= 0 || n > 3999) return '';
  const map = [
    [1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],
    [100,'C'],[90,'XC'],[50,'L'],[40,'XL'],
    [10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I'],
  ];
  let out = '', r = Math.floor(n);
  for (const [v, s] of map) { while (r >= v) { out += s; r -= v; } }
  return out;
}

function rightTextPanel(m, rightX, panelTitle = 'PROPERTY · HUB') {
  // ── editorial cover composition ────────────────────────────────────
  // Five typographic moments:
  //   1. NAC logo top-left (navy)
  //   2. Country name VI — gold italic display, the single hero element
  //   3. Long gold hairline rule beneath the name (the only frame)
  //   4. VI share-title — italic display, ink charcoal (the lede)
  //   5. EN share-title — italic display, ink charcoal lighter (translation)
  // Plus a discreet bottom caption with the listings count cast as an
  // editorial roman-numeral volume number + MMXXVI year.
  //
  // No big price billboard. No FROM. Numbers turn into editorial flourishes —
  // premium magazine masthead energy.
  const TAGLINE_W = W - rightX - 36;
  const viSize = fitSingleLineFontSize(m.taglineVi || '', TAGLINE_W, 28, 20);
  const enSize = fitSingleLineFontSize(m.taglineEn || '', TAGLINE_W, 22, 16);

  const primaryName = m.nameVi || m.nameEn;
  // Long names ("Vương Quốc Anh") ran past the right edge at the fixed 98px.
  // Shrink to fit the panel; Cormorant italic at -1.5 tracking ≈ 0.46em/glyph.
  const nameSize = fitSingleLineFontSize(primaryName || '', TAGLINE_W, 98, 56, 0.46);

  // Vertical layout — generous negative space, no bottom caption.
  const LOGO_SIZE = 52;
  const logoY = 36;
  const nameY = 268;          // country name anchors the middle third
  const ruleY = nameY + 28;   // hairline immediately below the descender
  const viY = ruleY + 56;     // VI lede, sits just below the rule
  const enY = viY + viSize + 12; // EN translation, tight stack underneath

  return `
  <!-- NAC logo, recoloured to onyx via #onify -->
  ${nacLogo(rightX, logoY, LOGO_SIZE)}

  <!-- Country name (VI, italic display) — gold, the single hero -->
  <text x="${rightX}" y="${nameY}" font-family="${FF_DISPLAY}"
        font-size="${nameSize}" font-style="italic" font-weight="500" fill="${GOLD}"
        letter-spacing="-1.5">
    ${esc(primaryName)}
  </text>

  <!-- Long gold hairline — the only frame element -->
  <line x1="${rightX}" y1="${ruleY}" x2="${W - 36}" y2="${ruleY}"
        stroke="${GOLD}" stroke-width="1.3" opacity="0.9"/>

  <!-- VI share-title — italic display, warm onyx (the lede) -->
  ${m.taglineVi ? `
  <text x="${rightX}" y="${viY}" font-family="${FF_DISPLAY}"
        font-size="${viSize}" font-style="italic" fill="${ONYX}"
        letter-spacing="0.2" font-weight="500" opacity="0.92">
    ${esc(m.taglineVi)}
  </text>` : ''}

  <!-- EN share-title — italic display, softer ink (translation) -->
  ${m.taglineEn ? `
  <text x="${rightX}" y="${enY}" font-family="${FF_DISPLAY}"
        font-size="${enSize}" font-style="italic" fill="${INK}"
        letter-spacing="0.2" opacity="0.78">
    ${esc(m.taglineEn)}
  </text>` : ''}`;
}

// NAC logo, embedded as a data URI so resvg renders it offline. Recoloured
// to warm onyx (#1a1612) via the #onify filter so it reads as a solid brand
// mark on the bone canvas. Left-anchored at (x, y).
function nacLogo(x, y, size = 52) {
  if (!NAC_LOGO_DATAURI) return '';
  return `
  <image href="${NAC_LOGO_DATAURI}" x="${x}" y="${y}" width="${size}" height="${size}"
         preserveAspectRatio="xMidYMid meet" filter="url(#onify)"/>`;
}

function commonChrome() {
  return `
  <!-- Single warm bone canvas — hero cards float like editorial photo plates -->
  <rect width="${W}" height="${H}" fill="url(#bgFade)"/>
  <rect width="${W}" height="${H}" fill="url(#grain)" opacity="0.6"/>`;
}

// ──────────────────────────────────────────────────────────────────────────
// Variant A: Three Heroes — top-3 listing images, left 60% / text right 40%
// ──────────────────────────────────────────────────────────────────────────
function buildHeroesSvg(m, heroDataUris) {
  // Left panel (60% width) — N vertical cards where N is the number of
  // resolved heroes (1, 2, or 3). The card width stays constant at the
  // 3-column size so the visual rhythm matches across all variants — when
  // there are fewer cards, the group gets centred in the panel instead.
  const PAD = 32, GUTTER = 14;
  const PANEL_X = 0, PANEL_W = 720;
  const COL_W = (PANEL_W - 2 * PAD - 2 * GUTTER) / 3;
  const COL_Y = PAD;
  const COL_H = H - 2 * PAD;
  const RADIUS = 14;
  const N = heroDataUris.length;
  const totalCardsW = N * COL_W + Math.max(0, N - 1) * GUTTER;
  const startX = PANEL_X + (PANEL_W - totalCardsW) / 2;

  const cards = heroDataUris.map((dataUri, i) => {
    const x = startX + i * (COL_W + GUTTER);
    const hero = m.heroes[i] || {};
    const city = (hero.cityName || '').toUpperCase();

    return `
    <!-- card ${i + 1} -->
    <clipPath id="cardClip${i}">
      <rect x="${x.toFixed(1)}" y="${COL_Y}" width="${COL_W.toFixed(1)}" height="${COL_H}" rx="${RADIUS}" ry="${RADIUS}"/>
    </clipPath>
    <g clip-path="url(#cardClip${i})">
      ${dataUri
        ? `<image href="${dataUri}" x="${x.toFixed(1)}" y="${COL_Y}" width="${COL_W.toFixed(1)}" height="${COL_H}" preserveAspectRatio="xMidYMid slice"/>`
        : `<rect x="${x.toFixed(1)}" y="${COL_Y}" width="${COL_W.toFixed(1)}" height="${COL_H}" fill="#1a1a1a"/>`}
      <!-- gradient veil for label legibility -->
      <rect x="${x.toFixed(1)}" y="${COL_Y}" width="${COL_W.toFixed(1)}" height="${COL_H}" fill="url(#cardVeil)"/>
    </g>
    <!-- gold border on top of the image -->
    <rect x="${x.toFixed(1)}" y="${COL_Y}" width="${COL_W.toFixed(1)}" height="${COL_H}"
          rx="${RADIUS}" ry="${RADIUS}" fill="none"
          stroke="${GOLD}" stroke-width="0.8" opacity="0.55"/>
    ${city ? `
    <text x="${(x + COL_W / 2).toFixed(1)}" y="${COL_Y + COL_H - 28}"
          text-anchor="middle"
          font-family="${FF_MONO}" font-size="13"
          letter-spacing="3" fill="${GOLD}" font-weight="500">
      ${esc(city)}
    </text>
    <text x="${(x + COL_W / 2).toFixed(1)}" y="${COL_Y + COL_H - 50}"
          text-anchor="middle"
          font-family="${FF_MONO}" font-size="9"
          letter-spacing="3" fill="#a89c83" opacity="0.85">
      №${String(i + 1).padStart(2, '0')}
    </text>` : ''}`;
  }).join('');

  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
  ${COMMON_DEFS}
  ${commonChrome()}

  <!-- LEFT PANEL — three hero cards (60%) -->
  ${cards}


  <!-- RIGHT PANEL — text (logo + name + tagline + stats) -->
  ${rightTextPanel(m, 752)}
</svg>`;
}

// ──────────────────────────────────────────────────────────────────────────
// Variant B: Constellation Atlas — empty-listings fallback
// ──────────────────────────────────────────────────────────────────────────
function buildAtlasSvg(m) {
  const [vbx, vby, vbw, vbh] = m.viewBox.split(/\s+/).map(Number);
  const ATLAS_W = 460, ATLAS_H = 460;
  const scale = Math.min(ATLAS_W / vbw, ATLAS_H / vbh);
  const atlasInnerW = vbw * scale;
  const atlasInnerH = vbh * scale;
  const ATLAS_X = 70 + (ATLAS_W - atlasInnerW) / 2;
  const ATLAS_Y = (H - atlasInnerH) / 2;

  const pinDots = m.pins.map((p) => {
    const x = ATLAS_X + (p.cx - vbx) * scale;
    const y = ATLAS_Y + (p.cy - vby) * scale;
    return `
      <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="14" fill="url(#pinHalo)"/>
      <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="${CREAM}" opacity="0.95"/>
      <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.5" fill="${GOLD}"/>`;
  }).join('');

  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
  ${COMMON_DEFS}
  ${commonChrome()}

  <ellipse cx="${(ATLAS_X + atlasInnerW / 2).toFixed(1)}"
           cy="${(ATLAS_Y + atlasInnerH / 2).toFixed(1)}"
           rx="320" ry="320" fill="url(#goldGlow)"/>
  ${m.coastPath ? `
  <g transform="translate(${ATLAS_X.toFixed(1)} ${ATLAS_Y.toFixed(1)}) scale(${scale.toFixed(4)})">
    <path d="${esc(m.coastPath)}" fill="${GOLD}" opacity="0.92"
          stroke="${GOLD_SOFT}" stroke-width="0.5"/>
  </g>` : ''}
  ${pinDots}

  <line x1="720" y1="60" x2="720" y2="${H - 60}"
        stroke="${GOLD}" stroke-width="0.5" opacity="0.32"/>

  ${rightTextPanel(m, 752)}
</svg>`;
}

async function buildOne(slug) {
  const file = path.join(COUNTRY_DIR, `${slug}.html`);
  let html;
  try { html = await fs.readFile(file, 'utf-8'); }
  catch { console.warn(`  ⚠ ${slug}: country/${slug}.html not found — skipped`); return false; }

  const model = extractModel(html, slug);

  // Pick a render path based on what data we actually have.
  let svg, variant;
  if (model.heroes.length > 0) {
    // Walk the candidate pool (up to 8 from extractModel), keeping every
    // successful fetch up to a cap. Cap is min(3, listings count) — countries
    // with 1 or 2 Live listings get 1 or 2 cards instead of dark placeholder
    // tiles. The buildHeroesSvg layout centres whatever it's handed.
    const target = Math.min(3, model.heroes.length);
    const resolved = await fetchHeroDataUris(model.heroes, target);
    if (resolved.length > 0) {
      const heroModel = { ...model, heroes: resolved };
      svg = buildHeroesSvg(heroModel, resolved.map(r => r.dataUri));
      variant = `heroes (${resolved.length}/${target}, ${model.heroes.length} candidates)`;
    } else {
      svg = buildAtlasSvg(model);
      variant = `atlas (all ${model.heroes.length} candidates failed)`;
    }
  } else if (model.coastPath) {
    svg = buildAtlasSvg(model);
    variant = 'atlas (0 listings)';
  } else {
    console.warn(`  ⚠ ${slug}: no listings + no atlas path — skipped`);
    return false;
  }

  const resvg = new Resvg(svg, {
    fitTo: { mode: 'width', value: W },
    font: {
      // Vendored Cormorant Garamond + JetBrains Mono — matches CLP CSS vars
      // and renders deterministically in CI (no Google Fonts at runtime).
      fontDirs: [FONT_DIR],
      defaultFontFamily: 'Cormorant Garamond',
      loadSystemFonts: true, // fall through for emoji + Vietnamese diacritics if needed
    },
  });
  const png = resvg.render().asPng();
  await fs.mkdir(OUT_DIR, { recursive: true });
  const outFile = path.join(OUT_DIR, `clp-${slug}.png`);
  await fs.writeFile(outFile, png);
  console.log(`  ✓ ${slug} → og-images/clp-${slug}.png (${(png.length / 1024).toFixed(1)} KB) · ${variant}`);
  return true;
}

async function main() {
  // Fetch the NAC wordmark/logo once and embed into every card. Falls back
  // silently if the WP CDN is unreachable so the rest of the batch still ships.
  NAC_LOGO_DATAURI = await fetchAsDataUri(NAC_LOGO_URL);
  if (!NAC_LOGO_DATAURI) console.warn(`  ⚠ NAC logo fetch failed (${NAC_LOGO_URL}) — cards will render without it`);

  const only = process.argv[2];
  const slugs = only
    ? [only.replace(/\.html$/, '')]
    : (await fs.readdir(COUNTRY_DIR))
        .filter(f => f.endsWith('.html') && !f.startsWith('_'))
        .map(f => f.replace(/\.html$/, ''))
        .sort();
  console.log(`Generating OG cards for ${slugs.length} CLP(s)…`);
  let ok = 0;
  for (const s of slugs) { if (await buildOne(s)) ok++; }
  console.log(`Done. ${ok}/${slugs.length} cards written to og-images/.`);
}

main().catch(err => { console.error(err); process.exit(1); });
