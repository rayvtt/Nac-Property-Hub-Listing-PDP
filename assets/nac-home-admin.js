/* NAC homepage — staff tools (in-page copy/design/video editor, section sort,
   Consulting Monitor). Moved OUT of the public homepage on 2026-11-30 so the
   page that visitors and crawlers download carries no staff-only markup.
   The homepage (NAC---Property-Hub/NAC-HOMEPAGE-V2.html) loads this file only
   when the URL has ?edit=1, ?sort=1 or ?consulting=1, and marks that view
   noindex. Everything here used to live inline in the homepage; the logic is
   unchanged. It talks to the page through window.NACHome (curLang,
   pauseAcc, order). Security never depended on this markup being hidden:
   the editor needs Ray's GitHub token and the monitor's key is checked by
   the NAC-Dashboard worker. */
(function(){
  "use strict";
  if (window.__nacHomeAdmin) return;
  window.__nacHomeAdmin = true;
  var H = window.NACHome;
  if (!H) { console.warn("nac-home-admin: window.NACHome missing — homepage too old?"); return; }
  var curLang = H.curLang;

  var CSS = "/* ============ section sort panel (admin: add ?sort=1 to the URL) ============ */\n.sortp{display:none;position:fixed;right:18px;bottom:18px;z-index:120;width:250px;background:#fff;border:1px solid var(--line);border-radius:18px;box-shadow:var(--shadow-lg);padding:16px;font-size:13px}\n.sortp.on{display:block}\n.sortp h6{font-size:11px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;color:var(--brand);margin-bottom:4px}\n.sortp small{display:block;color:var(--slate);font-size:11px;margin-bottom:10px}\n.sortp ol{list-style:none;display:flex;flex-direction:column;gap:6px}\n.sortp li{display:flex;align-items:center;gap:8px;background:var(--cream-2);border:1px solid var(--line);border-radius:10px;padding:7px 10px;cursor:grab}\n.sortp li.drag{opacity:.4}\n.sortp li .grip{color:#aab2dd;font-size:14px;letter-spacing:-1px}\n.sortp li span{flex:1;font-weight:500}\n.sortp li button{border:0;background:transparent;cursor:pointer;color:var(--slate);font-size:13px;padding:2px 4px;border-radius:6px}\n.sortp li button:hover{background:#fff;color:var(--navy)}\n.sortp-btns{display:flex;gap:8px;margin-top:12px}\n.sortp-btns button{flex:1;border:0;border-radius:99px;padding:9px 0;font-family:var(--sans);font-size:12px;font-weight:700;cursor:pointer}\n.sortp-save{background:var(--brand);color:#fff}\n.sortp-reset{background:var(--cream-2);color:var(--slate)}\n\n/* ============ in-page copy editor (admin: add ?edit=1 to the URL) ============ */\nbody.editing [data-copy]{outline:1.5px dashed rgba(244,98,42,.55);outline-offset:3px;border-radius:4px;cursor:text;min-width:14px}\nbody.editing [data-copy]:hover,body.editing [data-copy]:focus{outline-color:var(--orange);background:rgba(244,98,42,.07)}\nbody.editing [data-copy].edited{outline:2px solid #18b26b}\n.editp{display:none;position:fixed;left:18px;bottom:18px;z-index:120;width:270px;background:#fff;border:1px solid var(--line);border-radius:18px;box-shadow:var(--shadow-lg);padding:16px;font-size:13px;color:var(--ink)}\n.editp.on{display:block}\n.editp h6{font-size:11px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;color:var(--brand);margin-bottom:4px}\n.editp small{display:block;color:var(--slate);font-size:11px;line-height:1.5;margin-bottom:10px}\n.editp-count{font-size:12.5px;margin-bottom:10px}\n.editp-count b{color:var(--orange);font-size:16px}\n.editp input{width:100%;border:1px solid var(--line);border-radius:10px;padding:9px 12px;font-family:var(--sans);font-size:12px;margin-bottom:10px;background:var(--cream-2);color:var(--ink)}\n.editp-btns{display:flex;gap:8px}\n.editp-btns button{flex:1;border:0;border-radius:99px;padding:10px 0;font-family:var(--sans);font-size:12px;font-weight:700;cursor:pointer}\n.editp-pub{background:var(--orange);color:#fff}\n.editp-cancel{background:var(--cream-2);color:var(--slate)}\n.editp-msg{margin-top:10px;font-size:11.5px;color:var(--slate);line-height:1.5;min-height:16px}\n.editp-logbtn{width:100%;margin-top:10px;border:0;background:transparent;color:var(--brand);font-family:var(--sans);font-size:11.5px;font-weight:700;letter-spacing:.4px;cursor:pointer;text-align:left;padding:0}\n.editp-log{display:none;margin-top:8px;max-height:200px;overflow-y:auto;border-top:1px solid var(--line);padding-top:8px}\n.editp-log-item{padding:7px 0;border-bottom:1px solid var(--cream-2);font-size:11px;line-height:1.45}\n.editp-log-item b{display:block;color:var(--brand);font-weight:600;font-size:10.5px;letter-spacing:.3px}\n.editp-log-item span{color:var(--slate);word-break:break-word}\n/* ============ Consulting monitor (staff/partner only: add ?consulting=1 to the URL) ============ */\n.consultov{display:none;position:fixed;inset:0;z-index:200;background:rgba(0,10,34,.6);align-items:center;justify-content:center;padding:20px}\n.consultov.on{display:flex}\n.consultp{background:#fff;border-radius:var(--radius);box-shadow:var(--shadow-lg);width:100%;max-width:920px;max-height:88vh;overflow-y:auto;padding:24px;color:var(--ink);font-family:var(--sans)}\n.consultp h5{font-size:12px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;color:var(--brand);margin-bottom:4px}\n.consultp .sub{color:var(--slate);font-size:12px;margin-bottom:16px}\n.consultp label{display:block;font-size:11px;font-weight:600;color:var(--slate);margin-bottom:4px;margin-top:10px}\n.consultp input,.consultp select,.consultp textarea{width:100%;border:1px solid var(--line);border-radius:10px;padding:9px 12px;font-family:var(--sans);font-size:13px;background:var(--cream-2);color:var(--ink)}\n.consultp textarea{min-height:70px;resize:vertical}\n.consultp select[multiple]{min-height:100px}\n.consult-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}\n.consult-row3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px}\n@media(max-width:600px){.consult-row,.consult-row3{grid-template-columns:1fr}}\n.consultp button{border:0;border-radius:99px;padding:10px 20px;font-family:var(--sans);font-size:12.5px;font-weight:700;cursor:pointer;margin-top:14px}\n.consult-btn-primary{background:var(--orange);color:#fff}\n.consult-btn-ghost{background:var(--cream-2);color:var(--slate);margin-left:8px}\n.consult-close{position:absolute;top:16px;right:20px;background:transparent;color:var(--slate);font-size:20px;cursor:pointer;margin:0;padding:4px}\n.consult-msg{font-size:12px;color:var(--slate);margin-top:8px}\n.consult-table{width:100%;border-collapse:collapse;font-size:12px;margin-top:10px}\n.consult-table th{text-align:left;padding:6px 8px;border-bottom:2px solid var(--line);color:var(--slate);font-weight:700;font-size:10.5px;text-transform:uppercase;letter-spacing:.4px}\n.consult-table td{padding:7px 8px;border-bottom:1px solid var(--cream-2);vertical-align:top}\n.consult-badge{display:inline-block;font-size:10px;padding:2px 8px;border-radius:10px;font-weight:600;background:var(--cream-2);color:var(--slate)}\n.consult-section-head{display:flex;align-items:center;gap:8px;margin-top:26px;margin-bottom:6px}\n.consult-section-head h5{margin:0}\n.consult-section-head button{margin:0;padding:5px 12px;font-size:11px}\n.consult-kyc-sec{border:1px solid var(--line);border-radius:12px;margin-bottom:10px;overflow:hidden}\n.consult-kyc-sech{padding:10px 13px;font-size:12px;font-weight:700;background:var(--cream-2);color:var(--ink)}\n.consult-kyc-grid{padding:12px;display:grid;grid-template-columns:1fr 1fr;gap:12px}\n@media(max-width:600px){.consult-kyc-grid{grid-template-columns:1fr}}\n.consult-kyc-f label{margin-top:0}\n.consult-kyc-f.wide{grid-column:1/-1}\n.consult-kyc-prog{display:flex;align-items:center;gap:10px;margin:6px 0 2px}\n.consult-kyc-bar{flex:1;height:6px;background:var(--cream-2);border-radius:99px;overflow:hidden}\n.consult-kyc-bar>i{display:block;height:100%;width:0;background:var(--orange);transition:width .25s}\n.consult-kyc-pct{font-size:11px;color:var(--slate);white-space:nowrap}\n/* video-hero manager (opens from the editor) */\n.vidmgr{display:none;position:fixed;right:18px;bottom:18px;z-index:130;width:340px;max-width:calc(100vw - 36px);max-height:82vh;overflow:auto;background:#fff;border:1px solid var(--line);border-radius:18px;box-shadow:var(--shadow-lg);padding:16px;color:var(--ink)}\n.vidmgr.on{display:block}\n.vidmgr h6{font-size:11px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;color:var(--brand);margin-bottom:4px}\n.vidmgr small{display:block;color:var(--slate);font-size:11px;line-height:1.5;margin-bottom:12px}\n.vidmgr-list{display:flex;flex-direction:column;gap:8px;margin-bottom:12px}\n.vidmgr-row{display:flex;align-items:center;gap:9px;background:var(--cream-2);border:1px solid var(--line);border-radius:12px;padding:8px;transition:box-shadow .2s,opacity .2s}\n.vidmgr-row.drag{opacity:.4}\n.vidmgr-row.over{box-shadow:0 0 0 2px var(--orange)}\n.vidmgr-grip{cursor:grab;color:var(--slate);font-size:15px;line-height:1;flex:none;padding:2px;touch-action:none}\n.vidmgr-row video{width:52px;height:34px;object-fit:cover;border-radius:6px;background:#050d24;flex:none}\n.vidmgr-row .vidmgr-meta{flex:1;min-width:0}\n.vidmgr-row input{width:100%;border:0;background:transparent;font-family:var(--sans);font-size:12px;font-weight:600;color:var(--ink);padding:2px 0}\n.vidmgr-row input:focus{outline:0;border-bottom:1px solid var(--orange)}\n.vidmgr-row .vidmgr-src{display:block;font-size:9.5px;color:var(--slate);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.vidmgr-del{border:0;background:transparent;color:#c0392b;font-size:15px;cursor:pointer;flex:none;padding:2px 4px;line-height:1}\n.vidmgr-libtoggle{width:100%;border:1px dashed var(--line);background:var(--cream-2);color:var(--brand);border-radius:10px;padding:9px 0;font-size:11.5px;font-weight:700;cursor:pointer;margin-bottom:10px}\n.vidmgr-libtoggle.on{background:var(--brand);color:#fff;border-style:solid}\n.vidmgr-lib{display:none;grid-template-columns:1fr 1fr;gap:7px;margin-bottom:12px;max-height:230px;overflow-y:auto;padding:2px}\n.vidmgr-lib.on{display:grid}\n.vidmgr-libcard{position:relative;border-radius:10px;overflow:hidden;cursor:pointer;border:1px solid var(--line);background:#050d24;aspect-ratio:16/10}\n.vidmgr-libcard video{width:100%;height:100%;object-fit:cover;display:block}\n.vidmgr-libcard span{position:absolute;left:0;right:0;bottom:0;padding:4px 6px;font-size:9.5px;font-weight:600;color:#fff;background:linear-gradient(to top,rgba(0,6,26,.9),transparent);line-height:1.2}\n.vidmgr-libcard::after{content:\"＋\";position:absolute;top:4px;right:5px;width:17px;height:17px;border-radius:50%;background:var(--orange);color:#fff;font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .2s}\n.vidmgr-libcard:hover::after{opacity:1}\n.vidmgr-libcard.inuse{opacity:.4;cursor:default}\n.vidmgr-libcard.inuse::after{content:\"✓\";background:#2e7d32;opacity:1}\n.vidmgr-libempty{grid-column:1/-1;text-align:center;font-size:11px;color:var(--slate);padding:16px 0}\n.vidmgr-add{display:flex;gap:6px;margin-bottom:8px}\n.vidmgr-add input{flex:1;border:1px solid var(--line);border-radius:10px;padding:8px 10px;font-size:11.5px;background:var(--cream-2);color:var(--ink)}\n.vidmgr-add button{border:0;background:var(--brand);color:#fff;border-radius:10px;padding:0 13px;font-size:16px;font-weight:700;cursor:pointer}\n.vidmgr-drop{border:1.5px dashed var(--line);border-radius:12px;padding:14px;text-align:center;font-size:11px;color:var(--slate);cursor:pointer;margin-bottom:12px;transition:border-color .2s,background .2s}\n.vidmgr-drop.over{border-color:var(--orange);background:rgba(244,98,42,.06)}\n.vidmgr-drop b{color:var(--brand)}\n.vidmgr-btns{display:flex;gap:8px}\n.vidmgr-btns button{flex:1;border:0;border-radius:99px;padding:10px 0;font-size:12px;font-weight:700;cursor:pointer}\n.vidmgr-save{background:var(--orange);color:#fff}\n.vidmgr-close{background:var(--cream-2);color:var(--slate)}\n.vidmgr-msg{margin-top:10px;font-size:11px;color:var(--slate);line-height:1.5;min-height:14px}\n/* design editor panel */\n.dsgn{display:none;position:fixed;right:18px;top:18px;z-index:130;width:290px;max-width:calc(100vw - 36px);max-height:92vh;overflow:auto;background:#fff;border:1px solid var(--line);border-radius:18px;box-shadow:var(--shadow-lg);padding:16px;color:var(--ink)}\n.dsgn.on{display:block}\n.dsgn h6{font-size:11px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;color:var(--brand);margin-bottom:4px}\n.dsgn small{display:block;color:var(--slate);font-size:11px;line-height:1.5;margin-bottom:10px}\n.dsgn-sel{font-size:11.5px;font-weight:700;color:var(--orange);margin-bottom:10px;min-height:14px;word-break:break-word}\n.dsgn-row{display:flex;align-items:center;gap:8px;margin-bottom:9px;font-size:11.5px;color:var(--ink)}\n.dsgn-row>span:first-child{flex:0 0 74px;color:var(--slate);font-weight:600}\n.dsgn-row select,.dsgn-row input[type=range]{flex:1;min-width:0}\n.dsgn-row select{border:1px solid var(--line);border-radius:8px;padding:6px 8px;font-family:var(--sans);font-size:11.5px;background:var(--cream-2);color:var(--ink)}\n.dsgn-row input[type=color]{width:34px;height:26px;border:1px solid var(--line);border-radius:7px;background:none;padding:0;cursor:pointer;flex:0 0 auto}\n.dsgn-row b{flex:0 0 44px;text-align:right;font-size:11px;color:var(--brand)}\n.dsgn-align{display:inline-flex;gap:4px;flex:1}\n.dsgn-align button{flex:1;border:1px solid var(--line);background:var(--cream-2);border-radius:7px;padding:5px 0;cursor:pointer;font-size:13px;color:var(--slate)}\n.dsgn-align button.on{background:var(--brand);color:#fff;border-color:var(--brand)}\n.dsgn-clear{border:0;background:transparent;color:#c0392b;font-size:12px;cursor:pointer;flex:0 0 auto;padding:2px 4px}\n.dsgn-check{display:flex;align-items:center;gap:7px;font-size:11.5px;color:var(--ink);margin:12px 0 8px;cursor:pointer}\n.dsgn-reset{width:100%;border:1px solid var(--line);background:var(--cream-2);color:var(--slate);border-radius:99px;padding:8px 0;font-size:11.5px;font-weight:700;cursor:pointer;margin-bottom:12px}\n.dsgn-btns{display:flex;gap:8px}\n.dsgn-btns button{flex:1;border:0;border-radius:99px;padding:10px 0;font-size:12px;font-weight:700;cursor:pointer}\n.dsgn-save{background:var(--orange);color:#fff}\n.dsgn-close{background:var(--cream-2);color:var(--slate)}\n.dsgn-msg{margin-top:10px;font-size:11px;color:var(--slate);line-height:1.5;min-height:14px}\n/* selection affordance while in design mode */\nbody.designing [data-copy],body.designing [data-sec]{cursor:pointer}\nbody.designing .dsgn-target{outline:2px dashed var(--orange);outline-offset:2px}\n/* reorder mode */\n.reord{display:none;position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:130;background:#fff;border:1px solid var(--line);border-radius:14px;box-shadow:var(--shadow-lg);padding:12px 16px;display:none;align-items:center;gap:14px;font-size:12.5px;color:var(--ink);flex-wrap:wrap;max-width:calc(100vw - 24px)}\n.reord.on{display:flex}\n.reord b{font-weight:700;color:var(--brand)}\n.reord-btns{display:flex;gap:8px}\n.reord-btns button{border:0;border-radius:99px;padding:9px 16px;font-size:12px;font-weight:700;cursor:pointer}\n.reord-save{background:var(--orange);color:#fff}\n.reord-close{background:var(--cream-2);color:var(--slate)}\n.reord-msg{font-size:11.5px;color:var(--slate);flex-basis:100%}\nbody.reordering [data-reorder]>*{outline:1.5px dashed rgba(244,98,42,.5);outline-offset:-2px;cursor:grab}\nbody.reordering [data-reorder]>*.reord-drag{opacity:.4}\nbody.reordering [data-reorder]>*.reord-over{outline:2px solid var(--orange)}\n";
  var HTML = "<!-- ============ section sort panel (admin: ?sort=1) ============ -->\n<aside class=\"sortp\" id=\"sortp\" aria-label=\"Section order\">\n  <h6 data-vi=\"Sắp xếp bố cục\" data-en=\"Arrange layout\">Sắp xếp bố cục</h6>\n  <small data-vi=\"Kéo-thả hoặc dùng ▲▼ — trang đổi ngay theo thứ tự.\" data-en=\"Drag or use ▲▼ — the page reorders instantly.\">Kéo-thả hoặc dùng ▲▼ — trang đổi ngay theo thứ tự.</small>\n  <ol id=\"sortList\"></ol>\n  <div class=\"sortp-btns\">\n    <button type=\"button\" class=\"sortp-save\" id=\"sortSave\" data-vi=\"Lưu\" data-en=\"Save\">Lưu</button>\n    <button type=\"button\" class=\"sortp-reset\" id=\"sortReset\" data-vi=\"Mặc định\" data-en=\"Reset\">Mặc định</button>\n  </div>\n</aside>\n\n<!-- ============ Consulting monitor (staff/partner only: ?consulting=1) ============ -->\n<div class=\"consultov\" id=\"consultOv\">\n  <div class=\"consultp\" id=\"consultPanel\" style=\"position:relative\">\n    <button type=\"button\" class=\"consult-close\" id=\"consultClose\">&times;</button>\n\n    <div id=\"consultLock\">\n      <h5>NAC Consulting Monitor</h5>\n      <div class=\"sub\">Staff/partner access only. Enter the access key to view initial consultations and questionnaire submissions.</div>\n      <label>Access Key</label>\n      <input type=\"password\" id=\"consultKeyInput\" placeholder=\"Access key\">\n      <button type=\"button\" class=\"consult-btn-primary\" id=\"consultUnlock\">Unlock</button>\n      <div class=\"consult-msg\" id=\"consultLockMsg\"></div>\n    </div>\n\n    <div id=\"consultBody\" style=\"display:none\">\n      <h5>Stage 1 — Log Initial Consultation</h5>\n      <div class=\"sub\">Advisor logs the first NAC meeting with a prospect.</div>\n\n      <div class=\"consult-row\">\n        <div>\n          <label>Client Name</label>\n          <input id=\"chName\" placeholder=\"Client name\">\n        </div>\n        <div>\n          <label>Consultation Date</label>\n          <input id=\"chDate\" type=\"date\">\n        </div>\n      </div>\n      <div class=\"consult-row\">\n        <div>\n          <label>Email</label>\n          <input id=\"chEmail\" type=\"email\" placeholder=\"email@example.com\">\n        </div>\n        <div>\n          <label>Phone / WhatsApp</label>\n          <input id=\"chPhone\" placeholder=\"+84...\">\n        </div>\n      </div>\n      <div class=\"consult-row3\">\n        <div>\n          <label>Meeting Format</label>\n          <select id=\"chFormat\">\n            <option value=\"In-person\">In-person</option>\n            <option value=\"Video Call\">Video Call</option>\n            <option value=\"Phone\">Phone</option>\n            <option value=\"WhatsApp\">WhatsApp</option>\n          </select>\n        </div>\n        <div>\n          <label>Outcome</label>\n          <select id=\"chOutcome\">\n            <option value=\"Proceed to Questionnaire\">Proceed to Questionnaire</option>\n            <option value=\"Needs more info\">Needs more info</option>\n            <option value=\"Follow-up scheduled\">Follow-up scheduled</option>\n            <option value=\"Not a fit\">Not a fit</option>\n          </select>\n        </div>\n        <div>\n          <label>Follow-up Date</label>\n          <input id=\"chFollowup\" type=\"date\">\n        </div>\n      </div>\n      <label>Programs Discussed</label>\n      <select id=\"chPrograms\" multiple>\n        <option value=\"🇰🇳 St. Kitts &amp; Nevis\">St. Kitts &amp; Nevis</option>\n        <option value=\"🇬🇩 Grenada\">Grenada</option>\n        <option value=\"🇹🇷 Thổ Nhĩ Kỳ\">Turkey</option>\n        <option value=\"🇬🇷 Hy Lạp\">Greece</option>\n        <option value=\"🇵🇹 Bồ Đào Nha\">Portugal</option>\n        <option value=\"🇨🇾 Síp\">Cyprus</option>\n        <option value=\"🇭🇺 Hungary\">Hungary</option>\n        <option value=\"🇦🇪 Dubai UAE\">Dubai UAE</option>\n        <option value=\"🇬🇧 Vương quốc Anh\">United Kingdom</option>\n        <option value=\"🇹🇭 Thái Lan\">Thailand</option>\n        <option value=\"🇲🇾 Malaysia\">Malaysia</option>\n        <option value=\"🇲🇹 Malta\">Malta</option>\n        <option value=\"🇵🇦 Panama\">Panama</option>\n        <option value=\"🇻🇳 Việt Nam\">Vietnam</option>\n        <option value=\"🔍 Chưa xác định\">Not yet determined</option>\n      </select>\n      <label>Client Goals / Notes</label>\n      <textarea id=\"chNotes\" placeholder=\"What the client is looking for, key concerns, next steps...\"></textarea>\n      <div>\n        <button type=\"button\" class=\"consult-btn-primary\" id=\"chSave\">Save Consultation</button>\n        <button type=\"button\" class=\"consult-btn-ghost\" id=\"chClear\">Clear</button>\n      </div>\n      <div class=\"consult-msg\" id=\"chMsg\"></div>\n\n      <div class=\"consult-section-head\">\n        <h5>Guided KYC Intake</h5>\n        <button type=\"button\" class=\"consult-btn-ghost\" id=\"chKycToggle\">+ New intake</button>\n      </div>\n      <div class=\"sub\">Walk a client through the full profile — saves &amp; auto-links a consultation with a follow-up date.</div>\n      <div id=\"chKycWrap\" style=\"display:none\"></div>\n\n      <div class=\"consult-section-head\">\n        <h5>Initial Consultations</h5>\n        <button type=\"button\" class=\"consult-btn-ghost\" id=\"chRefresh1\">Refresh</button>\n      </div>\n      <div id=\"chTable1\" style=\"overflow-x:auto\"></div>\n\n      <div class=\"consult-section-head\">\n        <h5>Stage 2 — Questionnaire Submissions</h5>\n        <button type=\"button\" class=\"consult-btn-ghost\" id=\"chRefresh2\">Refresh</button>\n      </div>\n      <div class=\"sub\">Clients fill this in directly via the shared KYC Intake Notion form. Read-only here.</div>\n      <div id=\"chTable2\" style=\"overflow-x:auto\"></div>\n    </div>\n  </div>\n</div>\n\n<!-- ============ reorder save bar (admin: ?edit=1 → ↕ Sắp xếp khối) ============ -->\n<aside class=\"reord\" id=\"reord\" aria-label=\"Reorder blocks\">\n  <b data-vi=\"Kéo các khối để đổi thứ tự\" data-en=\"Drag blocks to reorder\">Kéo các khối để đổi thứ tự</b>\n  <div class=\"reord-btns\">\n    <button type=\"button\" class=\"reord-save\" id=\"reordSave\" data-vi=\"Lưu thứ tự → Web\" data-en=\"Save order → Web\">Lưu thứ tự → Web</button>\n    <button type=\"button\" class=\"reord-close\" id=\"reordClose\" data-vi=\"Đóng\" data-en=\"Close\">Đóng</button>\n  </div>\n  <span class=\"reord-msg\" id=\"reordMsg\"></span>\n</aside>\n\n<!-- ============ design editor panel (admin: ?edit=1 → 🎨 Thiết kế) ============ -->\n<aside class=\"dsgn\" id=\"dsgn\" aria-label=\"Design editor\">\n  <h6 data-vi=\"Thiết kế\" data-en=\"Design\">Thiết kế</h6>\n  <small id=\"dsgnHint\" data-vi=\"Bấm vào chữ hoặc khối bất kỳ trên trang để chọn, rồi chỉnh phông, cỡ, màu, khoảng cách.\" data-en=\"Click any text or block on the page to select it, then tune font, size, colour, spacing.\">Bấm vào chữ hoặc khối bất kỳ trên trang để chọn, rồi chỉnh phông, cỡ, màu, khoảng cách.</small>\n  <div class=\"dsgn-sel\" id=\"dsgnSel\"></div>\n  <div class=\"dsgn-body\" id=\"dsgnBody\" style=\"display:none\">\n    <label class=\"dsgn-row\"><span data-vi=\"Phông\" data-en=\"Font\">Phông</span>\n      <select id=\"dFont\">\n        <option value=\"\">—</option>\n        <option value=\"var(--serif)\">Serif (Cormorant)</option>\n        <option value=\"var(--sans)\">Sans (Be Vietnam Pro)</option>\n        <option value=\"Georgia, serif\">Georgia</option>\n        <option value=\"'Times New Roman', serif\">Times</option>\n        <option value=\"Arial, sans-serif\">Arial</option>\n        <option value=\"'Courier New', monospace\">Mono</option>\n      </select>\n    </label>\n    <label class=\"dsgn-row\"><span data-vi=\"Cỡ chữ\" data-en=\"Size\">Cỡ chữ</span>\n      <input type=\"range\" id=\"dSize\" min=\"10\" max=\"96\" step=\"1\"><b id=\"dSizeV\">—</b>\n    </label>\n    <label class=\"dsgn-row\"><span data-vi=\"Độ đậm\" data-en=\"Weight\">Độ đậm</span>\n      <select id=\"dWeight\"><option value=\"\">—</option><option>300</option><option>400</option><option>500</option><option>600</option><option>700</option><option>800</option></select>\n    </label>\n    <label class=\"dsgn-row\"><span data-vi=\"Căn lề\" data-en=\"Align\">Căn lề</span>\n      <span class=\"dsgn-align\" id=\"dAlign\"><button type=\"button\" data-a=\"left\">↤</button><button type=\"button\" data-a=\"center\">↔</button><button type=\"button\" data-a=\"right\">↦</button></span>\n    </label>\n    <label class=\"dsgn-row\"><span data-vi=\"Màu chữ\" data-en=\"Text\">Màu chữ</span>\n      <input type=\"color\" id=\"dColor\"><button type=\"button\" class=\"dsgn-clear\" id=\"dColorX\">✕</button>\n    </label>\n    <label class=\"dsgn-row\"><span data-vi=\"Màu nền\" data-en=\"Background\">Màu nền</span>\n      <input type=\"color\" id=\"dBg\"><button type=\"button\" class=\"dsgn-clear\" id=\"dBgX\">✕</button>\n    </label>\n    <label class=\"dsgn-row\"><span data-vi=\"Giãn chữ\" data-en=\"Letter-spacing\">Giãn chữ</span>\n      <input type=\"range\" id=\"dLsp\" min=\"-3\" max=\"8\" step=\"0.5\"><b id=\"dLspV\">—</b>\n    </label>\n    <label class=\"dsgn-row\"><span data-vi=\"Lề trên\" data-en=\"Margin top\">Lề trên</span>\n      <input type=\"range\" id=\"dMt\" min=\"0\" max=\"120\" step=\"1\"><b id=\"dMtV\">—</b>\n    </label>\n    <label class=\"dsgn-row\"><span data-vi=\"Lề dưới\" data-en=\"Margin btm\">Lề dưới</span>\n      <input type=\"range\" id=\"dMb\" min=\"0\" max=\"120\" step=\"1\"><b id=\"dMbV\">—</b>\n    </label>\n    <label class=\"dsgn-row\"><span data-vi=\"Giãn dòng\" data-en=\"Line height\">Giãn dòng</span><input type=\"range\" id=\"dLh\" min=\"0.9\" max=\"2.4\" step=\"0.05\"><b id=\"dLhV\">—</b></label>\n    <label class=\"dsgn-row\"><span data-vi=\"Đệm trong\" data-en=\"Padding\">Đệm trong</span><input type=\"range\" id=\"dPad\" min=\"0\" max=\"80\" step=\"1\"><b id=\"dPadV\">—</b></label>\n    <label class=\"dsgn-row\"><span data-vi=\"Bo góc\" data-en=\"Radius\">Bo góc</span><input type=\"range\" id=\"dRad\" min=\"0\" max=\"80\" step=\"1\"><b id=\"dRadV\">—</b></label>\n    <label class=\"dsgn-row\"><span data-vi=\"Chiều rộng %\" data-en=\"Width %\">Chiều rộng %</span><input type=\"range\" id=\"dW\" min=\"10\" max=\"100\" step=\"1\"><b id=\"dWv\">—</b></label>\n    <label class=\"dsgn-row\"><span data-vi=\"Xoay\" data-en=\"Rotate\">Xoay</span><input type=\"range\" id=\"dRot\" min=\"-20\" max=\"20\" step=\"1\"><b id=\"dRotV\">—</b></label>\n    <label class=\"dsgn-row\"><span data-vi=\"Độ mờ\" data-en=\"Opacity\">Độ mờ</span><input type=\"range\" id=\"dOp\" min=\"20\" max=\"100\" step=\"1\"><b id=\"dOpV\">—</b></label>\n    <label class=\"dsgn-row\"><span data-vi=\"Chữ hoa\" data-en=\"Case\">Chữ hoa</span>\n      <select id=\"dTt\"><option value=\"\">—</option><option value=\"none\">Aa</option><option value=\"uppercase\">AA</option><option value=\"capitalize\">Aa Bb</option></select>\n    </label>\n    <label class=\"dsgn-row\"><span data-vi=\"Đổ bóng\" data-en=\"Shadow\">Đổ bóng</span>\n      <select id=\"dSh\"><option value=\"\">—</option><option value=\"none\" data-vi=\"Không\" data-en=\"None\">Không</option><option value=\"0 8px 24px rgba(0,10,34,.12)\" data-vi=\"Nhẹ\" data-en=\"Soft\">Nhẹ</option><option value=\"0 16px 40px rgba(0,10,34,.18)\" data-vi=\"Vừa\" data-en=\"Medium\">Vừa</option><option value=\"0 28px 70px rgba(0,10,34,.32)\" data-vi=\"Đậm\" data-en=\"Strong\">Đậm</option></select>\n    </label>\n    <label class=\"dsgn-check\"><input type=\"checkbox\" id=\"dHide\"> <span data-vi=\"Ẩn phần tử này\" data-en=\"Hide this element\">Ẩn phần tử này</span></label>\n    <button type=\"button\" class=\"dsgn-reset\" id=\"dReset\" data-vi=\"↺ Đặt lại phần tử\" data-en=\"↺ Reset element\">↺ Đặt lại phần tử</button>\n  </div>\n  <div class=\"dsgn-btns\">\n    <button type=\"button\" class=\"dsgn-save\" id=\"dsgnSave\" data-vi=\"Lưu thiết kế → Web\" data-en=\"Save design → Web\">Lưu thiết kế → Web</button>\n    <button type=\"button\" class=\"dsgn-close\" id=\"dsgnClose\" data-vi=\"Đóng\" data-en=\"Close\">Đóng</button>\n  </div>\n  <div class=\"dsgn-msg\" id=\"dsgnMsg\"></div>\n</aside>\n\n<aside class=\"editp\" id=\"editp\" aria-label=\"Copy editor\">\n  <h6 data-vi=\"Chỉnh sửa nội dung\" data-en=\"Edit copy\">Chỉnh sửa nội dung</h6>\n  <small data-vi=\"Bấm thẳng vào chữ trên trang để sửa. Đổi VI/EN ở góc trên để sửa từng ngôn ngữ. Xuất bản sẽ cập nhật web sau ~2 phút.\" data-en=\"Click any text on the page to edit it. Switch VI/EN in the header to edit each language. Publish updates the live site in ~2 minutes.\">Bấm thẳng vào chữ trên trang để sửa. Đổi VI/EN ở góc trên để sửa từng ngôn ngữ. Xuất bản sẽ cập nhật web sau ~2 phút.</small>\n  <div class=\"editp-count\"><b id=\"editCount\">0</b> <span data-vi=\"thay đổi\" data-en=\"changes\">thay đổi</span></div>\n  <input type=\"password\" id=\"ghTok\" autocomplete=\"off\" placeholder=\"GitHub token — chỉ lưu trên máy này\">\n  <div class=\"editp-btns\">\n    <button type=\"button\" class=\"editp-pub\" id=\"editPub\" data-vi=\"Xuất bản → Web\" data-en=\"Publish → Web\">Xuất bản → Web</button>\n    <button type=\"button\" class=\"editp-cancel\" id=\"editCancel\" data-vi=\"Hủy\" data-en=\"Discard\">Hủy</button>\n  </div>\n  <button type=\"button\" class=\"editp-logbtn\" id=\"dsgnBtn\" data-vi=\"🎨 Thiết kế (phông, màu, cỡ)\" data-en=\"🎨 Design (font, colour, size)\">🎨 Thiết kế (phông, màu, cỡ)</button>\n  <button type=\"button\" class=\"editp-logbtn\" id=\"reordBtn\" data-vi=\"↕ Sắp xếp khối (kéo-thả)\" data-en=\"↕ Reorder blocks (drag)\">↕ Sắp xếp khối (kéo-thả)</button>\n  <button type=\"button\" class=\"editp-logbtn\" id=\"vidMgrBtn\" data-vi=\"🎬 Video hero\" data-en=\"🎬 Hero videos\">🎬 Video hero</button>\n  <button type=\"button\" class=\"editp-logbtn\" id=\"editLogBtn\" data-vi=\"📜 Lịch sử thay đổi\" data-en=\"📜 Change history\">📜 Lịch sử thay đổi</button>\n  <div class=\"editp-log\" id=\"editLogBox\"></div>\n  <div class=\"editp-msg\" id=\"editMsg\"></div>\n</aside>\n\n<!-- ============ hero video manager (admin: ?edit=1 → 🎬 Video hero) ============ -->\n<aside class=\"vidmgr\" id=\"vidmgr\" aria-label=\"Hero video manager\">\n  <h6 data-vi=\"Video màn hình chính\" data-en=\"Hero videos\">Video màn hình chính</h6>\n  <small data-vi=\"Kéo ⠿ để đổi thứ tự phát · sửa tên · ✕ để xoá. Thêm video bằng đường dẫn MP4, hoặc thả tệp video vào ô bên dưới để tải lên.\" data-en=\"Drag ⠿ to reorder play order · edit the name · ✕ to remove. Add a video by MP4 URL, or drop a video file below to upload.\">Kéo ⠿ để đổi thứ tự phát · sửa tên · ✕ để xoá. Thêm video bằng đường dẫn MP4, hoặc thả tệp video vào ô bên dưới để tải lên.</small>\n  <div class=\"vidmgr-list\" id=\"vidmgrList\"></div>\n  <button type=\"button\" class=\"vidmgr-libtoggle\" id=\"vidmgrLibBtn\" data-vi=\"＋ Từ thư viện video\" data-en=\"＋ From the video library\">＋ Từ thư viện video</button>\n  <div class=\"vidmgr-lib\" id=\"vidmgrLib\"></div>\n  <div class=\"vidmgr-add\">\n    <input type=\"url\" id=\"vidmgrUrl\" placeholder=\"https://…/video.mp4\" autocomplete=\"off\">\n    <button type=\"button\" id=\"vidmgrAdd\" title=\"Add by URL\">＋</button>\n  </div>\n  <div class=\"vidmgr-drop\" id=\"vidmgrDrop\">\n    <b data-vi=\"Thả tệp video vào đây\" data-en=\"Drop a video file here\">Thả tệp video vào đây</b>\n    <span data-vi=\" hoặc bấm để chọn\" data-en=\" or click to choose\"> hoặc bấm để chọn</span>\n    <input type=\"file\" id=\"vidmgrFile\" accept=\"video/*\" hidden>\n  </div>\n  <div class=\"vidmgr-btns\">\n    <button type=\"button\" class=\"vidmgr-save\" id=\"vidmgrSave\" data-vi=\"Lưu → Web\" data-en=\"Save → Web\">Lưu → Web</button>\n    <button type=\"button\" class=\"vidmgr-close\" id=\"vidmgrClose\" data-vi=\"Đóng\" data-en=\"Close\">Đóng</button>\n  </div>\n  <div class=\"vidmgr-msg\" id=\"vidmgrMsg\"></div>\n</aside>\n";
  var st = document.createElement("style");
  st.id = "nacHomeAdminCss";
  st.textContent = CSS;
  document.head.appendChild(st);
  var box = document.createElement("div");
  box.id = "nacHomeAdmin";
  box.innerHTML = HTML;
  document.body.appendChild(box);
  // the new panels carry data-vi/data-en like the rest of the page
  (function(){
    var lang = curLang();
    box.querySelectorAll("[data-vi][data-en]").forEach(function(el){
      var v = el.getAttribute("data-" + lang);
      if (v === null) return;
      if (v.indexOf("<") >= 0 || v.indexOf("&") >= 0) el.innerHTML = v; else el.textContent = v;
    });
  })();

  /* ============ section sort panel (?sort=1) ============ */
  var ORDER_KEY = H.order.key;
  var DEFAULT_ORDER = H.order.def;
  var applyOrder = H.order.apply;
  var curOrder = H.order.read();
  var SEC_LABELS = {
    goals:    { vi: "Mục Tiêu Đầu Tư", en: "Investor Goals" },
    dest:     { vi: "Điểm Đến", en: "Destinations" },
    spotlight:{ vi: "Dự Án Nổi Bật", en: "Spotlight Listings" },
    about:    { vi: "Tiêu Chuẩn & Quy Trình", en: "Standards & Process" },
    acc:      { vi: "NAC Là Ai (Accordion)", en: "Who is NAC (accordion)" },
    programs: { vi: "Chương Trình CBI/RBI", en: "CBI/RBI Programs" },
    consult:  { vi: "Băng Tư Vấn (giữa trang)", en: "Consult strip (mid-page)" },
    tools:    { vi: "Bộ Công Cụ", en: "Toolkit" },
    calc:     { vi: "Máy Tính Chi Phí", en: "Cost Calculator" },
    social:   { vi: "Cộng Đồng / Social", en: "Community / Social" },
    contact:  { vi: "Liên Hệ / Ray", en: "Contact / Ray" }
  };
  var sortp = document.getElementById("sortp");
  var wantSort = window.location.search.indexOf("sort=1") >= 0 || window.location.hash === "#sapxep";
  if (wantSort && sortp) {
    sortp.classList.add("on");
    var list = document.getElementById("sortList");
    var dragIdx = -1;
    function renderList(){
      list.innerHTML = "";
      curOrder.forEach(function(key, i){
        var li = document.createElement("li");
        li.draggable = true;
        li.setAttribute("data-key", key);
        var lab = SEC_LABELS[key] ? SEC_LABELS[key][curLang()] : key;
        li.innerHTML = "<span class='grip'>⠿</span><span>" + lab + "</span>";
        var up = document.createElement("button");
        up.type = "button"; up.textContent = "▲";
        up.addEventListener("click", function(){ move(i, i - 1); });
        var dn = document.createElement("button");
        dn.type = "button"; dn.textContent = "▼";
        dn.addEventListener("click", function(){ move(i, i + 1); });
        li.appendChild(up); li.appendChild(dn);
        li.addEventListener("dragstart", function(){ dragIdx = i; li.classList.add("drag"); });
        li.addEventListener("dragend", function(){ li.classList.remove("drag"); });
        li.addEventListener("dragover", function(ev){ ev.preventDefault(); });
        li.addEventListener("drop", function(ev){ ev.preventDefault(); if (dragIdx >= 0 && dragIdx !== i) move(dragIdx, i); });
        list.appendChild(li);
      });
    }
    function move(from, to){
      if (to < 0 || to >= curOrder.length) return;
      var item = curOrder.splice(from, 1)[0];
      curOrder.splice(to, 0, item);
      applyOrder(curOrder);
      renderList();
    }
    renderList();
    document.getElementById("sortSave").addEventListener("click", function(){
      try { localStorage.setItem(ORDER_KEY, curOrder.join(",")); } catch(e) {}
      this.textContent = curLang() === "en" ? "Saved ✓" : "Đã lưu ✓";
    });
    document.getElementById("sortReset").addEventListener("click", function(){
      try { localStorage.removeItem(ORDER_KEY); } catch(e) {}
      curOrder = DEFAULT_ORDER.slice();
      applyOrder(curOrder);
      renderList();
    });
    document.querySelectorAll(".lang-btn").forEach(function(b){
      b.addEventListener("click", renderList);
    });
  }


  /* ============ in-page copy editor (?edit=1) ============ */
  var EDIT_REPO = "rayvtt/NAC---Property-Hub";
  var EDIT_BRANCH = "main";
  var GH_TOKEN_KEY = "nac_gh_token";
  if (window.location.search.indexOf("edit=1") >= 0) {
    document.body.classList.add("editing");
    H.pauseAcc();
    var editp = document.getElementById("editp");
    editp.classList.add("on");
    var edited = {};
    var countEl = document.getElementById("editCount");
    var msgEl = document.getElementById("editMsg");
    var tokEl = document.getElementById("ghTok");
    try { if (localStorage.getItem(GH_TOKEN_KEY)) tokEl.placeholder = "Token đã lưu ✓ (dán token mới để thay)"; } catch(e) {}
    function emsg(t){ msgEl.textContent = t; }

    document.querySelectorAll("[data-copy]").forEach(function(el){
      el.setAttribute("contenteditable", "plaintext-only");
      if (el.contentEditable !== "plaintext-only") el.setAttribute("contenteditable", "true");
      el.setAttribute("spellcheck", "false");
      el.addEventListener("input", function(){
        var key = el.getAttribute("data-copy");
        var lang = curLang();
        var txt = el.textContent;
        el.setAttribute("data-" + lang, txt);
        if (!edited[key]) edited[key] = {};
        edited[key][lang] = txt;
        el.classList.add("edited");
        countEl.textContent = String(Object.keys(edited).length);
      });
    });
    // editable text often sits inside links/buttons — do not navigate while editing
    document.addEventListener("click", function(ev){
      var t = ev.target;
      if (t && t.closest && t.closest("[data-copy]") && t.closest("a")) ev.preventDefault();
    }, true);

    document.getElementById("editCancel").addEventListener("click", function(){
      window.location.reload();
    });
    document.getElementById("editLogBtn").addEventListener("click", function(){
      var box = document.getElementById("editLogBox");
      if (box.style.display === "block") { box.style.display = "none"; return; }
      box.style.display = "block";
      box.innerHTML = "";
      var data = [];
      try { data = JSON.parse(document.getElementById("copyLog").textContent || "[]"); } catch (e) {}
      if (!data.length) {
        box.textContent = curLang() === "en"
          ? "No published changes yet — entries appear here after your first publish."
          : "Chưa có thay đổi nào được xuất bản — lịch sử sẽ hiện ở đây sau lần xuất bản đầu tiên.";
        return;
      }
      data.slice(0, 25).forEach(function(e){
        var d = document.createElement("div");
        d.className = "editp-log-item";
        var head = document.createElement("b");
        head.textContent = e.t + " · " + e.k + " (" + String(e.l).toUpperCase() + ") · " + e.s;
        var body = document.createElement("span");
        body.textContent = "“" + e.o + "” → “" + e.n + "”";
        d.appendChild(head);
        d.appendChild(body);
        box.appendChild(d);
      });
    });
    document.getElementById("editPub").addEventListener("click", function(){
      var keys = Object.keys(edited);
      if (!keys.length) { emsg("Chưa có thay đổi nào."); return; }
      var tok = tokEl.value.trim();
      if (tok) { try { localStorage.setItem(GH_TOKEN_KEY, tok); } catch(e) {} }
      else { try { tok = localStorage.getItem(GH_TOKEN_KEY) || ""; } catch(e) {} }
      if (!tok) { emsg("Cần GitHub token (Settings → Developer settings → Fine-grained token, quyền Actions: write cho repo NAC---Property-Hub)."); return; }
      emsg("Đang gửi " + keys.length + " thay đổi…");
      fetch("https://api.github.com/repos/" + EDIT_REPO + "/actions/workflows/apply-homepage-copy.yml/dispatches", {
        method: "POST",
        headers: {
          "Authorization": "Bearer " + tok,
          "Accept": "application/vnd.github+json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ ref: EDIT_BRANCH, inputs: { changes: JSON.stringify(edited) } })
      }).then(function(r){
        if (r.status === 204) {
          emsg("✓ Đã gửi! Web sẽ cập nhật trong ~2 phút. Tải lại trang (không kèm ?edit=1) để xem.");
          edited = {};
          countEl.textContent = "0";
          document.querySelectorAll("[data-copy].edited").forEach(function(el){ el.classList.remove("edited"); });
        } else if (r.status === 404) {
          emsg("Lỗi 404: token chưa thấy được repo. Mở lại token trên GitHub và kiểm tra: Repository access = Only select repositories → NAC---Property-Hub (repo private nên thiếu bước này sẽ ra 404), và Permissions → Actions: Read and write. Sau đó dán token mới vào ô trên.");
        } else if (r.status === 401 || r.status === 403) {
          try { localStorage.removeItem(GH_TOKEN_KEY); } catch(e) {}
          tokEl.value = "";
          emsg("Token hết hạn / không hợp lệ (lỗi " + r.status + "). Tạo token mới: GitHub → Settings → Developer settings → Personal access tokens → Fine-grained → Repository access: NAC---Property-Hub, Permissions → Actions: Read and write. Dán token mới vào ô trên rồi bấm Xuất bản lại.");
        } else {
          r.text().then(function(t){ emsg("Lỗi " + r.status + ": " + t.slice(0, 140)); });
        }
      }).catch(function(e){ emsg("Lỗi mạng: " + e.message); });
    });

    /* ---------- hero video manager ---------- */
    var vmData = document.getElementById("heroClips");
    var vmClips = [];
    try { vmClips = JSON.parse(vmData ? vmData.textContent : "[]"); } catch(e) { vmClips = []; }
    if (!Array.isArray(vmClips)) vmClips = [];
    var vmList = document.getElementById("vidmgrList");
    var vmMsg = document.getElementById("vidmgrMsg");
    var vmPanel = document.getElementById("vidmgr");
    var vmDirty = false;
    var vmDragFrom = -1;
    function vmm(t){ vmMsg.textContent = t || ""; }
    function vmStripProto(u){ return u.indexOf("https://") === 0 ? u.slice(8) : (u.indexOf("http://") === 0 ? u.slice(7) : u); }
    function vmLabelFromUrl(u){
      try {
        var n = u.split("/").pop().split("?")[0];
        var dot = n.lastIndexOf("."); if (dot > 0) n = n.slice(0, dot);
        n = n.split("-").join(" ").split("_").join(" ").trim();
        return n || "Video";
      } catch(e) { return "Video"; }
    }
    function vmIsVideoUrl(u){
      if (u.indexOf("http://") !== 0 && u.indexOf("https://") !== 0) return false;
      if (u.indexOf("cloudflarestream.com") >= 0) return true;
      var base = u.split("?")[0].split("#")[0].toLowerCase();
      var exts = [".mp4", ".webm", ".mov", ".m4v"];
      for (var i = 0; i < exts.length; i++) { var e = exts[i]; if (base.slice(base.length - e.length) === e) return true; }
      return false;
    }
    function vmRender(){
      vmList.innerHTML = "";
      vmClips.forEach(function(c, i){
        var row = document.createElement("div");
        row.className = "vidmgr-row";
        row.setAttribute("data-i", String(i));
        var grip = document.createElement("span");
        grip.className = "vidmgr-grip"; grip.textContent = "⠿"; grip.title = "Kéo để đổi thứ tự"; grip.setAttribute("draggable", "true");
        var vid = document.createElement("video");
        vid.muted = true; vid.setAttribute("muted", ""); vid.setAttribute("playsinline", ""); vid.preload = "metadata"; vid.src = c.u + "#t=0.5";
        var meta = document.createElement("div"); meta.className = "vidmgr-meta";
        var name = document.createElement("input"); name.type = "text"; name.value = c.l || vmLabelFromUrl(c.u); name.setAttribute("aria-label", "Video name");
        name.addEventListener("input", function(){ vmClips[i].l = name.value; vmDirty = true; });
        var src = document.createElement("span"); src.className = "vidmgr-src"; src.textContent = vmStripProto(c.u);
        meta.appendChild(name); meta.appendChild(src);
        var del = document.createElement("button"); del.className = "vidmgr-del"; del.textContent = "✕"; del.title = "Xoá";
        del.addEventListener("click", function(){ vmClips.splice(i, 1); vmDirty = true; vmRender(); });
        grip.addEventListener("dragstart", function(ev){ vmDragFrom = i; row.classList.add("drag"); try { ev.dataTransfer.effectAllowed = "move"; ev.dataTransfer.setData("text/plain", String(i)); } catch(e) {} });
        grip.addEventListener("dragend", function(){ row.classList.remove("drag"); vmList.querySelectorAll(".over").forEach(function(r){ r.classList.remove("over"); }); });
        row.addEventListener("dragover", function(ev){ ev.preventDefault(); row.classList.add("over"); });
        row.addEventListener("dragleave", function(){ row.classList.remove("over"); });
        row.addEventListener("drop", function(ev){
          ev.preventDefault(); row.classList.remove("over");
          var to = parseInt(row.getAttribute("data-i"), 10);
          if (vmDragFrom < 0 || vmDragFrom === to) return;
          var moved = vmClips.splice(vmDragFrom, 1)[0];
          vmClips.splice(to, 0, moved);
          vmDragFrom = -1; vmDirty = true; vmRender();
        });
        row.appendChild(grip); row.appendChild(vid); row.appendChild(meta); row.appendChild(del);
        vmList.appendChild(row);
      });
      if (typeof vmLib !== "undefined" && vmLib && vmLib.classList.contains("on")) vmRenderLib();
    }
    function vmAddUrl(u){
      u = (u || "").trim();
      if (!vmIsVideoUrl(u)) { vmm("Đường dẫn phải là video .mp4 / .webm."); return false; }
      vmClips.push({ u: u, l: vmLabelFromUrl(u) }); vmDirty = true; vmRender(); vmm(""); return true;
    }
    // ---- video library (bank) picker ----
    var vmBankData = document.getElementById("heroBank");
    var vmBank = [];
    try { vmBank = JSON.parse(vmBankData ? vmBankData.textContent : "[]"); } catch(e) { vmBank = []; }
    if (!Array.isArray(vmBank)) vmBank = [];
    var vmLib = document.getElementById("vidmgrLib");
    var vmLibBtn = document.getElementById("vidmgrLibBtn");
    function vmInPlaylist(u){ for (var i = 0; i < vmClips.length; i++) if (vmClips[i].u === u) return true; return false; }
    function vmRenderLib(){
      vmLib.innerHTML = "";
      if (!vmBank.length) { var e = document.createElement("div"); e.className = "vidmgr-libempty"; e.textContent = "Thư viện đang được nạp…"; vmLib.appendChild(e); return; }
      vmBank.forEach(function(c){
        var card = document.createElement("div");
        card.className = "vidmgr-libcard" + (vmInPlaylist(c.u) ? " inuse" : "");
        var vid = document.createElement("video"); vid.muted = true; vid.setAttribute("muted", ""); vid.setAttribute("playsinline", ""); vid.preload = "metadata"; vid.src = c.u + "#t=0.5";
        var lbl = document.createElement("span"); lbl.textContent = c.l || vmLabelFromUrl(c.u);
        card.appendChild(vid); card.appendChild(lbl);
        card.addEventListener("click", function(){
          if (vmInPlaylist(c.u)) return;
          vmClips.push({ u: c.u, l: c.l || vmLabelFromUrl(c.u) });
          vmDirty = true; vmRender(); vmRenderLib(); vmm("Đã thêm vào danh sách phát.");
        });
        vmLib.appendChild(card);
      });
    }
    vmLibBtn.addEventListener("click", function(){
      var open = vmLib.classList.toggle("on");
      vmLibBtn.classList.toggle("on", open);
      if (open) vmRenderLib();
    });
    document.getElementById("vidMgrBtn").addEventListener("click", function(){
      vmPanel.classList.toggle("on");
      if (vmPanel.classList.contains("on")) { vmRender(); vmm(""); }
    });
    document.getElementById("vidmgrClose").addEventListener("click", function(){ vmPanel.classList.remove("on"); });
    document.getElementById("vidmgrAdd").addEventListener("click", function(){
      var inp = document.getElementById("vidmgrUrl");
      if (vmAddUrl(inp.value)) inp.value = "";
    });
    document.getElementById("vidmgrUrl").addEventListener("keydown", function(ev){ if (ev.key === "Enter") { ev.preventDefault(); document.getElementById("vidmgrAdd").click(); } });
    // file drop / picker → upload to Cloudflare Stream via the cockpit Worker
    var VID_WORKER = "https://nac-marketing-cc.ray-vtt.workers.dev";
    var vmDrop = document.getElementById("vidmgrDrop");
    var vmFile = document.getElementById("vidmgrFile");
    function vmToken(){
      var t = tokEl.value.trim();
      if (!t) { try { t = localStorage.getItem(GH_TOKEN_KEY) || ""; } catch(e) {} }
      return t;
    }
    function vmPollReady(uid, tok, tries){
      if (tries <= 0) { vmm("✓ Đã tải lên. Video đang xử lý — sẽ tự phát khi sẵn sàng (vài phút)."); return; }
      fetch(VID_WORKER + "/hero-upload?uid=" + encodeURIComponent(uid), { headers: { "x-gh-token": tok } })
        .then(function(r){ return r.json(); })
        .then(function(d){
          if (d && d.ready && d.url) { vmm("✓ Video sẵn sàng và đã thêm. Bấm Lưu → Web để xuất bản."); }
          else { setTimeout(function(){ vmPollReady(uid, tok, tries - 1); }, 6000); }
        })
        .catch(function(){ setTimeout(function(){ vmPollReady(uid, tok, tries - 1); }, 6000); });
    }
    function uploadHeroVideo(f, addFn, msgFn){
      var tok = vmToken();
      if (!tok) { msgFn("Cần GitHub token (ô ở bảng Chỉnh sửa nội dung) để tải lên."); return; }
      if (f.size > 60 * 1024 * 1024) { msgFn("Tệp quá lớn (tối đa 60MB). Hãy nén hoặc cắt ngắn video."); return; }
      msgFn("Đang tải lên… (" + Math.round(f.size / 1048576) + "MB)");
      var fd = new FormData();
      fd.append("file", f, f.name || "nac-hero-custom.mp4");
      fd.append("name", (f.name || "nac-hero-custom").split(".")[0].slice(0, 60));
      fetch(VID_WORKER + "/hero-upload", { method: "POST", headers: { "x-gh-token": tok }, body: fd })
        .then(function(r){ return r.json(); })
        .then(function(d){
          if (!d || d.error) { msgFn("Lỗi tải lên: " + ((d && d.error) || "không rõ")); return; }
          addFn(d.url);
          if (d.processing) { msgFn("Đã thêm — đang xử lý video…"); vmPollReady(d.uid, tok, 30); }
          else { msgFn("✓ Đã thêm video. Bấm Lưu → Web để xuất bản."); }
        })
        .catch(function(e){ msgFn("Lỗi mạng khi tải lên: " + e.message); });
    }
    function vmHandleFile(f){
      if (!f) return;
      if (f.type && f.type.indexOf("video") !== 0) { vmm("Chỉ nhận tệp video."); return; }
      uploadHeroVideo(f, vmAddUrl, vmm);
    }
    vmDrop.addEventListener("click", function(){ vmFile.click(); });
    vmFile.addEventListener("change", function(){ vmHandleFile(vmFile.files && vmFile.files[0]); vmFile.value = ""; });
    vmDrop.addEventListener("dragover", function(ev){ ev.preventDefault(); vmDrop.classList.add("over"); });
    vmDrop.addEventListener("dragleave", function(){ vmDrop.classList.remove("over"); });
    vmDrop.addEventListener("drop", function(ev){ ev.preventDefault(); vmDrop.classList.remove("over"); vmHandleFile(ev.dataTransfer.files && ev.dataTransfer.files[0]); });
    document.getElementById("vidmgrSave").addEventListener("click", function(){
      if (!vmClips.length) { vmm("Cần ít nhất 1 video."); return; }
      if (!vmDirty) { vmm("Chưa có thay đổi nào."); return; }
      var tok = tokEl.value.trim();
      if (tok) { try { localStorage.setItem(GH_TOKEN_KEY, tok); } catch(e) {} }
      else { try { tok = localStorage.getItem(GH_TOKEN_KEY) || ""; } catch(e) {} }
      if (!tok) { vmm("Cần GitHub token (ô ở bảng Chỉnh sửa nội dung)."); return; }
      vmm("Đang lưu " + vmClips.length + " video…");
      var clean = vmClips.map(function(c){ return { u: c.u, l: (c.l || "").slice(0, 80) }; });
      fetch("https://api.github.com/repos/" + EDIT_REPO + "/actions/workflows/apply-homepage-videos.yml/dispatches", {
        method: "POST",
        headers: { "Authorization": "Bearer " + tok, "Accept": "application/vnd.github+json", "Content-Type": "application/json" },
        body: JSON.stringify({ ref: EDIT_BRANCH, inputs: { videos: JSON.stringify(clean) } })
      }).then(function(r){
        if (r.status === 204) { vmm("✓ Đã lưu! Web cập nhật sau ~2 phút. Tải lại trang (không kèm ?edit=1)."); vmDirty = false; }
        else if (r.status === 404) { vmm("Lỗi 404: token chưa thấy repo, hoặc workflow chưa có trên nhánh main. Kiểm tra Repository access + Actions: write."); }
        else if (r.status === 401 || r.status === 403) { vmm("Token thiếu quyền Actions: write (lỗi " + r.status + ")."); }
        else { r.text().then(function(t){ vmm("Lỗi " + r.status + ": " + t.slice(0, 120)); }); }
      }).catch(function(e){ vmm("Lỗi mạng: " + e.message); });
    });

    /* ---------- design editor (fonts, colours, size, spacing) ---------- */
    var dsgnPanel = document.getElementById("dsgn");
    var dsgnBody = document.getElementById("dsgnBody");
    var dsgnSelEl = document.getElementById("dsgnSel");
    var dsgnMsgEl = document.getElementById("dsgnMsg");
    var dMap; try { dMap = JSON.parse(document.getElementById("styleMap").textContent || "{}"); } catch(e) { dMap = {}; }
    if (!dMap || typeof dMap !== "object") dMap = {};
    var dDirty = false, dSel = null, dKey = null;
    function dmsg(t){ dsgnMsgEl.textContent = t || ""; }
    function dEls(key){ var sel = key.indexOf("sec:") === 0 ? '[data-sec="' + key.slice(4) + '"]' : '[data-copy="' + key + '"]'; return document.querySelectorAll(sel); }
    function pxNum(v){ var n = parseFloat(v); return isNaN(n) ? 0 : n; }
    function rgbToHex(c){
      c = c || ""; var open = c.indexOf("(");
      if (open < 0) return "#000000";
      var nums = c.slice(open + 1).split(",");
      if (nums.length < 3) return "#000000";
      function h(x){ x = (parseInt(x, 10) || 0).toString(16); return x.length < 2 ? "0" + x : x; }
      return "#" + h(nums[0]) + h(nums[1]) + h(nums[2]);
    }
    function dApply(key, prop, val){
      if (!dMap[key]) dMap[key] = {};
      if (val === "" || val == null) delete dMap[key][prop]; else dMap[key][prop] = val;
      if (dMap[key] && !Object.keys(dMap[key]).length) delete dMap[key];
      dEls(key).forEach(function(el){
        if (prop === "hidden") el.style.display = val ? "none" : "";
        else if (val === "" || val == null) el.style.removeProperty(prop);
        else el.style.setProperty(prop, val);
      });
      dDirty = true;
    }
    function selectEl(host){
      if (!host) return;
      if (dSel) dSel.classList.remove("dsgn-target");
      dSel = host; dSel.classList.add("dsgn-target");
      dKey = host.hasAttribute("data-copy") ? host.getAttribute("data-copy") : "sec:" + host.getAttribute("data-sec");
      dsgnSelEl.textContent = "◉ " + dKey;
      dsgnBody.style.display = "block";
      var cs = getComputedStyle(host);
      var ov = dMap[dKey] || {};
      document.getElementById("dFont").value = ov["font-family"] || "";
      var size = pxNum(ov["font-size"] || cs.fontSize); document.getElementById("dSize").value = size; document.getElementById("dSizeV").textContent = Math.round(size) + "px";
      document.getElementById("dWeight").value = ov["font-weight"] || "";
      document.getElementById("dColor").value = ov.color || rgbToHex(cs.color);
      document.getElementById("dBg").value = ov["background-color"] || rgbToHex(cs.backgroundColor);
      var lsp = pxNum(ov["letter-spacing"] || (cs.letterSpacing === "normal" ? 0 : cs.letterSpacing));
      document.getElementById("dLsp").value = lsp; document.getElementById("dLspV").textContent = lsp + "px";
      var mt = pxNum(ov["margin-top"] || cs.marginTop); document.getElementById("dMt").value = mt; document.getElementById("dMtV").textContent = Math.round(mt) + "px";
      var mb = pxNum(ov["margin-bottom"] || cs.marginBottom); document.getElementById("dMb").value = mb; document.getElementById("dMbV").textContent = Math.round(mb) + "px";
      document.getElementById("dHide").checked = !!ov.hidden;
      var al = ov["text-align"] || cs.textAlign;
      document.querySelectorAll("#dAlign button").forEach(function(b){ b.classList.toggle("on", al === b.getAttribute("data-a")); });
      // extended controls
      var lh = ov["line-height"] ? parseFloat(ov["line-height"]) : (pxNum(cs.lineHeight) / (pxNum(cs.fontSize) || 1));
      if (!lh || isNaN(lh)) lh = 1.4;
      document.getElementById("dLh").value = lh.toFixed(2); document.getElementById("dLhV").textContent = lh.toFixed(2);
      var pad = pxNum(ov.padding !== undefined ? ov.padding : cs.paddingTop); document.getElementById("dPad").value = pad; document.getElementById("dPadV").textContent = Math.round(pad) + "px";
      var rad = pxNum(ov["border-radius"] !== undefined ? ov["border-radius"] : cs.borderTopLeftRadius); document.getElementById("dRad").value = rad; document.getElementById("dRadV").textContent = Math.round(rad) + "px";
      var wv = ov.width ? pxNum(ov.width) : 100; document.getElementById("dW").value = wv; document.getElementById("dWv").textContent = Math.round(wv) + "%";
      var rot = rotOf(ov.transform || ""); document.getElementById("dRot").value = rot; document.getElementById("dRotV").textContent = rot + "°";
      var op = ov.opacity !== undefined ? Math.round(parseFloat(ov.opacity) * 100) : Math.round(parseFloat(cs.opacity) * 100); document.getElementById("dOp").value = op; document.getElementById("dOpV").textContent = op + "%";
      document.getElementById("dTt").value = ov["text-transform"] || "";
      document.getElementById("dSh").value = ov["box-shadow"] || "";
      dmsg("");
    }
    function rotOf(v){ v = v || ""; var i = v.indexOf("rotate("); return i < 0 ? 0 : pxNum(v.slice(i + 7)); }
    document.getElementById("dFont").addEventListener("change", function(){ if (dKey) dApply(dKey, "font-family", this.value); });
    document.getElementById("dWeight").addEventListener("change", function(){ if (dKey) dApply(dKey, "font-weight", this.value); });
    document.getElementById("dSize").addEventListener("input", function(){ document.getElementById("dSizeV").textContent = this.value + "px"; if (dKey) dApply(dKey, "font-size", this.value + "px"); });
    document.getElementById("dLsp").addEventListener("input", function(){ document.getElementById("dLspV").textContent = this.value + "px"; if (dKey) dApply(dKey, "letter-spacing", this.value + "px"); });
    document.getElementById("dMt").addEventListener("input", function(){ document.getElementById("dMtV").textContent = this.value + "px"; if (dKey) dApply(dKey, "margin-top", this.value + "px"); });
    document.getElementById("dMb").addEventListener("input", function(){ document.getElementById("dMbV").textContent = this.value + "px"; if (dKey) dApply(dKey, "margin-bottom", this.value + "px"); });
    document.getElementById("dColor").addEventListener("input", function(){ if (dKey) dApply(dKey, "color", this.value); });
    document.getElementById("dBg").addEventListener("input", function(){ if (dKey) dApply(dKey, "background-color", this.value); });
    document.getElementById("dColorX").addEventListener("click", function(){ if (dKey) { dApply(dKey, "color", ""); selectEl(dSel); } });
    document.getElementById("dBgX").addEventListener("click", function(){ if (dKey) { dApply(dKey, "background-color", ""); selectEl(dSel); } });
    document.getElementById("dHide").addEventListener("change", function(){ if (dKey) dApply(dKey, "hidden", this.checked ? 1 : ""); });
    document.getElementById("dLh").addEventListener("input", function(){ document.getElementById("dLhV").textContent = this.value; if (dKey) dApply(dKey, "line-height", this.value); });
    document.getElementById("dPad").addEventListener("input", function(){ document.getElementById("dPadV").textContent = this.value + "px"; if (dKey) dApply(dKey, "padding", this.value + "px"); });
    document.getElementById("dRad").addEventListener("input", function(){ document.getElementById("dRadV").textContent = this.value + "px"; if (dKey) dApply(dKey, "border-radius", this.value + "px"); });
    document.getElementById("dW").addEventListener("input", function(){ document.getElementById("dWv").textContent = this.value + "%"; if (dKey) dApply(dKey, "width", this.value === "100" ? "" : this.value + "%"); });
    document.getElementById("dRot").addEventListener("input", function(){ document.getElementById("dRotV").textContent = this.value + "°"; if (dKey) dApply(dKey, "transform", this.value === "0" ? "" : "rotate(" + this.value + "deg)"); });
    document.getElementById("dOp").addEventListener("input", function(){ document.getElementById("dOpV").textContent = this.value + "%"; if (dKey) dApply(dKey, "opacity", this.value === "100" ? "" : (this.value / 100).toString()); });
    document.getElementById("dTt").addEventListener("change", function(){ if (dKey) dApply(dKey, "text-transform", this.value); });
    document.getElementById("dSh").addEventListener("change", function(){ if (dKey) dApply(dKey, "box-shadow", this.value); });
    document.querySelectorAll("#dAlign button").forEach(function(b){ b.addEventListener("click", function(){ if (!dKey) return; document.querySelectorAll("#dAlign button").forEach(function(x){ x.classList.remove("on"); }); b.classList.add("on"); dApply(dKey, "text-align", b.getAttribute("data-a")); }); });
    document.getElementById("dReset").addEventListener("click", function(){
      if (!dKey) return;
      var props = dMap[dKey] ? Object.keys(dMap[dKey]).slice() : [];
      props.forEach(function(p){ dApply(dKey, p, ""); });
      dEls(dKey).forEach(function(el){ el.style.display = ""; });
      dDirty = true; selectEl(dSel); dmsg("Đã đặt lại phần tử.");
    });
    document.addEventListener("click", function(ev){
      if (!document.body.classList.contains("designing")) return;
      if (ev.target.closest(".dsgn") || ev.target.closest(".editp")) return;
      var host = ev.target.closest("[data-copy]") || ev.target.closest("[data-sec]");
      if (!host) return;
      ev.preventDefault(); ev.stopPropagation();
      selectEl(host);
    }, true);
    function setDesignMode(on){
      if (on && typeof setReorder === "function") setReorder(false);
      document.body.classList.toggle("designing", on);
      dsgnPanel.classList.toggle("on", on);
      // suspend text-editing while designing so a click selects instead of edits
      document.querySelectorAll("[data-copy]").forEach(function(el){ el.setAttribute("contenteditable", on ? "false" : "plaintext-only"); });
      if (!on && dSel) dSel.classList.remove("dsgn-target");
    }
    document.getElementById("dsgnBtn").addEventListener("click", function(){ setDesignMode(!document.body.classList.contains("designing")); });
    document.getElementById("dsgnClose").addEventListener("click", function(){ setDesignMode(false); });
    document.getElementById("dsgnSave").addEventListener("click", function(){
      if (!dDirty) { dmsg("Chưa có thay đổi thiết kế."); return; }
      var tok = tokEl.value.trim();
      if (tok) { try { localStorage.setItem(GH_TOKEN_KEY, tok); } catch(e) {} } else { try { tok = localStorage.getItem(GH_TOKEN_KEY) || ""; } catch(e) {} }
      if (!tok) { dmsg("Cần GitHub token (ô ở bảng Chỉnh sửa nội dung)."); return; }
      dmsg("Đang lưu thiết kế…");
      fetch("https://api.github.com/repos/" + EDIT_REPO + "/actions/workflows/apply-homepage-styles.yml/dispatches", {
        method: "POST",
        headers: { "Authorization": "Bearer " + tok, "Accept": "application/vnd.github+json", "Content-Type": "application/json" },
        body: JSON.stringify({ ref: EDIT_BRANCH, inputs: { styles: JSON.stringify(dMap) } })
      }).then(function(r){
        if (r.status === 204) { dmsg("✓ Đã lưu! Web cập nhật sau ~2 phút."); dDirty = false; }
        else if (r.status === 404) { dmsg("Lỗi 404: token chưa thấy repo, hoặc workflow chưa có trên main."); }
        else if (r.status === 401 || r.status === 403) { dmsg("Token thiếu quyền Actions: write (" + r.status + ")."); }
        else { r.text().then(function(t){ dmsg("Lỗi " + r.status + ": " + t.slice(0, 120)); }); }
      }).catch(function(e){ dmsg("Lỗi mạng: " + e.message); });
    });

    /* ---------- reorder blocks (drag within a container) ---------- */
    var reordPanel = document.getElementById("reord");
    var reordMsgEl = document.getElementById("reordMsg");
    var reordDirty = false, reordFrom = null;
    function reordMsg(t){ reordMsgEl.textContent = t || ""; }
    function reordContainers(){ return document.querySelectorAll("[data-reorder]"); }
    function directChild(host, node){ var n = node; while (n && n.parentElement !== host) n = n.parentElement; return n; }
    function setReorder(on){
      if (on && typeof setDesignMode === "function") setDesignMode(false);
      document.body.classList.toggle("reordering", on);
      reordPanel.classList.toggle("on", on);
      reordContainers().forEach(function(c){
        Array.prototype.slice.call(c.children).forEach(function(ch, i){
          if (on) { if (!ch.hasAttribute("data-oidx")) ch.setAttribute("data-oidx", i); ch.setAttribute("draggable", "true"); }
          else ch.removeAttribute("draggable");
        });
      });
      if (on) reordMsg("");
    }
    document.addEventListener("dragstart", function(ev){
      if (!document.body.classList.contains("reordering")) return;
      var host = ev.target.closest("[data-reorder]"); if (!host) return;
      var child = directChild(host, ev.target); if (!child) return;
      reordFrom = child; child.classList.add("reord-drag");
      try { ev.dataTransfer.effectAllowed = "move"; ev.dataTransfer.setData("text/plain", "x"); } catch(e) {}
    });
    document.addEventListener("dragover", function(ev){
      if (!document.body.classList.contains("reordering") || !reordFrom) return;
      var host = ev.target.closest("[data-reorder]"); if (!host || host !== reordFrom.parentElement) return;
      var over = directChild(host, ev.target); if (!over || over === reordFrom) return;
      ev.preventDefault();
      reordContainers().forEach(function(c){ Array.prototype.slice.call(c.children).forEach(function(x){ x.classList.remove("reord-over"); }); });
      over.classList.add("reord-over");
    });
    document.addEventListener("drop", function(ev){
      if (!document.body.classList.contains("reordering") || !reordFrom) return;
      var host = ev.target.closest("[data-reorder]"); if (!host || host !== reordFrom.parentElement) return;
      var over = directChild(host, ev.target); if (!over || over === reordFrom) return;
      ev.preventDefault();
      var kids = Array.prototype.slice.call(host.children);
      if (kids.indexOf(reordFrom) < kids.indexOf(over)) host.insertBefore(reordFrom, over.nextSibling);
      else host.insertBefore(reordFrom, over);
      reordDirty = true;
    });
    document.addEventListener("dragend", function(){
      if (reordFrom) reordFrom.classList.remove("reord-drag");
      reordContainers().forEach(function(c){ Array.prototype.slice.call(c.children).forEach(function(x){ x.classList.remove("reord-over"); }); });
      reordFrom = null;
    });
    document.addEventListener("click", function(ev){
      if (document.body.classList.contains("reordering") && ev.target.closest("[data-reorder]")) { ev.preventDefault(); ev.stopPropagation(); }
    }, true);
    document.getElementById("reordBtn").addEventListener("click", function(){ setReorder(!document.body.classList.contains("reordering")); });
    document.getElementById("reordClose").addEventListener("click", function(){ setReorder(false); });
    document.getElementById("reordSave").addEventListener("click", function(){
      if (!reordDirty) { reordMsg("Chưa có thay đổi thứ tự."); return; }
      var map = {};
      reordContainers().forEach(function(c){
        var key = c.getAttribute("data-reorder");
        var order = Array.prototype.slice.call(c.children).map(function(ch){ return parseInt(ch.getAttribute("data-oidx"), 10); });
        if (order.some(function(v){ return isNaN(v); })) return;
        var identity = order.every(function(v, i){ return v === i; });
        if (!identity) map[key] = order;
      });
      var tok = tokEl.value.trim();
      if (tok) { try { localStorage.setItem(GH_TOKEN_KEY, tok); } catch(e) {} } else { try { tok = localStorage.getItem(GH_TOKEN_KEY) || ""; } catch(e) {} }
      if (!tok) { reordMsg("Cần GitHub token (ô ở bảng Chỉnh sửa nội dung)."); return; }
      reordMsg("Đang lưu thứ tự…");
      fetch("https://api.github.com/repos/" + EDIT_REPO + "/actions/workflows/apply-homepage-order.yml/dispatches", {
        method: "POST",
        headers: { "Authorization": "Bearer " + tok, "Accept": "application/vnd.github+json", "Content-Type": "application/json" },
        body: JSON.stringify({ ref: EDIT_BRANCH, inputs: { order: JSON.stringify(map) } })
      }).then(function(r){
        if (r.status === 204) { reordMsg("✓ Đã lưu! Web cập nhật sau ~2 phút."); reordDirty = false; }
        else if (r.status === 404) { reordMsg("Lỗi 404: token chưa thấy repo, hoặc workflow chưa có trên main."); }
        else if (r.status === 401 || r.status === 403) { reordMsg("Token thiếu quyền Actions: write (" + r.status + ")."); }
        else { r.text().then(function(t){ reordMsg("Lỗi " + r.status + ": " + t.slice(0, 120)); }); }
      }).catch(function(e){ reordMsg("Lỗi mạng: " + e.message); });
    });
  }
})();

/* ============ Consulting monitor (?consulting=1) ============
   Staff/partner-only view over the same NAC-Dashboard worker + Notion DBs
   used by the internal dashboard Consulting page. The access key is checked
   server-side by the worker (requireConsultingKey) — this panel is just the
   UI, never the security boundary. */
(function(){
  if (window.location.search.indexOf("consulting=1") < 0) return;

  var CONSULT_WORKER = "https://nac-dashboard.ray-vtt.workers.dev";
  var CONSULT_KEY_STORAGE = "nac_consult_key";

  var ov     = document.getElementById("consultOv");
  var lockEl = document.getElementById("consultLock");
  var bodyEl = document.getElementById("consultBody");
  var lockMsg = document.getElementById("consultLockMsg");
  ov.classList.add("on");

  function escC(s){
    s = String(s == null ? "" : s);
    return s.split("&").join("&amp;").split("<").join("&lt;").split(">").join("&gt;").split(String.fromCharCode(34)).join("&quot;");
  }

  function consultHeaders(){
    return { "Content-Type": "application/json", "X-Consulting-Key": sessionStorage.getItem(CONSULT_KEY_STORAGE) || "" };
  }

  document.getElementById("consultClose").addEventListener("click", function(){
    ov.classList.remove("on");
  });

  function unlockPanel(){
    lockEl.style.display = "none";
    bodyEl.style.display = "block";
    var today = new Date().toISOString().slice(0,10);
    var dateEl = document.getElementById("chDate");
    if (dateEl && !dateEl.value) dateEl.value = today;
    loadConsultations();
    loadQuestionnaires();
  }

  document.getElementById("consultUnlock").addEventListener("click", function(){
    var key = document.getElementById("consultKeyInput").value.trim();
    if (!key) { lockMsg.textContent = "Enter the access key."; return; }
    lockMsg.textContent = "Checking...";
    fetch(CONSULT_WORKER + "/api/consulting-auth", { headers: { "X-Consulting-Key": key } })
      .then(function(r){
        if (r.status === 200) {
          sessionStorage.setItem(CONSULT_KEY_STORAGE, key);
          unlockPanel();
        } else if (r.status === 401) {
          lockMsg.textContent = "Invalid access key.";
        } else {
          lockMsg.textContent = "Server error (" + r.status + ").";
        }
      })
      .catch(function(e){ lockMsg.textContent = "Network error: " + e.message; });
  });

  // Already unlocked earlier this session
  if (sessionStorage.getItem(CONSULT_KEY_STORAGE)) {
    fetch(CONSULT_WORKER + "/api/consulting-auth", { headers: { "X-Consulting-Key": sessionStorage.getItem(CONSULT_KEY_STORAGE) } })
      .then(function(r){ if (r.status === 200) unlockPanel(); })
      .catch(function(e){});
  }

  document.getElementById("chClear").addEventListener("click", function(){
    ["chName","chEmail","chPhone","chFollowup","chNotes"].forEach(function(id){
      var el = document.getElementById(id);
      if (el) el.value = "";
    });
    document.getElementById("chFormat").selectedIndex = 0;
    document.getElementById("chOutcome").selectedIndex = 0;
    var opts = document.getElementById("chPrograms").options;
    for (var i = 0; i < opts.length; i++) opts[i].selected = false;
  });

  document.getElementById("chSave").addEventListener("click", function(){
    var name = document.getElementById("chName").value.trim();
    var msgEl = document.getElementById("chMsg");
    if (!name) { msgEl.textContent = "Client Name is required."; msgEl.style.color = "#c0392b"; return; }

    var selected = [];
    var opts = document.getElementById("chPrograms").selectedOptions;
    for (var i = 0; i < opts.length; i++) selected.push(opts[i].value);

    var payload = {
      name: name,
      email: document.getElementById("chEmail").value.trim(),
      phone: document.getElementById("chPhone").value.trim(),
      date: document.getElementById("chDate").value || undefined,
      format: document.getElementById("chFormat").value,
      outcome: document.getElementById("chOutcome").value,
      followUp: document.getElementById("chFollowup").value || undefined,
      notes: document.getElementById("chNotes").value.trim(),
      programs: selected
    };

    var btn = document.getElementById("chSave");
    btn.disabled = true;
    btn.textContent = "Saving...";
    msgEl.style.color = "var(--slate)";
    msgEl.textContent = "";

    fetch(CONSULT_WORKER + "/api/notion/consultations", {
      method: "POST", headers: consultHeaders(), body: JSON.stringify(payload)
    }).then(function(r){ return r.json(); }).then(function(data){
      btn.disabled = false;
      btn.textContent = "Save Consultation";
      if (data.created) {
        msgEl.textContent = "Saved.";
        document.getElementById("chClear").click();
        loadConsultations();
      } else {
        msgEl.style.color = "#c0392b";
        msgEl.textContent = data.error || "Unknown error";
      }
    }).catch(function(e){
      btn.disabled = false;
      btn.textContent = "Save Consultation";
      msgEl.style.color = "#c0392b";
      msgEl.textContent = e.message;
    });
  });

  function loadConsultations(){
    var target = document.getElementById("chTable1");
    target.innerHTML = "<div class=" + String.fromCharCode(34) + "sub" + String.fromCharCode(34) + ">Loading...</div>";
    fetch(CONSULT_WORKER + "/api/notion/consultations", { headers: consultHeaders() }).then(function(r){
      if (r.status === 401) { target.innerHTML = "<div class=" + String.fromCharCode(34) + "sub" + String.fromCharCode(34) + ">Access key rejected.</div>"; return null; }
      return r.json();
    }).then(function(data){
      if (!data) return;
      var rows = data.consultations || [];
      if (!rows.length) { target.innerHTML = "<div class=" + String.fromCharCode(34) + "sub" + String.fromCharCode(34) + ">No consultations logged yet.</div>"; return; }
      var html = "<table class=" + String.fromCharCode(34) + "consult-table" + String.fromCharCode(34) + "><thead><tr><th>Client</th><th>Contact</th><th>Date</th><th>Outcome</th><th>Advisor</th></tr></thead><tbody>";
      rows.forEach(function(r){
        html += "<tr><td>" + escC(r.name) + "</td><td>" + escC(r.email || r.phone || "-") + "</td><td>" + escC(r.date || "-") + "</td><td><span class=" + String.fromCharCode(34) + "consult-badge" + String.fromCharCode(34) + ">" + escC(r.outcome || "-") + "</span></td><td>" + escC(r.advisor || "-") + "</td></tr>";
      });
      html += "</tbody></table>";
      target.innerHTML = html;
    }).catch(function(e){ target.innerHTML = "<div class=" + String.fromCharCode(34) + "sub" + String.fromCharCode(34) + ">" + escC(e.message) + "</div>"; });
  }

  function loadQuestionnaires(){
    var target = document.getElementById("chTable2");
    target.innerHTML = "<div class=" + String.fromCharCode(34) + "sub" + String.fromCharCode(34) + ">Loading...</div>";
    fetch(CONSULT_WORKER + "/api/notion/questionnaires", { headers: consultHeaders() }).then(function(r){
      if (r.status === 401) { target.innerHTML = "<div class=" + String.fromCharCode(34) + "sub" + String.fromCharCode(34) + ">Access key rejected.</div>"; return null; }
      return r.json();
    }).then(function(data){
      if (!data) return;
      var rows = data.questionnaires || [];
      if (!rows.length) { target.innerHTML = "<div class=" + String.fromCharCode(34) + "sub" + String.fromCharCode(34) + ">No submissions yet.</div>"; return; }
      var html = "<table class=" + String.fromCharCode(34) + "consult-table" + String.fromCharCode(34) + "><thead><tr><th>Client</th><th>Nationality</th><th>Stage</th><th>Submitted</th></tr></thead><tbody>";
      rows.forEach(function(r){
        html += "<tr><td>" + escC(r.name || r.nameVi) + "</td><td>" + escC(r.nationality || "-") + "</td><td><span class=" + String.fromCharCode(34) + "consult-badge" + String.fromCharCode(34) + ">" + escC(r.stage || "-") + "</span></td><td>" + escC(r.submitted || "-") + "</td></tr>";
      });
      html += "</tbody></table>";
      target.innerHTML = html;
    }).catch(function(e){ target.innerHTML = "<div class=" + String.fromCharCode(34) + "sub" + String.fromCharCode(34) + ">" + escC(e.message) + "</div>"; });
  }

  document.getElementById("chRefresh1").addEventListener("click", loadConsultations);
  document.getElementById("chRefresh2").addEventListener("click", loadQuestionnaires);

  // ---- Guided KYC intake (built from the worker schema) ----
  var kycSchema = null;
  var kycToggle = document.getElementById("chKycToggle");
  if (kycToggle) kycToggle.addEventListener("click", function(){
    var wrap = document.getElementById("chKycWrap");
    if (wrap.style.display === "none") {
      wrap.style.display = "block";
      kycToggle.textContent = "- Hide intake";
      if (!kycSchema) loadKycSchema();
    } else {
      wrap.style.display = "none";
      kycToggle.textContent = "+ New intake";
    }
  });

  function loadKycSchema(){
    var wrap = document.getElementById("chKycWrap");
    wrap.innerHTML = "<div class='sub'>Loading form...</div>";
    fetch(CONSULT_WORKER + "/api/consulting/kyc-schema", { headers: consultHeaders() })
      .then(function(r){ if (r.status === 401){ wrap.innerHTML = "<div class='sub'>Access key rejected.</div>"; return null; } return r.json(); })
      .then(function(data){ if (!data) return; kycSchema = data.sections || []; renderKyc(); })
      .catch(function(e){ wrap.innerHTML = "<div class='sub'>" + escC(e.message) + "</div>"; });
  }

  function renderKyc(){
    var wrap = document.getElementById("chKycWrap");
    var html = "";
    kycSchema.forEach(function(sec){
      html += "<div class='consult-kyc-sec'><div class='consult-kyc-sech'>" + escC(sec.id) + " · " + escC(sec.en) + " — " + escC(sec.vi) + "</div><div class='consult-kyc-grid'>";
      sec.fields.forEach(function(f){
        var wide = (f.t === "multi") ? " wide" : "";
        html += "<div class='consult-kyc-f" + wide + "'><label>" + escC(f.en) + " · " + escC(f.vi) + "</label>";
        if (f.t === "multi") {
          html += "<select multiple data-k='" + escC(f.k) + "' class='consult-kyc-in'>";
          (f.options || []).forEach(function(o){ html += "<option value='" + escC(o) + "'>" + escC(o) + "</option>"; });
          html += "</select>";
        } else {
          var itype = (f.k === "email") ? "email" : "text";
          html += "<input type='" + itype + "' data-k='" + escC(f.k) + "' class='consult-kyc-in'>";
        }
        html += "</div>";
      });
      html += "</div></div>";
    });
    html += "<div class='consult-kyc-prog'><div class='consult-kyc-bar'><i id='chkBar'></i></div><span class='consult-kyc-pct' id='chkPct'>0%</span></div>";
    html += "<div class='consult-row3'><div><label>Consultation Date</label><input type='date' id='chkConsultDate'></div><div><label>Meeting Format</label><select id='chkFormat'><option>In-person</option><option>Video Call</option><option>Phone</option><option>WhatsApp</option></select></div><div><label>Follow-up Date</label><input type='date' id='chkFollowUp'></div></div>";
    html += "<label>Advisor notes / next steps</label><textarea id='chkNotes'></textarea>";
    html += "<div><button type='button' class='consult-btn-primary' id='chkSave'>Save intake + create consultation</button></div><div class='consult-msg' id='chkMsg'></div>";
    wrap.innerHTML = html;
    var ins = wrap.querySelectorAll(".consult-kyc-in");
    for (var i = 0; i < ins.length; i++) ins[i].addEventListener("input", updateKycProgress);
    document.getElementById("chkSave").addEventListener("click", saveKyc);
    updateKycProgress();
  }

  function collectKyc(){
    var out = {};
    var ins = document.querySelectorAll("#chKycWrap .consult-kyc-in");
    for (var i = 0; i < ins.length; i++) {
      var el = ins[i], k = el.getAttribute("data-k");
      if (el.multiple) {
        var vs = [];
        for (var j = 0; j < el.selectedOptions.length; j++) vs.push(el.selectedOptions[j].value);
        if (vs.length) out[k] = vs;
      } else if (el.value.trim()) { out[k] = el.value.trim(); }
    }
    return out;
  }

  function updateKycProgress(){
    if (!kycSchema) return;
    var total = 0;
    kycSchema.forEach(function(s){ total += s.fields.length; });
    var filled = Object.keys(collectKyc()).length;
    var pct = total ? Math.round(filled / total * 100) : 0;
    var bar = document.getElementById("chkBar"), pctEl = document.getElementById("chkPct");
    if (bar) bar.style.width = pct + "%";
    if (pctEl) pctEl.textContent = pct + "% · " + filled + "/" + total;
  }

  function saveKyc(){
    var msgEl = document.getElementById("chkMsg");
    var payload = collectKyc();
    if (!payload.namePassport && !payload.nameEn && !payload.nameVi) {
      msgEl.style.color = "#c0392b"; msgEl.textContent = "At least a client name is required (section A)."; return;
    }
    payload.consultDate = document.getElementById("chkConsultDate").value || undefined;
    payload.format = document.getElementById("chkFormat").value;
    payload.followUp = document.getElementById("chkFollowUp").value || undefined;
    payload.notes = document.getElementById("chkNotes").value.trim();
    var btn = document.getElementById("chkSave");
    btn.disabled = true; btn.textContent = "Saving..."; msgEl.style.color = "var(--slate)"; msgEl.textContent = "";
    fetch(CONSULT_WORKER + "/api/notion/questionnaires", { method: "POST", headers: consultHeaders(), body: JSON.stringify(payload) })
      .then(function(r){ if (r.status === 401) throw new Error("Invalid access key"); return r.json(); })
      .then(function(data){
        btn.disabled = false; btn.textContent = "Save intake + create consultation";
        if (data.created) {
          msgEl.style.color = "var(--slate)";
          msgEl.textContent = data.consultationError ? ("KYC saved; consultation link failed: " + data.consultationError) : ("Saved. Follow-up " + (data.followUp || "") + ".");
          loadQuestionnaires(); loadConsultations();
        } else { msgEl.style.color = "#c0392b"; msgEl.textContent = data.error || "Unknown error"; }
      })
      .catch(function(e){ btn.disabled = false; btn.textContent = "Save intake + create consultation"; msgEl.style.color = "#c0392b"; msgEl.textContent = e.message; });
  }
})();
