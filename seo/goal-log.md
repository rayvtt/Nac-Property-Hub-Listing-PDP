# NAC — /goal ranking log

Weekly VN immigration-investment SEO rank reviews (most recent first).

## 2027-01-02 — Execution tick: Greece rules checked at source; the 15% buyer tax from 1 July 2027 is missing from the brochure, country page and 3 posts

**De-dup first:** no execution tick today before this run. Rank data is the 12-28 snapshot, not re-measured: 0 of 47 in the top 3. **Nothing to defend.** PDP #501 and Brochures #485 are still open, and #501 now conflicts with `main`. This branch includes `claude/serene-fermat-4jpjis`, merged with `main` without conflicts.

**Item advanced (queued 01-01):** checked the Greece brochure, country page, 5 posts and the comparison tool against the Greek Government Gazette, the migration ministry's January 2026 circular and the state procedures registry. Filed **SEO-1572 (P1)** with VI + EN replacement lines: https://app.notion.com/p/44948ec25e8681b1862dfdacbad6a7c4
- **Transfer tax:** Law 5355/2026 (Art. 16 and 53) raises it from 3% to 15% for individual home buyers tax-resident outside the EU/EEA, for final contracts from 01/07/2027. With the municipal levy, a 250,000 euro home costs 38,625 euro in tax instead of 7,725. NAC Weekly No. 28 and 38 reported it; the brochure, WP 763, 691 and 675 still show 3.09% only, and the country page does not mention it.
- **WP 763** (*Greece Golden Visa 2026* guide) says Airbnb letting is allowed and that the card lets you live and work across the EU. Both are wrong.
- **Brochure:** claims a Vietnam-Greece tax treaty (talks only restarted in 2026), says several properties can be combined on the 250K route (one only), and has the old capital gains date (the suspension now runs to 31/12/2027) and rental tax bands.
- WP 742 reads the 3,100-resident island rule as 3,100 km2. WP 701 and the comparison tool repeat the EU work claim.
- **Not confirmed:** how the 15% applies to commercial-to-home conversions (this matters for the Athens listings), the deposit/bond/fund amounts, the 60-day fast track.
- Nothing live was changed. Undo: archive SEO-1572 and revert this commit.

**Indexation check:** nothing shipped live by this loop in the last 14 days. 26 of 27 target URLs return 200 with one `<h1>` and no noindex; the Malta CLP still redirects to the Malaysia CLP (#1524). The blog `post-sitemap.xml` still has 153 URLs, newest 2026-10-15, against 208 live posts (#1535, P0).

**Needs Ray:** (1) OK the Greece fixes (SEO-1572); (2) everything listed on 01-01 is unchanged, except that the SEO work to merge is now `claude/serene-fermat-ok22pu`, which holds everything in PDP #501 plus 12-23 to 01-02.

**Next:** the same source check for the Turkey brochure and country page (`đầu tư định cư thổ nhĩ kỳ`, `quốc tịch thổ nhĩ kỳ`). If the PRs are still open, branch from `claude/serene-fermat-ok22pu`.

## 2027-01-01 — Execution tick: Cyprus rules checked at source; the live brochure promises work, EU-wide and 5-year citizenship rights that don't exist

**De-dup first:** no execution tick today before this run. Rank data is the 12-28 snapshot, not re-measured: 0 of 47 in the top 3. **Nothing to defend.** PDP #501 and Brochures #485 are still open, so this branch includes `claude/serene-fermat-t1x71u`, merged with `main`.

**Item advanced (queued 12-31):** checked every Cyprus rule in WP 3097, the Cyprus brochure, 5 other posts and the comparison tool against the Cypriot government's own pages. Filed **SEO-1571 (P1)** with exact VI + EN replacement lines: https://app.notion.com/p/44848ec25e868102b276ff303a47384b
- **WP 3097 is safe as the Malta redirect target.** Two lines need a fix: a 200,000 euro transfer minimum that is not in the official text, and children aged 18-25, who file their own application.
- **Cyprus brochure, 4 material errors:** the spouse may work (both spouses must sign that they will not take employment), the right to live in the EU (Cyprus only), citizenship after 5 years (7 years within 10, plus the last 12 months, plus Greek B1), and 12.5% company tax (15% since 01/01/2026).
- **WP 689** (*Cyprus PR 2026*) has the 5-year claim in its title. Smaller fixes for WP 773, 1007, 719 and 2398, and 4 fields in the comparison tool.
- **Not confirmed:** whether years holding the permit from abroad count as legal residence; "fastest in the EU"; the brochure's VAT, yield and 60-day tax lines.
- Nothing live was changed. Undo: archive SEO-1571, restore one line in the Malta sheet (SEO-1569) from page history, revert this commit.

**Indexation check:** nothing shipped live by this loop in the last 14 days. 26 of 27 target URLs return 200 with one `<h1>` and no noindex; the Malta CLP still redirects to the Malaysia CLP (#1524). The newest entry in the blog `post-sitemap.xml` is still 2026-10-15, with 153 URLs against 208 live posts (#1535, P0).

**Needs Ray:** (1) OK the Cyprus fixes (SEO-1571); (2) add the 2 Malta redirects and unpublish WP 685, 723 and 935 (SEO-1569); (3) take down or replace the Vanuatu, *Antigua vs Grenada* and Nauru articles with the drafts (SEO-1568); (4) set NAC-39 to Draft (SEO-1570); (5) publish the Grenada draft; (6) unpublish the Nauru brochure until it is rebuilt (SEO-1540); (7) OK the Antigua brochure and closing-date lines (SEO-1567); (8) approve or reject the 2 explainer drafts; (9) apply the Portugal draft (SEO-1555); (10) re-save the Rank Math sitemap on the blog (#1535); (11) merge the SEO work: `claude/serene-fermat-4jpjis` holds everything in PDP #501 plus 12-23 to 01-01; Brochures #485; (12) Malta CLP redirect (#1524); (13) factual fixes: SEO-1556, 1563, 1564, 1565.

**Next:** the same source check for the Greece brochure and CLP against the Greek migration ministry, since `golden visa hy lạp` is one of the 2 keywords that rank. If the PRs are still open, branch from `claude/serene-fermat-4jpjis`.

## 2026-12-31 — Execution tick: no new Malta article needed; 2 redirects retire the live pages that sell the unlawful citizenship scheme

**De-dup first:** no execution tick today before this run. Rank data is the 12-28 snapshot, not re-measured: 0 of 47 in the top 3. **Nothing to defend.** PDP #501 and Brochures #485 are still open, so this branch includes `claude/serene-fermat-k1ifx5`, merged with `main`.

**Item advanced (queued 12-30, SEO-1569):** the plan was a corrected Malta article. Two accurate ones are already live, so a third would compete for the same searches. Filed a ready-to-apply sheet as a subpage of the task instead: https://app.notion.com/p/44748ec25e86815cb933c2869863a923
- **Redirect WP 685** (*Malta MEIN 2026*) to WP 4063 (Malta MPRP, live since 24/12), and **WP 723** (*Malta vs Cyprus*) to WP 3097 (*Síp Hay Malta*).
- **Malta figures on both replacement pages match** the regulations (S.L. 217.26 with LN 310/2024 and LN 146/2025) and the agency's brochure, both read. The EU Court press release (C-181/23) was read again.
- **Replacement lines** for WP 710, 716, 730, 751, 756, 763 and 944 (944 is a new find). WP 715 is covered by its rewrite. WP 935 (*Top 10 Hộ Chiếu*) should come down: its first and last entries are wrong.
- **Malta brochure:** its article links go to WP 723 and promise EU citizenship, and one card says "free movement in 27 EU countries". New text for both is in the sheet.
- `seo/redirects-main-posts-to-blog.txt`: the 2 Malta rows now point to the replacement articles.
- **Not checked:** the Cyprus rules in WP 3097 (law-firm source), and the Maltese Act of July 2025 (its official pages block this environment).
- Nothing live was changed. Undo: delete the subpage and revert this commit.

**Indexation check:** nothing shipped live by this loop in the last 14 days. 26 of 27 target URLs return 200 with one `<h1>` and no noindex; the Malta CLP still redirects to the Malaysia CLP (#1524), so `định cư malta` has no working target page. The newest entry in the blog `post-sitemap.xml` is still 2026-10-15 (#1535, P0).

**Needs Ray:** (1) add the 2 Malta redirects and unpublish WP 685, 723 and 935 (SEO-1569); (2) take down or replace the Vanuatu, *Antigua vs Grenada* and Nauru articles with the drafts (SEO-1568); (3) set NAC-39 to Draft (SEO-1570); (4) publish the Grenada draft; (5) unpublish the Nauru brochure until it is rebuilt (SEO-1540); (6) OK the Antigua brochure and closing-date lines (SEO-1567); (7) approve or reject the 2 explainer drafts; (8) apply the Portugal draft (SEO-1555); (9) re-save the Rank Math sitemap on the blog (#1535); (10) merge the SEO work: `claude/serene-fermat-t1x71u` holds everything in PDP #501 plus 12-23 → 12-31; Brochures #485; (11) Malta CLP redirect (#1524); (12) factual fixes: SEO-1556, 1563, 1564, 1565.

**Next:** check the Cyprus rules in WP 3097 and the Cyprus brochure against the Cypriot migration department. If the PRs are still open, branch from `claude/serene-fermat-t1x71u`.

## 2026-12-30 — Execution tick: corrected Vanuatu article drafted; the live page sells visa-free Schengen and UK access that no longer exists

**De-dup first:** no execution tick today before this run. Rank data is the 12-28 snapshot, not re-measured: 0 of 47 in the top 3. **Nothing to defend.** PDP #501 and Brochures #485 are still open, so this branch includes `claude/serene-fermat-nfcjv8`, merged with `main`.

**Item advanced (queued 12-29, SEO-1568):** scanned all 207 live blog posts for the Vanuatu claim and the old Caribbean prices, then wrote a full VI + EN rewrite of the live *Vanuatu DSP 2026* article (WP 715), filed as a subpage of the task: https://app.notion.com/p/44648ec25e86817aae49c282024218fa
- **Vanuatu passports need a visa for Schengen and the UK.** Regulation (EU) 2025/11 and the UK visa national list (both read). The UK rule dates from 19/07/2023.
- **Prices recalculated** from the Vanuatu Citizenship Office's fee page, which opened today: 135,000 USD single and 185,000 USD for a family of 4, due diligence included, agent fees excluded. The live article's 165,000 USD "1 to 3 children" price only covers 1 child.
- **Replacement lines** for 3 more posts that repeat the error or its conclusion: WP 730, 935, 716.
- **Old Caribbean prices:** no new article found. The remaining ones (WP 662, 759, 992) are already in SEO-1567.
- **Not confirmed:** whether the 5,000 USD due diligence fee is per application, and when the state fee is due (the fee page and the 2019 order disagree). Both are flagged in the draft.
- Nothing live was changed. Undo: delete the subpage.

**Found while scanning, filed as new tasks:**
- **SEO-1569 (P0):** two live articles (WP 685, WP 723) sell Malta citizenship by investment, which the EU Court ruled unlawful on 29/04/2025. Eight more posts mention it as an option.
- **SEO-1570 (P1):** the Property Hub shows a Live "Vanuatu DSP" listing (NAC-39) with a yield and an IRR but no property, a stock photo, and the wrong claim that the DSP is a property purchase.

**Indexation check:** nothing shipped live by this loop in the last 14 days. 26 of 27 target URLs return 200 with one `<h1>` and no noindex; the Malta CLP still redirects to the Malaysia CLP (#1524). The newest entry in the blog `post-sitemap.xml` is still 2026-10-15 (#1535, P0).

**Needs Ray:** (1) take down or replace the Vanuatu, *Antigua vs Grenada* and Nauru articles with the drafts; (2) take down the 2 Malta citizenship articles (SEO-1569); (3) set NAC-39 to Draft (SEO-1570); (4) publish the Grenada draft; (5) unpublish the Nauru brochure until it is rebuilt (SEO-1540); (6) OK the Antigua brochure and closing-date lines (SEO-1567); (7) approve or reject the 2 explainer drafts; (8) apply the Portugal draft (SEO-1555); (9) re-save the Rank Math sitemap on the blog (#1535); (10) merge the SEO work: PDP #501 now conflicts with `main`, while `claude/serene-fermat-k1ifx5` holds the same work plus 12-23 → 12-30 and merges cleanly; Brochures #485; (11) Malta redirect (#1524); (12) factual fixes: SEO-1556, 1563, 1564, 1565.

**Next:** corrected Malta article (residence programme, MPRP) to replace WP 685, then *Malta vs Cyprus* (WP 723). If the PRs are still open, branch from `claude/serene-fermat-k1ifx5`.

## 2026-12-29 — Execution tick: corrected Nauru CBI article drafted; the live page promises Australian and New Zealand rights that don't exist

**De-dup first:** no execution tick today before this run. Rank data is the 12-28 snapshot, not re-measured: 0 of 47 in the top 3. **Nothing to defend.** PDP #501 and Brochures #485 are still open, so this run includes `claude/serene-fermat-mbrrrv`, merged with `main`.

**Item advanced (queued 12-28, SEO-1568):** full VI + EN rewrite of the live *Nauru CBI 2026* article (WP 721), filed as a subpage of the task: https://app.notion.com/p/44548ec25e8681aba5befa5975570d6b
- **No right to live or work in Australia or New Zealand was found.** Australia's Pacific visa ballot requires the applicant or a parent to have been born in a listed country (LIN 25/020, read), so citizenship by investment does not qualify.
- **Prices recalculated** from the programme's fee page: 90,000 USD contribution until 30/06/2027 (115,000 after). With fees, 102,700 USD single and 115,700 USD for a family of 4 with 2 children under 16. Processing is 3–4 months, not 60–90 days.
- **Vanuatu has no visa-free Schengen access.** Regulation (EU) 2025/11 (read) abolished it. The Antigua E-2 claim and old Caribbean prices are also removed.
- **Added:** the UK has required a visa since 09/12/2025 and names this programme as the reason (HC 1491, read). The country is now officially Naoero.
- **Not confirmed:** whether Nauru has a Schengen agreement (none found, no official page says so), Singapore and UAE entry on their own government sites, and the fee tier for a spouse. All are flagged in the draft.
- Nothing live was changed. Undo: delete the subpage.

**Also re-checked:** the live Nauru brochure still shows the Antigua text (SEO-1540, P0). Its rebuild brief has old prices; the correct ones are now in the task.

**Indexation check:** nothing shipped live by this loop in the last 14 days. 25 of the 26 target URLs checked return 200 with one `<h1>` and no noindex; the Malta CLP still redirects to the Malaysia CLP (#1524). The newest entry in the blog `post-sitemap.xml` is still 2026-10-15 (#1535, P0).

**Needs Ray:** (1) take down or replace *Antigua vs Grenada* and *Nauru CBI* with the drafts; (2) publish the Grenada draft; (3) unpublish the Nauru brochure until it is rebuilt (SEO-1540); (4) OK the Antigua brochure and closing-date lines (SEO-1567); (5) approve or reject the 2 explainer drafts; (6) apply the Portugal draft (SEO-1555); (7) re-save the Rank Math sitemap on the blog (#1535); (8) merge PDP #501 and Brochures #485; (9) Malta redirect (#1524); (10) factual fixes: SEO-1556, 1563, 1564, 1565.

**Next:** search the live blog for other articles that credit Vanuatu with visa-free Schengen or quote the old Caribbean prices. If the PRs are still open, branch from `claude/serene-fermat-nfcjv8`.

## 2026-12-28 — Goal review

- **Tracked**: 47  ·  🥇 top-3: **0** (+0)  ·  🎯 striking: 0  ·  📄 page-2: 0  ·  🕳️ deep: 2  ·  ∅ not-ranking: 45
- **Avg position** (ranked set): 32.8 (0 vs last review ✅ improved)
- **Gainers**: —
- **Regressions**: —
- **Content gaps** (no page yet): hộ chiếu thứ hai, thị thực vàng, golden visa là gì, eb-5, thẻ xanh mỹ, đầu tư định cư mỹ, đầu tư định cư canada
- **Quick wins** (striking 4–10, one push to top-3): —

## 2026-12-28 — Execution tick: corrected Antigua vs Grenada article drafted; its two main claims are both wrong

**De-dup first:** no execution tick today before this run. Rank data is the 12-21 snapshot, not re-measured: 0 of 47 in the top 3. **Nothing to defend.** PDP #501 and Brochures #485 are still open, so this run includes `claude/serene-fermat-8mzxzl`.

**Item advanced (queued 12-27, SEO-1568):** full VI + EN rewrite of the live *Antigua vs Grenada 2026* article (WP 738), filed as a subpage of the task: https://app.notion.com/p/44448ec25e868188a0bbde4a65721fd5
- **An Antigua passport does not open the US E-2 visa.** Since 01/01/2026 the US has also suspended visitor, student and exchange visas for Antiguan nationals, with exceptions for existing visas and for dual nationals on another passport (White House proclamation, read; Grenada is not named in it).
- **Antigua is not the cheaper one.** On official fees, a family of 4 with 2 children under 12 pays 263,500 USD in Antigua and 257,000 USD in Grenada (fund route). Property: 333,500 vs 342,000 USD (shared).
- **New since 12-26:** the European Commission's report COM(2026) 714 of 23/12/2026 (read) says all 5 Caribbean countries, Grenada and Saint Lucia included, have indicated that they intend to phase out by 01/02/2029. Grenada's own last notice (01/12) says talks continue. The Grenada and second-passport drafts and the SEO-1567 replacement lines now say this.
- **Added to SEO-1567:** the live Antigua brochure does not mention the US restrictions either.
- **Not confirmed:** the US visa bond for Grenadian nationals (law firms only; the State Department page returns 403 here), so the draft leaves it out.
- Nothing live was changed. Undo: delete the subpage; the other edits are in Notion page history.

**Indexation check:** nothing shipped live by this loop in the last 14 days. 26 of 27 target URLs return 200 with one `<h1>` and no noindex; the Malta CLP still redirects to the Malaysia CLP (#1524). The newest entry in the blog `post-sitemap.xml` is still 2026-10-15 (#1535, P0).

**Needs Ray:** (1) take down *Antigua vs Grenada* or replace it with the draft; (2) publish the Grenada draft; (3) OK the Antigua brochure and closing-date lines (SEO-1567); (4) approve or reject the 2 explainer drafts; (5) apply the Portugal draft (SEO-1555); (6) re-save the Rank Math sitemap on the blog (#1535); (7) merge PDP #501 and Brochures #485; (8) Malta redirect (#1524); (9) factual fixes: SEO-1556, 1563, 1564, 1565.

**Next:** *Nauru CBI 2026* (WP 721), the last live article known to repeat the Antigua E-2 claim and the old prices. If the PRs are still open, branch from `claude/serene-fermat-mbrrrv`.

## 2026-12-27 — Execution tick: corrected Grenada CBI article drafted; the live page promises a US visa in 6–10 months

**De-dup first:** no execution tick today before this run. Rank data is the 12-21 snapshot, not re-measured: 0 of 47 in the top 3. **Nothing to defend.** PDP #501 and Brochures #485 are still open, so this run includes `claude/serene-fermat-0xl74n`.

**Item advanced (queued 12-26, SEO-1568):** full VI + EN rewrite of the live *Grenada CBI 2026* article (WP 704), filed as a subpage of the task: https://app.notion.com/p/44348ec25e8681a88634d91613276245
- **The live timeline is wrong.** It says 6–10 months to a US E-2 visa. The US statute (8 U.S.C. 1101(a)(15)(E), read) requires someone who gained citizenship through a financial investment to have been domiciled there for at least 3 continuous years before applying. Until now this rested on NAC's own article.
- **Cost table recalculated** from IMA Grenada's fee table, family of 4 with 2 children under 17: 257,000 USD (fund), 342,000 USD (shared property), 422,000 USD (sole owner). Single applicant, fund: 244,000 USD. Agent and legal fees excluded.
- **Grenada's own residence rule is not in force yet** (IMA Circular No. 2 of 2026). The 2029/2030 closing dates are still a European Commission proposal (Circular No. 4).
- **Left out:** the old 100,000–200,000 USD figure for the US business; no official source sets one.
- **Not confirmed:** the due diligence fee (5,000 USD in the fee table, 6,000 USD in IMA's FAQ), and the State Department's E-2 country list (403 here).
- Nothing live was changed. Undo: delete the subpage.

**Indexation check:** nothing shipped live by this loop in the last 14 days. 26 of 27 target URLs return 200 with one `<h1>` and no noindex; the Malta CLP still redirects to the Malaysia CLP (#1524). The newest entry in the blog `post-sitemap.xml` is still 2026-10-15 (#1535, P0).

**Needs Ray:** (1) publish the Grenada draft; (2) take down or fix *Antigua vs Grenada* (SEO-1568); (3) OK the closing-date lines (SEO-1567); (4) approve or reject the 2 explainer drafts; (5) apply the Portugal draft (SEO-1555); (6) re-save the Rank Math sitemap on the blog (#1535); (7) merge PDP #501 and Brochures #485; (8) Malta redirect (#1524); (9) factual fixes: SEO-1556, 1563, 1564, 1565.

**Next:** the same treatment for *Antigua vs Grenada 2026* (WP 738), whose conclusion rests on the wrong E-2 claim. If the PRs are still open, branch from `claude/serene-fermat-8mzxzl`.

## 2026-12-26 — Execution tick: Caribbean blog posts checked; 1 live comparison sells US E-2 access that Antigua does not have

**De-dup first:** no execution tick today before this run. Rank data is the 12-21 snapshot, not re-measured: 0 of 47 in the top 3. **Nothing to defend.** PDP #501 and Brochures #485 are still open, so this run includes `claude/serene-fermat-k2vfgr`.

**Item advanced (queued 12-25, SEO-1567):** read the live Caribbean posts. None of the evergreen ones mentions a closing date (only newsletters 35 and 39 do). Exact VI + EN lines for 5 posts are in the task: https://app.notion.com/p/44148ec25e86817ea9ede5b051bc4bc5
- **More programmes are closing than the 12-25 entry said.** Dominica stops taking new files by 01/02/2029 and ends 01/01/2030 (Prime Minister's address, read). Grenada has the same timetable as a European Commission proposal, not agreed (IMA Circular No. 4 of 2026, read). Saint Lucia: trade press only, official notice not found, so left out.
- **Found while reading, filed as a new P1 task:** *Antigua vs Grenada 2026* (WP 738) argues that both passports open the US E-2 visa. Antigua has no investment treaty with the US (State Department treaty table: Grenada listed, Antigua not). It also quotes old prices (Antigua 130,000 USD, official 230,000). *Grenada CBI 2026* (WP 704) has old prices and omits the 3-year residence rule; *Nauru CBI 2026* (WP 721) repeats the E-2 claim. Replacement table and lines included: https://app.notion.com/p/44248ec25e86814ab089e200d7fa057c
- **Second-passport draft updated** (VI + EN, still a draft): Dominica and Grenada added, with sources. Undo: Notion page history.
- **Not confirmed:** the State Department's E-2 visa country list (403 here) and the text of 9 FAM 402.9. The 3-year rule comes from NAC's own InterContinental Grenada article.

**Indexation check:** nothing shipped live by this loop in the last 14 days. 26 of 27 target URLs return 200 with one `<h1>` and no noindex; the Malta CLP still redirects to the Malaysia CLP (#1524). The newest entry in the blog `post-sitemap.xml` is still 2026-10-15 (#1535, P0).

**Needs Ray:** (1) take down or fix *Antigua vs Grenada*; (2) OK the closing-date lines (SEO-1567, blog + brochure); (3) approve or reject the 2 explainer drafts; (4) apply the Portugal draft (SEO-1555); (5) re-save the Rank Math sitemap on the blog (#1535); (6) merge PDP #501 and Brochures #485; (7) Malta redirect (#1524); (8) factual fixes: SEO-1556, 1563, 1564, 1565.

**Next:** prepare a full corrected draft of *Grenada CBI 2026* (WP 704) in its task, with the cost table recalculated. If the PRs are still open, branch from `claude/serene-fermat-0xl74n`.

## 2026-12-25 — Execution tick: fact check of the 2 unpublished explainers; Antigua and St Kitts closing dates added

**De-dup first:** no execution tick today before this run. Rank data is the 12-21 snapshot, not re-measured: 0 of 47 in the top 3. **Nothing to defend.** PDP #501 and Brochures #485 are still open, so this run branched from `claude/serene-fermat-c3os8k`.

**Item advanced (queued 12-24):** both explainer drafts checked against official sources and corrected in VI + EN. They are still drafts (Idea / Waiting to Review).
- **Neither draft had the 5-year Portugal claim.** The golden visa draft (`thị thực vàng`, `golden visa là gì`) now gives Portugal's 10-year rule as its example. https://app.notion.com/p/42448ec25e8681c6b8bafecc45d89f30
- **The second-passport draft (`hộ chiếu thứ hai`) was out of date.** https://app.notion.com/p/42548ec25e86812db51dc5013871b887
  - Antigua and St Kitts both announced on 26/11/2026 that they take new files until 31/01/2029, process until 31/12/2029 and end on 01/01/2030 (Antigua CIU press release, SKNIS). Added to the summary, table, analysis and closing.
  - "US$230,000 is the lowest Caribbean entry" was wrong: Dominica's unit lists US$200,000. Removed, also from the excerpt, along with "cheapest and fastest".
  - Added Antigua's 5-day residence rule and the July 2026 bill to raise it to 30, plus the US visa suspension for Antiguan nationals since 01/01/2026.
- **Not confirmed:** whether Antigua's 30-day bill is law, and whether the US suspension has changed since the State Department page was written. Re-check both before publishing.
- **Undo:** Notion page history on each draft.

**Filed SEO-1567 (P1):** the live Antigua brochure (target for `quốc tịch antigua`) does not mention the closing dates; the St Kitts brochure does. Replacement lines are in the task. https://app.notion.com/p/44148ec25e86817ea9ede5b051bc4bc5

**Indexation check:** nothing shipped live in the last 14 days. All 27 target URLs return 200 with one `<h1>` and no noindex; the Malta CLP still redirects to the Malaysia CLP (#1524). The newest entry in the blog `post-sitemap.xml` is still 2026-10-15 (#1535, P0).

**Needs Ray:** (1) Antigua brochure fix (SEO-1567); (2) approve or reject the 2 explainer drafts; (3) apply the Portugal draft (SEO-1555); (4) re-save the Rank Math sitemap on the blog (#1535); (5) merge PDP #501 and Brochures #485; (6) Malta redirect (#1524); (7) factual fixes in live articles: SEO-1556, 1563, 1564, 1565.

**Next:** read the live Antigua and Caribbean blog posts for the same missing closing dates and add exact replacement lines to SEO-1567. If the PRs are still open, branch from `claude/serene-fermat-k2vfgr`.

## 2026-12-24 — Execution tick: Portugal article draft; the live page promises a 5-year EU passport that no longer exists

**De-dup first:** no execution tick today before this run. Rank data is the 12-21 snapshot, not re-measured: 0 of 47 in the top 3. **Nothing to defend.** PDP #501 and Brochures #485 are still open, so this run branched from `claude/serene-fermat-rlnvrr`.

**Item advanced (SEO-1555, target for `golden visa bồ đào nha` + `định cư bồ đào nha`):** a full draft is in the task page body: title, VI + EN excerpts, a new H2 with the second keyword, and corrected sections. It was not put in the Site CMS article, because saving a live article there re-publishes it. https://app.notion.com/p/42348ec25e8681309c14e58793ad8132
- **Wrong facts found in the live article:** (1) citizenship after 5 years: Lei Orgânica 1/2026, in force 19/05/2026, requires 10 for Vietnamese nationals (official text read); (2) it sells the NHR tax regime, revoked from 01/01/2024 (tax authority leaflet read); (3) it calls the 2-year temporary permit permanent residence with free movement in all 27 EU countries.
- A second live article (*Cập Nhật 2026: Bồ Đào Nha Golden Visa*) repeats the 5-year claim. Replacement sentences are in the same draft.
- SEO-1527 proposed an excerpt with the same false claim. It is now marked "do not use" and points to SEO-1555.
- Not verified: the article's fund returns, costs and processing times, and the published text of the 2027 budget's fund-rule change. All are flagged in the draft.

**Indexation check:** nothing shipped live in the last 14 days. All 27 target URLs return 200 with one `<h1>` and no noindex; the Malta CLP still redirects to the Malaysia CLP (#1524). The newest entry in the blog `post-sitemap.xml` is still 2026-10-15 (#1535, P0).

**Needs Ray:** (1) apply the Portugal draft (SEO-1555); (2) re-save the Rank Math sitemap on the blog (#1535); (3) merge PDP #501 and Brochures #485; (4) Malta redirect (#1524); (5) factual fixes in live articles: SEO-1556, 1563, 1564, 1565.

**Next:** check the unpublished golden visa and second-passport explainer drafts for the same 5-year Portugal claim before Ray approves them. If the PRs are still open, branch from `claude/serene-fermat-c3os8k`.

## 2026-12-23 — Execution tick: share images for the last 5 brochures (branch only, not live)

**De-dup first:** no execution tick today before this run. Rank data is the 12-21 snapshot, not re-measured: 0 of 47 in the top 3. **Nothing to defend.** PDP #501 and Brochures #485 are still open, so this run branched from them, not from `main`.

**Item advanced (SEO-1558, Approved):** Antigua, Italy, Malaysia, Montenegro and St Kitts now have og:image + twitter:image (1200×630, `assets/og/brochure-<country>.jpg`) and a large-image card. A duplicate `og:url` tag was removed on each. Head-only change, parity 15/15 on all 5. Branch `claude/dreamy-volta-rlnvrr` (commit d2c8d2e7) = PR #485 plus this one commit. No new PR opened. **Undo:** delete the branch.
- Photos come from images NAC pages already use. Antigua uses its overview-tile photo, a generic ocean wave: the brochure hero is hosted on a third-party site (glamofnyc.com), so it was not copied. A real Antigua photo would be better.
- The older branch `claude/dreamy-volta-2s2tbv` (12-05) did the same job by linking images directly. This work replaces its og:image tags for these 5 and #485 does for the 7 others.
- Australia (closed programme, #1541) and Nauru (copy of the Antigua brochure, #1540) still have no share image, on purpose: both need a content decision first.

**Indexation check:** nothing shipped live in the last 14 days. All 27 target URLs return 200 with one `<h1>` and no noindex; the Malta CLP still redirects to the Malaysia CLP (#1524). The blog `post-sitemap.xml` is still frozen: 153 URLs, newest 2026-10-15 (#1535, P0).

**Needs Ray:** (1) re-save the Rank Math sitemap on the blog (#1535); (2) merge PDP #501 and Brochures #485; (3) Malta redirect (#1524); (4) factual fixes in live articles: EB-5 fees (SEO-1564), Canada Start-up Visa (SEO-1563, SEO-1556), Panama threshold (SEO-1565).

**Next:** the Portugal blog retitle as a draft (SEO-1555). If the PRs are still open, branch from `claude/serene-fermat-rlnvrr` and `claude/dreamy-volta-rlnvrr`.

## 2026-12-22 — Execution tick: the unmerged pile is now one branch per repo

**De-dup first:** no execution tick today before this run. Rank data is the 12-21 snapshot, not re-measured: 0 of 47 in the top 3. **Nothing to defend.** The drop in average position (22.5 → 32.8) is not a loss: `định cư malaysia` held at 22.5 and a second keyword entered, `golden visa hy lạp` at 43 (2 impressions), on its intended page, the Greece CLP.

**Found:** nothing from this loop has reached `main` since 12-10. 13 PDP PRs and 8 brochure PRs were open. Because each run starts from `main`, runs could not see earlier logs, and the same 6 brochure titles were rewritten three times (#448, #467, #482).

**Item advanced: consolidated, not redone.**
- **Brochures, branch `claude/dreamy-volta-di48tv`:** #448, #450, #456, #470, #477, #479, plus the 12-20 `/brochures/` meta + FAQ fix that had no PR. For the 6 contested titles it keeps the #456 set: keyword first, 54–65 characters, og/twitter titles matching, and the New Zealand title covers both of its keywords. This supersedes #467 and #482. No conflicts, all 15 changed country brochures pass 15/15, JSON-LD parses on every changed page.
- **PDP, branch `claude/serene-fermat-di48tv`:** the Greece title that leads with "Golden Visa Hy Lạp" (#484), untracked-query discovery + the Canada hold (#489, #490), the CLP social-card fixes (#497, #498), and all 16 missing log entries (11-28 → 12-21), including 12-15 and 12-20, which were never in a PR. This covers #484–#486, #488–#490 and #494–#500.
- Nothing is merged or live. The old PRs are left open; they can be closed once the two new ones are merged.

**Indexation check:** nothing shipped live in the last 14 days. All 27 target URLs return 200 with one `<h1>` and no noindex. The Malta CLP still redirects to the Malaysia CLP (#1524). The blog `post-sitemap.xml` is still frozen: 153 URLs, newest 2026-10-15 (#1535, P0).

**Needs Ray:** (1) merge the two consolidated PRs; (2) re-save the Rank Math sitemap on the blog (#1535); (3) Malta redirect (#1524); (4) two factual fixes in live articles: EB-5 fees (SEO-1564) and the closed Canada Start-up Visa (SEO-1563).

**Next:** if the PRs are still open, the next run must branch from `claude/serene-fermat-di48tv` and `claude/dreamy-volta-di48tv`, not from `main`. Then: og:image for the 5 brochures that still have none (Antigua, Italy, Malaysia, Montenegro, St Kitts), and the Portugal blog retitle as a draft.

## 2026-12-21 — Execution tick: on-page audit of 40 live targets; 6 brochure titles now lead with their keyword (Brochures PR #482, awaiting merge)

**De-dup first:** no SEO commit, goal-log entry or SEO task since the 12-10 tick. Rank data is the 12-15 snapshot (0/47 in top-3, nothing in striking range). I did not re-measure. **Nothing to defend.**

**On-page audit (the 12-10 "next"):** fetched all 40 keyword→URL pairs live and checked whether the exact keyword appears in `<title>`, meta description and `<h1>`. 14 pairs pass title + H1. Every CLP (Hy Lạp, Síp, Thổ Nhĩ Kỳ, Panama, Malaysia, Thái Lan, Úc, Anh, Dubai, Singapore) passes. The weak group is the brochures: their H1s are display art ("Quốc Tịch / Antigua & Barbuda") and their titles led with the English programme name.

**Shipped (meta only):** Brochures PR #482 rewrites 6 `<title>`s to lead with the target keyword: quốc tịch antigua · định cư ý · mm2h là gì (P1) · định cư montenegro · quốc tịch st kitts và nevis · golden visa new zealand (the NZ title also drops from 97 to 87 chars, and its VI setLang title matches). Parity 15/15 on all 6. **The squash-merge was blocked in this run, so the PR is open and nothing is live yet.**

**Left for later (not changed):**
- Homepage targets (`đầu tư di trú`, `di trú đầu tư`) and Property Hub targets (`quốc tịch thứ hai`, `định cư nước ngoài`, `đầu tư bất động sản định cư`, `đầu tư định cư châu âu`) point at pages whose title can hold only one or two of them. These are keyword-to-URL mapping questions, not title fixes.
- Blog targets `golden visa bồ đào nha` / `định cư bồ đào nha` (title "Tại Sao Bồ Đào Nha Vẫn Là Lựa Chọn Hàng Đầu Châu Âu"), `friendly nations visa panama`, `chi phí đầu tư định cư`: titles come from Notion. They should be retitled in Site CMS, not on WP.
- Malta CLP still 301s, and it lands on the **Malaysia** CLP (#1524), so `định cư malta` points at the wrong country.

**Indexation check:** all 40 targets return 200 with one `<h1>`; only the Malta redirect above is off.

**Needs Ray:** merge Brochures PR #482. Everything listed as blocked on 12-10 is unchanged (EB-5 fee fix, Canada/US keyword decision, 2 SUV posts).

**Next:** retitle the Portugal blog target in Site CMS (2 keywords, 0 in title) as a draft edit for approval, then the homepage/hub keyword mapping.

## 2026-12-21 — Goal review

- **Tracked**: 47  ·  🥇 top-3: **0** (+0)  ·  🎯 striking: 0  ·  📄 page-2: 0  ·  🕳️ deep: 2  ·  ∅ not-ranking: 45
- **Avg position** (ranked set): 32.8 (+10.3 vs last review)
- **Gainers**: —
- **Regressions**: —
- **Content gaps** (no page yet): hộ chiếu thứ hai, thị thực vàng, golden visa là gì, eb-5, thẻ xanh mỹ, đầu tư định cư mỹ, đầu tư định cư canada
- **Quick wins** (striking 4–10, one push to top-3): —
## 2026-12-20 — Execution tick: on-page check of the live targets; /brochures/ meta listed closed programmes (Brochures branch `claude/dreamy-volta-qjxaz6`)

**De-dup first:** no SEO commit, goal-log entry or SEO task edit today before this run. The 12-11 → 12-19 logs are in open PDP PRs #494–#500; this entry sits on top of #500's branch. Rank data is the 12-15 snapshot: 0 of 47 in the top 3, `định cư malaysia` at 22.5. I did not re-measure. **Nothing to defend.**

**On-page check (queued 12-19):** fetched all 40 keyword→URL pairs live and checked the keyword in title / meta description / H1 (accent-exact).
- **CLPs are clean:** Greece, Cyprus, Turkey, Panama, Malaysia, Thailand, Australia, UK, Dubai, Singapore carry their keyword in title, meta and H1. Each has one `<h1>`.
- **6 program brochures miss their keyword in the title** (Antigua, Italy, St Kitts, Montenegro, NZ ×2). Already fixed in open Brochures PRs #467 (titles) and #456 (og titles). Nothing new to do.
- **Property Hub (`/property-hub-bat-dong-san/`) is the target for 5 keywords** (`đầu tư quốc tịch`, `quốc tịch thứ hai`, `định cư nước ngoài`, `đầu tư bất động sản định cư`, `đầu tư định cư châu âu`). Only the first is in the title and H1. One URL can't carry five head terms; this is a mapping problem, not an on-page one. Left for the next keyword-map pass.
- **Homepage:** `đầu tư di trú` / `di trú đầu tư` are in neither title nor H1. The H1 is staff-edited hero copy, so I did not touch it.
- **Portugal targets a blog article** whose title/H1 contain neither `golden visa bồ đào nha` nor `định cư bồ đào nha`. The Portugal brochure is the stronger canonical candidate; part of the consolidation decision (Ray).

**Item shipped (self-serve):** the `/brochures/` overview, target for `chương trình đầu tư định cư`, had the keyword in title only, and its meta description, og:description and keywords listed **Spain (closed 03/04/2025), Australia SIV (closed 31/07/2024) and Grenada (no brochure, "coming soon")**, while leaving out Montenegro, Antigua, Nauru and Panama. They now list the same 16 open programmes as the page's own summary, and the meta description carries the keyword. The FAQPage answer "which programme has the strongest passport" said Malta *currently* gives an EU passport through CBI, and Spain via RBI. The CJEU ruled Malta's investor-citizenship scheme contrary to EU law on 29/04/2025 (C-181/23; curia.europa.eu, gov.mt statement). The answer now says so and points to MPRP. Head + JSON-LD only, JSON-LD parses, no backslashes. Branch `claude/dreamy-volta-qjxaz6` (stacked on #479), **no PR opened**. **Undo:** delete the branch.

**Indexation check:** nothing went live in the last 14 days. 39 of 40 target fetches return 200 with one `<h1>`; the Malta CLP still 301s to Malaysia (#1524).

**Needs Ray:** (1) the Rank Math sitemap re-save on the blog (#1535); (2) open/merge the brochures branch above (it includes #477 and #479); (3) merge PDP #500 (it includes #494–#499).

**Next:** split the 5 Property Hub keywords onto better-fit URLs in `goal-keywords.json` (the brochures overview for `đầu tư định cư châu âu`, the second-passport draft for `quốc tịch thứ hai`), so each keyword has one page that can carry it.

## 2026-12-19 — Execution tick: share images + og/twitter tags on the 7 brochures that had none (Brochures PR #479)

**De-dup first:** no SEO commit, goal-log entry or SEO task edit today before this run. This entry sits on top of #499's branch. Rank data is the 12-15 snapshot: 0 of 47 keywords in the top 3, and `định cư malaysia` at 22.5. I did not re-measure. **Nothing to defend.**

**Item advanced (the step queued 12-16 → 12-18):** Cyprus, Greece, Portugal, UAE, UK, Panama and Turkey carried only `og:url`. I stopped waiting for the CLP cards (#498) and used each country's own overview-tile photo instead, cropped to 1200×630 and served from GitHub Pages (`assets/og/brochure-<country>.jpg`). Cyprus uses its Limassol Del Mar photo instead, because the tile shows Kyrenia, in the north of the island. Each page also gets og:title / og:description from its own title and meta description, plus a `summary_large_image` card. Head-only change, no backslashes, all 7 pass parity (15/15). **NAC-Program-Brochures PR #479** includes #477, so merging it closes out the brochure share images. **Undo:** close the PR.

**Re-checked:** the blog `post-sitemap.xml` still lists 153 URLs, newest lastmod 2026-10-15 (#1535, P0). Nothing went live in the last 14 days, so there was nothing new to check for indexation. The 27 targets were last checked 12-18 (26 OK; the Malta CLP 301s, #1524).

**Needs Ray:** (1) the Rank Math sitemap re-save on the blog; (2) merge Brochures #479 (it includes #477), #470 and #467, and PDP #499 (it includes #494–#498).

**Next:** every self-serve item is now in an open PR. Next run: an on-page check of the 26 live targets for the keyword in title, meta and H1, or expand `goal-keywords.json` if that is already clean.

## 2026-12-18 — Execution tick: two brochure share images that 404 fixed (Brochures PR #477)

**De-dup first:** no SEO commit, goal-log entry or SEO task edit today before this run. The 12-11 → 12-17 logs are still in open PDP PRs #494–#498; this entry sits on top of #498's branch. Rank data is the 12-15 snapshot (0/47 in top-3, `định cư malaysia` 22.5). I did not re-measure. **Nothing to defend.**

**Re-checked, unchanged:** the blog `post-sitemap.xml` still lists 153 URLs with newest lastmod 2026-10-15 (#1535, P0). Brochures PRs #467 / #470 and PDP #489 / #494–#498 are still open. The CLP card fixes (#497 / #498) are not merged, so the 7-brochure og:image step queued on 12-17 is still blocked.

**Item advanced (self-serve, #1558):** `/brochures/` (overview) and the Thailand LTR brochure pointed og:image, twitter:image and JSON-LD image at `nomadassetcollective.com/og/nac-brochures-overview-2026.jpg` and `/og/thailand-ltr-visa-2026.jpg`. Both return 404 (re-checked today), so both pages share with no preview.
- **Overview:** a new 1200×630 photo triptych (London · Bangkok · St Kitts, cropped from the page's own card photos, no text), committed as `assets/og/nac-brochures-overview.jpg` and served from GitHub Pages after merge.
- **Thailand:** the brochure's live 1920×1080 card photo (`blog…/2026/05/thailan.jpg`, 200); width/height tags updated.
- Head-only change, no new backslashes, Thailand parity 15/15. **NAC-Program-Brochures PR #477**, not merged (merge → wp-sync → live). **Undo:** close the PR.

**Indexation check:** 27 keyword target URLs fetched live. 26 return 200, are indexable and have one `<h1>`. The Malta CLP still 301s (#1524). Nothing new went live in the last 14 days.

**Needs Ray:** (1) the Rank Math sitemap re-save on the blog (highest leverage: 46 of 47 keywords have zero impressions); (2) merge Brochures #477, #470, #467 and PDP #498 (it contains #497 and the 12-16/12-17 logs).

**Next:** once #498 is merged and the CLP cards rebuild, add og:image / twitter tags to the 7 brochures that have none (Cyprus, Greece, Portugal, UAE, UK, Panama, Turkey).

## 2026-12-17 — Execution tick: the CLP social cards are fixed (Cyprus panels, UK name)

**De-dup first:** there was no SEO commit, goal-log entry or SEO task edit today before this run. The 12-16 work (the "&amp;" generator fix) is still unmerged in PR #497, so this run builds on that branch. Rank data is the 12-15 snapshot: 0 of 47 keywords in the top 3, and `định cư malaysia` at 22.5. I did not re-measure. **Nothing to defend.**

**Item advanced: the two card defects that 12-16 left open** (these block the brochure og:image step):
- **Cyprus showed two empty Limassol panels.** Both heroes are WP `.webp` uploads. resvg draws only PNG, JPEG and GIF, so it left the panels blank. `fetchAsDataUri` now reads the file's real format from its first bytes and converts WebP/AVIF to JPEG with `sharp` (added to `scripts/package.json`). If the conversion fails, it skips to the next candidate. I rebuilt the card locally and all 3 panels render (Limassol, Limassol, Paphos).
- **The UK name ran off the right edge** at a fixed 98px. The name now shrinks to fit the panel (98px at most, 56px at least). Locally "Vương Quốc Anh" fits on one line.
- **Panama "2 of 3 panels" is not a bug.** The CLP has only 2 Live listings, and the layout centres whatever it gets.

The PNGs are not in the PR. The next `sync-notion-clp` run after the merge rebuilds all 12 cards.

**Indexation check:** nothing was shipped in the last 14 days. The 27 keyword targets were last checked 12-15 (26 OK; the Malta CLP 301s, #1524).

**Needs Ray:** merge PR #497 together with this one, or merge this one alone, since it includes #497's commits. After the next CLP sync, all 12 cards are clean.

**Next:** once the cards are rebuilt, add og:title / og:description / og:image / twitter tags to the 7 brochures that have none (Cyprus, Greece, Portugal, UAE, UK, Panama, Turkey), using their country card. Portugal has no CLP card, so it needs a separate image choice.

## 2026-12-16 — Execution tick: social cards. Every CLP card printed a literal "&amp;" (fixed in the generator); 7 brochures still have no og:image

**De-dup first:** no SEO commit, goal-log entry or SEO task edit today before this run. The 12-11 → 12-15 logs sit in open PDP PRs #494–#496 and branch `claude/serene-fermat-5l771s`. Rank data is the 12-15 snapshot (0/47 in top-3, `định cư malaysia` 22.5). I did not re-measure. **Nothing to defend.**

**Still blocked (unchanged, re-checked today):** blog `post-sitemap.xml` still lists 153 URLs (#1535, P0). Brochures PRs #467 / #470 and PDP #489 / #494–#496 are still open.

**Item advanced: the 55 auto-applicable "Missing og:image / canonical" tasks (May audit).** I fetched all 43 URLs live:
- **/compares/*, /citizenship-region/*, /residence-region/* (21 tasks):** still indexable, no og:image. These are the CPT pages the consolidation plan sends to noindex + 301 (Ray's WP admin). Adding images there is wasted work, so I left them.
- **/blocks/* (6 canonical tasks):** return 200 with an empty body. Same bucket: they belong in the CPT noindex step.
- **Brochures (13 brochure pages, tasks #1141–1153 + #1183–1199):** live pages carry `og:url` only: no og:title, og:description, og:image or twitter tags, so every share shows a bare link. Open Brochures #456 adds title/description (no image) to 6 of them. The other 7 (Cyprus, Greece, Portugal, UAE, UK, Panama, Turkey) have nothing.

**Why I did not add images to those 7:** the obvious source is the per-country CLP card (`og-images/clp-<cc>.png`, 1200×630), but looking at them showed that **all 12 live CLP cards print a literal "&amp;"** in the EN line ("Invest &amp; reside in Cyprus"). Cause: `build-clp-og-images.mjs` reads the tagline with cheerio `decodeEntities:false`, then `esc()` encodes it a second time. **Fixed** on `claude/serene-fermat-4qsjhn` (decode before escaping; verified by rebuilding the Cyprus card locally: the line now reads "Invest & reside in Cyprus"). The cards rebuild on the first `sync-notion-clp` run after merge.

Two card defects the fix does not cover, so the brochures still should not borrow these cards yet:
- **Cyprus:** the two Limassol panels render empty (the hero image does not load; the live card has the same gap).
- **UK and Panama:** the country name / subline is clipped at the right edge ("Vương Quốc A…"); Panama also shows only 2 of 3 panels.

**Needs Ray:** merge the generator fix (PR below). After the next CLP sync, the Cyprus/UK/Panama layout issues are the only ones left; once fixed, the 7 brochures can take their country card as og:image in one commit.

**Indexation check:** nothing new shipped in the last 14 days; the 27 keyword targets were checked 12-15 (26 OK, Malta CLP 301).

**Next:** add og:image + twitter tags to the 7 brochures once the cards are clean (Greece / UAE / Turkey cards are already fine after the fix).

## 2026-12-15 — Execution tick: weekly snapshot re-run (the 12-14 cron never fired); still 0/47, Search Console sees only 91 queries

**De-dup first:** no SEO commit, goal-log entry or SEO task edit today before this run. The 12-11, 12-13 and 12-14 logs are in PDP PRs #494, #495 and #496, all still open, so they are not on main.

**Snapshot:** the weekly `goal-review.yml` cron (Mon 09:00 UTC) did not run on 12-14. GitHub dropped it: no run is listed. I dispatched it by hand at 06:06 UTC and it passed. `seo/rank-snapshots/2026-12-15.json` covers 11-17 → 12-14. Result: 0/47 in top-3, unchanged. `định cư malaysia` is still the only ranked keyword (22.5). **Nothing to defend.**

**What the data says:** across both properties, Search Console returned only **91 distinct queries** for the 28 days (42 in the window before). That is a discovery problem, not a ranking problem: 46 of 47 tracked keywords have zero impressions. It fits the frozen blog sitemap (#1535, P0): 45 VI articles published since 15/10 are in no sitemap, and the file still lists 153 URLs today (checked 12-15).

**Queue:** no self-serve item. Every open task is waiting on Ray (same list as 12-13/12-14). Brochures PRs #467 and #470 are still open. I did not draft filler.

**Indexation check:** 27 keyword target URLs fetched live. 26 return 200, are indexable and have one `<h1>`. The Malta CLP still 301s (#1524). Nothing new shipped in the last 14 days.

**Needs Ray:** (1) the Rank Math sitemap re-save on the blog (or a go for the `.github/triggers/blog-sitemap-fix.txt` toggle), (2) merge Brochures #467 + #470 and PDP #494–#496.

**Next:** once the sitemap lists ~200 URLs, check Search Console discovery the following week. Expanding `goal-keywords.json` from untracked queries needs PDP PR #489 merged (it saves the query list in the snapshot).

## 2026-12-15 — Goal review

- **Tracked**: 47  ·  🥇 top-3: **0** (+0)  ·  🎯 striking: 0  ·  📄 page-2: 0  ·  🕳️ deep: 1  ·  ∅ not-ranking: 46
- **Avg position** (ranked set): 22.5 (0 vs last review)
- **Gainers**: —
- **Regressions**: —
- **Content gaps** (no page yet): hộ chiếu thứ hai, thị thực vàng, golden visa là gì, eb-5, thẻ xanh mỹ, đầu tư định cư mỹ, đầu tư định cư canada
- **Quick wins** (striking 4–10, one push to top-3): —
## 2026-12-15 — Goal review

- **Tracked**: 47  ·  🥇 top-3: **0** (+0)  ·  🎯 striking: 0  ·  📄 page-2: 0  ·  🕳️ deep: 1  ·  ∅ not-ranking: 46
- **Avg position** (ranked set): 22.5 (0 vs last review)
- **Gainers**: —
- **Regressions**: —
- **Content gaps** (no page yet): hộ chiếu thứ hai, thị thực vàng, golden visa là gì, eb-5, thẻ xanh mỹ, đầu tư định cư mỹ, đầu tư định cư canada
- **Quick wins** (striking 4–10, one push to top-3): —
## 2026-12-14 — Execution tick: blog sitemap still frozen at 15/10; 45 new VI articles are in no sitemap (#1535 raised to P0)

**De-dup first:** no SEO commit, goal-log entry or SEO task edit today before this run. The 12-11 and 12-13 logs are in PDP PRs #494 and #495, both still open. Rank data is still the 12-07 snapshot (0/47 in top-3, `định cư malaysia` at 22.5). The 12-14 snapshot runs at 09:00 UTC (`goal-review.yml`), after this tick, so I did not re-measure. **Nothing to defend.**

**Queue:** I found no self-serve item. Every open P0/P1 task is waiting on Ray: a merge (Brochures #467, #470), a live-article paste (#1564, #1565, #1563, #1562), a WP admin change (#1524, #1537, #1538, #1539), or a scope decision (#1542 vs #1518, #1540 Nauru, US/Canada). So I ran an indexation audit instead of manufacturing a draft.

**Finding (escalated, SEO #1535 → P0):** the blog's `/post-sitemap.xml` is still the 15/10 file: 153 URLs, newest lastmod 2026-10-15T06:34. A cache-busting query gives the same file, and LiteSpeed serves it `no-cache`, so the stale copy is Rank Math's own sitemap cache. WP REST lists 50 posts published since 15/10. **45 of them are in no sitemap** (I checked the post, page, category, khu-vuc, nhan-tam-trang and en sitemaps). On 11-13 the gap was 22, and it grows by one a day. The missing posts I sampled return 200, are index/follow and self-canonical, so Google can only find them through internal links (see #1544: few posts link to each other). The 153 listed URLs use the current `/<category>/<slug>/` permalinks and return 200. The file is stale, not wrong. `en-sitemap.xml` (our snippet) is current to 12-14.

**Fix (Ray's call, about 10 seconds):** WP admin on the blog > Rank Math > Sitemap Settings > Save Changes. Or say go and I append a line to `.github/triggers/blog-sitemap-fix.txt` on the nac-marketing-omnichannel default branch, which toggles the sitemap module off and on. Either way, `/post-sitemap.xml` should then list about 200 URLs. If it freezes again, the Worker's REST publish isn't invalidating the cache, and the publisher needs a post-publish flush.

**Indexation check:** 27 keyword target URLs fetched live. 26 return 200, are indexable and have one `<h1>`. The Malta CLP still 301s (#1524). Nothing else went live in the last 14 days.

**Needs Ray:** the sitemap save above (highest leverage today), then the merges and pastes listed on 12-13.

**Next:** read the 12-14 snapshot. Defend anything new in the top 10, and log the weekly review.

## 2026-12-13 — Execution tick: NAC Residence Index head tags (#1182, #1560) re-shipped as Brochures PR #470

**De-dup first:** no SEO commit, goal-log entry or SEO task edit today before this run. The 12-11 tick's log is in PDP PR #494 (open). The 12-12 run left no goal-log entry; per its agent report, it kept `đầu tư định cư giá rẻ` mapped to the cost article and filed #1565 (Panama threshold). Rank data is still the 12-07 snapshot (0/47 in top-3, `định cư malaysia` at 22.5). The next snapshot is due 12-14. I did not re-measure. **Nothing to defend.**

**Checked, still open:** the cost article was not re-pushed. It still shows the old EB-5 fees (I-526E 3.675, I-829 3.750; #1564) and the flat Panama 500k (#1565), and it is still dated 10-09. Brochures PR #467 (6 keyword-first titles) is still open, and the live Malaysia/NZ titles are the old ones.

**Shipped (pending merge): NAC-Program-Brochures PR #470.** This is the one auto-applicable task left. The live `/nac-residence-index/` had no meta description, canonical or og/twitter tags, and its title said 2025. A 12-07 run drafted the text tags (commit `4dec1385`), but that commit never got a PR, so Ray never saw it. #470 replaces it:
- **Title:** "Chỉ Số Chương Trình Định Cư NAC — So Sánh 21 Chương Trình Đầu Tư" (64 chars). I dropped the year rather than changing it, because the page's data is still stamped 2025.
- **Description:** 156 chars, using only facts already on the page (21 programmes, 12 criteria).
- Self-canonical, plus og/twitter tags (summary card). og:image is the OTG passport icon that the Property Hub already uses (returns 200).
- Head-only change, no new backslashes.

The squash-merge was blocked by the session's permission check. **Undo:** close the PR.

**Side finding:** `/og/nac-brochures-overview-2026.jpg` (og:image of `/brochures/`) and `/og/thailand-ltr-visa-2026.jpg` both return 404, so 2 pages share with no preview image. #1558 already covers this.

**Indexation check:** 27 keyword target URLs fetched live. 26 return 200, are indexable and have one `<h1>`. The Malta CLP still 301s (#1524). Nothing new went live in the last 14 days apart from the 12-08 MM2H fix, which is still live.

**Needs Ray:** merge Brochures PR #470 and PR #467, plus PDP PR #494 (12-11 log). Paste the cost-article fixes (#1564 EB-5 fees, #1565 Panama). Everything else listed on 12-08 → 12-11 is unchanged.

**Next:** 12-14 rank snapshot → defend anything new in the top 10 and expand `goal-keywords.json` from untracked GSC queries.

## 2026-12-11 — Execution tick: on-page audit of all keyword targets; 6 brochure titles rewritten keyword-first (Brochures PR #467, awaiting merge)

**De-dup first:** no SEO commit, goal-log entry or SEO task today before this run. Rank data is still the 12-07 snapshot (0/47 in top-3, `định cư malaysia` at 22.5). I did not re-measure. **Nothing to defend.**

**Audit (the item queued on 12-10):** fetched all 40 mapped target URLs live and checked whether the exact keyword is in title / meta description / H1. Result: the 12 CLPs carry their main keyword in all three (Malaysia included); the Malta CLP still 301s (#1524). The misses were already filed except one group: the homepage H1 (#1532), the Hub's 6 mapped keywords (#1557, #1542 for `đầu tư định cư châu âu`), the Portugal post (#1555). The new group: 6 brochures whose meta descriptions open with the keyword (PR #430, 11-17) but whose `<title>` did not, and 5 of them were already flagged "title too long".

**Shipped (pending merge): NAC-Program-Brochures PR #467** — titles rewritten keyword-first, 54–61 chars, Title Case with lowercase "và" (VI bank R15):
- Malaysia → "MM2H Là Gì? Malaysia My Second Home 2026" (`mm2h là gì`)
- New Zealand → "Đầu Tư Định Cư New Zealand: Golden Visa 2026" (was 97 chars; `setLang` VI title synced)
- Montenegro → "Định Cư Montenegro Qua Bất Động Sản (RBI)"
- St Kitts → "Quốc Tịch St Kitts và Nevis Qua Đầu Tư (CBI)"
- Antigua → "Quốc Tịch Antigua & Barbuda Qua Đầu Tư (CBI)"
- Italy → "Định Cư Ý Qua Visa Đầu Tư — Cư Trú EU"
All end "| NAC Consulting". No programme figures added. Parity 15/15 on all 6. The squash-merge was blocked by the session's permission check, so the PR is open for Ray; merge → wp-sync → live in ~30 s. SEO Tasks #1290 #1293 #1295 #1307 #1310 carry the PR link (flip to Applied once live). **Undo:** close the PR.

**Indexation check:** 39 of 40 target URLs return 200, indexable, one `<h1>`; Malta CLP still 301s (#1524). Nothing new shipped live in the last 14 days besides the 12-08 MM2H fix, which is still live.

**Needs Ray:** merge PR #467. Everything listed on 12-08 → 12-10 is unchanged (EB-5 fee fix #1564, SUV notice, US/Canada keyword call, #1524 …).

**Next:** after #467 is live, confirm the 6 titles and flip the tasks. Then the remaining title misses that are word-order only (`golden visa new zealand`, `friendly nations visa panama`) stay as they are; next real item is `đầu tư định cư giá rẻ` (mapped to the cost article, appears nowhere on it) — decide whether to remap or drop.

## 2026-12-10 — Execution tick: no EB-5 page exists (12-09 note corrected); live cost article quotes EB-5 fees that changed on 30/11

**De-dup first:** no SEO commit, goal-log entry or SEO task today before this run. Rank data is still the 12-07 snapshot (0/47 in top-3, `định cư malaysia` at 22.5). I did not re-measure. **Nothing to defend.**

**Correction to 12-09:** "an EB-5 article is already live" was wrong. The 09-12 bilingual draft (SEO-1516) no longer exists: Notion returns object_not_found, no Site CMS row has EB-5 / Thẻ xanh / định cư Mỹ in its title, the campaign file is not on the default branch, and its proposed URL returns 404. WP search finds no EB-5 post. So the US cluster (`eb-5`, `thẻ xanh mỹ`, `đầu tư định cư mỹ`) has no page and no draft. I did not re-draft: the draft was removed and its Canada sibling was Not Approved, which reads as "no US/Canada explainers". SEO-1516 notes updated with this.

**Found while scoping (filed 🚀 SEO Tasks P1, New):** USCIS raised the EB-5 fees on 30/11/2026. Final rule 91 FR 61940 (8 CFR 106.2(d), read from the govinfo PDF): I-526E $7,850 (includes the $75 technology fee), Integrity Fund $1,100, I-829 $5,000. The investment amounts ($800k TEA / $1.05M) are unchanged. The live article *Đầu tư định cư cần bao nhiêu tiền? Bảng chi phí các chương trình 2026* still shows I-526E $3,675 + $1,000 and I-829 $3,750 in both the VI and EN tables. The task includes exact VI + EN replacement strings. I did not edit it, because it is a live article. Task: https://app.notion.com/p/43248ec25e868116b089ff154d6b79fa

**Indexation check:** 27 keyword target URLs fetched live. 26 return 200, are indexable and have one `<h1>`. The Malta CLP still 301s (#1524).

**Needs Ray:**
1. Paste the EB-5 fee fix into the cost article (2 table cells).
2. US + Canada keywords: re-draft a US pillar (with the new fees) and re-open the Canada explainer, or drop the 4 keywords from `goal-keywords.json`. Until you decide, they stay as gaps and future ticks skip them.

Everything listed as blocked on 12-08 / 12-09 is unchanged.

**Next:** with the US/Canada gaps parked, every content gap is drafted or waiting on Ray. Next run: an on-page audit of the 26 live targets (title / meta / H1 contain the keyword), starting with the Malaysia CLP, since `định cư malaysia` is the only keyword ranking.

## 2026-12-09 — Execution tick: the Canada gap is already written (and archived); 2 live posts still sell a closed Canada visa

**De-dup first:** no SEO commit, goal-log entry or SEO task today before this run. Rank data is still the 12-07 snapshot (0/47 in top-3, only `định cư malaysia` ranked at 22.5). I did not re-measure. **Nothing to defend.**

**12-08 follow-up confirmed:** the MM2H fix is live. `country/my.html` on main and the live WP Malaysia CLP both say "MM2H 5–20 năm" / "5–20-year". "10 năm" no longer appears.

**Scoped `đầu tư định cư canada` (P2, queued 12-08). I did not draft anything, because the article already exists:** *Đầu tư định cư Canada 2026: Start-up Visa, PNP và sự thật về chương trình đầu tư liên bang* (Site CMS, 4,824 words, VI + EN). Its status is **Archived / Not Approved**, and it still has open `[VERIFY]` items. A second draft would duplicate an article Ray already turned down, so the keyword needs his decision (see below).

**Found while scoping (filed 🚀 SEO Tasks P1, New):** IRCC's Start-up Visa page (read 12-09, page dated 2026-07-21) marks the programme **Paused**: "closed to all other applications". The only files still processed are those with a valid 2025 commitment certificate, submitted by 30 June 2026. Two live NAC Times posts still present SUV as a 2026 route anyone can use, with no closure notice:
- *New Zealand Active Investor Plus vs Canada Start-Up Visa 2026* (last updated 10-09). It lists CAD 75k–200k, 10% ownership and 12–30 months processing.
- *Bất Động Sản Toronto & Vancouver 2026 … Cho Nhà Đầu Tư Start-Up Visa*.

The task includes a dated VI + EN notice ready to paste. I did not edit either post: they are live articles, and a re-push needs the cockpit. Task: https://app.notion.com/p/43148ec25e868179970ce46bdb5fff17

**Indexation check:** I fetched the 27 keyword target URLs live. 26 return 200, are indexable and have one `<h1>`. The Malta CLP still 301s (#1524).

**Needs Ray:**
1. Fix or unpublish the 2 SUV posts.
2. For `đầu tư định cư canada`: either approve the archived explainer once its `[VERIFY]` items are cleared and make it the target, or drop the keyword, since NAC does not advise on Canada.

Everything listed as blocked on 12-08 is unchanged.

**Next:** the open US gaps (`eb-5`, `thẻ xanh mỹ`, `đầu tư định cư mỹ`). An EB-5 article is already live (linked from the Canada draft), so next run: check whether it can be mapped as the target before anything is drafted.

## 2026-12-08 — Execution tick: first ranking keyword found; false MM2H claim fixed on the Malaysia country page

**De-dup first:** no execution tick since 11-27, and no SEO commit, goal-log entry or SEO task today before this run. Rank data is the 12-07 snapshot (window 11-09 → 12-06): 0/47 in top-3. I did not re-measure. **Nothing to defend.**

**New signal:** `định cư malaysia` is the first tracked keyword with any position: 22.5 (2 impressions). Google ranks a blog case study (*Gia đình doanh nhân Hà Nội và 8 tháng chinh phục MM2H*), not the keyword's target, the Malaysia CLP. The CLP itself is in good shape: 200, indexable, one H1, the phrase in title, meta and H1.

**Shipped:**
- **Fixed a false fact on the Malaysia CLP (the keyword's target page).** The H1 and the first hero chip said "định cư MM2H 10 năm" / "10-year MM2H residency". The official site (mm2h.gov.my, category pages, read 12-08) gives a 5-year pass for Silver, 15 for Gold and 20 for Platinum. 10 years is how long the property cannot be sold, and the pass length only for the Forest City SEZ, which none of the 6 KL listings are in. NAC's own MM2H brochure already says "5–20 năm". I edited the source, the Malaysia row's page body in 🌍 Country Listings: tagline "định cư MM2H 5–20 năm" / "MM2H residency of 5–20 years", chip "🛂 MM2H 5–20 năm | 🛂 MM2H 5–20-year visa". The CLP sync carries it to `country/my.html` and WP. No other page repeats the claim (checked all 6 Malaysia PDPs and the brochure). **Undo:** put "10 năm" / "10-year" back in that Notion page.
- **Filed SEO task (P1, Internal Links):** the case study has no link to the CLP, the MM2H brochure or any KL listing. Its only Malaysia link goes to mm2h.gov.my. The proposed fix adds 2 contextual links in the Site CMS article. I did not edit it, because that changes a live article and a re-push needs cockpit access. https://app.notion.com/p/43048ec25e868166b813e7e6e54bf8a9

**Indexation check:** 27 keyword target URLs fetched live. 26 return 200, are indexable and have one `<h1>`. The Malta CLP still 301s to the Malaysia CLP (#1524).

**Still blocked on Ray (unchanged):** #1524, #1535, #1521, #1537–#1542, #1544–#1547, #1536, cockpit access for blog re-pushes (#1534, #1461, #1527), EB-5 `[VERIFY]` items, review of the 2 explainer drafts (11-26 golden visa, 11-27 second passport) and the canonical choice for `hộ chiếu thứ hai`, and the 10 under-threshold "(Golden Visa)" listing names.

**Next:** confirm the CLP sync shipped the MM2H fix live. Then scope `đầu tư định cư canada` (check what exists first).

## 2026-12-07 — Goal review

- **Tracked**: 47  ·  🥇 top-3: **0** (+0)  ·  🎯 striking: 0  ·  📄 page-2: 0  ·  🕳️ deep: 1  ·  ∅ not-ranking: 46
- **Avg position** (ranked set): 22.5
- **Gainers**: —
- **Regressions**: —
- **Content gaps** (no page yet): hộ chiếu thứ hai, thị thực vàng, golden visa là gì, eb-5, thẻ xanh mỹ, đầu tư định cư mỹ, đầu tư định cư canada
- **Quick wins** (striking 4–10, one push to top-3): —
## 2026-12-03 — Execution tick: Canada gap scoped → keyword on hold; 4 live Canada articles still sell a closed visa (#1556)

**De-dup first:** there were no SEO commits, goal-log entries or Goal Reviews rows today before this run. Rank data is the 11-30 snapshot: 0/47 in top-3. I did not re-measure. **Nothing to defend.**

**Scoped `đầu tư định cư canada` (the item queued on 11-27).** It is not a "no page" gap. The blog has 6 Canada articles, and Ray rejected the Canada pillar in September (SEO-1520, Not Approved / Archived). The bigger finding is that IRCC stopped taking new Start-Up Visa applications at 23:59 on 31/12/2025, and the Self-Employed route is paused ([IRCC notice, 19/12/2025](https://www.canada.ca/en/immigration-refugees-citizenship/news/notices/immigration-measures-entrepreneurs.html)). Canada has no open investment route to anchor a page, so I did not draft one.
- **Keyword on hold:** `goal-keywords.json` gives it a `hold` reason, and `goal-review.mjs` now leaves held keywords out of "Content gaps" and lists them on an "On hold" line. They are still measured, and the hold can be lifted when IRCC launches its entrepreneur pilot.
- **Fact problem (hard rule #12), filed as 🚀 SEO Task #1556 (P1, needs Ray):** 4 live, indexed articles dated 03/05/2026 present the visa as an open 2026 route and never mention the closure: the SUV overview, the NZ AIP vs SUV comparison, the Toronto/Vancouver infographic and the case study. The task carries a dated VI+EN notice ready to paste in Notion. I did not edit any live post: editing in Notion re-publishes the post, so it is Ray's call. A 5th Site CMS row marked Posted ("So sánh các chương trình định cư Canada") returns 404.

**Small fix:** a typo in the unpublished golden-visa explainer draft ("nứa" → "nữa").

**Indexation check:** all 27 keyword target URLs fetched live. 26 return 200, are indexable and have one `<h1>`. The Malta CLP still 301s (#1524). Both explainer drafts (golden visa 11-26, second passport 11-27) are still Idea / Waiting to Review, so neither keyword has a `target_url` yet.

**Still blocked on Ray:** #1556 (new), the 7 stacked open PRs (PDP #484 → #489 + this one; Brochures #448 → #456), review of the 2 explainer drafts, #1524 Malta redirect, the consolidation 301s + CPT noindex, and the EB-5 `[VERIFY]` items.

**Next:** the only content gaps left are US (`eb-5`, `thẻ xanh mỹ`, `đầu tư định cư mỹ`), and they wait on the EB-5 verification. Next run: expand `goal-keywords.json` from the discovery queries once the 12-07 snapshot lands. Until then, run an on-page audit of the PDP targets.

## 2026-12-02 — Execution tick: the weekly rank job now saves real untracked VN queries (discovery)

**De-dup first:** there were no SEO commits, goal-log entries or Goal Reviews rows today before this run. Rank data is the 11-30 snapshot (GSC 11-02 → 11-29): 0/47 in top-3, 47 with no exact-query impressions. I did not re-measure. **Nothing to defend.**

**Why this item:** the 12-01 plan was "expand `goal-keywords.json` from real VN query data". I couldn't do that, because the data isn't saved anywhere. `goal-review.mjs` pulls up to 25k query × page rows from GSC but writes only the 47 tracked keywords to the snapshot, and this session has no GSC credentials. Guessing new keywords would be filler, so I fixed the job instead.

**Shipped (this PR):** `scripts/goal-review.mjs` now adds a `discovery` block to each snapshot:
- GSC query total, plus the untracked queries that have impressions (top 150).
- Each query has its best position, impressions, clicks and ranking page, plus a `topical` flag (immigration-investment wording: định cư / quốc tịch / visa / golden / eb-5 …). Topical queries sort first.
- The weekly goal-log entry gets a **Discovery** line with the top 8 on-topic queries.
- Measurement only: no Notion or keyword-file writes. I tested it offline on a fake GSC map and ran `node --check`. **Undo:** revert the PR.
- First real data: the Monday 12-07 09:00 UTC cron, or sooner by pushing `.github/triggers/goal-review.json`. The next tick then promotes the real on-topic queries into `goal-keywords.json`, one canonical URL each.

**Indexation check:** I fetched all 27 keyword target URLs live. 26 return 200. The Malta CLP still 301s (#1524). Nothing new went live.

**Still blocked on Ray (unchanged):** the 11-28 list, plus merging PDP #484 → #485 → #486 → #488 and Brochures #448 → #450 → #456, and reviewing the 2 explainer drafts.

**Next:** after the 12-07 snapshot, expand the keyword set from `discovery`. Until then: the 9 brochures still need a real og:image (from each brochure's own hero image, not Unsplash).

## 2026-12-01 — Execution tick: og/twitter tags match the keyword titles on 6 brochures (Brochures PR #456)

**De-dup first:** there were no SEO commits, goal-log entries or Goal Reviews rows today before this run. Rank data is the 11-30 snapshot (GSC 11-02 → 11-29): 0/47 in top-3, 47 with no exact-query impressions. I did not re-measure. **Nothing to defend.**

**Why this item:** the 11-30 plan (audit og/twitter on the 6 brochures retitled in #448).

**Shipped (Brochures PR #456, open, stacked on #450 → #448):**
- **New Zealand:** og/twitter title + description and the JSON-LD `headline` were English and off-keyword ("New Zealand Golden Visa 2026 — Active Investor Plus Visa | NZD $5M Residency Guide"). They now mirror the VI keyword title and meta. I dropped "passport ranked #6, citizenship in 5 years" from the JSON-LD description (unverifiable absolutes, hard rule #12).
- **Antigua, Italy, Malaysia, St Kitts, Montenegro had no og/twitter tags at all.** I added og:type/site_name/locale/url/title/description and a twitter `summary` card, reusing each page's own title, meta and canonical. No new copy.
- No og:image added: there is no real cover image yet. NZ still points at an Unsplash photo.
- Parity 15/15 on all 6. **Undo:** revert the PR.

**Indexation check:** I fetched all 27 keyword target URLs live. 26 return 200. The Malta CLP still 301s (#1524). Nothing new went live: PDP #484/#485/#486 and Brochures #448/#450 are still open, and the 2 explainers are still drafts.

**Still blocked on Ray (unchanged):** the 11-28 list, plus merging PDP #484 → #485 → #486 → this, and Brochures #448 → #450 → #456.

**Next:** the on-page queue is empty until Ray merges or decides. Next run: expand `goal-keywords.json` from real VN query data (the snapshot's `contains` matches show where the site does get impressions), or give the 9 brochures a real og:image.

## 2026-11-30 — Execution tick: 5 long brochure meta descriptions trimmed to ≤160 chars (Brochures PR #450)

**De-dup first:** there were no SEO commits, goal-log entries or Goal Reviews rows today before this run. Rank data is the 11-23 snapshot: 0/47 in top-3, 47 not ranking. I did not re-measure. **Nothing to defend.**

**Why this item:** the 11-29 plan. The Cyprus keyword and the 3 CLP copy items are still waiting on Ray.

**Shipped (Brochures PR #450, open, stacked on #448):** these 5 meta descriptions now start with the tracked keyword:
- Thailand: 310 → 158 chars
- Malta: 266 → 159
- New Zealand: 259 → 158
- St Kitts: 181 → 150
- Montenegro: 171 → 154

They use the same facts as before. I dropped two claims: Malta's "duy nhất" absolute and Montenegro's "ứng viên EU 2028" forecast (hard rule #12). The claims scanner finds 0 absolutes in the new text, and parity is 15/15. **Undo:** revert the PR.

**Indexation check:** I fetched all 27 keyword target URLs live. 26 return 200. The Malta CLP still 301s (#1524). Nothing new went live since 11-28: PRs #484, #485, #448 and #450 are open, and the 2 explainers are still drafts.

**Still blocked on Ray (unchanged):** the 11-28 list, plus merging PDP #484/#485 and Brochures #448 → #450, in that order.

**Next:** the on-page queue is close to empty until Ray merges or decides. Next run: expand `goal-keywords.json` with real VN query data from GSC, or audit the og/twitter titles on the 6 retitled brochures so they match the #448 titles.

## 2026-11-30 — Goal review

- **Tracked**: 47  ·  🥇 top-3: **0** (+0)  ·  🎯 striking: 0  ·  📄 page-2: 0  ·  🕳️ deep: 0  ·  ∅ not-ranking: 47
- **Avg position** (ranked set): —
- **Gainers**: —
- **Regressions**: —
- **Content gaps** (no page yet): hộ chiếu thứ hai, thị thực vàng, golden visa là gì, eb-5, thẻ xanh mỹ, đầu tư định cư mỹ, đầu tư định cư canada
- **Quick wins** (striking 4–10, one push to top-3): —
## 2026-11-29 — Execution tick: on-page audit of the 10 brochure targets; 6 brochure titles now carry their keyword (Brochures PR #448)

**De-dup first:** there were no SEO commits, goal-log entries or Goal Reviews rows today before this run. Rank data is the 11-23 snapshot: 0/47 in top-3, 47 not ranking. I did not re-measure. **Nothing to defend.**

**Why this item:** the 11-28 plan. The Cyprus/Singapore/UK/Greece copy calls are still waiting on Ray, so I ran the brochure audit.

**Audit (live fetch of the 10 brochure keyword targets; title, meta, H1, canonical, robots, exact phrase):** all 10 return 200, are indexable and have one `<h1>`; the 9 brochures are self-canonical (the `/brochures/` index served the WAF challenge to the audit, so I checked its title from source: it carries the phrase). The exact phrase was missing from the title on 6:
- `quốc tịch antigua`, `định cư ý`, `mm2h là gì` (P1), `golden visa new zealand` + `đầu tư định cư new zealand`, `quốc tịch st kitts và nevis`, `định cư montenegro`.
- Malta (`malta mprp`) and Thailand (`thái lan ltr visa`) already had it.

**Shipped (Brochures PR #448, open):** the 6 titles now lead with the keyword, 54–65 chars (e.g. `MM2H Là Gì? Malaysia My Second Home — Cư Trú Dài Hạn | NAC`; `Golden Visa New Zealand — Đầu Tư Định Cư New Zealand 2026 | NAC`). The NZ `setLang` VI title was updated too. Parity check is 15/15 on all 6. Titles are hand-set in the HTML; no tool rewrites them. **Merge was denied for this session**, so it needs Ray. Merging to `main` fires `wp-sync`. **Undo:** revert the PR.

**Also found, not changed:** 5 brochure meta descriptions run past ~160 chars and get cut in the SERP: Thailand 310, Malta 266, New Zealand 259, St Kitts 181, Montenegro 171. The keyword sits in the first 100 chars on all 5, so this is low priority.

**Indexation check:** nothing new went live since 11-28 (PR #484 is still open; the 2 explainers are drafts).

**Still blocked on Ray (unchanged):** the 11-28 list, plus merging PDP PR #484 and Brochures PR #448.

**Next:** if Ray agrees, the Cyprus keyword and the 3 CLP copy items. Otherwise, trim the 5 long brochure meta descriptions (keyword first, ≤160 chars).

## 2026-11-28 — Execution tick: on-page audit of the 12 country-page targets; Greece title now carries "golden visa hy lạp"

**De-dup first:** there were no SEO commits, goal-log entries or Goal Reviews rows today before this run. Rank data is the 11-23 snapshot: 0/47 in top-3, 47 not ranking. I did not re-measure. **Nothing to defend.**

**Why this item:** the 11-27 plan was `đầu tư định cư canada` or a CLP on-page audit. NAC has no Canada (or US) programme, brochure or listing to anchor an article to, so I skipped the Canada gap and ran the audit.

**Audit (live fetch of all 12 CLP targets; title, meta, H1, H2, canonical, robots, exact-phrase presence):** 11 return 200, are indexable, self-canonical and have one `<h1>`. The Malta CLP still 301s to Malaysia (#1524). Every tracked keyword is in its page title except two:
- `golden visa hy lạp` (P1) appeared only in the meta description. It was in no title, H1 or body text.
- `quốc tịch síp` (P2) is in the title but not in the H1 or meta. See "needs Ray" below.

**Shipped (this PR):** Greece CLP title `Định cư Hy Lạp: Golden Visa & Bất động sản Hy Lạp | NAC` → `Golden Visa Hy Lạp & Định cư Hy Lạp qua Bất động sản | NAC` (57 chars). Both P1 phrases now appear exactly. The change is in `CLP_SEO` in `scripts/sync-notion-clp.mjs`, so the next sync keeps it. I also patched `country/gr.html` (title, og/twitter title, JSON-LD name) so it goes live without waiting for a sync. **Undo:** revert the PR.

**Needs Ray (found in the audit, not changed, because each one is live copy or a keyword call):**
1. **Cyprus title says "Quốc tịch Síp".** Cyprus closed citizenship by investment in 2020. A title that pairs property with citizenship over-promises (hard rule #12). Options: drop `quốc tịch síp` as a keyword, or retitle with "Thường trú Síp". I lean towards retiring the keyword.
2. **Singapore H1 + chip:** "hộ chiếu hạng AAA thông qua Global Investor Programme". The GIP grants permanent residence, not a passport, and it is not a property route. The page also shows "Không dự án" (0 live listings), so it is a thin page holding a tracked keyword.
3. **UK atlas H2, VI, is cut off:** "Bất Động Sản vàng tại" (EN: "One city. Five listings. One complete Zone 1."). This is the Country DB `Atlas Title` field.
4. **Greece H1:** "định cư EU từ €250K". The headline thresholds are €800k (Attica) and €400k elsewhere; €250k applies only to conversion or restoration projects. This is the same issue as the 11-26 listing-name finding.

**Indexation check:** the Greece CLP is live (200, indexable). The 11-26 and 11-27 explainers are still drafts, so there is nothing new to index-check.

**Still blocked on Ray (unchanged):** #1537, #1538, #1539, #1524, #1535, #1521, the 5 orphan PDPs, #1540–#1542, #1544–#1547, #1536, cockpit access for blog re-pushes (#1534, #1461, #1527), the EB-5 `[VERIFY]` items, the 11-25 meta fix merge + Portugal title, the 10 under-threshold "(Golden Visa)" listing names, and review of the 2 explainer drafts.

**Next:** if Ray agrees, retire `quốc tịch síp` and fix the 3 CLP copy items in the Country DB. Otherwise, run an on-page audit of the 10 brochure targets.

## 2026-11-27 — Execution tick: "hộ chiếu thứ hai" explainer drafted into Site CMS

**De-dup first:** there were no SEO commits, goal-log entries or Goal Reviews rows today before this run. Rank data is the 11-23 snapshot: 0/47 in top-3, 47 not ranking. I did not re-measure. **Nothing to defend.**

**Shipped (a draft, not published):** the item queued on 11-26. `hộ chiếu thứ hai` (P1, head) had no page. WP search and the Site CMS have only country-specific CBI pieces (Turkey, Antigua, Grenada, Malta, Vanuatu, Nauru), no "what is a second passport" explainer. The keyword's `surface` is `hub`, but the Property Hub SPA is a listing catalogue with no editorial section, so I wrote it as a blog explainer, the CBI sibling of the 11-26 golden-visa (RBI) piece.
- **Article:** *Hộ Chiếu Thứ Hai Là Gì? Quốc Tịch Qua Đầu Tư Hoạt Động Thế Nào Năm 2026* / *What Is a Second Passport? How Citizenship by Investment Works in 2026*.
  - Type Chương Trình Overview, VI 2,334 / EN 1,844 words, passes the `file-articles.mjs` dry-run gate.
  - H2s follow what buyers search: what it is vs. a golden visa, whether a Vietnamese citizen keeps Vietnamese nationality, cost in 2026, whether a passport can lose value (Vanuatu), how NAC judges the property, who it suits, FAQ.
  - Anchors 2 Istanbul listings that clear the US$400k threshold: Sefaköy Residence (exactly at it, so the copy flags the valuation-report risk) and W Suite Istanbul. Numbers from the live hub feed. Links to the Turkey CLP, the cost article, the Grenada article and the St Kitts + Antigua brochures.
  - Notion: https://app.notion.com/p/42548ec25e86812db51dc5013871b887 (Idea / Waiting to Review). Campaign record: `nac-marketing-omnichannel/campaigns/2026-11-second-passport-explainer/` (commit `f1184db`, branch `claude/blissful-noether-df929e`).
- **Facts were checked against primary sources** (hard rule #12): St Kitts CIU (SISC US$250k), Antigua CIU (NDF US$230k), Invest in Türkiye + Your Key Türkiye (US$400k, 3-year annotation), EUR-Lex C-181/23 (Malta), Council of the EU (Vanuatu), and the Vietnamese Nationality Law 2008 (Art. 4, Art. 26) + Law 79/2025/QH15. I could not reach Grenada's CBI site, so the article quotes no Grenada figure. The claims scanner flagged 3 absolutes: 1 is true, 2 overclaims were softened.
- **Undo:** archive the Notion row.

**Needs Ray:** confirm the blog explainer, not a hub section, as the one canonical for `hộ chiếu thứ hai`. If yes, I set `target_url` (and `surface: blog`) once it is live.

**Doc fix (this PR):** the Antigua line in `redirects-residences-citizenships.txt` and the consolidation plan pointed at `/brochures/chuong-trinh-antigua-barbuda-cbi/`, which now 301s (slug renamed). The live redirect is already correct (`/citizenships/antigua-barbuda-citizenship/` → `…-cbi-dau-tu-quoc-tich/`, one hop). I updated the doc so nobody re-pastes the old target and creates a chain. Every other destination in both redirect files returns 200.

**Indexation check:** I fetched all 27 keyword target URLs live. 26 return 200, are indexable and have one `<h1>`. The Malta CLP still 301s (#1524).

**Still blocked on Ray (unchanged):** #1537, #1538, #1539, #1524, #1535, #1521 (last 2 redirects + CPT noindex), the 5 orphan PDPs, #1540–#1542, #1544–#1547, #1536, cockpit access for blog re-pushes (#1534, #1461, #1527), the EB-5 `[VERIFY]` items, the 11-25 meta-description fix merge (`7e3d813`) + Portugal title (P1), the 10 under-threshold "(Golden Visa)" listing names (11-26), and review of the 2 explainer drafts (11-26, 11-27).

**Next:** the remaining content gaps are all US/Canada (`eb-5`, `thẻ xanh mỹ`, `đầu tư định cư mỹ`, `đầu tư định cư canada`). The EB-5 work is waiting on its `[VERIFY]` items, so next run: scope `đầu tư định cư canada` (check what exists first) or, if nothing is unblocked, run an on-page audit of the CLP keyword targets.

## 2026-11-26 — Execution tick: "thị thực vàng / golden visa là gì" explainer drafted into Site CMS

**De-dup first:** there were no SEO commits, goal-log entries or Goal Reviews rows today before this run. Rank data is the 11-23 snapshot: 0/47 in top-3, 47 not ranking. I did not re-measure. **Nothing to defend.**

**Shipped (a draft, not published):** I wrote the content gap queued on 11-25 as a full bilingual article. Before writing I checked the Site CMS: 16 golden-visa rows exist, all country-specific, and none is a "what is it" explainer.
- **Article:** *Golden Visa Là Gì? Thị Thực Vàng Hoạt Động Thế Nào Năm 2026* / *What Is a Golden Visa? How Residence by Investment Works in 2026*.
  - Type Chương Trình Overview, VI 1,901 / EN 1,515 words, passes the `file-articles.mjs` dry-run gate.
  - The H2s are the questions buyers search: what it is vs. CBI, what rights it gives, how much in 2026, how NAC judges the property, who should consider it, plus an FAQ.
  - It links to the 10-15 threshold infographic and to 2 listing pages (Limassol Blu Marine, Sobha Hartland II). Both clear their programme threshold, and their numbers come from Notion.
  - Notion: https://app.notion.com/p/42448ec25e8681c6b8bafecc45d89f30 (Idea / Waiting to Review). Campaign record: `nac-marketing-omnichannel/campaigns/2026-11-golden-visa-explainer/` (commit `bd2daa6`).
- **Facts were checked against primary sources** (hard rule #12): Dubai Land Department, Cyprus MOI CRMD, La Moncloa, Diário da República and AIMA. For Greece I used the IBA summary of Law 5100/2024. The claims scanner flagged 1 absolute ("Mọi chương trình"), which I softened.
- **Undo:** archive the Notion row.

**Found while anchoring, needs Ray:** 10 Live listings carry "(Golden Visa)" or "RBI" in their name but are priced below their programme's headline threshold:
- 6 in Athens at €260–315k (Meridia, Izi Lux, Kifisia Suites, The One, Opus, Boulevard), against €800k in Attica. Some may qualify under the €250k conversion/restoration route; that needs checking per project.
- 3 in Dubai at AED 1.1–1.99m (DAMAC Golf Greens, DAMAC Towers Paramount, DAMAC Safa Gate), against AED 2m.
- Pearl Park Paphos at €230k, against €300k + VAT.

I did not edit any listing. This is a compliance/trust issue rather than SEO, so it is Ray's call.

**Indexation check:** I fetched all 27 keyword target URLs live. 26 return 200 and are indexable. The Malta CLP still 301s (#1524).

**Still blocked on Ray (unchanged):** #1537, #1538, #1539, #1524, #1535, #1521 (last 2 redirects + CPT noindex), the 5 orphan PDPs, #1540–#1542, #1544–#1547, #1536, cockpit access for blog re-pushes (#1534, #1461, #1527), the EB-5 `[VERIFY]` items, and the 11-25 meta-description fix merge (`7e3d813`) + Portugal title (P1).

**Next:** once the explainer is approved and live, set `target_url` for both keywords. Next content gap: `hộ chiếu thứ hai` (P1, hub surface, no page). Check first whether a Property Hub section, rather than a blog article, is the right canonical.

## 2026-11-25 — Execution tick: on-page audit of the 5 blog targets; meta-description bug fixed in the publisher

**De-dup first:** no SEO commits, goal-log entries or 🚀 SEO Tasks edits today before this run. Rank data is the 11-23 snapshot (0/47 in top-3, 47 not ranking). I did not re-measure. **Nothing to defend.**

**Audit (the item queued on 11-24):** I fetched the 5 blog keyword targets live and checked title, meta description, H1, H2s and keyword use. All 5 return 200, are indexable, have 1 `<h1>` and a self-canonical.
- Italy (`italy investor visa`), Antigua (`quốc tịch caribbean`), Panama (`friendly nations visa`) and the cost article (`đầu tư định cư cần bao nhiêu tiền`) all carry their keyword in the title and the H1.
- **Portugal is the gap.** Its title and H1 have no "Golden Visa". `golden visa bồ đào nha` appears 7× in the body but in no heading. `định cư bồ đào nha` appears 0× on the page. The opening H2 repeats the H1. Filed as 🚀 SEO Tasks **New / P1** with a title draft for Ray. The edit goes in Notion, the slug stays, and no redirect is needed.
- **Systemic: 5/5 meta descriptions start with the opening H2 glued onto the first sentence**, e.g. "…Hàng Đầu Châu Âu Sau nhiều năm…". Cause: `blog-seo.js::pickDescription` split `strip(vi+en)`, which joins blocks with a bare space.

**Shipped (nac-marketing-omnichannel commit `7e3d813`, branch `claude/blissful-noether-re03ie`):** a new `blockText()` marks every block end, and `pickDescription` splits on those marks. Keyword picking is unchanged. I added a test to `scripts/blog-wp-test.mjs`. It passes. The one other failure in that file ("every Notion Type maps to a category") was already failing before this change. Undo: revert the commit. **Needs Ray:** merge it into `claude/nac-marketing-omnichannel-vh7YG` (that merge deploys the Worker), then Re-push the 5 posts so Rank Math gets the new description. 🚀 SEO Tasks row filed as Approved, with the commit linked.

**Indexation check:** I fetched all 27 keyword target URLs live. 26 return 200, are indexable and have one `<h1>`. The Malta CLP still 301s (#1524).

**Still blocked on Ray (unchanged):** #1537, #1538, #1539, #1524, #1535, #1521 (last 2 redirects + CPT noindex), the 5 orphan PDPs, #1540–#1542, #1544–#1547, #1536, cockpit access for blog re-pushes (#1534, #1461, #1527), and the EB-5 `[VERIFY]` items.

**Next:** brief the biggest content gap from the 11-23 review (`thị thực vàng` / `golden visa là gì`, P1 blog, no page yet) into a bilingual Site CMS draft. Check first that no Site CMS draft already covers it.

## 2026-11-24 — Execution tick: preview index links skip the 301 (shared `canonListingUrl`)

**De-dup first:** no SEO commits, goal-log entries or 🚀 SEO Tasks edits today before this run. I read the 11-23 snapshot (`2026-11-23.json`, window 10-26 → 11-22) and did not re-measure: 0/47 in top-3, 0 striking, 47 not ranking. **Nothing to defend.**

**Queue check:** no task changed status since 11-23. 3 Approved tasks (#1521, #1516, #1313) wait on Ray; 0 Approved + Auto-Applicable. I checked the item carried over from 11-23 (fix the 53 Notion `Listing URL` values) and dropped it: all 130 PDP canonicals, og:url and JSON-LD URLs already end in `/`, the CLPs (PR #477) and the hub feed (Hub PR #364) normalise at the point of use, and `llms.txt` has 0 slash-less URLs out of 126. Rewriting 53 production rows would add risk and gain nothing. The one consumer still missing the fix was the GitHub Pages preview `index.html`: 53 "Live ↗" buttons went through the 301.

**Shipped (this PR):**
- `scripts/canon-listing-url.mjs` is the one copy of the trailing-slash rule. `sync-notion-clp.mjs` imports it and still re-exports it. It could not be imported directly because that script runs on import.
- `update-index.mjs` applies it to `Listing URL`, so the next sync keeps the slash. `index.html` was patched to match: 53 hrefs, now 0 slash-less listing links.
- Checks: `node --check` passes on both scripts. The helper was tested on bare, slashed, file, query and other-host URLs. All 53 slash URLs return 200 live.
- Undo: revert the PR.

**Indexation check:** I fetched all 27 keyword target URLs live. 26 return 200, are indexable and have one `<h1>`. The Malta CLP still 301s to `/malaysia/` (#1524).

**Still blocked on Ray (unchanged):** #1537, #1538, #1539, #1524, #1535, the last 2 redirects + CPT noindex in #1521, the 5 orphan PDPs, #1540, #1541, #1542, #1544, #1545, #1546, #1547, #1536, cockpit access for blog re-pushes (#1534, #1461, #1527), and the EB-5 `[VERIFY]` items.

**Next:** the slash-less 301 is now fixed for every consumer in the repo. Next run: on-page audit of the 5 blog keyword targets (title/H1/meta vs. keyword), since #1544 interlinking is waiting on Ray.

## 2026-11-23 — Goal review

- **Tracked**: 47  ·  🥇 top-3: **0** (+0)  ·  🎯 striking: 0  ·  📄 page-2: 0  ·  🕳️ deep: 0  ·  ∅ not-ranking: 47
- **Avg position** (ranked set): —
- **Gainers**: —
- **Regressions**: —
- **Content gaps** (no page yet): hộ chiếu thứ hai, thị thực vàng, golden visa là gì, eb-5, thẻ xanh mỹ, đầu tư định cư mỹ, đầu tư định cư canada
- **Quick wins** (striking 4–10, one push to top-3): —
## 2026-11-23 — Execution tick: Property Hub listing links skip the 301 (Hub PR #364)

**De-dup first:** today has no SEO commits, goal-log entries or 🚀 SEO Tasks edits before this run. The 11-23 snapshot isn't out yet (`goal-review.yml` runs Mon 09:00 UTC, and it was 06:10 UTC). I read `2026-11-16.json` and did not re-measure: 0/47 in top-3. **Nothing to defend.**

**Queue check:** unchanged since 11-22. No task is Approved + Auto-Applicable. I took the item carried over from 11-22: the Property Hub SPA's links to listings.

**Method:** I fetched the live worker feed (`/properties`, 133 Live rows). 53 `listingUrl` values have no trailing slash. These are the same 53 Notion rows behind PDP PR #477. Each one 301s on WP, and the hub uses this field for card links, the world-map city list, the spotlight CTA and both JSON-LD snapshots (runtime + `bake-listings-jsonld`). I fetched all 53 slash versions live: 53 × 200.

**Shipped (NAC---Property-Hub PR #364, merged, worker auto-deployed):**
- `nac-property-hub-worker.js` gained `canonListingUrl()`, the same rule as the PDP's. It adds the slash only on nomadassetcollective.com paths and leaves query, fragment and file URLs alone. I fixed this at the feed, not in the SPA, so every consumer of the feed gets the final URL, including the next JSON-LD bake.
- Checks: `node --check` passed. After the deploy, the live feed had 0 slash-less `listingUrl` values out of 133.
- Notion values are unchanged. `sync-wp.mjs` normalises URLs before matching.
- Undo: revert PR #364. The worker redeploys automatically.
- Audit row: 🚀 SEO Tasks, Applied, Hub / Internal Links.

**Indexation check:** I fetched all 27 keyword target URLs live. 26 return 200, are indexable and have one `<h1>`. The Malta CLP still 301s to `/malaysia/` (#1524).

**Still blocked on Ray (unchanged):** #1537, #1538, #1539, #1524, #1535, the last 2 redirects + CPT noindex in #1521, the 5 orphan PDPs, #1540, #1541, #1542, #1544, #1545, #1546, #1547, #1536, cockpit access for blog re-pushes (#1534, #1461, #1527), and the EB-5 `[VERIFY]` items.

**Next:** read the 11-23 snapshot once it lands. The longer-term fix is to add the slash to the 53 Notion `Listing URL` values themselves, so no future consumer re-inherits the 301.

## 2026-11-22 — Execution tick: country pages link to listings at the final URL (PDP PR #477)

**De-dup first:** no SEO commits, goal-log entries or 🚀 SEO Tasks edits today before this run. I read snapshot `2026-11-16.json` and did not re-measure: 0/47 in top-3. **Nothing to defend.**

**Queue check:** unchanged since 11-21. The 3 Approved tasks (#1521, #1516, #1313) wait on Ray, and none is Approved + Auto-Applicable. This run did the audit planned on 11-21: links from country pages to listings.

**Method:** I collected every `property-hub-bat-dong-san/…` link in the 12 `country/*.html` files (136 distinct) and compared them with the canonical URLs of the 129 `properties/*.html` files. Then I fetched each link live without following redirects.
- **Coverage is complete.** Every Live listing is linked from its own country page. The only 5 PDPs with no link are the 5 orphan PDPs already flagged; they are not Live, so they are not in `llms.txt` or the index. Grenada's one listing has a live WP country page that is not built from this repo.
- **54 links returned 301.** 53 are listing URLs without the trailing slash, used 270 times on 6 CLPs (ae, gr, my, th, tr, vn) in cards, hero slides and the JSON-LD ItemList. The 54th is the known Malta CLP redirect (#1524).

**Shipped (PDP PR #477, squash-merged, live):**
- `sync-notion-clp.mjs` copied Notion's `Listing URL` unchanged, and 53 rows store it without the slash. The new `canonListingUrl()` adds the slash at the source for nomadassetcollective.com paths and leaves query/fragment/file URLs and other hosts alone. The 6 country files were patched to match what the next sync writes.
- Checks: 0 slash-less listing links remain in the repo, all JSON-LD blocks parse, and no backslashes were added. After the WP CLP sync, the 6 live pages have 0 slash-less listing links, and the next Notion→CLP sync kept them.
- `sync-wp.mjs` normalises URLs before matching, so it is unaffected. The Notion values themselves are unchanged. The Property Hub SPA reads them through the worker, so its cards may still link through the 301; that is a possible next item.
- Undo: revert PR #477.
- Audit row: 🚀 SEO Tasks, Applied, Hub / Internal Links.

**Indexation check:** I fetched all 27 keyword target URLs live. 26 return 200, are indexable and have one `<h1>`. The Malta CLP still 301s to `/malaysia/` (#1524).

**Still blocked on Ray (unchanged):** #1537, #1538, #1539, #1524, #1535, the last 2 redirects + CPT noindex in #1521, the 5 orphan PDPs, #1540, #1541, #1542, #1544, #1545, #1546, #1547, #1536, cockpit access for blog re-pushes (#1534, #1461, #1527), and the EB-5 `[VERIFY]` items.

**Next:** read the 11-23 snapshot. Then check whether the Hub SPA listing links have the same slash-less 301.

## 2026-11-21 — Execution tick: country pages link to their brochures (PDP PR #474)

**De-dup first:** no SEO commits, goal-log entries or 🚀 SEO Tasks edits today before this run. Snapshot `2026-11-16.json` was read, not re-measured: 0/47 in top-3. **Nothing to defend.**

**Queue check:** no change since 11-20. This run took the item carried over from 11-20: a brochure link on each CLP.

**Method:** none of the 12 `country/*.html` files linked to a `/brochures/` page. Since Brochures PR #434, 9 brochures link to their CLP, so the link only went one way. I fetched the 10 matching brochure URLs from `BROCHURE-URLS.md`: all 10 return 200 with no redirect.

**Shipped (PDP PR #474, squash-merged, live):**
- **10 CLPs link to their programme brochure:** gr, cy, tr, ae, uk, malta, th, pa, my, au. The link is a text link under "Đặt Lịch Tư Vấn" in the closing section (`.cl-asp`). VI: "Xem brochure chương trình <Nước> →". EN: "Read the <Country> programme brochure →". vn and sg have no brochure, so they get no link.
- **The link survives Notion syncs.** `scripts/clp-brochure-link.mjs` holds the slug → URL map, and `sync-notion-clp.mjs::applyModel` applies it on every sync. Re-running it gives byte-identical files. When a new country gets both a CLP and a brochure, add one row to the map.
- Checks: tested at 1440px and 390px in VI and EN. The link is visible and there is no horizontal overflow. No backslashes were added. After the WP sync the link is live on 9 CLPs. Malta's CLP still 301s to `/malaysia/` (#1524), so the link can't show there.
- Undo: revert PR #474.
- Audit row: 🚀 SEO Tasks, Applied, Hub / Internal Links.

**Indexation check:** I fetched all 27 keyword target URLs live. 26 return 200, are indexable and have one `<h1>`. The Malta CLP still 301s (#1524).

**Still blocked on Ray (unchanged):** #1537, #1538, #1539, #1524, #1535, the last 2 redirects + CPT noindex in #1521, the 5 orphan PDPs, #1540, #1541, #1542, #1544, #1545, #1546, #1547, #1536, cockpit access for blog re-pushes (#1534, #1461, #1527), and the EB-5 `[VERIFY]` items.

**Next:** read the 11-23 snapshot (brochure + CLP impressions).

## 2026-11-20 — Execution tick: brochure blog links no longer pass through a 301 (Brochures PR #437)

**De-dup first:** no SEO commits, goal-log entries or 🚀 SEO Tasks edits today before this run. Snapshot `2026-11-16.json` was read, not re-measured: 0/47 in top-3, 0 impressions on every tracked keyword. **Nothing to defend.**

**Queue check:** unchanged since 11-19. No task changed status. 3 Approved tasks (#1521, #1516, #1313) wait on Ray; 0 Approved + Auto-Applicable. This run took the item carried over from 11-19: blog article links inside the brochures.

**Method:** fetched all 34 distinct blog URLs in the 21 brochure source files, following redirects. 10 returned 200 directly, 22 returned 200 after one 301, 2 returned 404.

**Shipped (NAC-Program-Brochures PR #437, squash-merged, live):**
- **22 blog URLs now point at the final address.** Each one used the post slug without its category prefix (e.g. `/hy-lap-vs-tho-nhi-ky-2026-…` → `/so-sanh/hy-lap-vs-tho-nhi-ky-2026-…/`; also `/phan-tich/`, `/goc-nhin-nac/`, `/case-study/`, `/infographic/`). 107 occurrences across 18 brochure pages, the partner gateway and the brochure index.
- **Brochure index nav:** `/chuong-trinh/` (404, not a blog category) → `/chuong-trinh-overview/` (200).
- **Notion:** the 7 matching `① article CTA URL` values in the 🔖 Brochures DB (Malta, UAE, Malaysia, Cyprus, Greece, New Zealand, Portugal) were updated to the same URLs. The article hrefs are static in the HTML (no generator rewrites them); the Notion values feed `data/*_payload.json`, so the two now agree. This corrects the 11-19 note that an HTML-only fix would be overwritten.
- Checks: parity 15/15 on every brochure; no backslashes added. Re-fetch: 33/34 blog URLs in the sources return 200 with no redirect. Live after wp-sync on 17 brochure pages + the index: 0 old URLs.
- Undo: revert PR #437 (and restore the 7 Notion values from the PR diff of `data/*_payload.json`).
- Audit row: 🚀 SEO Tasks, Applied, Brochure / Internal Links.

**Not fixed:** Greece's article banner still points at a deleted post (the UHNWI article, 404, #1536). Choosing the replacement article is Ray's.

**Indexation check:** all 27 keyword target URLs fetched live. 26 return 200, indexable, 1 `<h1>`; the Malta CLP still 301s to `/malaysia/` (#1524).

**Still blocked on Ray (unchanged):** #1537, #1538, #1539, #1524, #1535, the last 2 redirects + CPT noindex in #1521, the 5 orphan PDPs, #1540, #1541, #1542, #1544, #1545, #1546 (two UK country pages), #1547, Greece brochure dead link (#1536), cockpit access for blog re-pushes (#1534, #1461, #1527), and the EB-5 `[VERIFY]` items.

**Next:** a brochure link on each CLP; 11-23 snapshot: brochure impressions.

## 2026-11-19 — Execution tick: brochures link to their country pages again (Brochures PR #434, #435); dead schema URLs fixed; the UK has two live country pages

**De-dup first:** no SEO commits, goal-log entries or 🚀 SEO Tasks edits today before this run. Snapshot `2026-11-16.json` was read, not re-measured: 0/47 in top-3, 0 impressions on every tracked keyword. **Nothing to defend.**

**Queue check:** unchanged since 11-18. No task changed status, so #1542 (Europe pillar) stays undrafted and #1544 (blog interlinking) stays unapplied. 3 Approved tasks (#1521, #1516, #1313) wait on Ray; 0 Approved + Auto-Applicable. This run took the item carried over from 11-18: old URLs inside the brochure sources.

**Method:** extracted every `nomadassetcollective.com` URL from the 21 files in `Brochures html/` (153 distinct, images excluded) and fetched each one. 63 return 200, 59 return 301, 31 return 404.

**Shipped (NAC-Program-Brochures PR #434 and #435, squash-merged, live):**
- **9 brochures link to their own country page.** `apply_listings.py` wrote the "all eligible properties" link as `/property-hub/?program=…&country=…` on every sync. That address 301s to the generic Hub, and each run undid the June repoint to country pages. The generator now returns the country page for Cyprus, Turkey, UK, Greece, Panama, UAE, Malaysia, Thailand and Australia, and the canonical Hub URL for the other countries. Each of those CLPs had 1–4 main-site pages linking in (11-18 audit); this adds one from the brochure for the same programme.
- **Listing cards:** 9 listing URLs lacked the trailing slash and 301'd. The generator now adds it.
- **Structured data and meta:** New Zealand (2 values on an old URL that 301s), Thailand (`twitter:url`, `DC.identifier`, `rel=up` on URLs that 404), Malta (7 `@id` / `item` values on a blog URL that 404s) and the brochure index (its own URL 9× as `/nac-brochures-overview/` and 9 programme URLs, all 404) now carry the canonical URLs.
- **Partner gateway and brochure index:** blog category links, the Antigua brochure link and one Hub link no longer pass through a redirect.
- Checks: parity 15/15 on every brochure; all JSON-LD blocks parse. Live after wp-sync on 10 pages: 0 old Hub links, 0 slash-less listing links, 0 dead schema URLs; the index still has 15 crawlable brochure links.
- Undo: revert PR #435, then #434.

**Filed (both need Ray):**
- **#1546, P1: the UK has two live country pages.** `/property-hub-bat-dong-san/uk/` and `/property-hub-bat-dong-san/united-kingdom/` both return 200, are indexable, self-canonical and in `page-sitemap.xml`. `/united-kingdom/` is the current page and the keyword target; `/uk/` is an older template. PR #434 first pointed the UK brochure at `/uk/` (the slug in the repo's map); #435 corrected it within the same run. The 301 is Ray's.
- **#1547, P2: images and files that 404.** Thailand and brochure-index `og:image` / `twitter:image` (shared links show no preview), `/logo.png` in two schema blocks, and `<link>` tags to `/about/`, `/llms-full.txt`, `/.well-known/ai-plugin.json`. Needs Ray to name the images.

**Not fixed in this run:** about 25 blog article links in 16 brochures use the post URL without its category prefix and 301 (for example `/hy-lap-vs-tho-nhi-ky-2026…` → `/so-sanh/hy-lap-vs-tho-nhi-ky-2026…`). The article banner URLs come from the 🔖 Brochures Notion DB, so an HTML-only fix would be overwritten by the next sync. The Greece dead article link (#1536) and the Montenegro links (#1539) are unchanged.

**Indexation check:** all 27 keyword target URLs fetched live. 26 return 200, indexable, self-canonical, 1 `<h1>`; the Malta CLP still 301s to `/malaysia/` (#1524). The 11-18 brochure index links and the 11-17 meta descriptions are still live.

**Still blocked on Ray (unchanged):** #1537 (44 × 301 to the blog), #1538, #1539, #1524, #1535, the last 2 redirects + CPT noindex in #1521, the 5 orphan PDPs, #1540 (Nauru brochure), #1541, the #1542 pillar decision, #1544, #1545, Greece brochure dead link (#1536), cockpit access for blog re-pushes (#1534, #1461, #1527), and the EB-5 `[VERIFY]` items.

**Next:** the blog article links in the brochures (update the URLs in the Brochures Notion DB and the static strings together); a brochure link on each CLP; 11-23 snapshot: brochure impressions.

## 2026-11-18 — Execution tick: inbound-link audit; brochure index now links to its brochures (Brochures PR #432); blog articles barely interlink

**De-dup first:** no SEO commits, goal-log entries or 🚀 SEO Tasks edits today before this run. Snapshot `2026-11-16.json` was read, not re-measured: 0/47 in top-3, 0 impressions on every tracked keyword. **Nothing to defend.**

**Queue check:** unchanged since 11-17. No task changed status and Ray has not answered #1542, so the Europe pillar stays undrafted. 3 Approved tasks (#1521, #1516, #1313) wait on Ray; 0 Approved + Auto-Applicable. So this run did an audit that had not been done: who links to the keyword target pages.

**Method:** fetched the 299 URLs in the main-site sitemaps and the bodies of all 176 published blog posts (WP REST), extracted every `<a href>`, and counted the pages linking to each of the 26 target URLs. Blog template links (related posts, category archives) are not in the REST body and were not counted.

**Shipped: the brochure index links to its brochures (NAC-Program-Brochures PR #432, squash-merged, live).**
- `/brochures/` had no `<a href>` to any brochure. Each card held its URL in `data-url` and in the click handler that opens the lead form, which search engines do not follow. Brochures are the target page for 9 tracked keywords since 11-17, and the index is the only main-site page that lists them.
- 12 of the 15 card URLs were also the old pre-`/brochures/` addresses, which 301.
- Fix: the card button carries the real brochure URL as `href`; a normal click still opens the lead form. The 12 stale `WP URL` values in the 🎴 PB Overview Deck DB were updated to the canonical URLs, and `pull_overview_from_notion.py` now emits the `href`, so the 10-minute sync keeps both.
- Tested in a headless browser at 1440×900 and 402×874: the click opens the form with the right programme, the page does not navigate, 0 JS errors. Live check after wp-sync: 15 crawlable brochure links, 0 old card URLs.
- Side effect: Ctrl/middle-click on a card button opens the brochure without the form. Undo: revert PR #432.

**Inbound links per target (pages linking in, in-body):**
- Home, Hub and `/brochures/`: 166–279 main-site pages each, all navigation. No anchor text contains a tracked keyword.
- CLPs: 1–4 main-site pages and 10–27 blog posts each (the listing carousel in the articles). Singapore has 1 + 1. The Malta CLP has 0 (it still redirects, #1524).
- Brochures: 0–1 main-site pages before today's fix, and 1–8 blog posts.
- **The 5 blog targets (10 keywords): 0 links from other posts, 0 from the main site.** The main site's mentions of those slugs point at its own duplicate copies (#1537).

**Filed (both need Ray):**
- **#1544, P1: blog articles barely link to each other.** 9 of 176 posts carry an in-body link to another post; 142 receive none; 26 of the existing links pass through a 301. The task lists about 15 links in 13 posts that already name the topic in plain text (6 for the Portugal article, 4 for Panama FNV, 2 for Italy, 1 for Antigua, 2 for the cost pillar). Not self-served: editing a published article in Notion puts the change live.
- **#1545, P2: Antigua has no card on the brochure index and Italy shows as "Sắp Ra Mắt".** Both brochures are live. Card status, score and photo are set in the Overview Deck DB.

**Indexation check (shipped in the last 14 days):** all 26 keyword target URLs fetched live. 25 return 200, indexable, self-canonical, 1 `<h1>`; the Malta CLP still 301s to `/malaysia/`. The 10 brochure meta descriptions from 11-17 are live, including Malaysia (unconfirmed yesterday).

**Re-tests (all unchanged since 11-17):** `/citizenships/saint-lucia-citizenship/` and `/citizenships/` still 200; `/compares/` still indexable (#1521). Grenada CLP still 200 with 0 bytes (#1538). Montenegro CLP still 301s to `/brochures/` (#1539). `post-sitemap.xml` still 153 URLs against 176 published (#1535).

**Still blocked on Ray (unchanged):** #1537 (44 × 301 to the blog), #1538, #1539, #1524, #1535, the last 2 redirects + CPT noindex in #1521, the 5 orphan PDPs, #1540 (Nauru brochure), #1541, the #1542 pillar decision, Greece brochure dead link (#1536), cockpit access for blog re-pushes (#1534, #1461, #1527), and the EB-5 `[VERIFY]` items.

**Next:** old-style brochure URLs inside the New Zealand, St Kitts and Thailand brochure files (structured data); a brochure link on each CLP; 11-23 snapshot: brochure impressions after the meta descriptions and the index links.

## 2026-11-17 — Execution tick: 10 brochure meta descriptions restored at the source (PR #430); 6 keywords retargeted to brochures; Nauru brochure is a copy of Antigua

**De-dup first:** no SEO commits, goal-log entries or 🚀 SEO Tasks edits today before this run. The 11-16 snapshot landed (19:23 UTC) and was read, not re-measured: 0/47 in top-3, 0 impressions on every tracked keyword. **Nothing to defend.**

**Queue check:** unchanged. 3 Approved tasks (#1521, #1516, #1313) wait on Ray; 0 Approved + Auto-Applicable; the 5 content briefs are drafted. So this run took the item carried over since 11-14: the keywords that share a page and appear in none of its title, H1 or meta description.

**Method:** matched all 47 keywords against the 176 live blog titles and 177 main-site pages, then fetched 38 candidate pages and scored each keyword on title / H1 / meta / headings / body.

**Shipped: meta descriptions on 10 brochures (NAC-Program-Brochures PR #430, squash-merged).**
- 12 brochures had no `<meta name="description">` live. Tasks #855–869 were marked Applied on 05-26: the applier wrote the tag into WP's `raw_html_code`, and the next `wp-sync` overwrote it from the repo, which is the source of truth. The fix never stuck.
- Added the tag to the source HTML of Antigua, Cyprus, Greece, Italy, Malaysia, Panama, Portugal, Turkey, UAE and UK. Each line says what the brochure covers (investment levels, process, family, tax, citizenship path), 134–154 chars, no programme figures or superlatives. Parity check 15/15 on all 10.
- Live check after wp-sync: 9/10 show the new tag; Malaysia had not refreshed yet at the time of writing.
- Left out: Nauru and Australia (below).

**Shipped: 6 keywords retargeted in `goal-keywords.json`** to the page that already carries the phrase:
- `thái lan ltr visa` → Thailand brochure (phrase in title, meta and 7× in body; the CLP has it nowhere).
- `malta mprp` → Malta brochure (title, meta, 10× in body). This takes the keyword off the Malta CLP, which still 301s to Malaysia (#1524).
- `mm2h là gì` → Malaysia brochure (the programme explainer; the new meta description opens with the phrase).
- `quốc tịch antigua` → Antigua brochure (H1 "Quốc tịch Antigua & Barbuda").
- `định cư ý` → Italy brochure (the only Italy page that says "Ý"; new meta description carries the phrase).
- `chương trình đầu tư định cư` → `/brochures/` index (phrase in title; the Hub has it nowhere).

**Left where they are:** `định cư malta` (Malta CLP, blocked on #1524), the Portugal pair and `friendly nations visa panama` (blog; the placement miss is word order, the titles carry every word), `golden visa hy lạp` and `quốc tịch thổ nhĩ kỳ` (CLPs already carry them), `golden visa new zealand` (already on the brochure).

**New findings filed (all need Ray):**
- **#1540, P0: the Nauru brochure page is a copy of the Antigua brochure.** Title says Nauru; H1, hero and figures are Antigua's (source file: 177 mentions of Antigua, 12 of Nauru). Live, indexable, self-canonical.
- **#1541, P1 [VERIFY]: the Australia brochure presents the Significant Investor Visa as open.** Not verified against Home Affairs in this run; filed as a question.
- **#1542, P0: brief for a "Đầu tư định cư châu Âu" pillar.** The P0 keyword has no page that contains it. Not drafted: it overlaps the Golden Visa pillar draft (#1518) and Ray should confirm they are two articles.
- **#1543, P2: 3 Italy Investor Visa posts and 3 Panama Friendly Nations posts target one keyword each.** Different articles (10–21% overlap), so this is an internal-linking fix, not a redirect.

**Still open on the Hub:** `đầu tư định cư châu âu`, `định cư nước ngoài` and `đầu tư bất động sản định cư` appear nowhere on the Property Hub page. #1542 covers the first; the other two need Hub copy, which is a content decision.

**Re-tests (all unchanged since 11-16):** `/citizenships/saint-lucia-citizenship/` and `/citizenships/` still 200; `/compares/` still indexable (#1521). Grenada CLP and Singapore GIP brochure still 200 with 0 bytes (#1538). Montenegro CLP still 301s to `/brochures/` (#1539), Malta CLP to `/malaysia/` (#1524). `post-sitemap.xml` still 153 URLs, lastmod 2026-10-15, against 176 published (#1535).

**Still blocked on Ray (unchanged):** #1537 (44 × 301 to the blog), #1538, #1539, #1524, #1535, the last 2 redirects + CPT noindex in #1521, the 5 orphan PDPs, Greece brochure dead link (#1536), cockpit access for blog re-pushes (#1534, #1461, #1527), the pillar decisions, and the EB-5 `[VERIFY]` items.

**Next:** confirm the Malaysia meta is live; 11-23 snapshot: brochure impressions after the meta descriptions, and PDP CTR after the title cap; draft #1542 once Ray confirms it.

## 2026-11-16 — Goal review

- **Tracked**: 47  ·  🥇 top-3: **0** (+0)  ·  🎯 striking: 0  ·  📄 page-2: 0  ·  🕳️ deep: 0  ·  ∅ not-ranking: 47
- **Avg position** (ranked set): —
- **Gainers**: —
- **Regressions**: —
- **Content gaps** (no page yet): hộ chiếu thứ hai, thị thực vàng, golden visa là gì, eb-5, thẻ xanh mỹ, đầu tư định cư mỹ, đầu tư định cư canada
- **Quick wins** (striking 4–10, one push to top-3): —
## 2026-11-16 — Execution tick: all 176 blog posts checked; the blog "missing alt" rows were a false positive, fixed in the audit

**De-dup first:** no SEO commits, goal-log entries or 🚀 SEO Tasks edits today before this run. The 11-16 goal-review snapshot has not landed yet (the job ran at 19:36 UTC last week), so `2026-11-09.json` is still the latest and was not re-measured. **Nothing to defend:** 0/47 in top-3.

**Queue check:** unchanged. 3 Approved tasks (#1521, #1516, #1313), all waiting on Ray; 0 Approved + Auto-Applicable; the 5 content briefs are drafted. So this run took the carried-over audit item: the blog rows reporting images without alt.

**Indexation check, all 176 published blog posts (fetched live from WP REST, not the stale sitemap):** 176/176 return 200, are indexable, self-canonical, and have exactly 1 `<h1>`. That includes the 23 posts missing from `post-sitemap.xml`.

**Blog alt rows: not real work.**
- 1,349 images across 47 posts have an empty `alt`. None lack the attribute.
- 1,330 of them are one component: the Bản Tin Tuần cover card (`.nac-cov`). Every issue (35) and both quarterly reports render their own cover plus a 35-cover archive shelf. The photo sits inside a card that prints the headline and index as text, so `alt=""` is right. The audit counted it as missing and put each issue at 36/58, over its 30% threshold.
- Fixed in `seo-audit.mjs` (this PR): an empty-`alt` image inside a compact text-bearing card (10–600 chars within 3 levels, block container) is treated as labelled by the card. Images with no `alt` attribute, article-level heroes and inline images are still counted. Offline re-run over the 176 posts: 0 alt tasks (was 37 VI posts, about 74 with the EN versions). PDP template, `nobu-da-nang` and CLP `vn` unchanged at 0.
- 13 real gaps remain, all under the threshold so no task fires: 12 brand logos in the listing carousels of 6 comparison articles, and the featured image of the Panama City market article (`First-Time-Panama-City.webp`, no alt in the WP media library). Low value; the logos would need an `alt` in the publisher's carousel renderer in `nac-marketing-omnichannel`.

**Re-tests (all unchanged since 11-15):**
- Consolidation #1521: `/citizenships/saint-lucia-citizenship/` and `/citizenships/` still 200; `/compares/` still indexable.
- #1538: Grenada CLP and the Singapore GIP brochure still return 200 with 0 bytes.
- #1539 / #1524: Montenegro CLP still 301s to `/brochures/`, Malta CLP to `/malaysia/`.
- #1537: sampled 4 of the 44 main-site article copies, all still 200.
- #1535: `post-sitemap.xml` still 153 URLs, lastmod 2026-10-15, against 176 published.

**Still blocked on Ray (unchanged):** #1537 (44 × 301 to the blog), #1538, #1539, #1524, #1535, the last 2 redirects + CPT noindex in #1521, the 5 orphan PDPs, Greece brochure dead link (#1536), cockpit access for blog re-pushes (#1534, #1461, #1527), the pillar decisions, and the EB-5 `[VERIFY]` items.

**Next:** read the 11-16 snapshot when the goal-review job lands; shared-page keyword decisions (carried over); re-test Ray's items.

## 2026-11-15 — Execution tick: full sitemap crawl; 18/20 consolidation 301s found live; 67 duplicate articles on the main domain; audit false positives fixed

**De-dup first:** no SEO commits, goal-log entries or 🚀 SEO Tasks edits today before this run. Snapshot `2026-11-09.json` was not re-measured. **Nothing to defend:** 0/47 in top-3.

**Queue check:** unchanged. 3 Approved tasks (#1521, #1516, #1313), all waiting on Ray; 0 Approved + Auto-Applicable; briefs already drafted. So this run did the audit dry-run carried over since 11-12.

**Audit dry-run on merged code (541 sitemap URLs, no Notion writes):**
- PDP alt tasks: **0**, as intended after PR #462. (74 blog posts still report images without alt; not checked this run.)
- The run would have filed 680 tasks. Two groups were wrong, now fixed in `seo-audit.mjs` (this PR):
  - 8 of 11 "Broken JSON-LD" P0s were the standard `{search_term_string}` search-box placeholder. The 3 that remain are real (`{token}` on three of the orphan PDPs).
  - The audit followed redirects and judged the destination page under the source URL, so each retired stub "had" the brochure index's title, meta and schema. A redirecting sitemap URL now gets one "Sitemap URL redirects" task, and a 200 with no HTML gets one "Empty page" P0. Re-run: 635 tasks, 16 redirect rows, 2 empty-page rows.

**Consolidation plan (#1521): 18 of the 20 redirects are live.** Earlier runs carried this item as blocked without re-testing it, so the date they went in is unknown. Most point at brochures instead of CLPs, which works. Details in `consolidation-plan-2026-09.md` §6.
- Still open: `/citizenships/saint-lucia-citizenship/` and the `/citizenships/` archive (both 200, indexable); CPT noindex + sitemap exclusion (16 redirecting URLs are still in the sitemap, `/compares/` still indexable).
- **`/citizenships/grenada-citizenship/` redirects to an empty page.** `/property-hub-bat-dong-san/grenada/` returns 200 with 0 bytes.

**New findings (all Ray's WP admin, none self-served):**
- **#1537, P0: 67 article copies on the main domain.** Posts from March–April 2026, all indexable, self-canonical, in the sitemap, no `<h1>`. 44 have a live twin on the blog (43 same slug). 4 of those twins are tracked targets covering 7 keywords (Portugal ×2, Panama FNV, Antigua ×2, Italy ×2), so each of those keywords has two competing URLs. Paste-ready 301 map: `seo/redirects-main-posts-to-blog.txt`. 23 have no twin and need a per-post call. Plan §7.
- **#1538, P0: 2 empty pages in the sitemap.** Grenada CLP and the Singapore GIP brochure return 200 with no HTML.
- **#1539, P1: Montenegro CLP 301s to the brochure index** (`/brochures/`). Same class as Malta → Malaysia (#1524).

**Indexation check (last 14 days):** nothing new shipped to public pages in the window beyond the PDP titles (verified live 11-12).

**Still blocked on Ray (unchanged):** blog sitemap flush (#1535), the 5 orphan PDPs, Malta CLP redirect (#1524), Greece brochure dead link (#1536), cockpit access for blog re-pushes (#1534, #1461, #1527), the pillar decisions, and the EB-5 `[VERIFY]` items.

**Next:** 11-16 goal review / snapshot; re-test the 44 main-site copies after Ray's redirects; look at the 74 blog alt rows; shared-page keyword decisions (carried over).

## 2026-11-14 — Execution tick: keyword target-URL audit; 5 stale blog targets fixed; 1 dead link on the Greece brochure

**De-dup first:** no SEO commits, goal-log entries or 🚀 SEO Tasks edits today before this run. Snapshot `2026-11-09.json` was not re-measured. **Nothing to defend:** 0/47 in top-3.

**Queue check:** unchanged since 11-13. 3 tasks are Approved (#1521, #1516, #1313) and all three wait on Ray; 0 are Approved + Auto-Applicable; the 5 content briefs are already drafted. So this run was an on-page audit of the keyword targets, per the empty-queue rule.

**Audit: every `target_url` in `goal-keywords.json` fetched live (21 URLs behind 40 keywords).**
- 15 return 200, indexable, self-canonical, exactly 1 `<h1>`.
- **5 blog targets were stale and are now fixed in the file.** The blog's permalinks gained a category prefix, so the tracked URLs 301 to `/chuong-trinh-overview/…`, `/so-sanh/…` or `/cap-nhat/…`. Updated 10 keyword rows (Portugal ×2, Panama FNV, Antigua ×2, Italy ×2, cost pillar ×3) to the final canonical URL, so the tracker and Rank Tracker DB point at the URL Google indexes.
- 1 still broken, already known: the Malta CLP 301s to `/malaysia/` (#1524, Ray's WP Redirection rule). `định cư malta` and `malta mprp` cannot rank until it is removed.
- 7 keywords still have no target (content gaps, unchanged).

**Keyword placement on the target page** (exact phrase in title / H1 / meta description):
- All three: 11 keywords, 10 of them CLPs.
- In none of the three: 15 keywords (2 are the Malta pair, measured against the Malaysia page they redirect to). Most of the rest are secondary keywords sharing a page with a primary one (`mm2h là gì`, `thái lan ltr visa`, `định cư ý`, `quốc tịch antigua`, `định cư bồ đào nha`, `friendly nations visa panama`, `golden visa new zealand`, and 4 Property Hub keywords including P0 `đầu tư định cư châu âu`). These need either their own page or a section on the shared one; that is a content decision, not a meta patch. The blog ones stay blocked on cockpit access (#1527).

**Internal links to the blog (PDP, CLP, brochure and Hub repos):** 84 distinct old-style blog URLs are linked from the main site. 83 resolve with one 301 hop to a 200. **1 is a 404** (#1536): the Greece brochure's §03 article banner and its "Đọc Bài" button link to the "752 UHNWI → 978" article, which no longer exists on the blog. The link comes from the Brochures Meta-data row in Notion, so it needs a replacement article picked there; not self-served.

**Re-check of #1535 (blog `post-sitemap.xml`):** still frozen at 2026-10-15. 153 URLs listed against 176 published, so 23 articles are now missing (was 22).

**Not done:** the audit dry-run to confirm 0 alt tasks (carried over again).

**Still blocked on Ray (unchanged):** sitemap flush (#1535), the 5 orphan PDPs, consolidation 301s + CPT noindex (#1521), Malta CLP redirect (#1524), cockpit access for blog re-pushes (#1534, #1461, #1527), the pillar decisions, and the EB-5 `[VERIFY]` items.

**Next:** audit dry-run on merged code; decide per shared-page keyword whether it gets a section or its own brief; 11-23 snapshot: PDP CTR after the title cap.

## 2026-11-13 — Execution tick: blog post sitemap frozen since 10-15 (22 articles missing) + #1312 closed

**De-dup first:** no SEO commits, goal-log entries or 🚀 SEO Tasks edits today before this run. Snapshot `2026-11-09.json` was not re-measured. **Nothing to defend:** 0/47 in top-3.

**Queue check:** nothing un-shipped that Claude can act on. All 5 content briefs are already drafted in Site CMS and waiting on Ray; 0 tasks are Approved + Auto-Applicable; the consolidation items are Ray's WP admin. So this run was an indexation and on-page audit, per the empty-queue rule.

**Indexation audit of the 17 blog posts published since 10-30:** all 17 return 200, `index, follow`, self-canonical, exactly 1 `<h1>`, 2–3 JSON-LD blocks, meta description 99–155 chars. Titles run 67–73 chars with the site suffix, slightly long but not truncating the headline.

**Finding (#1535, P1): the blog's `post-sitemap.xml` is frozen at 2026-10-15.**
- It lists 153 URLs, newest `lastmod` 2026-10-15T06:34Z. WP REST reports 175 published posts.
- 22 articles are missing: everything first published from 10-16 onward, including 13 of the 17 from the last 14 days. The 4 recent posts that do appear already existed on 10-15.
- A cache-busting query string returns the same file, so it's Rank Math's stored sitemap cache, not an edge cache. The custom `/en-sitemap.xml` is current (lastmod 11-13).
- Effect: Google can only find new VI articles through internal links.
- **Not self-served.** Fix A (Ray, ~10 s): blog WP admin → Rank Math → Sitemap Settings → Save Changes, then confirm ~175 URLs. Fix B (Claude, on Ray's go): fire the existing `blog-sitemap-fix` workflow in `nac-marketing-omnichannel`. It toggles the sitemap module off/on, was built for a rewrite problem, and may not clear the cache; it also needs a push to that repo's default branch, which this session isn't allowed to do. If the sitemap freezes again after a flush, the Worker's REST publish isn't invalidating the cache and the publisher needs a post-publish flush.

**Main-site sitemap:** `page-sitemap.xml` has 176 URLs and covers 129/129 PDP files (`nobu-da-nang` is listed under its canonical `/vietnam/nobu-dn/`).

**Closed:** #1312 "Title too long — hyatt-regency-ho-tram" → Applied. PR #459 already fixed it (now 40 chars, live); it was missed in the 11-11 sweep.

**Still blocked on Ray (unchanged):** the 5 orphan PDPs (retire or restore), consolidation 301s + CPT noindex (#1521), Malta CLP redirect (#1524), cockpit access for blog re-pushes (#1534, #1461), the pillar decisions, and the EB-5 `[VERIFY]` items.

**Next:** re-check `post-sitemap.xml` after Ray's flush and watch whether the next published article appears on its own; run the audit once on merged code to confirm 0 alt tasks (not done this run); 11-23 snapshot: PDP CTR after the title cap.

## 2026-11-12 — Execution tick: audit alt false-positive fixed (PR #462) + titles verified live + 5 orphan PDPs found

**De-dup first:** today had no SEO commits or goal-log entries before this run. Yesterday's "next" list was (a) confirm the titles are live, (b) fix the `alt=""` false positive, (c) find out what the 5 skipped PDPs are. Snapshot `2026-11-09.json` was not re-measured. **Nothing to defend:** 0/47 in top-3.

**Shipped: `seo-audit.mjs` stops flagging decorative images (PR #462, squash-merged).**
- Images with `alt=""` plus `aria-hidden="true"` or `role=presentation|none`, and 1×1 or hidden tracking pixels, are now left out of the alt-coverage count. Real images with no `alt` attribute are still flagged.
- Tested offline: template PDPs go from 8/15 to 0/7 (the task no longer fires) and CLP `vn` from 3/5 to 0/2. The next audit won't re-file the 33 tasks rejected on 11-11.

**Indexation / live check (PR #459 titles):** sampled 12 random PDPs live against the repo. **12/12 `<title>`s match**, so sync-wp landed the capped titles. Check CTR/impressions in the 11-23 snapshot.

**Finding: 5 PDPs are live and indexable on WP but no longer tracked as Live in Notion.** These are why sync skipped their titles yesterday. All return 200 with `robots: index, follow` (a control slug returns 404, so these aren't soft 404s):
- `the-prince-residence-phu-nhuan`: Notion **Archived**
- `the-newcastle-central-athens-golden-visa`: Notion **Draft**
- `binghatti-mercedes-benz-city`: no Notion row under this slug. The Live row is `binghatti-mercedes-benz-places` (Downtown Dubai). This page is the Nad Al Sheba "Binghatti City" project, so it may be a separate project that lost its row rather than a duplicate.
- `the-one-sai-gon`: no Notion row
- `danks-st-district-waterloo`: no Notion row (the Live Waterloo listing is `tb-w-waterloo`)

They serve stale prices and 90–150-char titles, and Google can index them. **Ray decides:** retire each one with `delete-listings` (removes the WP page, HTML and index entry) or set it back to Live in Notion. I didn't self-serve this because delete-listings removes public pages.

**Still blocked on Ray (unchanged):** consolidation 301s + CPT noindex (#1521), Malta CLP redirect (#1524), cockpit access for blog re-pushes (#1534, #1461), the pillar decisions, and the EB-5 `[VERIFY]` items.

**Next:** run the audit once on the merged code to confirm 0 alt tasks; act on Ray's call for the 5 orphans; 11-23 snapshot: PDP CTR after the title cap.

## 2026-11-11 — Execution tick: PDP title cap shipped (PR #459) + Approved-queue sweep 88 → 3

**De-dup first:** no SEO commits or goal-log entries today before this run; the last execution entry was 2026-09-28. The Agent Ops brief shows 11-10's run was `skipped` and was never logged here. Snapshot `seo/rank-snapshots/2026-11-09.json` (28-day window) was not re-measured. **Nothing to defend:** 0/47 in top-3.

**Rank data sanity-checked:** every snapshot since July shows 0 impressions on all tracked keywords, so I checked the pipe before trusting it. The 11-09 goal-review job log shows `GSC rows: cur=38 queries, prev=30`. OAuth and the property work; the site simply has almost no VN search visibility and none of its 38 queries are tracked keywords. The data is real, not a broken pull.

**Shipped: PDP `<title>` cap (PR #459, squash-merged).**
- Root cause behind every open "Title too long" task: `patchHeadSeo()` built `Name · Tagline · NAC-ID`, which put the whole marketing tagline in the SERP title. 119/129 PDPs were over 70 chars (median 91, max 150).
- New pure builder `scripts/pdp-title.mjs` produces `Name · City · NAC-ID`, capped at 65. It skips the place when the name already has it, falls back to the short name, then cuts at a word boundary. The tagline still ships in og:title and the meta description. Offline test `scripts/pdp-title.test.mjs` rebuilds all 129 titles: all ≤ 65, max 63, NAC-ID kept.
- Fired `sync-notion` via `.github/triggers/last-trigger.txt`. Commit `bb28946` rewrote **124/129** titles. Then fired `sync-wp` (bot commits don't chain-trigger it).
- **5 PDPs were not rewritten** (the-prince-residence-phu-nhuan, binghatti-mercedes-benz-city, the-one-sai-gon, the-newcastle-central-athens-golden-visa, danks-st-district-waterloo). Their titles carry no NAC-ID, so their Notion rows are most likely not `Hub Status = Live` and sync skips them. They'll fix themselves if they go Live; if delisted, they're candidates for `delete-listings`.

**🚀 SEO Tasks Approved queue: 88 → 3.** Each item was re-checked against the repo or live page before it was closed:
- 27 "Title too long" → **Applied** (PR #459). #1313 (Prince Residence) left open with a note.
- 12 "No H1" (CLPs vietnam/panama/turkey/cyprus/UK + /tu-van-nhanh/) → **Applied**. Already resolved upstream: each live page has exactly 1 `<h1>`.
- 14 "Meta description too long" (PDPs + Hub) → **Applied**. Already resolved: `firstSentence(155)` keeps all 129 PDPs ≤ 155, and the Hub is at 154.
- 33 "images missing alt" → **Rejected (no change needed)**. The only alt-less `<img>`s are decorative social icons (`alt="" aria-hidden="true"`, correct a11y) and a 1×1 hidden pixel. The audit counts `alt=""` as missing.
- #924 Athens blog schema (Ray approved 11-10; the applier failed with "WP page not found") → **Rejected**. The URL 404s on the main site, blog root and blog /en/, and WP REST search finds no post with that slug. Nothing to put schema on.
- Still Approved: #1521 consolidation plan (301s + CPT noindex are Ray's WP admin), #1516 EB-5 pillar, #1313.

**Indexation check (last 14 days):** nothing else shipped in that window. The titles go live with sync-wp run 2515 today; Google recrawl will follow. Check CTR/impressions on PDP URLs in the 11-23 snapshot.

**Still blocked on Ray (unchanged since 09-28):** consolidation 301s + CPT noindex (#1521), Malta CLP redirect (#1524), CC_KEY/cockpit access for blog re-pushes (#1534 3×H1, #1461), the Golden Visa / second-passport / EB-5 pillar decisions, and the EB-5 `[VERIFY]` items.

**Next:** (a) confirm live PDP titles after sync-wp 2515; (b) teach `seo-audit.mjs` that `alt=""` + `aria-hidden` is valid, so it stops re-filing 33 false positives each run; (c) the 5 non-Live PDPs: are they delisted (retire them) or waiting to go Live?

## 2026-11-09 — Goal review

- **Tracked**: 47  ·  🥇 top-3: **0** (+0)  ·  🎯 striking: 0  ·  📄 page-2: 0  ·  🕳️ deep: 0  ·  ∅ not-ranking: 47
- **Avg position** (ranked set): —
- **Gainers**: —
- **Regressions**: —
- **Content gaps** (no page yet): hộ chiếu thứ hai, thị thực vàng, golden visa là gì, eb-5, thẻ xanh mỹ, đầu tư định cư mỹ, đầu tư định cư canada
- **Quick wins** (striking 4–10, one push to top-3): —
## 2026-11-02 — Goal review

- **Tracked**: 47  ·  🥇 top-3: **0** (+0)  ·  🎯 striking: 0  ·  📄 page-2: 0  ·  🕳️ deep: 0  ·  ∅ not-ranking: 47
- **Avg position** (ranked set): —
- **Gainers**: —
- **Regressions**: —
- **Content gaps** (no page yet): hộ chiếu thứ hai, thị thực vàng, golden visa là gì, eb-5, thẻ xanh mỹ, đầu tư định cư mỹ, đầu tư định cư canada
- **Quick wins** (striking 4–10, one push to top-3): —
## 2026-10-26 — Goal review

- **Tracked**: 47  ·  🥇 top-3: **0** (+0)  ·  🎯 striking: 0  ·  📄 page-2: 0  ·  🕳️ deep: 0  ·  ∅ not-ranking: 47
- **Avg position** (ranked set): —
- **Gainers**: —
- **Regressions**: —
- **Content gaps** (no page yet): hộ chiếu thứ hai, thị thực vàng, golden visa là gì, eb-5, thẻ xanh mỹ, đầu tư định cư mỹ, đầu tư định cư canada
- **Quick wins** (striking 4–10, one push to top-3): —
## 2026-10-19 — Goal review

- **Tracked**: 47  ·  🥇 top-3: **0** (+0)  ·  🎯 striking: 0  ·  📄 page-2: 0  ·  🕳️ deep: 0  ·  ∅ not-ranking: 47
- **Avg position** (ranked set): —
- **Gainers**: —
- **Regressions**: —
- **Content gaps** (no page yet): hộ chiếu thứ hai, thị thực vàng, golden visa là gì, eb-5, thẻ xanh mỹ, đầu tư định cư mỹ, đầu tư định cư canada
- **Quick wins** (striking 4–10, one push to top-3): —
## 2026-10-12 — Goal review

- **Tracked**: 47  ·  🥇 top-3: **0** (+0)  ·  🎯 striking: 0  ·  📄 page-2: 0  ·  🕳️ deep: 0  ·  ∅ not-ranking: 47
- **Avg position** (ranked set): —
- **Gainers**: —
- **Regressions**: —
- **Content gaps** (no page yet): hộ chiếu thứ hai, thị thực vàng, golden visa là gì, eb-5, thẻ xanh mỹ, đầu tư định cư mỹ, đầu tư định cư canada
- **Quick wins** (striking 4–10, one push to top-3): —
## 2026-10-05 — Goal review

- **Tracked**: 47  ·  🥇 top-3: **0** (+0)  ·  🎯 striking: 0  ·  📄 page-2: 0  ·  🕳️ deep: 0  ·  ∅ not-ranking: 47
- **Avg position** (ranked set): —
- **Gainers**: —
- **Regressions**: —
- **Content gaps** (no page yet): hộ chiếu thứ hai, thị thực vàng, golden visa là gì, eb-5, thẻ xanh mỹ, đầu tư định cư mỹ, đầu tư định cư canada
- **Quick wins** (striking 4–10, one push to top-3): —
## 2026-09-28 — Goal review

- **Tracked**: 47  ·  🥇 top-3: **0** (+0)  ·  🎯 striking: 0  ·  📄 page-2: 0  ·  🕳️ deep: 0  ·  ∅ not-ranking: 47
- **Avg position** (ranked set): —
- **Gainers**: —
- **Regressions**: —
- **Content gaps** (no page yet): hộ chiếu thứ hai, thị thực vàng, golden visa là gì, eb-5, thẻ xanh mỹ, đầu tư định cư mỹ, đầu tư định cư canada
- **Quick wins** (striking 4–10, one push to top-3): —
## 2026-09-28 — Execution tick: corrected the 3×H1 root-cause diagnosis (2nd live instance found, was wrongly blamed on the WP theme)

**De-dup check first:** `git log --since=midnight` clean across all 5 repos (only routine content-pipeline auto-syncs before this run, 01:33–01:47 UTC). 🚀 SEO Tasks queried via SQL (`date("Last Edited")='2026-09-28'`) — zero rows touched today before this run. Rank snapshot is still `seo/rank-snapshots/2026-09-21.json` (tracked 47, all not-ranking, avg position null) — 7 days old, within the 28-day window; the next biweekly GSC pull is due ~10-01 per the cron, not re-measured this tick. **Nothing to defend** — nothing is in top-3 to fall out of.

**Blockers re-checked, all unchanged (Ray hasn't acted on any):** #1524 (Malta redirect) still `New`; #1521/#1461 (consolidation plan / Greece 12-H1) still `Approved`/`New`, no new notes; content-queue pillars #1517 (second-passport) and #1518 (Golden Visa) still `New`/Waiting to Review — no Ray decision since 09-27. `curl`'d `/blog-wp-whoami` — still 401.

**Genuinely new since 09-27, found this run:** two more Site CMS articles went live via the 08:00 VN auto-publish cadence — "Góc Nhìn NAC: Vì Sao New Zealand…" (09-27, WP Post ID 2304) and, checking back further, "Hộ chiếu thuật toán…" (09-24, WP Post ID 2305) hadn't been checked yet either. Per 09-27's own "Next" item (b) — spot-check whether the cost-pillar's 3×H1 defect recurs on other bilingual-split articles — live-curled all 4 recently-published posts (NZ 09-27, cost-pillar 09-26, climate/billionaire-bunker 09-25, algorithmic-passport 09-24):
- **NZ (09-27):** 1 h1. Clean — it's a single-language (VI-only) Góc Nhìn NAC piece, no VI/EN divider heading to trigger the bug.
- **Climate/billionaire-bunker (09-25):** 1 h1. Clean — it IS bilingual-split (h2 sections with `vi-`/`en-` id prefixes) but its Notion source never uses a heading-level language-divider block at all, so there's nothing for the bug to fire on.
- **Algorithmic-passport (09-24):** **confirmed second live instance**, different symptom — two EMPTY `<h1></h1>` tags (not labeled text) where the divider sits. Its Notion source uses plain bracket markers `# [VN]` / `# [EN]`, vs the cost-pillar's flag-emoji `🇻🇳 Tiếng Việt` / `🇬🇧 English`.

**Root-caused properly this time (09-27's conclusion was wrong) — read `nac-marketing-omnichannel/command-center/blog-wp.js` at git HEAD directly instead of testing snippets in isolation:**
- Live-curl confirms both broken `<h1>`s sit inside `<div class="article-body">` — i.e. inside the WP post_content itself, **not** template chrome. So it was never a WP-theme problem — that was 09-27's dead-end conclusion, now retracted on task #1534.
- The **current** `renderBlocks()` is already correct on both counts: every `heading_1` Notion block is unconditionally downgraded to `<h2>` ("the theme owns `<h1>`"), and `VI_MARK`/`EN_MARK` match both the flag-emoji form and the plain-bracket form and drop the block entirely (`flush(); continue`) — a fresh render of either article today would not reproduce either symptom.
- Why the live posts still show it: flag-emoji marker support landed in commit `d312c755` (2026-09-22); a separate `backfill({upgrade:true})` path added the next day (`1638fc53`, 2026-09-23) explicitly preserves a post's *existing* stored body HTML and only regenerates the SEO wrapper/TOC/JSON-LD — it never re-runs `renderBlocks()`. Most likely explanation (not provable from here without deploy/push logs): these 2 posts' bodies were generated or last touched before/around that fix and never got a real re-render.
- **Reclassified the blocker** (updated task #1534's Notes in full): this is no longer "needs WP theme/admin access" — it's "needs a plain force re-push of these 2 posts' `article_vi`/`article_en` through the current `renderBlocks()`" — same CC_KEY/cockpit-access blocker as everything else on this list, not a separate dead end. Concrete, low-risk, mechanical fix ready to execute the moment access exists.

**Indexation check:** nothing shipped to a live page this run (Notion task-note update only). The cost-pillar (09-26) and the 2 newly-noticed posts (09-24, 09-27) remain within normal recrawl latency — nothing new to confirm against GSC until the next pull.

**Still BLOCKED ON RAY (unchanged from 09-27):**
1. Malta CLP redirect bug (#1524, filed 09-20) — WP admin, Redirection plugin.
2. Consolidation-plan 301s + CPT noindex — WP admin.
3. CC_KEY/cockpit access (still 401) — now blocks 6 queued items: Greece 12-H1 (#1461), the 4 blog keyword-meta fixes (09-23), the 14-row re-push discrepancy (09-24), and **now explicitly** the 2 confirmed 3×H1 posts (#1534, today).
4. EB-5 pillar's 5 `[VERIFY]` items.
5. Homepage H1 hero-tagline keyword gap (09-25) — brand/creative call.
6. Golden Visa (#1518) + second-passport (#1517) + EB-5 (#1516) pillars — still Idea/Waiting to Review, no Ray decision.
7. The Rank Math meta-field write support gap (09-26 finding) — infra task, not yet built; unlocks the ~209-task auto-applicable backlog.

**Next:** (a) once CC_KEY/cockpit access exists, execute the now-concrete fix on #1534 (force re-push, not upgrade) and verify live; (b) once the next GSC pull lands (~10-01), check whether any on-page fix since 09-19 has moved the needle off 0/47 top-3; (c) keep checking each newly-published Site CMS article for this same defect class until access unblocks the backlog — it's now a known, well-understood pattern, cheap to spot-check per article; (d) the Rank Math write-support infra gap remains the single largest unclaimed lever.

## 2026-09-27 — Execution tick: cost-pillar content gap shipped live (found already-published) — new structural finding + first Ray content decision surfaced

**De-dup check first:** `git log --since=midnight` clean in all 5 repos (only routine content-pipeline auto-syncs before this run). 🚀 SEO Tasks queried via SQL (`date("Last Edited")='2026-09-27'`) — zero rows touched today before this run. Rank snapshot is still `seo/rank-snapshots/2026-09-21.json` (tracked 47, all not-ranking, avg position null) — 6 days old, within the 28-day window, not re-measured this tick. **Nothing to defend** — nothing is in top-3 to fall out of.

**Blockers re-checked, all unchanged (Ray hasn't acted on any of them):** queried tasks #1524 (Malta redirect, still `New`), #1461/#1521 (Greece 12-H1 / consolidation plan, still `New`/`Approved`, no new notes) directly via Notion SQL — Last Edited timestamps unchanged since their last-logged dates. `curl`'d `/blog-wp-whoami` — still 401, CC_KEY/cockpit access unchanged.

**Found while checking the content queue — genuinely new since 09-26, not shipped by this run:** the cost-pillar article ("Đầu tư định cư cần bao nhiêu tiền? Bảng chi phí các chương trình 2026", SEO-1519) is now `Status=Published`, `Published?=Posted`, live at `blog.nomadassetcollective.com/dau-tu-dinh-cu-can-bao-nhieu-tien-bang-chi-phi-cac-chuong-trinh-2026/`, dated 2026-09-26 — it went from Idea/Waiting-to-Review to live sometime after yesterday's tick, via the new 08:00 VN blog-cadence auto-publish (not something this session did). Also found the Canada pillar (SEO-1520) is now `Status=Archived`, `Reviewed by NAC?=Not Approved` — **Ray's first recorded decision on any of the 5 content-queue pillars**, a rejection. Neither of these Site CMS state changes is reflected yet in 🚀 SEO Tasks' own Notes (both still show their original "filed, Idea, awaiting review" wording) — flagging here so a future tick doesn't have to re-discover it from scratch.

**Verified + shipped this run on the cost-pillar's behalf:**
- Live-curled the article: `<title>` and meta description both exact-match `đầu tư định cư cần bao nhiêu tiền` / `chi phí đầu tư định cư` respectively, and `đầu tư định cư giá rẻ` appears verbatim in §3's body copy — all 3 tracked "money"-cluster content-gap keywords now have real, live, exact-phrase coverage. Updated `seo/goal-keywords.json`'s `target_url` for all 3 (was `null`) to point at the live URL, bumped `_meta.updated` to 2026-09-27.
- **Data-integrity fix (same landmine class as task #1526):** the article's `🆔 WP Post ID` was empty despite being live — confirmed via public `GET /wp-json/wp/v2/posts?slug=...` (id 2398, status publish) and backfilled it + `Pushed At` directly in Notion, closing the duplicate-post risk on this row before anyone clicks Re-push.
- **New structural finding, filed as a fresh SEO task (not a duplicate of #1461 — different article, but same defect class):** the live page ships **3× `<h1>`** — the real title, plus `<h1>🇻🇳 Tiếng Việt</h1>` and `<h1>🇬🇧 English</h1>`, the two bilingual-split section labels. Root-caused (further than #1461 got): in Notion these two labels are literal `heading_1` blocks (confirmed via `notion-fetch` on the source page), and `nac-marketing-omnichannel/command-center/blog-wp.js`'s `renderBlocks()` correctly matches them against its `VI_MARK`/`EN_MARK` regexes and *skips* them entirely (verified the exact live text against the regex in a `node` REPL — it matches, so `flush(); continue` fires, no tag emitted). So the literal `<h1>` on the live page is not coming from this repo's renderer at all — it must be inserted by the WP theme's `single.php` (or whatever partial renders the `article_vi`/`article_en` ACF fields), most likely reusing the article-title's own `<h1>` styling for each language section. Spot-checked an older article (Portugal, pre-dates the 2026-09-22 bilingual-split format) — correctly has exactly 1 `<h1>` — so this is specific to the newer split-article template, not sitewide, but **will recur on every future article using it** since the launch was only 5 days ago and this is (per the Site CMS query) the first one actually published through it. Filed P1/Technical/Blog, `Auto-Applicable=false` — same root-cause class as #1461 (WP theme/render code outside all 5 accessible repos), needs Ray or WP theme access, not self-serve.

**Indexation check:** the cost-pillar went live yesterday (09-26) — one day old, well within normal Google recrawl latency, nothing to confirm yet. The homepage meta fix (09-25) and everything from 09-19 through 09-24 remain unconfirmed for the same reason (no fresh GSC pull since 09-21). Nothing else shipped to a live page in the last 14 days besides these.

**Still BLOCKED ON RAY (unchanged from 09-26, minus the Canada item which now has a decision):**
1. Malta CLP redirect bug (task #1524, filed 09-20) — WP admin, Redirection plugin.
2. Consolidation-plan 301s + CPT noindex — WP admin.
3. Greece 12-H1 blog fix (#1461) + the 4 blog keyword-meta fixes queued 09-23 — CC_KEY/cockpit access still 401 (re-checked today). **New, same class:** today's 3×H1 finding on the cost-pillar — also needs WP theme access, not self-serve.
4. EB-5 pillar's 5 `[VERIFY]` items.
5. The 14-row Published-but-not-live discrepancy (09-24).
6. Homepage H1 hero-tagline keyword gap (09-25) — brand/creative call.
7. Golden Visa (#1518) + second-passport (#1517) + EB-5 (#1516) pillars — still Idea/Waiting to Review, no Ray decision. (Cost-pillar #1519 now published; Canada #1520 now rejected/archived — both resolved, tracked above.)
8. The Rank Math meta-field write support gap (09-26 finding) — infra task, not yet built.

**Next:** (a) once the next GSC pull lands, check whether any of 09-19 through 09-26's on-page fixes (Property Hub, Malta meta, Greece/Turkey CLP, brochures, homepage, now the cost-pillar) have moved the needle off 0/47 top-3 — this is now the single most valuable pending signal; (b) spot-check whether the 3×H1 defect also affects any OTHER already-published bilingual-split article (only the cost-pillar was checked this run) — if the launch is 5 days old there may not be another one yet, worth a quick Site CMS query next tick; (c) continue escalating the blockers above, now numbering 8; (d) the 297 New+Auto-Applicable backlog and its Rank Math infra gap (09-26) remain the largest unclaimed lever once someone scopes the write-support work.

## 2026-09-26 — Execution tick: root-caused the dormant Auto-Applicable backlog (297 tasks since May) — 39 tested live, real capability gap found

**De-dup check first:** `git log --since=midnight` across all 5 repos showed only routine content-pipeline auto-syncs (Notion sync, CLP sync, PDP scaffold) before this run. Rank snapshot is still `seo/rank-snapshots/2026-09-21.json` (tracked 47, all not-ranking) — no fresher GSC pull; per the 28-day rule, not re-measured. **Nothing to defend** — nothing is in top-3 to fall out of. The 5 content-queue drafts remain `Idea`/Waiting to Review, unchanged (genuinely exhausted per 09-17/09-23).

**New lever found — every prior tick's "Approved AND Auto-Applicable=true" check was querying the wrong gate.** Queried the full 🚀 SEO Tasks DB directly: **297 tasks sit at `Status=New` AND `Auto-Applicable=true`**, all created in one bulk audit on **2026-05-20** and never touched since (Impact Score up to 2000 — higher than anything in the active queue, incl. the P0 consolidation finding at 72). Every prior daily tick only ever checked whether *Approved* auto-applicable tasks existed (always zero, since nothing had promoted these from `New`) — nobody had looked at `New` + `Auto-Applicable=true` together before. Broke the 297 down by URL pattern:
- **62 target `/residences/*`, `/citizenships/*`, `/compares/*`, `/residence-region/*`, `/citizenship-region/*`** — these are the exact 20+ broken duplicate CPT URLs `seo/consolidation-plan-2026-09.md` (2026-09-12) already flagged for 301-redirect/noindex, still blocked on Ray. Shipping schema/meta fixes to pages slated for retirement would be wasted, counter-to-the-plan effort. **Left `New`, untouched** — flagging here so a future tick doesn't spend cycles on them; they should be bulk-Rejected once the redirect decision lands (or as its own small cleanup pass).
- **26 target `/khu-vuc/*` and `/nhan-tam-trang/*`** — WP taxonomy archive pages (region/tag). `seo-apply.mjs` can only patch a page/post's `raw_html_code`/ACF field; a taxonomy archive has neither (confirmed live: `blog.nomadassetcollective.com/khu-vuc/chau-au/` and `/nhan-tam-trang/dang-hot/` both genuinely lack `<meta name="description">`). Fixing these needs a **different mechanism** (Rank Math term-meta via WP REST, if exposed) — a real script gap, not yet built. **Left `New`.**
- **~209 remaining** — real, single-purpose blog posts/pages on the main domain (`nomadassetcollective.com/<slug>/`) and the tool page. Spot-checked 3 live (`vanuatu-cbi-2026-...`, `malaysia-mm2h-2026`, `spain-golden-visa-2026`): og:image genuinely still missing on all 3; the one `ld+json` block present on each is only Rank Math's sitewide `Organization`/`WebSite` graph, not page-specific schema — so the "No schema.org markup" findings are real, not stale.

**Tested the lever for real, in a small batch, rather than bulk-approving all 209 blind:** approved 39 of these (20 "No schema.org markup" + 19 "Missing og:image", task IDs 909–928 and 1160–1177/1179 — excluded #1178, an odd `/en/home/` URL, for separate review), then ran `seo-apply.yml` twice via `workflow_dispatch` — **dry-run first** (confirmed the plan), then **live**. Result both times: `applied=0 resolved=0 snoozed=38 skipped=1 errored=0`.

**Why zero applied — a genuine, newly-discovered capability gap, not a bug in this run:** all 38 are standalone WP posts/pages on `nomadassetcollective.com` whose SEO (title/meta/og/schema) is owned entirely by the **Rank Math plugin's own per-post fields**, edited in the WP editor — they carry no `raw_html_code` ACF field for `seo-apply.mjs` to patch (that field only exists on the brochure/hub/tool "app-shell" pages this repo authors as raw HTML). The script correctly detected this per-task and self-snoozed each one with the reason (`WP page has no raw_html_code field — meta & schema are managed by Rank Math, not this applier`) instead of erroring or silently no-op'ing. One task (`#924`, an `/en/...` URL variant) hit "no WP page/post found for slug" and was marked skipped — likely a stale/incorrect URL from the original May audit, worth a manual look.

**Net effect of this tick:** turned 39 tasks that had sat as *misleadingly* "New, ready to auto-apply" since May into an *accurately* `Snoozed` state with the real blocker on record — no live pages touched, no errors. This also surfaces the actual highest-value next lever: **build Rank Math REST/meta-field write support into `seo-apply.mjs`** (or a sibling script) so the other ~209 tasks (up to Impact 2000 each, i.e. bigger than the whole rest of the tracked queue combined) can actually ship. That's an infra task, not a one-tick fix — flagging for a dedicated session, not attempting a live plugin-API integration blind in an unattended run.

**Indexation check:** nothing shipped to a live page this run (Notion-status-only + a discovery pass) — nothing new to check against GSC.

**Still BLOCKED ON RAY (unchanged from 09-25):**
1. Malta CLP redirect bug (task #1524, filed 09-20) — WP admin, Redirection plugin.
2. Consolidation-plan 301s + CPT noindex — WP admin. (Directly relevant to the 62 CPT-duplicate tasks found today — same decision unblocks both.)
3. Greece 12-H1 blog fix + the 4 blog keyword-meta fixes queued 09-23 — CC_KEY/cockpit access still 401 (re-checked today).
4. EB-5 pillar's 5 `[VERIFY]` items.
5. The 14-row Published-but-not-live discrepancy (09-24).
6. Homepage H1 hero-tagline keyword gap (09-25) — brand/creative call.
7. The 5 content-queue drafts + all queued SEO Tasks.

**New, not yet blocked on anyone — just not yet built:** Rank Math meta-field write support for standalone WP posts (see above). Worth scoping as its own session once bandwidth allows; would unlock the biggest single impact-score pool in the entire tracker.

**Next:** (a) spot-check task #924 and #1178's URLs manually — likely stale slugs from the May audit; (b) once Rank Math REST write support exists, resume this same batch-and-test pattern on the remaining ~209 valid tasks in the New+Auto-Applicable backlog, ~40 at a time; (c) revisit the 62 CPT-duplicate tasks the moment the consolidation-plan redirect decision lands — they can be bulk-Rejected or bulk-Applied depending which way Ray goes; (d) continue pinging Ray on the standing blockers above, unchanged too many days running now.

## 2026-09-25 — Execution tick: homepage title/meta/H1 audit (last unaudited target_url surface) shipped

**De-dup check first:** `git log --since=midnight` clean across all 5 repos (routine content-pipeline auto-syncs only, last pre-midnight commits 00–02 UTC). 🚀 SEO Tasks confirmed via SQL (`date("Last Edited")='2026-09-25'`) — zero rows touched today before this run. Rank snapshot is still `seo/rank-snapshots/2026-09-21.json` (tracked 47, all not-ranking, avg position null) — no fresher GSC pull exists; per the 28-day-window rule, not re-measured this tick. **Nothing to defend** — nothing is in top-3 to fall out of.

Zero tasks at `Status=Approved AND Auto-Applicable=true` (seo-apply has nothing to do — unchanged every day). CC_KEY/cockpit access re-checked (`curl .../blog-wp-whoami`) — still 401, so the Greece 12-H1 blog fix and the 4 blog keyword-meta fixes queued 09-23 remain genuinely blocked, not just unattempted.

**Shipped this run — closed the one target_url surface in `seo/goal-keywords.json` never audited this cycle** (hub 09-18/19, CLP 09-20/21, brochure 09-22, blog 09-23 were all done; the `surface:"home"` cluster — 3 keywords → `https://nomadassetcollective.com/` — was missed):
- Live-curled the homepage (served from `NAC-HOMEPAGE-V2.html` in `rayvtt/NAC---Property-Hub`, confirmed by matching the live H1 text back to the file). `<title>` already exact-matched **`đầu tư định cư`** (P0). `<meta name="description">`, `og:description`, and `twitter:description` matched **none** of the 3 mapped phrases (`đầu tư di trú` P0, `đầu tư định cư` P0, `di trú đầu tư` P1) as an exact contiguous phrase.
- Rewrote all 3 descriptions to work in `đầu tư di trú` as one native-Vietnamese sentence (per `/copy-write-vi` — topic-fronted, no calque), without disturbing the title's existing match: meta → *"NAC đồng hành cùng nhà đầu tư di trú qua danh mục bất động sản tuyển chọn, gắn với 16 chương trình cư trú & quốc tịch — đối tác iQi Global, chuẩn IMC."* (150 chars); og/twitter mirrored shorter (127/106 chars).
- Shipped via [PR #350](https://github.com/rayvtt/NAC---Property-Hub/pull/350) (rebase-merged, commit `d91aa06`), no WP admin needed — synced automatically via `sync-html-to-wordpress.yml`. **Live-verified via curl post-sync**: new meta description confirmed live on `nomadassetcollective.com/`.
- SEO task filed and marked `Applied` in 🚀 SEO Tasks with the PR link.

**New finding, filed not fixed:** the homepage's single `<h1>` ("Tiên phong một tiêu chuẩn sống toàn cầu" — a deliberate brand hero tagline) targets none of the 3 keywords. Unlike the Property Hub tool's H1 (rewritten directly 09-19 — that was a structural multi-H1 defect, not a creative-copy call), this is the flagship homepage's hero brand statement — filed as a separate P2 task for **Ray's call**, not self-served, with 3 options sketched (leave as pure brand voice; work a phrase into the hero-sub line instead; rewrite the H1 itself).

**Indexation check:** nothing else shipped in the last 14 days besides 09-24's Notion-only WP-Post-ID backfill (no live page changed, nothing new to index-check) and today's homepage meta fix (too fresh to check recrawl — GSC latency is days, not hours). The 5 content-queue drafts remain `Idea`/Waiting to Review, unchanged.

**Still BLOCKED ON RAY (unchanged + 1 new):**
1. Malta CLP redirect bug (task #1524, filed 09-20) — WP admin, Redirection plugin, highest priority.
2. Consolidation-plan 301s + CPT noindex — WP admin.
3. Greece 12-H1 blog fix + the 4 blog keyword-meta fixes queued 09-23 — need Ray's cockpit access or a session holding `CC_KEY` (confirmed still 401 today).
4. EB-5 pillar's 5 `[VERIFY]` items.
5. The 14-row Published-but-not-live discrepancy filed 09-24 — needs Ray's per-row call.
6. **NEW** — the homepage H1 hero-tagline keyword gap (today) — brand/creative call.
7. The 5 content-queue drafts + all queued SEO Tasks — no Ray decision yet.

**Next:** the on-page title/meta/H1 intent-match audit is now genuinely exhausted across every mapped surface (hub, CLP, brochure, blog, home). Once someone with CC_KEY/cockpit access is available, that unlocks 3 queued items at once (Greece 12-H1, 4 blog metas, 14-row re-push decisions). Until then: the first real GSC indexation check once a fresher snapshot lands, or re-verify the content queue is still exhausted before the next tick.

## 2026-09-24 — Execution tick: sitewide WP Post ID backfill sweep (closes out 09-23's blocker) + 14-row discrepancy found

**De-dup check first:** `git log --since=midnight` across all 5 repos showed only routine content-pipeline auto-syncs (Notion sync, CLP sync, PDP scaffold) — no goal-review or SEO-fix commits yet today. 🚀 SEO Tasks confirmed via Notion SQL query (`date("Last Edited")='2026-09-24'`) — zero rows touched today before this run. Zero tasks at `Status=Approved AND Auto-Applicable=true` (seo-apply has nothing to do — same as every prior day). Rank snapshot is still `seo/rank-snapshots/2026-09-21.json` (tracked 47, all not-ranking, avg position null) — no fresher GSC pull exists; nothing to re-measure this tick per the 28-day-window rule. **Nothing to defend** — nothing is in top-3 to fall out of. The 5 content-queue pillar drafts remain `Status=Idea`/Waiting to Review, unchanged — no Ray decision yet, nothing to re-draft.

**Shipped this run — the sitewide WP-Post-ID backfill sweep flagged as "the single highest-leverage item" 09-23 left open (task #1526's own recommendation, doable without CC_KEY/cockpit access via the same public-REST + Notion-write approach used for the 4 rows fixed that day):**
- Queried the NAC Site CMS DB directly (not via the pipeline) for every `Status=Published` row: **103 total, 97 missing `🆔 WP Post ID`** — far more than the 4 already caught 09-23 suggested.
- Resolved **83 of 97** by extracting each row's slug from its stored URL and looking it up via the **public**, unauthenticated `GET blog.nomadassetcollective.com/wp-json/wp/v2/posts?slug=` endpoint (no secrets needed) — including 2 emoji-titled posts whose WordPress-generated slug got silently truncated at a bracketed suffix (`[Grouped Bar Chart]`, `[Bar Chart]`), caught by following the 301 redirect from the Notion-stored slug and re-querying on the corrected one. Verified zero duplicate WP Post IDs assigned across the 83 (each Notion row maps to a distinct live post). Wrote all 83 back to Notion directly via `notion-update-page`, then re-queried the DB to confirm: missing count dropped from 97 → 14.
- **The remaining 14 are a genuine new finding, not a backfill gap** — no live WP post exists at the Notion-stored URL for any of them (confirmed via direct `curl`, with and without `status=publish`, zero results either way for 13 of them; the 14th, "Vietnam Branded Residences 2026," points at a staging domain `orchid-peafowl-913880.hostingersite.com`, never the production blog at all). One further row in the original 97 ("Spain Golden Visa 2026," the short-title duplicate) turned out to 301-redirect to a *different*, already-resolved sibling row's live URL — almost certainly a duplicate/superseded Notion row from an earlier content pass; left unresolved rather than force-assigning it someone else's post ID, since that would misrepresent which Notion row actually owns that live post.
- Filed the 14-row discrepancy as a new P1 Technical task (not auto-applicable — needs a human call per row: confirm the article was actually pushed and the WP post later deleted/slug-changed, vs. never pushed at all) and appended a dated update note directly onto task #1526's own page recording the sweep result, so anyone reading that task next sees it's closed, not still open.

**Why this matters for the ranking goal:** every one of these 83 (now correctly WP-Post-ID-tagged) rows was previously one click away from `blog-wp.js` creating a **duplicate WP post** instead of updating the existing live one, the instant anyone used the cockpit's Re-push button or ran a bulk republish — which would have split ranking signal across two URLs for the same content, actively working against the top-3 goal rather than just sitting idle. This was a landmine sitting under ~80% of the entire published blog archive, not the 4-row edge case 09-23's audit happened to surface.

**Indexation check:** nothing shipped to a live page this run (Notion-data-only fix, no HTML/WP content changed) — no fresh page to check against GSC. The 09-19 through 09-23 on-page fixes (Property Hub, Malta, Greece/Turkey, NZ/St Kitts/Montenegro, 4 blog keyword metas) remain within normal recrawl latency; still nothing new to confirm.

**Still BLOCKED ON RAY (updated):**
1. Malta CLP redirect bug (task #1524, filed 09-20) — WP admin, Redirection plugin, highest priority, unchanged.
2. Consolidation-plan 301s + CPT noindex (WP admin, unchanged).
3. The Greece 12-H1 blog fix + the 4 blog keyword meta fixes queued 09-23 — still need either Ray's cockpit access or a session holding `CC_KEY` to actually push via `blog-wp.js`.
4. EB-5 pillar's 5 `[VERIFY]` items.
5. **NEW** — the 14-row Published-but-not-live discrepancy just filed: needs Ray to confirm per-row whether each was ever actually pushed (re-push once CC_KEY access exists) or should have its `Status` corrected.
6. The 5 content-queue drafts + all queued SEO Tasks — no Ray decision yet.

**Next:** once someone with CC_KEY/cockpit access is available, that unlocks four queued items at once (Greece 12-H1 fix, 4 blog keyword metas, and now the 14-row re-push decisions). Until then, continue the audit-and-backfill pattern: the CLP/brochure/PDP surfaces are fully audited (09-18 through 09-23), the blog surface's title/meta/H1 audit is done (09-23) and its data-integrity landmine is now closed (today) — the next genuinely new lever is either a first real GSC indexation check once a fresher snapshot lands, or re-verifying the content queue is still exhausted before the next tick.

## 2026-09-23 — Execution tick: blog title/meta/H1 audit (last unaudited surface) + duplicate-post-risk fix

**De-dup check first:** `git log --since=midnight` across all 5 repos showed only routine content-pipeline auto-syncs (Notion sync, CLP sync, PDP scaffold, brochure auto-sync) — no goal-review or SEO-fix commits yet today. 🚀 SEO Tasks and 🎯 Goal Reviews confirmed via Notion query: nothing created/edited today before this run (last touch was 09-21/09-22). Rank snapshot is still `seo/rank-snapshots/2026-09-21.json` (tracked 47, all not-ranking, avg position null) — no fresher GSC pull exists; nothing to re-measure this tick per the "28-day window, don't re-measure each run" rule. **Nothing to defend** — nothing is in top-3 to fall out of.

**Content queue re-verified, genuinely exhausted (closing a loose thread from 09-21's gap list):** double-checked whether `thẻ xanh mỹ`, `đầu tư định cư mỹ`, and `đầu tư định cư giá rẻ` were real gaps among the 5 already-drafted pillars. Confirmed via NAC Site CMS: the EB-5 draft's own SEO annotation explicitly targets `eb-5` · `thẻ xanh mỹ` · `đầu tư định cư mỹ` (in its H1 and an H2 opening line), and the cost-pillar draft's §3 explicitly targets `đầu tư định cư giá rẻ` (H2 + an FAQ H3). No new draft needed — all 10 blog content-gap keywords are covered by the 5 existing Idea-status drafts, still awaiting Ray's review.

**Shipped this run — closing out 09-22's own "Next" note (the blog-surface title/meta/H1 intent-match audit, the last unaudited surface after hub/CLP/brochure):** of the 16 blog-mapped keywords in `seo/goal-keywords.json`, 12 have `target_url: null` (content gaps, not yet live — see above) and 4 map to real live articles (Portugal, Panama, Antigua, Italy). Live-audited all 4 via curl (title/meta/full-body exact-phrase search):
- **Portugal** (`golden visa bồ đào nha` P1, `định cư bồ đào nha` P1): first already matches exactly in the meta description; second is **absent everywhere** on the page (title/meta/body) — a real P1 gap, same priority as the one that already matches.
- **Panama** (`friendly nations visa panama` P2): "Friendly Nations Visa" appears but never immediately followed by "Panama" — the exact contiguous phrase is absent everywhere.
- **Antigua** (`quốc tịch caribbean` P2 matches exactly in the title; `quốc tịch antigua` P2 is absent everywhere — the page always opens "Antigua & Barbuda", never "Quốc tịch Antigua").
- **Italy** (`italy investor visa` P2 matches exactly in the title; `định cư ý` P2 is absent — the whole article uses the English "Italy" and "Cư trú", never the Vietnamese short-form country name "Ý").

All 4 confirmed via `curl` + a Python exact-phrase check (title/meta/body separately), same methodology as the 09-20/09-21 CLP audits. Queued all 4 as SEO Tasks (Category=Meta, drafted Excerpt VI rewrites in `Proposed Fix`) — see below for why these are **queued, not shipped**.

**Bigger finding — resolved a long-standing blocker, then found a new risk underneath it:** while tracing where to apply these fixes, found the blog's Notion→WP render pipeline: `command-center/blog-wp.js` in `nac-marketing-omnichannel` (shipped 2026-09-22, one day before this run). This **resolves blocker #3** ("where does the blog's Notion→HTML render step live") that has stalled the Greece-article 12-H1 fix from the consolidation plan since 09-12 — and confirms the new pipeline already renders Notion `heading_1` blocks as `<h2>` (`// the theme owns <h1>`), so pushing a Notion-authored article through it would not reproduce that defect.

However, actually fixing anything live via this pipeline requires either the cockpit's Re-push button (Ray) or a session holding the `CC_KEY` Worker secret gating `nac-marketing-cc.ray-vtt.workers.dev` — this session has neither (`/blog-wp-whoami` returned 401 unauthorized). Before queuing the 4 keyword fixes as "ready to ship the moment someone has access", checked whether re-pushing would even be safe: **all 4 audited rows had an empty `🆔 WP Post ID`** — the field `blog-wp.js::push()` uses to target-UPDATE the existing live post; empty means a re-push would **create a duplicate WP post** instead. Backfilled all 4 (wpIds 658/679/662/671) by looking up each slug via the **public**, unauthenticated `GET /wp-json/wp/v2/posts?slug=` endpoint (no secrets needed — WP REST reads are public for published posts) and writing the ID back to each Notion row directly via the Notion MCP. Verified one write landed correctly by re-fetching. Queued a P1 Technical task recommending a full sitewide sweep, since this field is brand-new (yesterday's pipeline) and other legacy Published posts almost certainly share the same gap — a landmine for whoever next clicks "Re-push" on an old article.

**Indexation check:** nothing new shipped to a live page this run (the 4 keyword fixes are queued, not applied) — the 09-19 through 09-22 fixes (Property Hub, Malta, Greece/Turkey, NZ/St Kitts/Montenegro) are all still within normal recrawl latency, no fresh GSC pull to check against yet.

**Still BLOCKED ON RAY (updated):**
1. Malta CLP redirect bug (task #1524, filed 09-20) — WP admin, Redirection plugin, highest priority, unchanged.
2. Consolidation-plan 301s + CPT noindex (WP admin, unchanged).
3. ~~Where the blog's Notion→HTML render step lives~~ **RESOLVED this run** — it's `command-center/blog-wp.js`. New blocker in its place: the Greece 12-H1 fix (and the 4 keyword fixes above) need either Ray's cockpit access or a session with the `CC_KEY` secret to actually push.
4. EB-5 pillar's 5 `[VERIFY]` items.
5. The 5 content-queue drafts + the new SEO Tasks (4 blog keyword fixes + 1 backfill-sweep recommendation) — no Ray decision yet.

**Next:** the single highest-leverage item once someone with CC_KEY/cockpit access is available: apply the same WP-Post-ID safety check to the Greece Golden Visa article's Site CMS row, then re-push it to actually land the 12-H1 fix — the pipeline is now known and already handles headings correctly, so this is no longer blocked on *finding* the pipeline, only on *access* to trigger it. Otherwise: a sitewide WP-Post-ID backfill sweep (mechanical, doable without CC_KEY — same public-REST + Notion-write approach used today), or the first real GSC indexation check once the next snapshot lands.

## 2026-09-22 — Execution tick: brochure meta-description audit (NZ · St Kitts · Montenegro) shipped

**De-dup check first:** `git log --since=midnight` across all 5 repos showed only routine content-pipeline auto-syncs (Notion sync, CLP sync, PDP scaffold) — no goal-review or SEO-fix commits yet today. 🚀 SEO Tasks and 🎯 Goal Reviews confirmed via Notion query: nothing created/edited today before this run. Zero tasks at `Status=Approved AND Auto-Applicable=true`. Rank snapshot is `seo/rank-snapshots/2026-09-21.json` (fetched 05:01 UTC today, byte-consistent with the 09-21 log entry: tracked 47, still all not-ranking, avg position null) — no fresher GSC pull exists this run. **Nothing to defend** — nothing is in top-3 to fall out of. The 5 content-queue pillar drafts (Golden Visa, EB-5, second-passport, cost, Canada) remain `Status=Idea`/Waiting to Review in NAC Site CMS, unchanged — no Ray decision yet, nothing to re-draft.

**Shipped this run — the last un-audited surface, per 09-21's own "Next" note:** live-audited the 4 brochure-mapped keywords in `seo/goal-keywords.json` (`golden visa new zealand` / `đầu tư định cư new zealand` / `quốc tịch st kitts và nevis` / `định cư montenegro`, all P2) against their brochures in `NAC-Program-Brochures`:
- **St Kitts & Nevis brochure had NO `<meta name="description">` tag at all** — confirmed by grepping the full `<head>` (also zero og:/twitter:/JSON-LD, but cross-checking Montenegro and the Cyprus master template showed the whole 16-brochure family lacks og/twitter/JSON-LD by design, so that part is out of scope — the missing *description* tag specifically is the real, family-inconsistent gap). Added one covering the exact phrase `quốc tịch st kitts và nevis`, built from real facts already in the page body (1984 launch — oldest CBI program, 157+ visa-free countries, 60–90 day processing, no residency requirement) — no fabricated figures.
- **New Zealand brochure**: meta description (static tag + the `setLang` toggle's VI branch) already read naturally close to `golden visa new zealand` but was missing `đầu tư định cư new zealand` entirely — added the phrase without touching the existing wording.
- **Montenegro brochure**: meta description used "cư trú" throughout but never the tracked `định cư montenegro` phrase — reworded the opening clause to lead with it, kept every existing fact (RBI, 1-year temporary residence, no legal minimum investment, 9–15% income tax, EU candidate 2028, 4–8 week processing).

Verified `check_brochure_parity.py` 15/15 on all three post-edit (script blocks parse clean, no WP-safety regressions). Shipped via [PR #361](https://github.com/rayvtt/NAC-Program-Brochures/pull/361) (squash-merged, commit `9cceae6`) — `wp-sync.yml` fired automatically on push to `main`; same "Claude's to ship" class of safe on-page Meta fix as the 09-19/09-20/09-21 ticks (no WP admin needed, no structural/redirect risk).

**Flagged but NOT fixed this tick (scope control — titles/H1 carry more brand/parity risk than meta description, and these are P2, lowest priority in the tracked set):** Montenegro's `<title>` and hero `<h1>` also say "Cư Trú" not "Định Cư" — a bigger word-choice mismatch than NZ/St Kitts's reordering issue. New Zealand's title reads "New Zealand Golden Visa" (reversed word order vs. the tracked "golden visa new zealand" phrase) — left as-is since it's a natural, strong match already. Worth a follow-up if these P2 keywords are still not-ranking after the next couple of GSC pulls once the meta fix has had time to register.

**Indexation check:** nothing shipped 8–14 days ago besides the still-unconfirmed 09-19/09-20/09-21 fixes (Property Hub H1, Malta CLP, Greece/Turkey CLP) — all well within normal Google recrawl latency, still nothing to confirm via GSC (no fresh GSC API pull this session; rank snapshots come from the separate cron).

**Still BLOCKED ON RAY (unchanged from 09-21):**
1. Malta CLP redirect bug (task #1524, filed 09-20) — WP admin, Redirection plugin, highest priority.
2. Consolidation-plan 301s + CPT noindex (WP admin).
3. Where the blog's Notion→HTML render step lives (needed before the 12-H1 blog fix, task #1461) — confirmed not in any of the 5 accessible repos.
4. EB-5 pillar's 5 `[VERIFY]` items.
5. The 5 content-queue drafts + remaining idle SEO Tasks — no Ray decision yet.

**Next:** the CLP + brochure title/meta/H1 audit passes are now both exhausted for the current keyword set (every mapped surface — hub, CLPs, brochures — has been checked; blog-surface keywords route to articles, not yet audited the same way). Candidates for the next tick: (a) run the same title/meta/H1 intent-match check on the 16 blog-mapped keywords' landing articles once the blog render-step location is found (blocked on #3 above), or (b) do a first real indexation check via GSC (not WebSearch, which is unreliable for this) once a fresh GSC pull lands, to see if any of the last 4 ticks' fixes (Property Hub, Malta, Greece/Turkey, NZ/St Kitts/Montenegro) have moved anything — the 09-21 GSC pull still shows 0/47 ranking, so this is the first real signal test to watch for. Otherwise: keep escalating the 5 blockers above.

## 2026-09-21 — Goal review

- **Tracked**: 47  ·  🥇 top-3: **0** (+0)  ·  🎯 striking: 0  ·  📄 page-2: 0  ·  🕳️ deep: 0  ·  ∅ not-ranking: 47
- **Avg position** (ranked set): —
- **Gainers**: —
- **Regressions**: —
- **Content gaps** (no page yet): hộ chiếu thứ hai, thị thực vàng, golden visa là gì, eb-5, thẻ xanh mỹ, đầu tư định cư mỹ, đầu tư định cư canada, chi phí đầu tư định cư, đầu tư định cư cần bao nhiêu tiền, đầu tư định cư giá rẻ
- **Quick wins** (striking 4–10, one push to top-3): —
## 2026-09-21 — Execution tick: Greece + Turkey CLP meta-description exact-phrase fix shipped

**De-dup check first:** `git log --since=midnight` clean (last commits pre-midnight were unrelated content-pipeline auto-syncs). 🚀 SEO Tasks and 🎯 Goal Reviews confirmed nothing touched today before this run. Rank snapshot is still `seo/rank-snapshots/2026-09-14.json` (tracked:37, unchanged) — no fresher GSC pull exists. **Nothing to defend** — nothing is in top-3 to fall out of. Content queue re-checked: all 5 pillar drafts (Canada, cost-pillar, second-passport, Golden Visa, EB-5) still Idea/Waiting to Review, unchanged since 09-19 — no Ray decision yet. Zero tasks at Status=Approved AND Auto-Applicable=true. The Malta redirect P0 (task #1524, filed 09-20) is still untouched — Ray hasn't acted on it.

**Shipped this run — closing out 09-20's own "Next" note:** live-audited the two remaining P1/P2 keyword near-misses flagged 09-20 (Turkey's `quốc tịch thổ nhĩ kỳ`, Greece's `golden visa hy lạp` — both "close but not exact-phrase matches in title/meta"). Confirmed via curl: both countries' P1 primary keyword (`định cư hy lạp`, `đầu tư định cư thổ nhĩ kỳ`) already exact-matched in their CLP `<title>`, but the secondary phrase did not appear as an exact contiguous phrase anywhere on the page. Rewrote both meta descriptions (+ og:description/twitter:description/JSON-LD description mirrors, 4 occurrences per file) to include the missing phrase naturally, without disturbing the existing exact matches — Greece now opens "Golden Visa Hy Lạp – định cư Hy Lạp qua bất động sản..."; Turkey now reads "...lộ trình quốc tịch Thổ Nhĩ Kỳ (CBI) từ NAC." Also updated the `CLP_SEO` source template in `scripts/sync-notion-clp.mjs` so the next Notion CLP sync doesn't revert either page. Shipped via [PR #435](https://github.com/rayvtt/Nac-Property-Hub-Listing-PDP/pull/435) (squash-merged, commit `405972d`), no WP admin needed — synced automatically via `sync-wp-clp.yml` on push to main. Live-verified via curl on both `nomadassetcollective.com/property-hub-bat-dong-san/greece/` and `.../turkey/` post-sync: both new phrases confirmed live.

This completes the CLP title/meta/H1 intent-match audit pass that started 09-18 (Property Hub) → 09-19 (shipped) → 09-20 (Malta CLP + found the redirect bug) → today (Greece + Turkey). All CLP-mapped P0/P1 keywords now have exact-phrase coverage in their landing page's title or meta description; the remaining gaps are entirely blocked-on-Ray structural items (below), not audit/content levers.

**Indexation check:** ran a plain WebSearch (no live GSC API pull available this session — rank snapshots come from a separate cron) for `site:nomadassetcollective.com/property-hub-bat-dong-san/`, the exact new Property Hub title string ("Đầu Tư Quốc Tịch & Định Cư — NAC Property Hub Toàn Cầu", shipped 09-19), and "Golden Visa Hy Lạp" (shipped today). All three searches returned zero nomadassetcollective.com results — only third-party VN immigration-consulting sites surfaced. This is directional and inconclusive, not a confirmed non-index: WebSearch's backing index is not Google's live index and does not reliably surface `site:`-scoped or exact-phrase results even for pages that are indexed, and both changes are only 1–2 days old (SEO-1522 09-19, Malta 09-20), well within normal Google recrawl/reindex latency. No way to confirm indexation status this run without a real GSC pull.

**Still BLOCKED ON RAY (unchanged):**
1. Malta CLP redirect bug (task #1524, filed 09-20) — WP admin, Redirection plugin, highest priority.
2. Consolidation-plan 301s + CPT noindex (WP admin, unchanged).
3. Where the blog's Notion→HTML render step lives (needed before the 12-H1 blog fix, task #1461) — confirmed not in any of the 5 accessible repos.
4. EB-5 pillar's 5 `[VERIFY]` items.
5. The 5 content-queue drafts + remaining idle SEO Tasks — no Ray decision yet.

**Next:** the CLP-level on-page/audit lever is now exhausted (every mapped CLP checked, all exact-phrase gaps closed) — the next genuinely new lever is either (a) a similar title/meta/H1 intent-match audit pass on the brochure pages (`Brochures html/*.html` in the NAC-Program-Brochures repo) for the ~10 program keywords that route to a brochure instead of a CLP, since those haven't been audited yet, or (b) keep escalating the 5 blockers above since content + CLP-audit levers are now both exhausted for this cycle. Recommend (a) for the next run.

## 2026-09-20 — Execution tick: Malta CLP meta fix shipped; found a live redirect bug hiding it (P0, blocked on Ray)

**De-dup check first:** `git log --since=midnight` clean in all 5 repos before this run started (last commits pre-midnight were unrelated content-pipeline auto-syncs at 00:xx–02:xx UTC). 🚀 SEO Tasks and 🎯 Goal Reviews confirmed clean via SQL query (`Last Edited`/`Created` = today) — nothing touched today before this run. Rank snapshot is still `seo/rank-snapshots/2026-09-14.json` (tracked:37, unchanged) — no fresher GSC pull exists. **Nothing to defend** — nothing is in top-3 to fall out of. Content queue re-checked via SQL: all 5 pillar drafts (Canada, cost-pillar, second-passport, Golden Visa, EB-5) still `Status=Idea`/`Reviewed by NAC?=Waiting to Review`, unchanged since 09-19 — no Ray decision yet, nothing to re-draft. Zero tasks at `Status=Approved AND Auto-Applicable=true`.

**Shipped this run — continuing 09-19's "Next" note (audit CLP title/meta/H1 vs `seo/goal-keywords.json`):** live-audited every CLP-mapped keyword (17 across 11 country pages) against its landing page's actual `<title>`/meta description/H1. Found `country/malta.html` had **no entry** in `scripts/sync-notion-clp.mjs`'s `CLP_SEO` map, so it fell back to the generic pattern with zero mention of MPRP anywhere (title/meta/og/twitter/JSON-LD) — missing the tracked `malta mprp` keyword entirely, unlike every other mapped country. Added a `malta` entry mirroring the `my.html` (MM2H) pattern and hand-patched the live `country/malta.html` (4 occurrences each of title + description) so it shipped immediately instead of waiting on the next Notion CLP sync. Shipped via [PR #432](https://github.com/rayvtt/Nac-Property-Hub-Listing-PDP/pull/432) (squash-merged, commit `dd25365`), no WP admin needed. Confirmed correct on GitHub Pages (`rayvtt.github.io/.../country/malta.html`) post-merge.

**New P0 finding while verifying live — the fix above currently has ZERO effect on the ranking domain:** `curl`'d the live URL to confirm the fix and found `https://nomadassetcollective.com/property-hub-bat-dong-san/malta/` returns **HTTP 301 → `/property-hub-bat-dong-san/malaysia/`** (header `x-redirect-by: redirection`, i.e. a WP Redirection-plugin rule). The Malta Country Listings DB row is fully correct on our side — `Hub Status=Live`, `🆔 WP Page ID=2966`, `🔗 Country URL=.../malta/`, `📤 Last Synced=2026-09-20` — so the real WP page exists and is synced correctly; an errant redirect rule is sitting in front of it. Spot-checked 5 other CLPs (cyprus/thailand/greece/turkey/panama/malaysia itself) — all resolve 200 directly, so this is Malta-specific, not systemic. Filed as a new P0 task (Impact 95, Category=Technical, Auto-Applicable=false — WP admin/Redirection-plugin territory, same class of blocker as the consolidation-plan 301s). This means no Malta-specific keyword can rank to its own URL while the rule stands, and traffic/crawl signal for it currently pools on the Malaysia page instead.

**Indexation check:** nothing shipped in the last 14 days besides today's Malta meta fix — too early to check reindexing, and moot until the redirect above is cleared. The 5 content-queue drafts remain unpublished.

**Still BLOCKED ON RAY (updated):**
1. **NEW, highest priority:** Malta CLP redirect bug above — WP admin, Redirection plugin.
2. Consolidation-plan 301s + CPT noindex (WP admin, unchanged).
3. Where the blog's Notion→HTML render step lives (needed before the 12-H1 blog fix, task #1461) — confirmed not in any of the 5 accessible repos.
4. EB-5 pillar's 5 `[VERIFY]` items.
5. The 5 content-queue drafts + remaining idle SEO Tasks — no Ray decision yet.

**Next:** once the Malta redirect is cleared, live-verify the MPRP title/meta actually serves and watch for the first GSC signal on `malta mprp` / `định cư malta`. Otherwise: finish the CLP intent-match audit against the remaining P1 keywords not yet spot-checked in detail (Turkey's `quốc tịch thổ nhĩ kỳ`, Greece's `golden visa hy lạp` — both close but not exact-phrase matches in title, lower priority than the Malta redirect), or keep escalating the 5 blockers above.

## 2026-09-19 — Execution tick: SEO-1522 shipped live (Property Hub title/meta/H1 fix)

**De-dup check first:** `git log --since=midnight` clean in all 5 repos before this run started (last commits pre-midnight were 00:43/01:14/02:36 UTC auto-sync content pipelines, unrelated). 🚀 SEO Tasks and 🎯 Goal Reviews showed nothing touched today before this run. Rank snapshot is still `seo/rank-snapshots/2026-09-14.json` (cron re-fetched at 05:01 UTC, byte-identical, still measured against the pre-expansion 37-keyword set — the 09-17 expansion to 47 hasn't been picked up by a fresh GSC pull yet). **Nothing to defend** — nothing is in top-3 to fall out of.

**Shipped this run — landed SEO-1522 directly, per 09-18's own "Next" note:** implemented the drafted title/meta description/H1 rewrite in `NAC-PROPERTY-HUB.html` (`rayvtt/NAC---Property-Hub`):
- `<title>`: "NAC Property Hub — Danh mục đầu tư bất động sản toàn cầu" → **"Đầu Tư Quốc Tịch & Định Cư — NAC Property Hub Toàn Cầu"** (54 chars, leads with the P0 phrase)
- Meta description rewritten (154 chars) to work in `đầu tư quốc tịch` / `đầu tư định cư` / `quốc tịch thứ hai` naturally
- Fixed the compounding structural defect in the same edit: the page shipped **3 competing `<h1>`** tags (header logo "NAC", the main content heading, the NAC Lister tool heading) — demoted the logo and the Lister heading to `<h2>`, rewrote the primary content H1 to "Đầu Tư Quốc Tịch & Định Cư Toàn Cầu — Danh Mục BĐS NAC" (VI) / "Global Investment Citizenship & Residency — NAC Property Hub" (EN). Exactly 1 `<h1>` on the page now.
- Extended the two `h1.serif` mobile-breakpoint CSS rules to `h1.serif,h2.serif` so the demoted Lister heading keeps its responsive sizing — checked first for tag-based CSS/JS hooks (`querySelector('h1')` etc.) that a retag could break; none found.
- Shipped via this repo's own PR → auto-merge → auto-sync flow (no WP admin needed): PR [#331](https://github.com/rayvtt/NAC---Property-Hub/pull/331), merge commit `2f67570`. `sync-html-to-wordpress.yml` fired on merge; **live-verified via curl** on `https://nomadassetcollective.com/property-hub-bat-dong-san/` post-sync — new title, new meta description, and exactly 1 `<h1>` all confirmed live.
- SEO-1522 marked `Applied` in 🚀 SEO Tasks with the commit link. Also resolved the standalone "3×H1 on hub page" structural defect tasks (#1438/#740, previously `Approved`/unfixed) as a side effect of the same edit — marked `Applied`.

This was authorized directly (not gated on a separate Ray review) per the scheduled task's own instruction that "the H1 fix is Claude's" when it doesn't require WP admin — this edit lands through the property-hub repo's PR/auto-merge flow, not WP admin or a live-URL 301, and the copy was already drafted+queued for a day with no objection.

**Indexation check:** the edit is live as of today — too early to check reindexing/recrawl of the new title in GSC (recrawl is typically days, not minutes); nothing else shipped in the last 14 days is published (the 6 content-queue items — Golden Visa, second-passport, EB-5, cost-pillar, Canada pillars, all still Idea/draft-only in NAC Site CMS — remain unpublished, nothing new to index-check there).

**Still BLOCKED ON RAY (unchanged):**
1. Consolidation-plan 301s + CPT noindex (WP admin).
2. Where the blog's Notion→HTML render step lives (needed before the 12-H1 blog fix, task #1461, can execute) — confirmed not in any of the 5 accessible repos.
3. EB-5 pillar's 5 `[VERIFY]` items.
4. The 6 content-queue drafts + remaining idle SEO Tasks — no Ray decision yet.

**Next:** with SEO-1522 shipped, re-run the same live-audit pass (title/meta/H1 intent-match against `seo/goal-keywords.json`) against the other already-indexed, non-locked surfaces (country CLPs) to see if the same keyword-mismatch pattern exists there — CLPs go through `sync-notion.mjs`'s `patchHeadSeo()` so a real defect there might be auto-fixable rather than needing a manual PR like the hub page. Also: the next GSC pull (once it lands with the expanded 47-keyword set) will be the first real signal on whether title/meta/H1 changes move anything — watch the 09-14→next snapshot delta for the hub-mapped keywords specifically.

## 2026-09-18 — Execution tick: Property Hub page's own title/H1/meta miss every mapped keyword (SEO-1522)

**De-dup check first:** `git log --since=midnight` clean in both repos (last commits were 01:14 UTC auto-syncs, unrelated content pipelines). 🚀 SEO Tasks, NAC Site CMS, and 🎯 Goal Reviews all showed nothing touched today before this run. Rank snapshot is still `seo/rank-snapshots/2026-09-14.json` (re-fetched by cron at 05:01 UTC but byte-identical — `tracked:37`, still measured against the pre-expansion keyword set) — no fresher GSC pull exists. **Nothing to defend** — nothing is in top-3 to fall out of.

**Content queue + Auto-Applicable queue re-confirmed exhausted (no change since 09-17):** all 5 pillars (Golden Visa #1518, second-passport #1517, EB-5 #1516, cost-pillar #1519, Canada #1520) remain Idea/Waiting to Review in NAC Site CMS, untouched by Ray. Zero tasks at `Status=Approved AND Auto-Applicable=true`. Consolidation-plan blockers (#1521 cannibalization plan — Ray's WP admin for the 301s/CPT noindex; #1461 blog 12-H1 fix — render step location still unknown, confirmed not present in any of the 5 accessible repos) unchanged.

**Shipped this run — new finding, not a duplicate (checked existing tasks #1437/#1438/#739/#740 first, all about length/count, none about keyword-intent match):** live-audited `https://nomadassetcollective.com/property-hub-bat-dong-san/` — the designated `surface=hub` landing page for **7 tracked keywords** (2× P0: `đầu tư quốc tịch`, `đầu tư định cư châu âu`; plus `quốc tịch thứ hai`, `chương trình đầu tư định cư`, `định cư nước ngoài`, `đầu tư bất động sản định cư`, `hộ chiếu thứ hai`). Raw `curl` confirmed:
- `<title>` = "NAC Property Hub — Danh mục đầu tư bất động sản toàn cầu" — matches none of the 7 phrases exactly.
- Meta description — same, no exact-phrase match.
- 3× `<h1>` still live (NAC / Danh Mục BĐS & Công Cụ Đầu Tư / NAC Lister — Thêm BĐS Vào Hub) — the existing #1438/#740 defect (Approved, never applied) is confirmed still unfixed today, and it compounds the intent-match problem since Google can't tell which H1 is primary.

Queued **SEO-1522** (🚀 SEO Tasks, P0, Impact 88, Category=Meta, `Auto-Applicable=false`) with a drafted VI title + meta description + H1 rewrite that works the P0/P1 phrases in naturally. Deliberately **not** auto-applied: this exact page is in `scripts/seo-apply.mjs`'s default `LOCKED` list (`nac-residence-index`) — excluded from the cheerio/WP-REST auto-rewrite pipeline by design (hand-maintained flagship SPA). Flagged it as the highest-leverage lever currently available that is **not** gated on Ray's WP admin access, since the fix ships through the `rayvtt/NAC---Property-Hub` repo's own PR→auto-merge flow (edits `NAC-PROPERTY-HUB.html` directly, syncs to WP on merge) rather than through WP admin or the inaccessible blog render pipeline — worth prioritizing over further content drafts now that all 5 queued pillars are drafted and awaiting review.

**Directional (non-GSC) signal, logged as context only, not a ranking claim:** a plain web search for "đầu tư định cư" and for the bare domain surfaced zero `nomadassetcollective.com` results, while several VN competitors (Arton Capital, BSOP, SI Group, dautuquocte.org) ranked prominently. Consistent with the near-zero-impressions GSC state already on file; not itself GSC data, so not written into the rank tracker.

**Indexation check:** nothing shipped in the last 14 days is published — the 5 content-queue drafts (09-12 through 09-16) remain Idea/draft-only; today's task queue entry doesn't touch a live page either (draft-only proposed fix).

**Still BLOCKED ON RAY (unchanged):**
1. Consolidation-plan 301s + CPT noindex (WP admin, unchanged).
2. Where the blog's Notion→HTML render step actually lives (needed before the 12-H1 fix can execute) — unchanged.
3. EB-5 pillar's 5 `[VERIFY]` items — unchanged.
4. The 5 content-queue drafts + the idle SEO Tasks — no Ray decision yet on any of them.

**Next:** either land SEO-1522 directly (title/meta/H1 rewrite in `NAC-PROPERTY-HUB.html`, PR + auto-merge — doesn't need Ray's WP admin) on a future run once it's had a look, or run the same live-audit pass against the other already-indexed, non-locked surfaces (country CLPs) to see if the same keyword-intent mismatch exists there too — that's the next genuinely new lever once this one is actioned.

## 2026-09-17 — Execution tick: goal-keywords.json expanded (37→47); content queue confirmed exhausted, all blockers unchanged

**De-dup check first:** `git log --since=midnight` clean in both repos (last commits were 05:02 UTC auto-syncs, unrelated). 🚀 SEO Tasks, NAC Site CMS, and 🎯 Goal Reviews all show nothing touched today before this run. Rank snapshot `seo/rank-snapshots/2026-09-14.json` was re-fetched by the cron (file timestamp 09-17 05:01) but the data is byte-identical to what was already logged on 09-16 — same 28-day window (2026-08-17→09-13), same headline `{tracked:37, top-3:0, striking:0, page-2:0, deep:0, not-ranking:37}`. **Nothing to defend** — nothing was in top-3 to fall out of, and no fresher GSC pull exists yet.

**Content queue re-verified, genuinely exhausted:** double-checked the 09-16 claim that all 5 pillars (EB-5, second-passport, Golden Visa, cost-pillar, Canada) are drafted — the cost-pillar draft ("Đầu tư định cư cần bao nhiêu tiền?", https://app.notion.com/p/3dc48ec25e86815a9dbec52085180379) was the one I couldn't immediately confirm existed; verified directly in NAC Site CMS that it's real (full bilingual body, filed 09-15, `Status=Idea`). All 5 are `Idea`/`Waiting to Review`/`Not started` — untouched by Ray since filing. Nothing to re-draft.

**Auto-Applicable queue checked, genuinely empty:** the "idle since 2026-05-20" meta-description (×12) and schema.org (×4) tasks that looked stale are **not** stuck in a broken pipeline — none of them are `Status=Approved` (the `seo-apply.yml` daily-cron filter). They're `Snoozed` (the original rows) or `New` (May-20 duplicates of the same rows — a duplicate-row generation bug from that day's audit run, worth a separate cleanup pass but not a ranking blocker). The 8× "No H1 on hub page" tasks that also looked idle ARE `Approved` but `Auto-Applicable=false` by design (structural fix, needs human eyeball) — working as intended, not a bug. **Nothing was runnable via `seo-apply` this run** — no task exists at `Status=Approved AND Auto-Applicable=true`.

**Consolidation-plan / H1-fix blocker re-checked, confirmed genuinely external:** re-examined whether the Notion→WP blog render step (the thing promoting numbered in-body headings to `<h1>`) might live in `nac-marketing-omnichannel/scripts/cms-scheduler` — the one accessible-repo candidate not fully ruled out on 09-16. Read `publish.mjs` directly: it's explicitly disabled (a no-op since a 2026-06-07 mass-mispublish incident) and defers to "the live Notion→WP sync," which isn't implemented in this repo either. Confirmed: the render step genuinely isn't in any of the 5 accessible repos. Task #1461 still needs Ray's answer on where it lives (or a go-ahead to test the "strip numbering" workaround).

**Shipped this run — fallback per the playbook ("queue empty → expand goal-keywords.json"):** added **10 new keywords** for 5 live programs that had zero tracking despite having real, live canonical pages — a pure coverage gap, not manufactured filler:
- Malaysia MM2H: `mm2h là gì` (P1, informational), `định cư malaysia` (P2) → CLP `/property-hub-bat-dong-san/malaysia/`
- Malta MPRP: `định cư malta`, `malta mprp` (P2 each) → CLP `/property-hub-bat-dong-san/malta/` — deliberately did **not** add "quốc tịch malta": NAC's Malta brochure is the MPRP *residency* program, not the separate, much-harder-vetted MEIN citizenship route, so a citizenship-intent keyword would mistarget the page
- Thailand LTR: `định cư thái lan`, `thái lan ltr visa` (P2 each) → CLP `/property-hub-bat-dong-san/thailand/` — checked the brochure title first; it's the LTR (Long-Term Resident) visa, not the separate Thailand Elite membership scheme, so used "ltr visa" not "elite visa"
- New Zealand Active Investor Plus: `golden visa new zealand`, `đầu tư định cư new zealand` (P2 each) → brochure (no CLP exists for NZ)
- St Kitts & Nevis CBI: `quốc tịch st kitts và nevis` (P2) → brochure (no CLP)
- Montenegro RBI: `định cư montenegro` (P2) → brochure (no CLP)

All 6 target URLs live-verified (curl, 200 OK) before committing. `_meta.updated` bumped to 2026-09-17. Total tracked keywords: 37 → **47**. Committed + pushed to `claude/serene-fermat-u20tsu`.

**Indexation check:** nothing shipped in the last 14 days is published — the 5 content-queue drafts (09-12 through 09-16) remain Idea/draft-only, nothing new to check.

**Still BLOCKED ON RAY (unchanged):**
1. Consolidation-plan 301s + CPT noindex (WP admin).
2. Where the blog's Notion→HTML render step actually lives (re-confirmed not in any of the 5 accessible repos this run) — needed before the 12-H1 fix (#1461) can execute at all.
3. EB-5 pillar's 5 `[VERIFY]` items (unchanged).
4. The 5 content-queue drafts + none of the 16 idle SEO Tasks have had a Ray decision.

**Next:** the keyword universe now covers 14 of NAC's 18 live country programs (still gapped: UAE has only a generic "đầu tư định cư dubai" hub keyword — fine, already covered; Spain is a closed/legacy program, deliberately not tracked; Nauru and Australia's brochure specifically are low-priority/already covered via the hub CLP keyword). Next run: either the duplicate-row Notion cleanup (12+4 stale May-20 rows cluttering the SEO Tasks triage — low priority, doesn't block ranking), or keep pinging Ray on the 3 blockers above since content + keyword-expansion levers are now both exhausted for this cycle.

## 2026-09-16 — Execution tick: Canada pillar drafted; H1-fix blocker root-caused (not a Notion edit)

**De-dup check first:** `git log --since=midnight` clean in both repos; 🚀 SEO Tasks and NAC Site CMS showed nothing touched yet today. Rank snapshot is still 2026-09-14 (0/37 top-3) — no fresher GSC pull; nothing to defend since nothing is in top-3 to fall out of.

**Blocked item re-investigated (task #1461 / #1521, 4 days blocked):** the 09-12 consolidation plan assumed Claude could fix the Greece article's 12-H1 defect "via the CMS pipeline, no WP admin needed." Live-probed the article's actual HTML and cross-checked against the Notion source: all 12 mis-rendered headings are ordinary Heading_2 blocks in Notion — identical in type to sibling headings that render correctly as `<h2>` on the same page. So this isn't a Notion heading-level mistake; some render step outside Notion (WP theme or a Notion→WP sync/plugin) promotes headings matching a numbered "N. " prefix to `<h1>`, and that code isn't present in any of the 5 repos accessible from this session. **Not executable as a pure content edit** — corrected task #1461's and #1521's notes accordingly and flagged the decision Ray needs (where that render step actually lives, or a green light to test stripping the numbering as an unverified workaround). No live change made.

**Shipped this run:**
- **SEO-1520 (Canada pillar) → drafted, verified, and filed.** Delegated the bilingual VI+EN draft to `content-blog-writer`, which came back tool-limited (no WebSearch/Notion/git in that sub-session) — completed the remaining required steps directly: live-verified against `ircc.canada.ca`, filed to NAC Site CMS, updated the SEO task, committed and pushed the campaign record.
  - **Caught a real error before filing**: the sub-agent's draft (and the original SEO-1520 brief) assumed the Start-up Visa was still open. Live IRCC check found the opposite — SUV stopped issuing new commitment certificates 31/12/2025 and closed to new filings entirely 30/06/2026 (narrow transition window only), with an unspecified replacement pilot announced. Rewrote the article (both languages) before filing to lead with PNP entrepreneur streams as the route genuinely open in 2026, not SUV.
  - Filed as a **draft**: https://app.notion.com/p/3dd48ec25e868141b899fa9f31a7675a (`Status=Idea`, `Reviewed by NAC?=Waiting to Review`, `Published?=Not started`).
  - 12 `[VERIFY]` items left open (bilingually) — mostly per-province PNP thresholds, genuinely volatile and correctly left unstated rather than guessed.
  - Campaign record: `nac-marketing-omnichannel/campaigns/2026-09-canada-investment-migration/`, commit `d344143` on `claude/blissful-noether-86ngth` (pushed).
  - This was the last un-shipped item in the 07-24 content queue (EB-5/second-passport/Golden Visa/cost-pillar all already drafted; EB-5 additionally has 5 VERIFY items blocking it).

**Indexation check:** nothing shipped in the last 14 days is published — Golden Visa (09-13), second-passport (09-14), cost-pillar (09-15) and Canada (today) are all still Idea/draft-only in NAC Site CMS.

**Still BLOCKED ON RAY:**
1. Consolidation-plan 301s + CPT noindex (WP admin, unchanged).
2. **New**: where the blog's Notion→HTML render step actually lives (needed before the 12-H1 fix can be executed at all) — see above.
3. EB-5 pillar's 5 `[VERIFY]` items (unchanged from 09-14).

**Next:** the P1 content queue from 07-24 is now fully drafted; next run should either expand `goal-keywords.json` / run an indexation-and-on-page audit, or advance the Canada pillar's `[VERIFY]` closure once Ray weighs in on scope. Content queue is otherwise exhausted until Ray unblocks the structural item.

## 2026-09-14 — Goal review

- **Tracked**: 37  ·  🥇 top-3: **0** (+0)  ·  🎯 striking: 0  ·  📄 page-2: 0  ·  🕳️ deep: 0  ·  ∅ not-ranking: 37
- **Avg position** (ranked set): —
- **Gainers**: —
- **Regressions**: —
- **Content gaps** (no page yet): hộ chiếu thứ hai, thị thực vàng, golden visa là gì, eb-5, thẻ xanh mỹ, đầu tư định cư mỹ, đầu tư định cư canada, chi phí đầu tư định cư, đầu tư định cư cần bao nhiêu tiền, đầu tư định cư giá rẻ
- **Quick wins** (striking 4–10, one push to top-3): —
## 2026-09-14 — Execution tick: Second-passport pillar drafted; EB-5 mislabel corrected

**De-dup check first:** git log since midnight (both repos) + 🚀 SEO Tasks + NAC Site CMS all clean — no run had touched anything yet today. Rank snapshot is still 2026-09-01 (0/37 top-3) — no fresher GSC pull exists, so nothing to defend since nothing is in top-3 to fall out of.

**Correction to yesterday's "Next" note:** 09-13 listed the US/EB-5 pillar as still `New` in the content queue. It is not — **Task 1516 (US/EB-5) was already `Approved` and drafted on 2026-09-12** ("EB-5 và thẻ xanh Mỹ: chi phí thật, rủi ro thật, và khi nào một hộ chiếu khác đi nhanh hơn," filed to NAC Site CMS as Idea/Waiting to Review, campaign record at `nac-marketing-omnichannel/campaigns/2026-09-eb5-green-card-pillar/`). Yesterday's de-dup checked SEO-1518 (Golden Visa) but not 1516, so the "still New" line was wrong — flagging so nobody redrafts it. It carries **5 unresolved `[VERIFY]` items** (RIA inflation threshold 2027, Regional Center renewal, VN visa queue, I-526E/I-829 processing times, USCIS fee schedule) blocking publish — Ray's call, not auto-resolvable.

**Shipped this run:**
- **SEO-1517 → drafted and filed.** Full bilingual (VI ≈2,880 / EN ≈2,210 words) pillar "Hộ chiếu thứ hai / Quốc tịch thứ hai" via `content-blog-writer` + `/copy-write-vi` pass. Covers 6 verified-active CBI programmes (St Kitts & Nevis, Antigua & Barbuda, Grenada, Dominica, Saint Lucia, Türkiye) — every threshold/timeline traced to Notion (🔀 So Sánh Data, 🔖 Brochures Meta-data, 🏠 Property Listings, with source+date noted per figure, e.g. St Kitts's newer 147-day/120-180-day post-biometric-mandate numbers superseding an older Brochures Meta-data figure). Malta CBI/MEIN + Vanuatu/Jordan/Egypt/Nauru/Austria/Hungary checked and explicitly omitted — no verifiable current figure in Notion, not guessed.
  - Filed as a **draft** in NAC Site CMS: https://app.notion.com/p/3db48ec25e868142867cc752457b2f4d (`Status=Idea`, `Reviewed by NAC?=Waiting to Review`, `Published?=Not started` — nothing published).
  - One `[VERIFY]` left open (both languages): the specific VN Law on Nationality provision on dual citizenship after naturalizing abroad — needs a nationality lawyer's confirmation before publish, not resolvable from Notion data.
  - SEO-1517 updated with a note + commit link; `Status` left at `New` (editorial drafts don't flip to `Applied` — that's auto-fixes only).
  - Campaign record: `nac-marketing-omnichannel/campaigns/2026-09-second-passport-la-gi/` (`campaign.md` + `article.md`), commit `1ce451c` on `claude/nac-marketing-omnichannel-vh7YG`, confirmed on remote.
  - Internal-link deviation from the original brief: the brief's suggested `/citizenships/` path doesn't exist on the live site (see consolidation-plan finding below) — linked to the real live URLs instead (St Kitts/Antigua brochures, Turkey CLP, Property Hub root for "quốc tịch thứ hai" per its `target_url`).

**Indexation check:** nothing new in the last 14 days is published/indexable — Golden Visa (09-13) and second-passport (today) are both draft-only.

**Still BLOCKED ON RAY, now day 2:**
1. **Consolidation plan H1 fix + 301s** (`seo/consolidation-plan-2026-09.md`) — task #1521 (the cannibalization finding) shows `Approved`, but the two actual H1-fix action tasks (#761 Snoozed, #1461 New) are **not** approved, and the plan doc's own text is explicit: "nothing changes live until you say go." Treating the parent-finding approval as "yes, draft a plan" (which happened) — not as a green light to edit the live Greece article's headings. **Not auto-applied this run.** This is the highest-leverage item on the board and has now sat 2 days — needs an explicit yes/no from Ray, not just prioritization.
2. **EB-5 pillar's 5 `[VERIFY]` items** (above) — needs Ray's confirmation before it can move past draft.

**Next:** cost pillar (SEO-1519, P1/impact 78) is the only remaining un-shipped content-queue item — advance it next run. Ask Ray directly (again) on the H1-fix go/no-go and the EB-5 verify items, since both are now blocking real progress rather than lack of execution capacity.


**De-dup check first:** the 2026-09-10 entry claimed the "Thị thực vàng (Golden Visa) là gì" pillar (SEO-1518) was "kicked off … as a review draft." Verified via direct Notion search — **no such page existed.** The 09-10 run primed the brief but the draft was never actually written or filed. Treating that as not-shipped and redoing it properly this run, rather than re-logging a second "primed" entry.

**No regressions to defend.** Latest rank snapshot is still 2026-09-01 (0/37 top-3, all not-ranking) — no fresher GSC pull exists yet; nothing to defend since nothing is in top-3 to fall out of.

**Shipped this run:**
- **SEO-1518 → drafted and filed for real.** Full bilingual (VI ≈2,150 / EN ≈1,950 words) pillar "Thị thực vàng (Golden Visa) là gì?" via `content-blog-writer` + `/copy-write-vi` pass (6 translationese fixes). Comparison table covers 9 verified-active programmes (Hy Lạp, Síp, Malta, UAE, Bồ Đào Nha, Ý, Malaysia, Panama, New Zealand) + 4 verified closed/changed (Spain, Portugal property route, Australia, Panama threshold) — every figure traced to Notion (🔀 So Sánh Data, 🔖 Brochures Meta-data, 🏠 Property Listings); no number invented, unverifiable countries (UK, Singapore, Vietnam, US EB-5) omitted rather than guessed.
  - Filed as a **draft** in NAC Site CMS: https://app.notion.com/p/3da48ec25e86814889e5fc9eb393b5d8 (`Status=Idea`, `Reviewed by NAC?=Waiting to Review`, `Published?=Not started` — nothing published).
  - SEO-1518 updated with a note + Commit/Revision link to the draft; `Status` left at `New` (not `Applied` — that's reserved for auto-applied technical fixes).
  - Campaign record: `nac-marketing-omnichannel/campaigns/2026-09-golden-visa-la-gi/` (`campaign.md` + `article.md`, full VI/EN body + JSON-LD stub + SEO/AEO notes).
  - This is the cluster-hub pillar — internal-links down to 9 country CLPs/brochures; reciprocal links **up** from the 4 sibling Golden Visa country articles (Greece/Portugal/Spain/UAE) are still open, queued for `seo-aeo-optimizer` at publish.

**Indexation check:** nothing else shipped in the last 14 days to check (the only other log entry since was the PR #402 CLP title/H1 fix, already >14 days old). The new pillar is draft-only, not indexable yet.

**Still BLOCKED ON RAY (unchanged, now day 1 of the consolidation plan):** `seo/consolidation-plan-2026-09.md` (written 2026-09-12) — the 20×301 redirect map + CPT noindex need Ray's WP admin go-ahead; the Greece-article H1 fix is flagged as Claude's to execute but the plan's own text still reads "nothing changes live until you say go," so it was **not** auto-applied this run pending that explicit go (SEO Tasks #761/#1461 confirmed still Snoozed/New, not Approved).

**Next:** continue the content queue (US/EB-5 pillar, second-passport pillar, cost pillar — all still `New` in 🚀 SEO Tasks) on the next run; ask Ray directly about greenlighting the consolidation-plan H1 fix since it's the highest-leverage item and has sat since 09-12.

## 2026-09-10 — Weekly activities RESTART

**Root cause of the 7-week flatline:** measurement ran clean every cycle (07-24 → 09-01, all **0/37** not-ranking, avg position —), but **all 6 tasks queued on 07-24 are still `New` — nothing shipped.** Rankings can't move while briefs sit unexecuted and the structural blockers stand.

**Cadence changed to WEEKLY (this restart):**
- `goal-review.yml` cron: bi-weekly (1st/15th) → **weekly, every Monday 09:00 UTC** (measurement half).
- New **weekly execution Routine** (Tuesdays ~09:00 ICT, fresh session, notifies Ray): reads the fresh snapshot, defends any regression first, then **advances ONE queued task to a shipped draft each week** (drafts only) + logs + reports. The loop now drives execution, not just measurement.

**Primed this week:** kicked off the #1 top-of-funnel pillar — **"Thị thực vàng (Golden Visa) là gì"** (targets `thị thực vàng` + `golden visa là gì`, impact 80) — via the /blog-article pipeline as a review draft, internal-linking down to every program CLP. First artifact moving queued-brief → drafted since baseline.

**BLOCKED ON RAY — the real ranking lever (still unaddressed after 7 weeks):** the structural fix outranks all net-new content, because it unblocks pages that ALREADY have content:
1. **Cannibalization** — pick ONE canonical URL per program (recommend the CLP), 301 the competing `/residences/` + blog-overview URLs. Needs Ray's go on live-URL 301s.
2. **Multiple H1s (×12)** on the `/residences/` + `/citizenships/` WP template — needs the theme/template edit.
Until these land, program keywords (Hy Lạp, Malta, BĐN, Thổ…) stay split and can't reach top-3 no matter how much content ships.

**Next:** measurement Mon 2026-09-14 · working session Tue 2026-09-15.

## 2026-09-01 — Goal review

- **Tracked**: 37  ·  🥇 top-3: **0** (+0)  ·  🎯 striking: 0  ·  📄 page-2: 0  ·  🕳️ deep: 0  ·  ∅ not-ranking: 37
- **Avg position** (ranked set): —
- **Gainers**: —
- **Regressions**: —
- **Content gaps** (no page yet): hộ chiếu thứ hai, thị thực vàng, golden visa là gì, eb-5, thẻ xanh mỹ, đầu tư định cư mỹ, đầu tư định cư canada, chi phí đầu tư định cư, đầu tư định cư cần bao nhiêu tiền, đầu tư định cư giá rẻ
- **Quick wins** (striking 4–10, one push to top-3): —
## 2026-08-15 — Goal review

- **Tracked**: 37  ·  🥇 top-3: **0** (+0)  ·  🎯 striking: 0  ·  📄 page-2: 0  ·  🕳️ deep: 0  ·  ∅ not-ranking: 37
- **Avg position** (ranked set): —
- **Gainers**: —
- **Regressions**: —
- **Content gaps** (no page yet): hộ chiếu thứ hai, thị thực vàng, golden visa là gì, eb-5, thẻ xanh mỹ, đầu tư định cư mỹ, đầu tư định cư canada, chi phí đầu tư định cư, đầu tư định cư cần bao nhiêu tiền, đầu tư định cư giá rẻ
- **Quick wins** (striking 4–10, one push to top-3): —
## 2026-08-01 — Goal review

- **Tracked**: 37  ·  🥇 top-3: **0** (+0)  ·  🎯 striking: 0  ·  📄 page-2: 0  ·  🕳️ deep: 0  ·  ∅ not-ranking: 37
- **Avg position** (ranked set): —
- **Gainers**: —
- **Regressions**: —
- **Content gaps** (no page yet): hộ chiếu thứ hai, thị thực vàng, golden visa là gì, eb-5, thẻ xanh mỹ, đầu tư định cư mỹ, đầu tư định cư canada, chi phí đầu tư định cư, đầu tư định cư cần bao nhiêu tiền, đầu tư định cư giá rẻ
- **Quick wins** (striking 4–10, one push to top-3): —
## 2026-07-24 — Goal review + strategist pass

**Baseline (first run with real GSC data).** 37 keywords · 🥇 top-3: **0** · 🎯 striking: 0 · 📄 page-2: 0 · 🕳️ deep: 0 · ∅ not-ranking: **37** · avg position: —. GSC shows only 14 organic queries in 28 days (young, near-invisible site for these terms).

**Diagnosis — the blocker is STRUCTURAL, not a content shortage:**
1. **Cannibalization** — each program keyword has ≥3 competing NAC URLs (CLP + /residences/ + blog overview). Google splits the signal; no single page is strong enough for top-3.
2. **Multiple H1s (×12)** on the /residences/ + /citizenships/ template (already in the task queue) — destroys topical focus on every program page.
3. ✅ CLP title/H1 fix shipped today (PR #402) — resolves the old "No H1 on CLP" tasks; they auto-clear on the next audit.

**Queued this run (6 tasks → 🚀 SEO Tasks DB, all human-review):**
- US / EB-5 pillar — đầu tư định cư mỹ · eb-5 · thẻ xanh mỹ  (P1, impact 90)
- Second-passport pillar — hộ chiếu thứ hai · quốc tịch thứ hai  (P1, 85)
- Golden Visa explainer — thị thực vàng · golden visa là gì  (P1, 80)
- Cost pillar — chi phí · cần bao nhiêu tiền · giá rẻ  (P1, 78)
- Cannibalization audit — Greece/Malta/Portugal/Turkey consolidation  (P1, 72)
- Canada pillar — đầu tư định cư canada  (P2, 55)

**Path to top-3:** (1) consolidation decision — pick ONE canonical URL per program, 301 the rest [Ray's call]; (2) fix the 12-H1 template [queued]; (3) ship the 5 pillars via /blog-article. Expected: on-page movement 2–6 weeks · new pillars ranking 1–3 months · competitive head terms a quarter+.

**Content gaps (no page yet):** hộ chiếu thứ hai, thị thực vàng, golden visa là gì, eb-5, thẻ xanh mỹ, đầu tư định cư mỹ, đầu tư định cư canada, chi phí đầu tư định cư, đầu tư định cư cần bao nhiêu tiền, đầu tư định cư giá rẻ.

**Next review:** 2026-08-07.
