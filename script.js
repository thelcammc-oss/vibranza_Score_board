:root {
  --navy: #172554;
  --navy-deep: #0b1633;
  --blue: #168bd2;
  --blue-soft: #e8f5ff;
  --gold: #f4bd18;
  --ink: #182238;
  --muted: #667085;
  --line: #e4e9f1;
  --bg: #f4f7fb;
  --surface: #fff;
  --shadow: 0 12px 34px rgba(20, 38, 72, .08);
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  color: var(--ink);
  background: var(--bg);
  font-family: Inter, "Segoe UI", Arial, sans-serif;
  line-height: 1.55;
}
button, input, select { font: inherit; }
.topbar {
  min-height: 88px;
  padding: 14px max(22px, calc((100% - 1180px) / 2));
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  color: #fff;
  background: linear-gradient(110deg, var(--navy-deep), #173b72);
  border-bottom: 4px solid var(--gold);
  box-shadow: 0 5px 18px #0b163322;
}
.topbar > div:first-child { min-width: 0; }
.topbar strong { display: block; font-size: 18px; letter-spacing: .055em; line-height: 1.25; }
.topbar span { display: block; color: #d7e6f7; font-size: 12px; margin-top: 3px; }
.topbar small { display: block; color: #b9cce2; font-size: 10px; line-height: 1.45; margin-top: 5px; }
.topbar nav { display: flex; align-items: center; gap: 12px; flex: 0 0 auto; }
.topbar a { color: #fff; text-decoration: none; font-size: 14px; font-weight: 650; padding: 9px 12px; border-radius: 9px; }
.topbar a:hover { background: #ffffff1a; }
.topbar .btn { color: var(--navy); background: var(--gold); }
.college-logo { width: 66px; height: 66px; flex: 0 0 66px; object-fit: contain; display: block; float: left; margin: 0 14px 0 0; padding: 3px; background: #fff; border-radius: 50%; }
.container { width: min(1180px, calc(100% - 36px)); margin: 34px auto 46px; }
.hero {
  position: relative; overflow: hidden; isolation: isolate;
  display: flex; align-items: center; min-height: 210px; padding: 38px 42px;
  color: #fff; border-radius: 22px;
  background: radial-gradient(circle at 88% 20%, #ffffff28 0 3px, transparent 4px), linear-gradient(120deg, #122b59, #087fc4 72%, #19a5d0);
  box-shadow: 0 18px 40px #12376525;
}
.hero::after { content: ""; position: absolute; z-index: -1; width: 290px; height: 290px; right: 4%; top: -95px; border: 1px solid #ffffff33; border-radius: 50%; box-shadow: 0 0 0 28px #ffffff0c, 0 0 0 58px #ffffff0a; }
.hero h1, .page-heading h1 { font-size: clamp(32px, 5vw, 48px); line-height: 1.08; margin: 7px 0 10px; letter-spacing: -.035em; }
.hero p { margin: 8px 0 0; color: #e2efff; }
.eyebrow { margin: 0; color: #ffd95c; font-size: 11px; font-weight: 800; letter-spacing: .16em; text-transform: uppercase; }
.stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin: 22px 0 34px; }
.stat, .panel, .house-card { background: var(--surface); border: 1px solid var(--line); border-radius: 16px; box-shadow: var(--shadow); }
.stat { padding: 20px 22px; border-top: 3px solid var(--gold); }
.stat span { display: block; color: var(--muted); font-size: 13px; font-weight: 600; }
.stat strong { display: block; color: var(--navy); font-size: 34px; line-height: 1.1; margin-top: 8px; }
.container > h2, .panel h2, h2 { color: var(--navy); font-size: 21px; letter-spacing: -.02em; margin: 0 0 16px; }
.house-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px; margin: 16px 0 30px; }
.house-card { min-height: 160px; padding: 19px; display: flex; flex-direction: column; align-items: flex-start; gap: 10px; text-align: left; cursor: pointer; color: var(--ink); transition: transform .18s ease, box-shadow .18s ease; }
.house-card:hover, .house-card:focus-visible { transform: translateY(-4px); box-shadow: 0 16px 32px #10213f18; outline: none; }
.house-card > span { font-weight: 750; }
.house-card strong { color: var(--navy); font-size: 30px; line-height: 1.15; }
.house-card small { color: var(--muted); font-size: 13px; }
.house-card em { margin-top: auto; color: #176fb1; font-size: 12px; font-style: normal; font-weight: 650; }
.house-0 { border-top: 4px solid #e7b40c; }
.house-1 { border-top: 4px solid #2875dc; }
.house-2 { border-top: 4px solid #d84949; }
.house-3 { border-top: 4px solid #34a56a; }
.panel { margin: 20px 0; padding: 22px; }
.table-wrap { overflow-x: auto; border: 1px solid var(--line); border-radius: 11px; }
table { width: 100%; min-width: 650px; border-collapse: collapse; font-size: 14px; }
th, td { padding: 13px 14px; text-align: left; vertical-align: top; border-bottom: 1px solid var(--line); }
th { color: #526078; background: #f6f8fc; font-size: 11px; font-weight: 800; letter-spacing: .07em; text-transform: uppercase; }
tbody tr:last-child td { border-bottom: 0; }
tbody tr:hover { background: #f8fbff; }
.muted { color: var(--muted); }
.page-heading { margin-bottom: 20px; }
.page-heading .eyebrow { color: #9a7200; }
.form-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 17px; }
.form-grid label, .login-card label { display: block; margin-bottom: 7px; color: #344054; font-size: 13px; font-weight: 700; }
.form-grid input, .form-grid select, .login-card input { width: 100%; min-width: 0; padding: 11px 12px; color: var(--ink); background: #fff; border: 1px solid #ccd5e2; border-radius: 9px; outline: none; transition: border-color .15s, box-shadow .15s; }
.form-grid input:focus, .form-grid select:focus, .login-card input:focus { border-color: #258dce; box-shadow: 0 0 0 3px #168bd21c; }
.form-actions { grid-column: 1 / -1; display: flex; flex-wrap: wrap; gap: 10px; padding-top: 2px; }
.btn { display: inline-flex; align-items: center; justify-content: center; border: 0; border-radius: 9px; padding: 10px 15px; color: #26344a; background: #edf1f6; font-weight: 750; cursor: pointer; transition: filter .15s, transform .15s; }
.btn:hover { filter: brightness(.97); transform: translateY(-1px); }
.btn.primary { color: #fff; background: #176fb1; }
.btn.secondary { color: #174a78; background: #e8f3fb; }
.btn.danger { color: #a52626; background: #ffeded; }
.btn.small { padding: 8px 12px; }
.btn.tiny { padding: 6px 9px; font-size: 12px; }
.full { width: 100%; margin-top: 20px; }
.section-heading { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
footer { padding: 22px 16px; color: #69768a; font-size: 12px; text-align: center; }
.login-page { min-height: 100vh; display: grid; place-items: center; padding: 22px; background: radial-gradient(circle at 15% 10%, #e8b928 0 2px, transparent 3px), linear-gradient(135deg, #0b1633, #174276 60%, #168bd2); }
.login-card { width: min(100%, 420px); padding: 34px; background: #fff; border: 1px solid #ffffff80; border-radius: 20px; box-shadow: 0 24px 70px #06132966; }
.brand-mark { width: 54px; height: 54px; display: grid; place-items: center; border-radius: 16px; color: var(--navy); background: var(--gold); font-size: 25px; font-weight: 900; box-shadow: 0 7px 16px #c18b1f33; }
.login-card .eyebrow { margin-top: 21px; color: #9a7200; }
.login-card h1 { margin: 3px 0 6px; color: var(--navy); font-size: 30px; }
.login-card > .muted { margin: 0 0 22px; }
.login-card label { margin-top: 16px; }
.error { min-height: 18px; color: #b42318; font-size: 13px; }
.back-link { display: block; margin-top: 14px; color: #176fb1; text-align: center; text-decoration: none; font-size: 13px; font-weight: 650; }
.back-link:hover { text-decoration: underline; }
@media (max-width: 760px) {
  .topbar { padding: 13px 17px; }
  .topbar strong { font-size: 16px; }
  .college-logo { width: 54px; height: 54px; flex-basis: 54px; margin-right: 10px; }
  .container { margin: 22px auto 34px; }
  .hero { min-height: 185px; padding: 28px; }
  .house-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .stats { gap: 11px; }
  .stat { padding: 17px; }
  .stat strong { font-size: 28px; }
  .form-grid { grid-template-columns: 1fr; }
  .form-actions { grid-column: auto; }
}
@media (max-width: 520px) {
  .topbar { align-items: flex-start; flex-wrap: wrap; gap: 10px; }
  .topbar nav { width: 100%; justify-content: flex-end; }
  .topbar small { font-size: 9px; }
  .stats { grid-template-columns: 1fr; }
  .house-grid { grid-template-columns: 1fr; }
  .house-card { min-height: 135px; }
  .hero { padding: 25px 22px; }
  .panel { padding: 17px; }
  .section-heading { align-items: flex-start; flex-direction: column; }
  .login-card { padding: 27px 23px; }
}

/* Student dashboard polish and gentle motion */
@keyframes dashboardRise {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes heroGlow {
  0%, 100% { opacity: .5; transform: scale(.96); }
  50% { opacity: .9; transform: scale(1.04); }
}
.hero { animation: dashboardRise .55s ease-out both; }
.hero::after { animation: heroGlow 7s ease-in-out infinite; }
.stats .stat { animation: dashboardRise .5s ease-out both; }
.stats .stat:nth-child(2) { animation-delay: .08s; }
.stats .stat:nth-child(3) { animation-delay: .16s; }
.house-card { animation: dashboardRise .48s ease-out both; }
.house-card:nth-child(2) { animation-delay: .06s; }
.house-card:nth-child(3) { animation-delay: .12s; }
.house-card:nth-child(4) { animation-delay: .18s; }
.house-card::before { content: ""; width: 38px; height: 4px; margin: -19px 0 3px; border-radius: 8px; background: currentColor; opacity: .16; }
.house-0 { color: #826200; }
.house-1 { color: #1856a6; }
.house-2 { color: #a62d32; }
.house-3 { color: #197247; }
.house-card strong { color: var(--navy); }
.panel { animation: dashboardRise .55s ease-out both; }
.panel h2 { display: flex; align-items: center; gap: 10px; }
.panel h2::before { content: ""; width: 5px; height: 22px; border-radius: 4px; background: var(--gold); }
#houseDetails { scroll-margin-top: 20px; }
.house-card:active { transform: translateY(-1px) scale(.99); }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { scroll-behavior: auto !important; animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
}

/* JavaScript-driven dashboard animation states */
.stats .stat, .house-card, .panel { opacity: 0; transform: translateY(12px); transition: opacity .45s ease, transform .45s ease, box-shadow .18s ease; }
.stats .stat.is-visible, .house-card.is-visible, .panel.is-visible { opacity: 1; transform: translateY(0); }
.house-card.is-selected { box-shadow: 0 0 0 3px #f4bd184d, 0 14px 28px #10213f18; }
.house-details-updated { animation: dashboardRise .4s ease-out both; }
@media (prefers-reduced-motion: reduce) {
  .stats .stat, .house-card, .panel, .house-details-updated { opacity: 1; transform: none; animation: none !important; transition: none !important; }
}

/* Excel import panel */
.excel-import-controls { display:flex; flex-wrap:wrap; align-items:end; gap:12px; }
.excel-import-controls label { display:block; width:100%; color:#344054; font-size:13px; font-weight:700; }
.excel-import-controls input[type="file"] { max-width:100%; padding:9px; border:1px solid var(--line); border-radius:9px; background:#fff; }
#excelImportStatus { margin:14px 0 0; font-size:13px; }
#excelPreviewWrap { margin-top:16px; }
.excel-error { color:#b42318; font-weight:650; }
.excel-valid { color:#187044; font-weight:650; }
#importExcel:disabled { opacity:.5; cursor:not-allowed; }


/* Highest-scoring house and event-wise results */
.house-card.highest-house { border: 2px solid #d6a514; border-top-width: 5px; background: linear-gradient(145deg, #fff9df, var(--surface)); box-shadow: 0 8px 24px #d6a51430; }
.winner-label { display: inline-flex; align-items: center; padding: 5px 9px; border-radius: 20px; background: #f8e7a8; color: #765400; font-size: 11px; font-weight: 800; letter-spacing: .03em; }
#eventWiseRows { display: grid; gap: 18px; }
.event-result-card { min-width: 0; padding: 17px; border: 1px solid var(--line); border-radius: 13px; background: var(--surface); }
.event-result-heading { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 12px; }
.event-result-heading h3 { margin: 4px 0 0; color: var(--ink); }
.event-result-heading > strong { color: var(--navy); font-size: 22px; white-space: nowrap; }
.event-result-heading small { color: var(--muted); font-size: 12px; }
.event-number { color: var(--muted); font-size: 10px; font-weight: 800; letter-spacing: .12em; }
.event-house-totals { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 13px; }
.event-house-chip { padding: 6px 10px; border-radius: 20px; background: #f1f4f8; color: var(--ink); font-size: 12px; }
.event-house-winner { background: #fff0bd; color: #765400; outline: 1px solid #e3bd50; }
.event-empty { padding: 18px; text-align: center; border: 1px dashed var(--line); border-radius: 12px; }
@media (max-width: 600px) { .event-result-card { padding: 12px; } .event-result-heading h3 { font-size: 17px; } }


/* Right-side summary of uploaded event scores */
.results-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 285px;
  align-items: start;
  gap: 18px;
}
.results-main { min-width: 0; }
.event-summary-panel {
  position: sticky;
  top: 18px;
  margin-top: 20px;
  padding: 0;
  overflow: hidden;
}
.event-summary-top {
  padding: 20px;
  color: #fff;
  background: linear-gradient(135deg, #142b59, #087fc4);
}
.event-summary-label {
  display: block;
  color: #dbeafe;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: .08em;
}
.event-summary-top > strong {
  display: block;
  margin: 5px 0;
  color: #fff;
  font-size: 42px;
  line-height: 1.1;
}
.event-summary-top small { color: #e1efff; }
.event-summary-panel h3 {
  margin: 18px 17px 8px;
  color: var(--navy);
  font-size: 15px;
}
.event-summary-list {
  margin: 0;
  padding: 0 17px 17px 38px;
}
.event-summary-list li {
  padding: 11px 0;
  border-bottom: 1px solid var(--line);
}
.event-summary-list li:last-child { border-bottom: 0; }
.event-summary-list li > div { min-width: 0; }
.event-summary-list li b {
  display: block;
  overflow-wrap: anywhere;
  color: var(--ink);
  font-size: 13px;
}
.event-summary-list li span {
  display: block;
  margin-top: 3px;
  color: var(--muted);
  font-size: 11px;
}
.event-summary-list li > strong {
  display: block;
  margin-top: 5px;
  color: #176fb1;
  font-size: 13px;
}
.event-summary-panel > #eventSummary > p { padding: 0 17px 17px; }
@media (max-width: 900px) {
  .results-layout { grid-template-columns: minmax(0, 1fr) 245px; }
}
@media (max-width: 700px) {
  .results-layout { grid-template-columns: 1fr; }
  .event-summary-panel { position: static; margin-top: 0; }
}
