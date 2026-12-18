/* DRIVE V0.3.1 | JUMPRIFF | Responsive JavaScript game demo */
(function () {
'use strict';
const bootstrap = function bootstrap(markup, styles, initialize) {
  function mount() {
    if (document.querySelector('[data-drive-mounted]')) return;

    let root = document.getElementById('drive-root');
    if (!root) {
      root = document.createElement('div');
      root.id = 'drive-root';
      document.body.appendChild(root);
    }
    root.dataset.driveMounted = 'true';

    if (!document.querySelector('meta[name="viewport"]')) {
      const meta = document.createElement('meta');
      meta.name = 'viewport';
      meta.content = 'width=device-width,initial-scale=1,viewport-fit=cover';
      document.head.appendChild(meta);
    }

    document.title = 'DRIVE — JUMPRIFF demo';
    const style = document.createElement('style');
    style.id = 'drive-styles';
    style.textContent = styles;
    document.head.appendChild(style);
    root.innerHTML = markup;
    initialize();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount, { once: true });
  } else {
    mount();
  }
};
bootstrap("\n<div class=\"shell\">\n<header><div class=\"brand\"><span class=\"mark\">///</span><div><h1>DRIVE</h1><small>by JUMPRIFF</small></div></div><div class=\"header-right\"><span class=\"demo\">DEMO ONLY</span><div class=\"wallet\"><small>PLAY BALANCE</small><strong id=\"balance\">1,000.00 <span>CR</span></strong></div><button class=\"icon menu-icon\" id=\"menuButton\" title=\"Game menu\" aria-label=\"Open game menu\" aria-haspopup=\"dialog\" aria-expanded=\"false\"><span></span><span></span><span></span></button></div></header>\n<div class=\"history\"><span>ROUND HISTORY</span><div id=\"history\">No completed rounds</div></div>\n<main>\n<section class=\"stage\"><div class=\"stage-top\"><div><span class=\"dot\"></span> SPEEDOMETER <span class=\"muted\">/ LOCAL DEMO</span></div><div id=\"roundId\">ROUND 001</div></div>\n<div class=\"gauge-wrap\"><canvas id=\"gauge\" aria-label=\"Speedometer: reverse left, zero in the center, drive right\"></canvas><div class=\"gauge-readout\"><div id=\"stateLabel\">PLACE YOUR BETS</div><div id=\"multiplier\">—</div><div id=\"stateHint\">Choose one or both directions</div></div></div>\n<div class=\"stage-bottom\"><div class=\"directions\"><span class=\"reverse\">◀ REVERSE</span><span class=\"neutral\">0 · CRASH</span><span class=\"drive\">DRIVE ▶</span></div><div class=\"progress\"><div id=\"progress\"></div></div></div></section>\n<section class=\"controls\"><div class=\"mode-bar\"><div class=\"mode-label\">DIFFICULTY <span id=\"modeDescription\">Balanced multiplier growth</span></div><div class=\"mode-options\" role=\"group\" aria-label=\"Difficulty\"><button data-mode=\"easy\">Easy</button><button data-mode=\"medium\" aria-pressed=\"true\">Medium</button><button data-mode=\"hard\">Hard</button></div></div><div class=\"section-title\"><span>ROUND CONTROLS</span><span>1–100 CR PER SIDE</span></div><div class=\"bet-grid\" id=\"bets\"></div></section>\n<section class=\"session\"><div class=\"section-title\"><span>MY SESSION</span></div><div class=\"table-head\"><span>ROUND / SIDE</span><span>STAKE</span><span>RETURN</span><span>STATUS</span></div><div id=\"ledger\"><p class=\"empty\">Your demo bets appear here.</p></div></section>\n</main><footer><span>JUMPRIFF • DRIVE v0.3.1</span><span>Play credits only · 18+ concept demo · Target RTP 97%</span></footer>\n</div>\n<dialog id=\"modal\" class=\"menu-drawer\" aria-labelledby=\"modalTitle\"><div class=\"modal-head\"><button id=\"backMenu\" class=\"icon\" aria-label=\"Back to menu\" hidden>‹</button><h2 id=\"modalTitle\">GAME MENU</h2><button id=\"closeModal\" class=\"icon\" aria-label=\"Close menu\">×</button></div><div id=\"modalBody\"></div></dialog>\n", "\n:root{\n  color-scheme:dark;\n  --bg:#0c1015;\n  --panel:#171d26;\n  --border:#2a3341;\n  --muted:#8390a3;\n  --blue:#4ca8ff;\n  --amber:#ffba55;\n  --text:#ecf2fb;\n  font-family:Inter,Arial,sans-serif\n}\n*{\n  box-sizing:border-box\n}\nbody{\n  margin:0;\n  background:radial-gradient(ellipse at 50% 0,#1b2430 0,#0b1016 55%);\n  color:var(--text);\n  font-variant-numeric:tabular-nums\n}\nbutton,input{\n  font:inherit\n}\nbutton{\n  cursor:pointer;\n  color:inherit\n}\nbutton:disabled{\n  cursor:not-allowed;\n  opacity:.55\n}\nbutton:focus-visible,input:focus-visible{\n  outline:2px solid #fff;\n  outline-offset:2px\n}\n.shell{\n  max-width:1180px;\n  padding:16px 22px;\n  margin:auto\n}\nheader{\n  display:flex;\n  align-items:center;\n  justify-content:space-between;\n  height:68px;\n  border-bottom:1px solid var(--border);\n  gap:12px\n}\n.brand{\n  display:flex;\n  align-items:center;\n  gap:10px\n}\n.mark{\n  font-size:34px;\n  letter-spacing:-7px;\n  color:var(--blue);\n  font-weight:1000;\n  transform:skew(-12deg);\n  margin-right:5px\n}\nh1{\n  font-size:35px;\n  font-style:italic;\n  font-weight:1000;\n  letter-spacing:-2px;\n  margin:0;\n  line-height:.95\n}\n.brand small{\n  font-size:8px;\n  letter-spacing:2px;\n  color:var(--muted);\n  font-weight:800\n}\n.header-right{\n  display:flex;\n  align-items:center;\n  gap:14px\n}\n.demo{\n  background:#222c39;\n  border:1px solid #394959;\n  border-radius:5px;\n  color:#b4c0cf;\n  font-size:10px;\n  font-weight:800;\n  padding:6px 8px\n}\n.wallet{\n  text-align:right\n}\n.wallet small{\n  display:block;\n  color:var(--muted);\n  font-size:9px;\n  letter-spacing:1px\n}\n.wallet strong{\n  font-size:21px\n}\n.wallet strong span{\n  font-size:11px;\n  color:var(--muted)\n}\n.icon{\n  border:1px solid var(--border);\n  background:#202733;\n  border-radius:8px;\n  width:36px;\n  height:36px;\n  font-weight:800;\n  font-size:19px\n}\n.history{\n  display:flex;\n  align-items:center;\n  gap:12px;\n  height:48px;\n  overflow:hidden;\n  font-size:10px;\n  color:var(--muted);\n  font-weight:800;\n  letter-spacing:.5px\n}\n.history>span{\n  white-space:nowrap\n}\n#history{\n  display:flex;\n  gap:6px;\n  align-items:center;\n  overflow:auto;\n  scrollbar-width:none;\n  white-space:nowrap\n}\n.history button{\n  border:1px solid #344051;\n  padding:5px 9px;\n  border-radius:5px;\n  background:#202733;\n  font-size:12px;\n  font-weight:800\n}\n.stage{\n  background:linear-gradient(155deg,#181f29,#0f141b 65%);\n  border:1px solid #313a49;\n  border-radius:12px;\n  overflow:hidden;\n  position:relative;\n  box-shadow:0 12px 40px #0005\n}\n.stage-top{\n  display:flex;\n  justify-content:space-between;\n  padding:16px 18px 0;\n  font-size:10px;\n  font-weight:800;\n  letter-spacing:1px;\n  color:#b8c5d6\n}\n.dot{\n  display:inline-block;\n  background:var(--blue);\n  width:7px;\n  height:7px;\n  border-radius:50%;\n  margin-right:5px;\n  box-shadow:0 0 10px var(--blue)\n}\n.muted{\n  color:var(--muted)\n}\n.gauge-wrap{\n  position:relative;\n  max-width:720px;\n  margin:auto;\n  height:330px;\n  display:flex;\n  justify-content:center\n}\ncanvas{\n  width:100%;\n  height:100%;\n  display:block\n}\n.gauge-readout{\n  position:absolute;\n  left:50%;\n  bottom:7px;\n  transform:translateX(-50%);\n  width:90%;\n  text-align:center;\n  pointer-events:none\n}\n#stateLabel{\n  font-size:11px;\n  letter-spacing:2px;\n  font-weight:800;\n  color:#abb9cb\n}\n#multiplier{\n  font-size:48px;\n  font-weight:900;\n  line-height:1.04;\n  letter-spacing:-2px\n}\n#stateHint{\n  font-size:11px;\n  color:var(--muted);\n  margin-top:4px\n}\n.stage-bottom{\n  padding:0 18px 15px\n}\n.directions{\n  display:flex;\n  justify-content:space-between;\n  align-items:center;\n  font-size:11px;\n  font-weight:900;\n  letter-spacing:1px;\n  padding-bottom:8px\n}\n.reverse{\n  color:var(--amber)\n}\n.drive{\n  color:var(--blue)\n}\n.neutral{\n  color:#a6b3c3\n}\n.progress{\n  height:3px;\n  background:#293443;\n  border-radius:2px;\n  overflow:hidden;\n  margin-bottom:10px\n}\n.progress>div{\n  height:100%;\n  width:100%;\n  background:#8bb9e7;\n  transform-origin:left\n}\n.start{\n  background:#dce8f5;\n  color:#111720;\n  border:0;\n  border-radius:6px;\n  width:100%;\n  padding:10px;\n  display:flex;\n  justify-content:center;\n  gap:9px;\n  font-weight:900;\n  letter-spacing:1px;\n  font-size:12px\n}\n.start:disabled{\n  display:none\n}\n.section-title{\n  display:flex;\n  justify-content:space-between;\n  align-items:center;\n  color:var(--muted);\n  font-weight:800;\n  letter-spacing:1px;\n  font-size:10px;\n  padding:12px 1px 8px\n}\n.bet-grid{\n  display:grid;\n  grid-template-columns:1fr 1fr;\n  gap:10px\n}\n.bet{\n  padding:12px;\n  background:var(--panel);\n  border:1px solid var(--border);\n  border-radius:10px;\n  min-width:0;\n  --accent:var(--amber)\n}\n.bet[data-side=drive]{\n  --accent:var(--blue)\n}\n.bet-heading{\n  display:flex;\n  justify-content:space-between;\n  align-items:center;\n  gap:4px;\n  margin-bottom:10px\n}\n.bet-heading strong{\n  color:var(--accent);\n  font-size:18px;\n  font-style:italic;\n  letter-spacing:.4px\n}\n.auto-label{\n  font-size:10px;\n  display:flex;\n  align-items:center;\n  gap:5px;\n  color:#a9b6c7\n}\n.auto-label input{\n  accent-color:var(--accent)\n}\n.bet-body{\n  display:grid;\n  grid-template-columns:1fr 1fr;\n  gap:9px;\n  align-items:stretch\n}\n.amount{\n  height:43px;\n  display:grid;\n  grid-template-columns:34px minmax(0,1fr) 34px;\n  border:1px solid var(--border);\n  border-radius:7px;\n  overflow:hidden;\n  background:#0e141c\n}\n.amount button{\n  border:0;\n  background:#222b38;\n  font-size:20px\n}\n.amount input{\n  min-width:0;\n  border:0;\n  text-align:center;\n  background:none;\n  color:white;\n  font-size:18px;\n  font-weight:700;\n  appearance:textfield\n}\n.amount input::-webkit-inner-spin-button{\n  appearance:none\n}\n.chips{\n  display:flex;\n  gap:5px;\n  margin-top:5px\n}\n.chips button{\n  flex:1;\n  border:1px solid #354153;\n  background:#222b38;\n  border-radius:5px;\n  padding:6px 0;\n  font-weight:700;\n  font-size:11px\n}\n.action{\n  border:0;\n  background:var(--accent);\n  color:#0c1218;\n  border-radius:8px;\n  display:flex;\n  flex-direction:column;\n  align-items:center;\n  justify-content:center;\n  font-weight:900;\n  font-size:19px;\n  min-height:68px;\n  padding:4px\n}\n.action small{\n  font-size:10px;\n  letter-spacing:.4px;\n  margin-top:4px\n}\n.action.waiting{\n  background:#303a49;\n  color:#c1ccda\n}\n.action.cashed{\n  background:#253e44;\n  color:#b7f3db\n}\n.auto-row{\n  display:flex;\n  justify-content:space-between;\n  align-items:center;\n  margin-top:9px;\n  color:var(--muted);\n  font-size:10px;\n  gap:8px\n}\n.auto-row input{\n  width:75px;\n  text-align:center;\n  color:#fff;\n  background:#111720;\n  border:1px solid var(--border);\n  border-radius:5px;\n  padding:4px\n}\n.session{\n  margin-top:4px\n}\n.section-title button{\n  border:0;\n  background:transparent;\n  color:#a5c9ed;\n  padding:0;\n  font-size:11px;\n  cursor:pointer\n}\n.table-head,.ledger-row{\n  display:grid;\n  grid-template-columns:1.4fr .7fr .8fr .8fr;\n  gap:8px;\n  padding:9px 12px;\n  align-items:center;\n  font-size:11px\n}\n.table-head{\n  border:1px solid var(--border);\n  background:#1a222d;\n  color:var(--muted);\n  border-radius:7px 7px 0 0;\n  font-weight:700\n}\n.ledger-row{\n  border:1px solid var(--border);\n  border-top:0;\n  background:#121923\n}\n.empty{\n  padding:12px;\n  color:var(--muted);\n  font-size:12px;\n  text-align:center\n}\nfooter{\n  display:flex;\n  justify-content:space-between;\n  gap:10px;\n  color:#748196;\n  font-size:10px;\n  padding:15px 0\n}\ndialog{\n  width:min(540px,calc(100% - 24px));\n  background:#18212c;\n  border:1px solid #445267;\n  border-radius:12px;\n  color:white;\n  padding:20px\n}\ndialog::backdrop{\n  background:#000b;\n  backdrop-filter:blur(3px)\n}\n.modal-head{\n  display:flex;\n  align-items:center;\n  justify-content:space-between\n}\n.modal-head h2{\n  margin:0;\n  font-size:21px\n}\n.modal-head .icon{\n  flex-shrink:0\n}\n#modalBody{\n  font-size:13px;\n  line-height:1.6;\n  color:#c7d3e2\n}\n#modalBody code{\n  display:block;\n  overflow-wrap:anywhere;\n  color:#b0d7ff;\n  font-size:11px;\n  background:#0e141b;\n  padding:8px;\n  border-radius:5px\n}\n#modalBody button{\n  background:#365b7d;\n  border:1px solid #76addd;\n  border-radius:6px;\n  padding:7px 12px\n}\n#modalBody ul{\n  padding-left:19px\n}\n.error{\n  color:#ffd29a\n}\n@media(max-width:680px){\n  .shell{\n  padding:8px 9px\n}\n.header-right{\n  gap:7px\n}\nheader{\n  height:58px\n}\n.demo{\n  display:none\n}\nh1{\n  font-size:30px\n}\n.wallet strong{\n  font-size:18px\n}\n.history{\n  height:39px\n}\n.stage-top{\n  padding:12px 10px 0;\n  font-size:9px\n}\n.gauge-wrap{\n  height:260px\n}\n.gauge-readout{\n  bottom:3px\n}\n#multiplier{\n  font-size:38px\n}\n#stateLabel{\n  font-size:10px\n}\n#stateHint{\n  font-size:10px\n}\n.stage-bottom{\n  padding:0 10px 10px\n}\n.bet-grid{\n  gap:6px\n}\n.bet{\n  padding:8px\n}\n.bet-heading strong{\n  font-size:14px\n}\n.bet-body{\n  grid-template-columns:1fr;\n  gap:6px\n}\n.action{\n  min-height:49px;\n  font-size:16px\n}\n.amount{\n  grid-template-columns:30px minmax(0,1fr) 30px;\n  height:36px\n}\n.auto-label{\n  font-size:9px\n}\n.auto-row{\n  font-size:9px\n}\n.auto-row input{\n  width:56px\n}\n.section-title{\n  font-size:9px\n}\n.table-head,.ledger-row{\n  font-size:10px;\n  padding:8px 5px\n}\nfooter{\n  font-size:9px;\n  flex-wrap:wrap\n}\n}\n@media(prefers-reduced-motion:reduce){\n  *{\n  scroll-behavior:auto!important\n}\n}\n.mode-bar{\n  margin-top:10px;\n  display:flex;\n  align-items:center;\n  justify-content:space-between;\n  gap:10px;\n  padding:9px 12px;\n  background:var(--panel);\n  border:1px solid var(--border);\n  border-radius:9px\n}\n.mode-label{\n  color:var(--muted);\n  font-size:10px;\n  font-weight:800;\n  letter-spacing:1px;\n  white-space:nowrap\n}\n.mode-label span{\n  display:block;\n  margin-top:4px;\n  font-size:10px;\n  font-weight:500;\n  letter-spacing:0;\n  color:#b6c3d3\n}\n.mode-options{\n  display:flex;\n  background:#0e141c;\n  border:1px solid var(--border);\n  border-radius:7px;\n  padding:3px;\n  gap:3px\n}\n.mode-options button{\n  background:transparent;\n  border:1px solid transparent;\n  border-radius:5px;\n  color:#a4b1c2;\n  font-size:12px;\n  font-weight:800;\n  min-width:75px;\n  padding:8px 12px\n}\n.mode-options button[aria-pressed=\"true\"]{\n  background:#304152;\n  color:#fff;\n  border-color:#536c85\n}\n.mode-options button[data-mode=\"easy\"][aria-pressed=\"true\"]{\n  color:#a8dec4\n}\n.mode-options button[data-mode=\"hard\"][aria-pressed=\"true\"]{\n  color:#ffba55\n}\n.mode-options button:disabled[aria-pressed=\"true\"]{\n  opacity:1\n}\n@media(max-width:680px){\n  .mode-bar{\n  padding:8px;\n  gap:5px\n}\n.mode-label{\n  font-size:9px\n}\n.mode-label span{\n  font-size:9px;\n  max-width:105px;\n  white-space:normal\n}\n.mode-options button{\n  min-width:0;\n  padding:7px 9px;\n  font-size:11px\n}\n}\n.menu-icon{\n  display:flex;\n  flex-direction:column;\n  justify-content:center;\n  align-items:center;\n  gap:4px;\n  flex-shrink:0\n}\n.menu-icon span{\n  height:2px;\n  width:17px;\n  background:#dce8f5;\n  border-radius:2px\n}\n.menu-drawer{\n  position:fixed;\n  inset:0 0 0 auto;\n  margin:0;\n  width:min(365px,100vw);\n  height:100dvh;\n  max-height:100dvh;\n  max-width:100vw;\n  background:#151c25;\n  border:0;\n  border-left:1px solid #354355;\n  border-radius:0;\n  padding:0;\n  overflow:hidden;\n  box-shadow:-12px 0 50px #0007\n}\n.menu-drawer[open]{\n  display:flex;\n  flex-direction:column;\n  animation:drawer-in .18s ease-out\n}\n@keyframes drawer-in{\n  from{\n  transform:translateX(100%)\n}\nto{\n  transform:translateX(0)\n}\n}\n.menu-drawer .modal-head{\n  padding:14px 14px;\n  border-bottom:1px solid #303c4c;\n  gap:9px;\n  min-height:65px\n}\n.menu-drawer .modal-head h2{\n  font-size:16px;\n  letter-spacing:.5px;\n  flex:1\n}\n.menu-drawer .modal-head .icon{\n  font-size:23px\n}\n.menu-drawer #modalBody{\n  overflow-y:auto;\n  flex:1;\n  min-height:0;\n  padding:14px;\n  line-height:1.45\n}\n.menu-profile{\n  display:flex;\n  align-items:center;\n  gap:12px;\n  padding:8px 0 15px;\n  border-bottom:1px solid #303c4c;\n  margin-bottom:8px\n}\n.menu-avatar{\n  width:44px;\n  height:44px;\n  border-radius:9px;\n  background:#263649;\n  color:#9bceff;\n  display:grid;\n  place-items:center;\n  font-size:25px;\n  font-style:italic;\n  font-weight:1000\n}\n.menu-profile b{\n  display:block;\n  font-size:16px;\n  font-style:italic;\n  letter-spacing:.8px;\n  color:white\n}\n.menu-profile small{\n  color:var(--muted);\n  font-size:11px\n}\n.menu-section{\n  padding:4px 0;\n  margin:4px 0;\n  border-bottom:1px solid #303c4c\n}\n#modalBody .menu-row{\n  display:flex;\n  align-items:center;\n  justify-content:space-between;\n  gap:12px;\n  width:100%;\n  border:0;\n  background:transparent;\n  color:#e8eef7;\n  border-radius:7px;\n  padding:14px 9px;\n  text-align:left;\n  font-size:13px;\n  font-weight:700\n}\n#modalBody .menu-row:hover{\n  background:#242f3d\n}\n.menu-row .menu-symbol{\n  width:24px;\n  display:inline-grid;\n  place-items:center;\n  color:#9fc3e7;\n  font-weight:800;\n  font-size:17px\n}\n.menu-row .menu-label{\n  flex:1\n}\n.menu-chevron{\n  color:#8191a6;\n  font-size:23px;\n  line-height:1\n}\n.menu-switch{\n  display:inline-flex;\n  align-items:center;\n  gap:7px;\n  font-size:10px;\n  color:#aab8c9;\n  font-weight:800\n}\n.switch-track{\n  width:38px;\n  height:21px;\n  background:#394556;\n  border-radius:20px;\n  padding:3px;\n  position:relative\n}\n.switch-track:after{\n  content:\"\";\n  display:block;\n  background:#c6d1de;\n  width:15px;\n  height:15px;\n  border-radius:50%;\n  transition:transform .15s\n}\n.menu-row[aria-checked=\"true\"] .switch-track{\n  background:#3284cf\n}\n.menu-row[aria-checked=\"true\"] .switch-track:after{\n  transform:translateX(17px);\n  background:#fff\n}\n.menu-note{\n  font-size:11px;\n  color:#8c9bae;\n  line-height:1.5;\n  margin:15px 0 0\n}\n.menu-footer{\n  margin-top:20px;\n  color:#71829a;\n  font-size:10px;\n  letter-spacing:.6px\n}\n.rules-list{\n  padding-left:19px;\n  margin-top:0\n}\n.rules-list li{\n  padding:5px 0\n}\n.rules-list strong{\n  color:#fff\n}\n.fair-block{\n  padding:12px;\n  border:1px solid #344153;\n  border-radius:9px;\n  background:#101720;\n  margin:14px 0\n}\n.fair-block h3{\n  font-size:12px;\n  margin:0 0 7px;\n  color:#eaf1fa\n}\n.fair-block p{\n  margin:7px 0\n}\n#modalBody .proof-action{\n  display:block;\n  width:100%;\n  background:#253b52;\n  border-color:#52779c;\n  padding:10px;\n  margin-top:12px;\n  font-weight:800\n}\n#modalBody .proof-status{\n  display:block;\n  margin:10px 0;\n  color:#9bdac2;\n  font-weight:700\n}\n@media(prefers-reduced-motion:reduce){\n  .menu-drawer[open]{\n  animation:none\n}\n.switch-track:after{\n  transition:none\n}\n}\n/* Viewport-first layout: consistent desktop arrangement at split-screen\n   widths, with a stacked, touch-friendly layout on small screens. */\n:root{\n  --gap:clamp(6px,.7vw,16px);\n  --pad:clamp(8px,1vw,20px);\n  --control-height:clamp(36px,4.7dvh,62px)\n}\nhtml,body,#drive-root{min-width:0;min-height:100%;margin:0}\n.shell{\n  width:100%;max-width:none;margin:0;\n  height:auto;min-height:100vh;min-height:100dvh;\n  padding:var(--pad);\n  padding-left:max(var(--pad),env(safe-area-inset-left));\n  padding-right:max(var(--pad),env(safe-area-inset-right));\n  padding-bottom:max(var(--pad),env(safe-area-inset-bottom));\n  display:flex;flex-direction:column;gap:var(--gap)\n}\nheader{height:auto;min-height:clamp(48px,6.5dvh,76px);padding:0 2px 5px;flex:none}\n.history{height:auto;min-height:32px;flex:none;min-width:0;gap:8px}\n#history{min-width:0;flex:1}\n.history button{flex:none}\nmain{display:grid;min-width:0;flex:1;gap:var(--gap)}\nmain>*{min-width:0}\n.stage{display:flex;flex-direction:column;min-height:0}\n.stage-top{flex:none;padding:clamp(10px,1.2vw,20px);padding-bottom:3px;gap:8px;white-space:nowrap}\n.gauge-wrap{\n  flex:1;min-width:0;min-height:0;width:100%;max-width:none;height:auto;margin:0;\n  display:flex;flex-direction:column;justify-content:center;align-items:center;\n  padding:4px 4px 8px;gap:clamp(4px,.8dvh,12px);container-type:size\n}\n.gauge-wrap canvas{display:block;flex:1;min-height:0;width:100%;height:0;max-height:55cqw}\n.gauge-readout{\n  position:static;transform:none;flex:none;width:100%;\n  padding:0 8px;text-align:center\n}\n#stateLabel{font-size:clamp(10px,.9vw,15px)}\n#multiplier{font-size:clamp(40px,6.5dvh,100px);line-height:1.02;overflow-wrap:anywhere}\n#stateHint{font-size:clamp(11px,.9vw,16px);line-height:1.25;margin-top:5px;min-height:1.25em}\n.stage-bottom{padding:8px clamp(10px,1.2vw,20px) 10px;flex:none}\n.progress{height:4px;margin-bottom:0}\n.directions{font-size:clamp(10px,.9vw,15px);padding-bottom:8px;letter-spacing:.5px}\n.controls{display:flex;flex-direction:column;min-width:0;min-height:0;gap:var(--gap)}\n.mode-bar{margin:0;padding:clamp(8px,.9vw,16px);gap:6px;flex:none}\n.mode-label{white-space:normal;min-width:0;line-height:1.2}\n.mode-label span{white-space:normal;line-height:1.25;max-width:none}\n.mode-options{flex:0 0 auto;min-width:0}\n.mode-options button{min-width:0;padding:clamp(7px,1dvh,12px) clamp(8px,1vw,16px)}\n.section-title{padding:0 2px;min-height:16px;gap:4px}\n.bet-grid{gap:var(--gap);min-height:0;min-width:0}\n.bet{min-width:0;display:flex;flex-direction:column;gap:clamp(6px,1dvh,14px)}\n.bet-heading{margin:0;min-height:22px}\n.bet-heading strong{font-size:clamp(14px,1.3vw,25px)}\n.bet-body{min-width:0;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}\n.bet-body>*{min-width:0}\n.amount{\n  height:var(--control-height);grid-template-columns:clamp(25px,2.5vw,44px) minmax(0,1fr) clamp(25px,2.5vw,44px)\n}\n.amount input{font-size:clamp(15px,1.25vw,24px)}\n.chips{margin-top:6px;gap:4px}\n.chips button{min-width:0;min-height:30px;padding:5px 0;font-size:clamp(10px,.95vw,15px)}\n.action{min-width:0;min-height:52px;font-size:clamp(15px,1.4vw,26px);overflow-wrap:anywhere}\n.action small{font-size:clamp(10px,.8vw,14px);max-width:100%;line-height:1.15}\n.auto-row{margin-top:0;gap:4px;min-width:0}\n.auto-row input{width:clamp(54px,7vw,110px);min-width:0;flex-shrink:0;min-height:29px}\n.session{\n  display:flex;flex-direction:column;min-height:0;min-width:0;margin:0;\n  border:1px solid var(--border);background:#121923;border-radius:10px;overflow:hidden\n}\n.session .section-title{padding:9px 10px}\n.table-head,.ledger-row{\n  grid-template-columns:minmax(0,1.45fr) minmax(0,.75fr) minmax(0,.85fr) minmax(0,.8fr);\n  gap:5px;padding:8px 10px;font-size:clamp(10px,.8vw,14px);border-left:0;border-right:0\n}\n.table-head{flex:none;border-radius:0}\n.ledger-row>span{min-width:0;overflow-wrap:anywhere}\n#ledger{flex:1;min-height:0;overflow-y:auto;scrollbar-width:thin;overscroll-behavior:contain}\n.empty{margin:0;padding:14px 8px}\nfooter{padding:0 2px;flex:none;font-size:clamp(9px,.7vw,12px);line-height:1.35;align-items:center}\ndialog{max-height:100dvh}\n@media(min-width:640px){\n  .shell{height:100vh;height:100dvh;min-height:620px}\n  main{\n    grid-template-columns:minmax(0,1fr) minmax(280px,36%);\n    grid-template-rows:minmax(min-content,2.8fr) minmax(90px,1fr);\n    grid-template-areas:\"stage controls\" \"stage session\"\n  }\n  .stage{grid-area:stage}\n  .controls{grid-area:controls}\n  .session{grid-area:session}\n  .bet-grid{flex:1;grid-template-columns:minmax(0,1fr);grid-template-rows:repeat(2,minmax(min-content,1fr))}\n  .bet{\n    padding:clamp(9px,1vw,20px);justify-content:space-between\n  }\n  .bet-body{flex:1;align-items:stretch}\n  .bet-body>div{display:flex;flex-direction:column;justify-content:center}\n  .action{align-self:stretch}\n  .mode-bar{flex-wrap:wrap}\n  .mode-options{flex:1}\n  .mode-options button{flex:1}\n  .stage-top,.stage-bottom{padding-left:clamp(10px,1.5vw,28px);padding-right:clamp(10px,1.5vw,28px)}\n}\n@media(min-width:1000px){\n  .mode-bar{flex-wrap:nowrap}\n  .mode-options{flex:0 0 auto}\n}\n@media(min-width:640px) and (max-height:750px){\n  .shell{min-height:620px}\n  .bet{padding:8px;gap:5px}\n  .mode-bar{padding:6px 8px}\n  .mode-options button{padding:6px 9px}\n  .auto-row input{min-height:24px;padding:3px}\n  .chips button{min-height:24px;padding:3px 0}\n  .section-title{min-height:12px}\n  .session .section-title{padding:7px 9px}\n}\n@media(max-width:639px){\n  .shell{--gap:6px;--pad:7px}\n  main{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(230px,1fr) auto minmax(76px,auto)}\n  header{min-height:48px}\n  .header-right{gap:6px}\n  .brand{gap:5px}\n  .mark{font-size:27px;letter-spacing:-5px;margin-right:3px}\n  h1{font-size:28px}\n  .brand small{letter-spacing:1.3px;font-size:7px}\n  .wallet strong{font-size:17px}\n  .wallet small{font-size:8px}\n  .icon{width:38px;height:38px}\n  .history{min-height:29px}\n  .stage{min-height:230px}\n  .stage-top{font-size:9px}\n  .gauge-wrap{padding:0 2px 4px;min-height:172px}\n  .gauge-wrap canvas{min-height:112px}\n  #multiplier{font-size:clamp(36px,5.9dvh,64px)}\n  #stateHint{font-size:10px;min-height:2.5em}\n  .stage-bottom{padding:4px 10px 8px}\n  .directions{padding-bottom:5px}\n  .mode-bar{padding:6px 8px}\n  .mode-options button{padding:8px 9px}\n  .bet-grid{grid-template-columns:repeat(2,minmax(0,1fr))}\n  .bet{padding:7px;gap:6px}\n  .bet-body{grid-template-columns:minmax(0,1fr);gap:6px}\n  .amount{height:36px;grid-template-columns:29px minmax(0,1fr) 29px}\n  .chips button{min-height:28px}\n  .action{min-height:52px}\n  .auto-label{font-size:9px;gap:3px}\n  .auto-label input{margin:0}\n  .auto-row{font-size:9px}\n  .auto-row input{width:53px}\n  .session{max-height:154px}\n  #ledger{max-height:105px}\n  .table-head,.ledger-row{padding:7px 8px}\n  footer{justify-content:space-between;gap:3px}\n}\n@media(max-width:350px){\n  .mode-label span{font-size:9px}\n  .mode-options button{padding:7px 6px}\n  .bet-heading strong{font-size:12px}\n  .auto-row{font-size:8px}\n  .auto-row input{width:48px}\n  .stage-top .muted{display:none}\n}\n@media(max-width:639px) and (min-height:810px){\n  .shell{height:100dvh}\n  main{grid-template-rows:minmax(245px,1fr) auto minmax(76px,104px)}\n}\n@media(prefers-reduced-motion:reduce){\n  *{scroll-behavior:auto!important}\n}\n", function initializeGame() {

/* ===== ENGINE ===== */
(function(root){
'use strict';
const SIDES=['reverse','drive'];
const START=97, COUNTDOWN_MS=2500;
const MODES={
  easy:{weights:[1,2,2,3],zero:1,factors:[1.06,1.10,1.13,1.16]},
  medium:{weights:[1,1,1,1],zero:1,factors:[1.10,1.20,1.30,1.40]},
  hard:{weights:[1,1,1,1],zero:2,factors:[1.25,1.40,1.60,1.75]}
};
function modeOf(mode){if(!Object.hasOwn(MODES,mode))throw Error('Invalid difficulty');return MODES[mode]}
function sectors(previous=START,mode='medium'){
  const m=modeOf(mode), n=m.weights.reduce((a,b)=>a+b,0);
  const vals=m.factors.map(f=>Math.round(previous*f));
  // First sector has weight 1, so the weighted total is exact in integer hundredths.
  vals[0]=(n+m.zero)*previous-vals.slice(1).reduce((a,v,i)=>a+v*m.weights[i+1],0);
  return vals;
}
function resultFor(index,previous,mode='medium'){
  if(!Number.isInteger(index)||index<0||index>8)throw Error('Invalid sector');
  if(index===4)return {side:'zero',multiplier:0,index};
  const side=index<4?'reverse':'drive';
  const multiplier=sectors(previous[side],mode)[index<4?3-index:index-5];
  return {side,multiplier,index};
}
function slots(mode){
  const m=modeOf(mode), out=[];
  m.weights.forEach((w,i)=>{for(let j=0;j<w;j++)out.push(3-i)});
  for(let j=0;j<m.zero;j++)out.push(4);
  m.weights.forEach((w,i)=>{for(let j=0;j<w;j++)out.push(5+i)});
  return out;
}
const hex=bytes=>Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
const randomSeed=()=>hex(crypto.getRandomValues(new Uint8Array(32)));
const hash=async s=>new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)));
const commitment=async seed=>hex(await hash(seed));
async function draw(seed,client,round,step,mode='medium'){
  const pool=slots(mode), limit=Math.floor(4294967296/pool.length)*pool.length;
  for(let attempt=0;;attempt++){
    const bytes=await hash(['DRIVE-v2',seed,client,round,mode,step,attempt].join(':'));
    const n=new DataView(bytes.buffer).getUint32(0);
    if(n<limit)return pool[n%pool.length];
  }
}
class Game{
  constructor(){this.balance=100000;this.round=0;this.phase='preparing';this.bets={};this.records=[];this.history=[];this.mode='medium';}
  async prepare(){
    if(this.phase!=='preparing'&&this.phase!=='crashed')throw Error('Round already active');
    this.phase='preparing';this.round++;this.seed=randomSeed();this.commit=await commitment(this.seed);this.client=randomSeed();this.previous={reverse:START,drive:START};this.bets={};this.records=[];this.step=0;this.current=null;this.phase='betting';
  }
  selectMode(mode){modeOf(mode);if(this.phase!=='betting')return false;this.mode=mode;return true;}
  place(side,stake,auto){
    const accepting=this.phase==='betting'||(this.phase==='countdown'&&Date.now()<this.betDeadline);
    if(!SIDES.includes(side)||!accepting||this.bets[side]||!Number.isInteger(stake)||stake<1||stake>100||stake*100>this.balance)throw Error('Invalid bet, late entry or insufficient demo credits');
    if(auto!==null&&(!Number.isFinite(auto)||auto<1.01||auto>1000))throw Error('Invalid auto cash-out');
    this.balance-=stake*100;this.bets[side]={stake,auto,state:'active',payout:0};
    const first=this.phase==='betting';
    if(first){this.phase='countdown';this.betDeadline=Date.now()+COUNTDOWN_MS;}
    return first;
  }
  start(){if(this.phase!=='countdown'||Date.now()<this.betDeadline)return false;this.phase='moving';return true;}
  async next(){
    if(this.phase!=='moving')throw Error('Round is not moving');
    const index=await draw(this.seed,this.client,this.round,++this.step,this.mode);
    return resultFor(index,this.previous,this.mode);
  }
  land(r){
    if(this.phase!=='moving')throw Error('Invalid landing');
    this.current=r;this.records.push(r);
    if(r.side==='zero'){
      this.phase='crashed';for(const b of Object.values(this.bets))if(b.state==='active')b.state='lost';
      const last=this.records.filter(x=>x.side!=='zero').at(-1);
      this.history.unshift({round:this.round,mode:this.mode,multiplier:last?.multiplier||0,side:last?.side||'zero',seed:this.seed,client:this.client,commit:this.commit,records:[...this.records]});return;
    }
    this.previous[r.side]=r.multiplier;this.phase='window';this.deadline=Date.now()+3200;
    const b=this.bets[r.side];if(b?.state==='active'&&b.auto!==null&&r.multiplier>=b.auto*100-1e-8)this.cash(r.side);
  }
  cash(side){
    const b=this.bets[side];
    if(this.phase!=='window'||Date.now()>=this.deadline||this.current?.side!==side||b?.state!=='active')return false;
    b.state='cashed';b.payout=b.stake*this.current.multiplier;this.balance+=b.payout;return true;
  }
  resume(){if(this.phase!=='window')return false;this.phase='moving';return true;}
}
async function verify(record){
  if(!Object.hasOwn(MODES,record.mode)||await commitment(record.seed)!==record.commit)return false;
  let p={reverse:START,drive:START};
  for(let i=0;i<record.records.length;i++){
    const actual=record.records[i], expected=resultFor(await draw(record.seed,record.client,record.round,i+1,record.mode),p,record.mode);
    if(JSON.stringify(actual)!==JSON.stringify(expected))return false;
    if(actual.side==='zero')return i===record.records.length-1;
    p[actual.side]=actual.multiplier;
  }return false;
}
const api={Game,sectors,resultFor,draw,verify,commitment,START,MODES,slots,COUNTDOWN_MS};
if(typeof module!=='undefined')module.exports=api;else root.DriveEngine=api;
})(globalThis);


/* ===== SOUND ===== */
(function(root){
'use strict';
const key='drive.sound.enabled';
let enabled=false, audio=null, master=null;
try{enabled=localStorage.getItem(key)==='true'}catch{}
async function ensureAudio(){
  if(!enabled)return false;
  try{
    const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return false;
    if(!audio){audio=new Audio();master=audio.createGain();master.gain.value=.22;master.connect(audio.destination)}
    if(audio.state==='suspended')await audio.resume();
    return enabled&&audio.state==='running';
  }catch{return false}
}
function getEnabled(){return enabled}
function setEnabled(value){
  enabled=Boolean(value);
  try{localStorage.setItem(key,String(enabled))}catch{}
  if(master&&audio)master.gain.setValueAtTime(enabled?.22:0,audio.currentTime);
  if(enabled)play('click');
}
const tones={
  click:[[520,.055,0,'sine']],
  bet:[[220,.08,0,'triangle'],[380,.10,.06,'sine']],
  tick:[[420,.055,0,'sine']],
  start:[[330,.08,0,'triangle'],[520,.13,.07,'triangle']],
  reverse:[[310,.11,0,'triangle']],
  drive:[[620,.11,0,'triangle']],
  cash:[[440,.09,0,'sine'],[660,.10,.08,'sine'],[880,.13,.16,'sine']],
  crash:[[145,.23,0,'triangle'],[90,.28,.08,'sine']]
};
async function play(name){
  if(!enabled||!tones[name]||!await ensureAudio())return false;
  if(!enabled)return false;
  const now=audio.currentTime;
  for(const [freq,duration,offset,type] of tones[name]){
    const oscillator=audio.createOscillator(), gain=audio.createGain(), t=now+offset;
    oscillator.type=type;oscillator.frequency.setValueAtTime(freq,t);
    gain.gain.setValueAtTime(.001,t);gain.gain.exponentialRampToValueAtTime(.18,t+.012);gain.gain.exponentialRampToValueAtTime(.001,t+duration);
    oscillator.connect(gain);gain.connect(master);oscillator.start(t);oscillator.stop(t+duration+.01);
    oscillator.onended=()=>{oscillator.disconnect();gain.disconnect()};
  }return true;
}
root.DriveSound={getEnabled,setEnabled,play};
})(globalThis);


/* ===== UI ===== */
(async()=>{
'use strict';
const $=id=>document.getElementById(id), {Game,sectors,verify,COUNTDOWN_MS}=DriveEngine;
const sound=DriveSound;
const g=new Game(), configs={reverse:{stake:10,auto:false,target:2},drive:{stake:10,auto:false,target:2}};
const sides=['reverse','drive'], colors={reverse:'#ffba55',drive:'#4ca8ff',zero:'#f2f5fa'};
const fmt=n=>(n/100).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const mult=n=>(n/100).toFixed(2)+'×';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const canvas=$('gauge'), ctx=canvas.getContext('2d');let angle=0, displayPrevious={reverse:97,drive:97}, landing=null, raf=0, ledger=[];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function showError(e){$('stateHint').textContent=e.message;$('stateHint').classList.add('error');}
function buildPanels(){
$('bets').innerHTML=sides.map(s=>'<article class="bet" data-side="'+s+'"><div class="bet-heading"><strong>'+ (s==='reverse'?'◀ REVERSE':'DRIVE ▶')+'</strong><label class="auto-label"><input type="checkbox" id="'+s+'Auto"> AUTO</label></div><div class="bet-body"><div><div class="amount"><button id="'+s+'Minus" aria-label="Decrease '+s+' stake">−</button><input id="'+s+'Stake" type="number" min="1" max="100" step="1" value="10" aria-label="'+s+' stake"><button id="'+s+'Plus" aria-label="Increase '+s+' stake">+</button></div><div class="chips">'+[1,5,10].map(n=>'<button data-add="'+n+'">+'+n+'</button>').join('')+'</div></div><button class="action" id="'+s+'Action"></button></div><div class="auto-row"><span>AUTO CASH-OUT AT</span><input id="'+s+'Target" type="number" min="1.01" max="1000" step=".01" value="2.00" aria-label="'+s+' auto cashout target"></div></article>').join('');
for(const s of sides){
const c=configs[s], stake=$(s+'Stake'), target=$(s+'Target');
function change(n){c.stake=clamp(Math.round(n)||1,1,100);stake.value=c.stake;render();}
stake.addEventListener('change',()=>change(Number(stake.value)));
$(s+'Minus').onclick=()=>change(c.stake-1);$(s+'Plus').onclick=()=>change(c.stake+1);
document.querySelectorAll('[data-side='+s+'] [data-add]').forEach(b=>b.onclick=()=>change(c.stake+Number(b.dataset.add)));
$(s+'Auto').onchange=e=>{c.auto=e.target.checked;render()};
target.onchange=()=>{c.target=clamp(Number(target.value)||2,1.01,1000);target.value=c.target.toFixed(2)};
$(s+'Action').onclick=()=>{try{
if(g.phase==='betting'||g.phase==='countdown'){if(!g.bets[s]){change(Number(stake.value));target.dispatchEvent(new Event('change'));const first=g.place(s,c.stake,c.auto?c.target:null);sound.play('bet');render();if(first)automaticRound().catch(showError);}}
else {if(g.cash(s))sound.play('cash');render();}
}catch(e){showError(e)}};
}}
function draw(){
const w=canvas.clientWidth,h=canvas.clientHeight, dpr=Math.min(devicePixelRatio||1,2);if(!w||!h)return;
if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)}
ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
// Fit the full semicircle within both dimensions, with scalable ticks and labels.
const r=Math.max(12,Math.min(w*.455,h*.87)), scale=clamp(r/190,.72,3.5);
const cx=w/2, cy=(h+r)/2-scale*4, labelR=r*.73;
const point=(a,rr)=>[cx+Math.sin(a*Math.PI/180)*rr,cy-Math.cos(a*Math.PI/180)*rr];
const arc=(a,b,rr,color,width)=>{ctx.beginPath();ctx.arc(cx,cy,rr,(a-90)*Math.PI/180,(b-90)*Math.PI/180);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()};
let glow=ctx.createRadialGradient(cx,cy,r*.1,cx,cy,r*1.3);glow.addColorStop(0,'#1e2938');glow.addColorStop(1,'#11172000');ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
arc(-94,94,r+11*scale,'#303b4a',scale);arc(-92,92,r+5*scale,'#080d15',9*scale);
arc(-89,-4,r,'#ffba55',4*scale);arc(4,89,r,'#4ca8ff',4*scale);arc(-3,3,r,'#e9eff9',4*scale);
for(let i=0;i<=48;i++){let a=-88+i*176/48;let isMajor=i%6===0;let p=point(a,r-7*scale),q=point(a,r-(isMajor?23:15)*scale);ctx.beginPath();ctx.moveTo(...p);ctx.lineTo(...q);ctx.lineWidth=(isMajor?2:1)*scale;ctx.strokeStyle=isMajor?'#cfdae8':'#566478';ctx.stroke()}
const ls=sectors(displayPrevious.reverse,g.mode).reverse(), rs=sectors(displayPrevious.drive,g.mode), vals=[...ls,0,...rs];
for(let i=0;i<9;i++){let a=(i-4)*22,p=point(a,labelR);ctx.font='800 '+Math.max(9,Math.min(32,r*.084))+'px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=i===4?'#f4f6fa':i<4?colors.reverse:colors.drive;ctx.fillText(i===4?'0':mult(vals[i]),p[0],p[1],labelR*.34)}
if(landing){const a=(landing.index-4)*22;arc(a-4,a+4,r+5*scale,colors[landing.side],8*scale)}
ctx.save();ctx.translate(cx,cy);ctx.rotate(angle*Math.PI/180);ctx.shadowColor=landing?colors[landing.side]:'#d6e4ff';ctx.shadowBlur=9*scale;ctx.fillStyle='#edf5ff';ctx.beginPath();ctx.moveTo(-5*scale,9*scale);ctx.lineTo(-2*scale,-r*.70);ctx.lineTo(0,-r*.87);ctx.lineTo(3*scale,-r*.70);ctx.lineTo(5*scale,9*scale);ctx.closePath();ctx.fill();ctx.restore();
ctx.beginPath();ctx.arc(cx,cy,11*scale,0,Math.PI*2);ctx.fillStyle='#101720';ctx.fill();ctx.strokeStyle='#a2afc0';ctx.lineWidth=2*scale;ctx.stroke();ctx.beginPath();ctx.arc(cx,cy,4*scale,0,Math.PI*2);ctx.fillStyle='#d5e0ec';ctx.fill();
}
function animate(to,ms){cancelAnimationFrame(raf);const from=angle,t0=performance.now();return new Promise(resolve=>{function frame(now){const t=clamp((now-t0)/ms,0,1);const ease=t*t*(3-2*t);angle=reduced?to:from+(to-from)*ease+Math.sin(t*Math.PI*5)*65*(1-t)*Math.sin(t*Math.PI);angle=clamp(angle,-88,88);draw();if(t<1)raf=requestAnimationFrame(frame);else{angle=to;draw();resolve()}}raf=requestAnimationFrame(frame)})}
function render(){
$('balance').innerHTML=fmt(g.balance)+' <span>CR</span>';$('roundId').textContent='ROUND '+String(g.round).padStart(3,'0');
document.querySelectorAll('[data-mode]').forEach(b=>{b.disabled=g.phase!=='betting';b.setAttribute('aria-pressed',String(b.dataset.mode===g.mode))});
$('modeDescription').textContent={easy:'Lower multipliers · lower crash chance',medium:'Balanced multiplier growth',hard:'Higher multipliers · higher crash chance'}[g.mode];
$('stateHint').classList.remove('error');
let state='PLACE YOUR BETS',value='—',hint='Choose one or both directions',color='#ecf2fb';
if(g.phase==='preparing'){state='PREPARING ROUND';hint='Generating round commitment'}
if(g.phase==='countdown'){state='ROUND STARTING';value=(Math.max(0,g.betDeadline-Date.now())/1000).toFixed(1)+'s';hint='Add your second directional bet before the timer ends'}
if(g.phase==='moving'){state='NEEDLE IN MOTION';value='···';hint='Cash-out locked until the next landing'}
if(g.phase==='window'){state=g.current.side.toUpperCase()+' ACTIVE';value=mult(g.current.multiplier);hint='Cash out on '+g.current.side.toUpperCase()+' or wait for the next landing';color=colors[g.current.side]}
if(g.phase==='crashed'){state='ROUND CRASHED';value='0.00×';hint='All unsettled bets are lost';color='#ff8a8a'}
$('stateLabel').textContent=state;$('multiplier').textContent=value;$('multiplier').style.color=color;$('stateHint').textContent=hint;
for(const s of sides){const c=configs[s], b=g.bets[s], button=$(s+'Action'), editable=(g.phase==='betting'||g.phase==='countdown')&&!b;
for(const el of document.querySelectorAll('[data-side='+s+'] input, [data-side='+s+'] .amount button, [data-side='+s+'] .chips button'))el.disabled=!editable;
$(s+'Target').disabled=!editable||!c.auto;button.className='action';let title,sub,disabled=false;
if(g.phase==='betting'||g.phase==='countdown'){title=b?'BET PLACED':'BET';sub=fmt((b?.stake||c.stake)*100)+' CR';disabled=!!b;if(b)button.classList.add('waiting');}
else if(b?.state==='cashed'){title='CASHED OUT';sub=fmt(b.payout)+' CR';disabled=true;button.classList.add('cashed')}
else if(b?.state==='lost'){title='LOST';sub=fmt(b.stake*100)+' CR';disabled=true;button.classList.add('waiting')}
else if(!b){title='NO BET';sub='Next round';disabled=true;button.classList.add('waiting')}
else if(g.phase==='window'&&g.current.side===s){title='CASH OUT';sub=fmt(b.stake*g.current.multiplier)+' CR';}
else{title='WAITING';sub='Cash-out locked';disabled=true;button.classList.add('waiting')}
button.innerHTML=title+'<small>'+sub+'</small>';button.disabled=disabled;
}
const active=Object.entries(g.bets).map(([side,b])=>({round:g.round,side,...b}));const rows=[...active,...ledger].slice(0,12);
$('ledger').innerHTML=rows.length?rows.map(b=>'<div class="ledger-row"><span class="'+b.side+'">#'+b.round+' · '+b.side.toUpperCase()+'</span><span>'+fmt(b.stake*100)+'</span><span>'+ (b.state==='cashed'?fmt(b.payout):'—')+'</span><span>'+b.state.toUpperCase()+'</span></div>').join(''):'<p class="empty">Your demo bets appear here.</p>';
$('history').innerHTML=g.history.length?g.history.slice(0,16).map((r,i)=>'<button class="'+r.side+'" data-history="'+i+'" title="Round '+r.round+' proof">'+(r.multiplier?mult(r.multiplier):'0.00×')+'</button>').join(''):'No completed rounds';
document.querySelectorAll('[data-history]').forEach(b=>b.onclick=()=>fairDialog(g.history[Number(b.dataset.history)]));draw();
}
async function windowTimer(ms){const t=performance.now();while(performance.now()-t<ms){$('progress').style.transform='scaleX('+Math.max(0,1-(performance.now()-t)/ms)+')';await sleep(40)}$('progress').style.transform='scaleX(0)'}
async function run(){
if(!g.start())return;
sound.play('start');
while(g.phase==='moving'){
displayPrevious={...g.previous};landing=null;$('progress').style.transform='scaleX(1)';render();
const outcome=await g.next();await animate((outcome.index-4)*22,reduced?250:1550);
landing=outcome;const before=g.bets[outcome.side]?.state;g.land(outcome);sound.play(outcome.side==='zero'?'crash':(before==='active'&&g.bets[outcome.side]?.state==='cashed'?'cash':outcome.side));render();
if(g.phase==='crashed')break;
await windowTimer(3200);g.resume();
}}
async function automaticRound(){
let lastTick=null;
while(g.phase==='countdown'&&Date.now()<g.betDeadline){
  const left=Math.max(0,g.betDeadline-Date.now());
  const tick=Math.ceil(left/1000);if(tick!==lastTick){lastTick=tick;sound.play('tick')}
  $('multiplier').textContent=(left/1000).toFixed(1)+'s';
  $('progress').style.transform='scaleX('+(left/COUNTDOWN_MS)+')';
  await sleep(40);
}
await run();
if(g.phase==='crashed'){
  await sleep(1800);
  ledger.unshift(...Object.entries(g.bets).map(([side,b])=>({round:g.round,side,...b})));
  await prepare();
}
}
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{if(g.selectMode(b.dataset.mode)){sound.play('click');render()}});
async function prepare(){await g.prepare();displayPrevious={...g.previous};landing=null;angle=0;$('progress').style.transform='scaleX(1)';render()}
const menu=$('modal'), menuButton=$('menuButton');
let menuPage='main';
function modal(title,body,page='detail'){
  menuPage=page;$('modalTitle').textContent=title;$('modalBody').innerHTML=body;
  $('backMenu').hidden=page==='main';$('modalBody').scrollTop=0;
  if(!menu.open){menu.showModal();menuButton.setAttribute('aria-expanded','true')}
  if(page!=='main')$('backMenu').focus();
}
function openMenu(){
  modal('GAME MENU','<div class="menu-profile"><div class="menu-avatar">D</div><div><b>DRIVE</b><small>JUMPRIFF · Demo player</small></div></div><div class="menu-section"><button class="menu-row" id="soundToggle" role="switch" aria-checked="'+sound.getEnabled()+'" aria-label="Sound"><span class="menu-symbol" aria-hidden="true">♫</span><span class="menu-label">Sound</span><span class="menu-switch"><span id="soundText">'+(sound.getEnabled()?'ON':'OFF')+'</span><span class="switch-track" aria-hidden="true"></span></span></button></div><div class="menu-section"><button class="menu-row" id="menuRules"><span class="menu-symbol" aria-hidden="true">?</span><span class="menu-label">How to play</span><span class="menu-chevron" aria-hidden="true">›</span></button><button class="menu-row" id="menuFair"><span class="menu-symbol" aria-hidden="true">✓</span><span class="menu-label">Provably Fair</span><span class="menu-chevron" aria-hidden="true">›</span></button></div><p class="menu-note">Active rounds continue while the menu is open.</p><div class="menu-footer">DRIVE V0.3.1 · PLAY-CREDIT DEMO</div>','main');
  $('soundToggle').onclick=()=>{const next=!sound.getEnabled();sound.setEnabled(next);$('soundToggle').setAttribute('aria-checked',String(next));$('soundText').textContent=next?'ON':'OFF'};
  $('menuRules').onclick=()=>{sound.play('click');rulesDialog()};
  $('menuFair').onclick=()=>{sound.play('click');fairOverview()};
}
function rulesDialog(){
  modal('HOW TO PLAY','<ol class="rules-list"><li><strong>Choose a difficulty.</strong> Easy, Medium or Hard determines crash probability and multiplier growth.</li><li><strong>Place your bet.</strong> Bet on REVERSE, DRIVE or both. The first bet starts a 2.5-second countdown.</li><li><strong>Cash out on your side.</strong> When the needle lands on your direction, you have 3.2 seconds to collect at the displayed multiplier.</li><li><strong>Multipliers increase after a landing.</strong> For example, if the needle lands on DRIVE at 1.40×, you can cash out at 1.40× or keep your bet active. When the needle moves again, the DRIVE multiplier positions increase from that 1.40× landing. REVERSE multipliers stay unchanged until the needle lands on REVERSE. Each side progresses independently.</li><li><strong>Opposite side?</strong> Your bet remains active, but cash-out is locked.</li><li><strong>Zero = crash.</strong> All remaining active bets are lost. Settled cash-outs are retained.</li></ol><div class="fair-block"><h3>Auto cash-out</h3><p>Automatically collects only when the needle lands on your side at or above your selected multiplier.</p></div><p class="menu-note">Target theoretical RTP: 97% in every difficulty. Play credits only; not independently certified.</p>');
}
function fairOverview(){
  const last=g.history[0];
  modal('PROVABLY FAIR','<p>Round outcomes can be replayed and checked against a cryptographic commitment.</p><ol class="rules-list"><li><strong>Before the round:</strong> a random seed is generated and its SHA-256 hash is published as a commitment.</li><li><strong>During the round:</strong> the seed, client seed, round number, difficulty and checkpoint number deterministically select each weighted sector.</li><li><strong>After a crash:</strong> the seed is revealed so you can recompute the commitment and reproduce every landing.</li></ol><div class="fair-block"><h3>ROUND #'+g.round+' · '+g.mode.toUpperCase()+'</h3><p>Seed commitment (SHA-256)</p><code>'+(g.commit||'Preparing…')+'</code><p>Client seed</p><code>'+(g.client||'Preparing…')+'</code></div>'+(last?'<button class="proof-action" id="lastProof">Verify last completed round #'+last.round+' ›</button>':'<p class="menu-note">Complete a round to unlock its proof.</p>')+'<p class="menu-note">This browser demo keeps both seeds and settlement locally. A production Provably Fair implementation requires a server-authoritative engine and independently controlled client seed.</p>');
  if(last)$('lastProof').onclick=()=>fairDialog(last);
}
function fairDialog(record){
  if(!record){fairOverview();return}
  modal('ROUND #'+record.round+' PROOF','<div class="fair-block"><h3>Difficulty: '+record.mode.toUpperCase()+'</h3><p>Commitment</p><code>'+record.commit+'</code><p>Revealed seed</p><code>'+record.seed+'</code><p>Client seed</p><code>'+record.client+'</code><p>Landings</p><p>'+record.records.map(r=>r.side==='zero'?'ZERO':r.side.toUpperCase()+' '+mult(r.multiplier)).join(' · ')+'</p></div><button class="proof-action" id="verify">Verify transcript</button><span id="verifyResult" role="status" class="proof-status"></span><p class="menu-note">Verification checks the seed commitment and reproduces every recorded landing. Local demonstration only.</p><button class="proof-action" id="fairBack">Back to fairness explanation</button>','proof');
  $('fairBack').onclick=fairOverview;
  $('verify').onclick=async()=>{const status=$('verifyResult'),button=$('verify');button.disabled=true;status.textContent='Verifying…';try{status.textContent=await verify(record)?'✓ Verified — all recorded landings match.':'Verification failed.'}catch{status.textContent='Verification unavailable.'}finally{button.disabled=false}};
}
menuButton.onclick=()=>{sound.play('click');openMenu()};
$('backMenu').onclick=()=>{sound.play('click');if(menuPage==='proof')fairOverview();else openMenu()};
$('closeModal').onclick=()=>menu.close();
menu.addEventListener('close',()=>{menuButton.setAttribute('aria-expanded','false');menuButton.focus()});
menu.addEventListener('click',event=>{if(event.target!==menu)return;const r=menu.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)menu.close()});
new ResizeObserver(draw).observe(canvas);buildPanels();try{await prepare()}catch(e){showError(e)}
})();

});
})();
