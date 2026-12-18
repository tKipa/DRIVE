// Responsive theme. Includes mobile breakpoints and desktop layout.
module.exports = `
:root{
  color-scheme:dark;
  --bg:#0c1015;
  --panel:#171d26;
  --border:#2a3341;
  --muted:#8390a3;
  --blue:#4ca8ff;
  --amber:#ffba55;
  --text:#ecf2fb;
  font-family:Inter,Arial,sans-serif
}
*{
  box-sizing:border-box
}
body{
  margin:0;
  background:radial-gradient(ellipse at 50% 0,#1b2430 0,#0b1016 55%);
  color:var(--text);
  font-variant-numeric:tabular-nums
}
button,input{
  font:inherit
}
button{
  cursor:pointer;
  color:inherit
}
button:disabled{
  cursor:not-allowed;
  opacity:.55
}
button:focus-visible,input:focus-visible{
  outline:2px solid #fff;
  outline-offset:2px
}
.shell{
  max-width:1180px;
  padding:16px 22px;
  margin:auto
}
header{
  display:flex;
  align-items:center;
  justify-content:space-between;
  height:68px;
  border-bottom:1px solid var(--border);
  gap:12px
}
.brand{
  display:flex;
  align-items:center;
  gap:10px
}
.mark{
  font-size:34px;
  letter-spacing:-7px;
  color:var(--blue);
  font-weight:1000;
  transform:skew(-12deg);
  margin-right:5px
}
h1{
  font-size:35px;
  font-style:italic;
  font-weight:1000;
  letter-spacing:-2px;
  margin:0;
  line-height:.95
}
.brand small{
  font-size:8px;
  letter-spacing:2px;
  color:var(--muted);
  font-weight:800
}
.header-right{
  display:flex;
  align-items:center;
  gap:14px
}
.demo{
  background:#222c39;
  border:1px solid #394959;
  border-radius:5px;
  color:#b4c0cf;
  font-size:10px;
  font-weight:800;
  padding:6px 8px
}
.wallet{
  text-align:right
}
.wallet small{
  display:block;
  color:var(--muted);
  font-size:9px;
  letter-spacing:1px
}
.wallet strong{
  font-size:21px
}
.wallet strong span{
  font-size:11px;
  color:var(--muted)
}
.icon{
  border:1px solid var(--border);
  background:#202733;
  border-radius:8px;
  width:36px;
  height:36px;
  font-weight:800;
  font-size:19px
}
.history{
  display:flex;
  align-items:center;
  gap:12px;
  height:48px;
  overflow:hidden;
  font-size:10px;
  color:var(--muted);
  font-weight:800;
  letter-spacing:.5px
}
.history>span{
  white-space:nowrap
}
#history{
  display:flex;
  gap:6px;
  align-items:center;
  overflow:auto;
  scrollbar-width:none;
  white-space:nowrap
}
.history button{
  border:1px solid #344051;
  padding:5px 9px;
  border-radius:5px;
  background:#202733;
  font-size:12px;
  font-weight:800
}
.stage{
  background:linear-gradient(155deg,#181f29,#0f141b 65%);
  border:1px solid #313a49;
  border-radius:12px;
  overflow:hidden;
  position:relative;
  box-shadow:0 12px 40px #0005
}
.stage-top{
  display:flex;
  justify-content:space-between;
  padding:16px 18px 0;
  font-size:10px;
  font-weight:800;
  letter-spacing:1px;
  color:#b8c5d6
}
.dot{
  display:inline-block;
  background:var(--blue);
  width:7px;
  height:7px;
  border-radius:50%;
  margin-right:5px;
  box-shadow:0 0 10px var(--blue)
}
.muted{
  color:var(--muted)
}
.gauge-wrap{
  position:relative;
  max-width:720px;
  margin:auto;
  height:330px;
  display:flex;
  justify-content:center
}
canvas{
  width:100%;
  height:100%;
  display:block
}
.gauge-readout{
  position:absolute;
  left:50%;
  bottom:7px;
  transform:translateX(-50%);
  width:90%;
  text-align:center;
  pointer-events:none
}
#stateLabel{
  font-size:11px;
  letter-spacing:2px;
  font-weight:800;
  color:#abb9cb
}
#multiplier{
  font-size:48px;
  font-weight:900;
  line-height:1.04;
  letter-spacing:-2px
}
#stateHint{
  font-size:11px;
  color:var(--muted);
  margin-top:4px
}
.stage-bottom{
  padding:0 18px 15px
}
.directions{
  display:flex;
  justify-content:space-between;
  align-items:center;
  font-size:11px;
  font-weight:900;
  letter-spacing:1px;
  padding-bottom:8px
}
.reverse{
  color:var(--amber)
}
.drive{
  color:var(--blue)
}
.neutral{
  color:#a6b3c3
}
.progress{
  height:3px;
  background:#293443;
  border-radius:2px;
  overflow:hidden;
  margin-bottom:10px
}
.progress>div{
  height:100%;
  width:100%;
  background:#8bb9e7;
  transform-origin:left
}
.start{
  background:#dce8f5;
  color:#111720;
  border:0;
  border-radius:6px;
  width:100%;
  padding:10px;
  display:flex;
  justify-content:center;
  gap:9px;
  font-weight:900;
  letter-spacing:1px;
  font-size:12px
}
.start:disabled{
  display:none
}
.section-title{
  display:flex;
  justify-content:space-between;
  align-items:center;
  color:var(--muted);
  font-weight:800;
  letter-spacing:1px;
  font-size:10px;
  padding:12px 1px 8px
}
.bet-grid{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:10px
}
.bet{
  padding:12px;
  background:var(--panel);
  border:1px solid var(--border);
  border-radius:10px;
  min-width:0;
  --accent:var(--amber)
}
.bet[data-side=drive]{
  --accent:var(--blue)
}
.bet-heading{
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:4px;
  margin-bottom:10px
}
.bet-heading strong{
  color:var(--accent);
  font-size:18px;
  font-style:italic;
  letter-spacing:.4px
}
.auto-label{
  font-size:10px;
  display:flex;
  align-items:center;
  gap:5px;
  color:#a9b6c7
}
.auto-label input{
  accent-color:var(--accent)
}
.bet-body{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:9px;
  align-items:stretch
}
.amount{
  height:43px;
  display:grid;
  grid-template-columns:34px minmax(0,1fr) 34px;
  border:1px solid var(--border);
  border-radius:7px;
  overflow:hidden;
  background:#0e141c
}
.amount button{
  border:0;
  background:#222b38;
  font-size:20px
}
.amount input{
  min-width:0;
  border:0;
  text-align:center;
  background:none;
  color:white;
  font-size:18px;
  font-weight:700;
  appearance:textfield
}
.amount input::-webkit-inner-spin-button{
  appearance:none
}
.chips{
  display:flex;
  gap:5px;
  margin-top:5px
}
.chips button{
  flex:1;
  border:1px solid #354153;
  background:#222b38;
  border-radius:5px;
  padding:6px 0;
  font-weight:700;
  font-size:11px
}
.action{
  border:0;
  background:var(--accent);
  color:#0c1218;
  border-radius:8px;
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  font-weight:900;
  font-size:19px;
  min-height:68px;
  padding:4px
}
.action small{
  font-size:10px;
  letter-spacing:.4px;
  margin-top:4px
}
.action.waiting{
  background:#303a49;
  color:#c1ccda
}
.action.cashed{
  background:#253e44;
  color:#b7f3db
}
.auto-row{
  display:flex;
  justify-content:space-between;
  align-items:center;
  margin-top:9px;
  color:var(--muted);
  font-size:10px;
  gap:8px
}
.auto-row input{
  width:75px;
  text-align:center;
  color:#fff;
  background:#111720;
  border:1px solid var(--border);
  border-radius:5px;
  padding:4px
}
.session{
  margin-top:4px
}
.section-title button{
  border:0;
  background:transparent;
  color:#a5c9ed;
  padding:0;
  font-size:11px;
  cursor:pointer
}
.table-head,.ledger-row{
  display:grid;
  grid-template-columns:1.4fr .7fr .8fr .8fr;
  gap:8px;
  padding:9px 12px;
  align-items:center;
  font-size:11px
}
.table-head{
  border:1px solid var(--border);
  background:#1a222d;
  color:var(--muted);
  border-radius:7px 7px 0 0;
  font-weight:700
}
.ledger-row{
  border:1px solid var(--border);
  border-top:0;
  background:#121923
}
.empty{
  padding:12px;
  color:var(--muted);
  font-size:12px;
  text-align:center
}
footer{
  display:flex;
  justify-content:space-between;
  gap:10px;
  color:#748196;
  font-size:10px;
  padding:15px 0
}
dialog{
  width:min(540px,calc(100% - 24px));
  background:#18212c;
  border:1px solid #445267;
  border-radius:12px;
  color:white;
  padding:20px
}
dialog::backdrop{
  background:#000b;
  backdrop-filter:blur(3px)
}
.modal-head{
  display:flex;
  align-items:center;
  justify-content:space-between
}
.modal-head h2{
  margin:0;
  font-size:21px
}
.modal-head .icon{
  flex-shrink:0
}
#modalBody{
  font-size:13px;
  line-height:1.6;
  color:#c7d3e2
}
#modalBody code{
  display:block;
  overflow-wrap:anywhere;
  color:#b0d7ff;
  font-size:11px;
  background:#0e141b;
  padding:8px;
  border-radius:5px
}
#modalBody button{
  background:#365b7d;
  border:1px solid #76addd;
  border-radius:6px;
  padding:7px 12px
}
#modalBody ul{
  padding-left:19px
}
.error{
  color:#ffd29a
}
@media(max-width:680px){
  .shell{
  padding:8px 9px
}
.header-right{
  gap:7px
}
header{
  height:58px
}
.demo{
  display:none
}
h1{
  font-size:30px
}
.wallet strong{
  font-size:18px
}
.history{
  height:39px
}
.stage-top{
  padding:12px 10px 0;
  font-size:9px
}
.gauge-wrap{
  height:260px
}
.gauge-readout{
  bottom:3px
}
#multiplier{
  font-size:38px
}
#stateLabel{
  font-size:10px
}
#stateHint{
  font-size:10px
}
.stage-bottom{
  padding:0 10px 10px
}
.bet-grid{
  gap:6px
}
.bet{
  padding:8px
}
.bet-heading strong{
  font-size:14px
}
.bet-body{
  grid-template-columns:1fr;
  gap:6px
}
.action{
  min-height:49px;
  font-size:16px
}
.amount{
  grid-template-columns:30px minmax(0,1fr) 30px;
  height:36px
}
.auto-label{
  font-size:9px
}
.auto-row{
  font-size:9px
}
.auto-row input{
  width:56px
}
.section-title{
  font-size:9px
}
.table-head,.ledger-row{
  font-size:10px;
  padding:8px 5px
}
footer{
  font-size:9px;
  flex-wrap:wrap
}
}
@media(prefers-reduced-motion:reduce){
  *{
  scroll-behavior:auto!important
}
}
.mode-bar{
  margin-top:10px;
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:10px;
  padding:9px 12px;
  background:var(--panel);
  border:1px solid var(--border);
  border-radius:9px
}
.mode-label{
  color:var(--muted);
  font-size:10px;
  font-weight:800;
  letter-spacing:1px;
  white-space:nowrap
}
.mode-label span{
  display:block;
  margin-top:4px;
  font-size:10px;
  font-weight:500;
  letter-spacing:0;
  color:#b6c3d3
}
.mode-options{
  display:flex;
  background:#0e141c;
  border:1px solid var(--border);
  border-radius:7px;
  padding:3px;
  gap:3px
}
.mode-options button{
  background:transparent;
  border:1px solid transparent;
  border-radius:5px;
  color:#a4b1c2;
  font-size:12px;
  font-weight:800;
  min-width:75px;
  padding:8px 12px
}
.mode-options button[aria-pressed="true"]{
  background:#304152;
  color:#fff;
  border-color:#536c85
}
.mode-options button[data-mode="easy"][aria-pressed="true"]{
  color:#a8dec4
}
.mode-options button[data-mode="hard"][aria-pressed="true"]{
  color:#ffba55
}
.mode-options button:disabled[aria-pressed="true"]{
  opacity:1
}
@media(max-width:680px){
  .mode-bar{
  padding:8px;
  gap:5px
}
.mode-label{
  font-size:9px
}
.mode-label span{
  font-size:9px;
  max-width:105px;
  white-space:normal
}
.mode-options button{
  min-width:0;
  padding:7px 9px;
  font-size:11px
}
}
.menu-icon{
  display:flex;
  flex-direction:column;
  justify-content:center;
  align-items:center;
  gap:4px;
  flex-shrink:0
}
.menu-icon span{
  height:2px;
  width:17px;
  background:#dce8f5;
  border-radius:2px
}
.menu-drawer{
  position:fixed;
  inset:0 0 0 auto;
  margin:0;
  width:min(365px,100vw);
  height:100dvh;
  max-height:100dvh;
  max-width:100vw;
  background:#151c25;
  border:0;
  border-left:1px solid #354355;
  border-radius:0;
  padding:0;
  overflow:hidden;
  box-shadow:-12px 0 50px #0007
}
.menu-drawer[open]{
  display:flex;
  flex-direction:column;
  animation:drawer-in .18s ease-out
}
@keyframes drawer-in{
  from{
  transform:translateX(100%)
}
to{
  transform:translateX(0)
}
}
.menu-drawer .modal-head{
  padding:14px 14px;
  border-bottom:1px solid #303c4c;
  gap:9px;
  min-height:65px
}
.menu-drawer .modal-head h2{
  font-size:16px;
  letter-spacing:.5px;
  flex:1
}
.menu-drawer .modal-head .icon{
  font-size:23px
}
.menu-drawer #modalBody{
  overflow-y:auto;
  flex:1;
  min-height:0;
  padding:14px;
  line-height:1.45
}
.menu-profile{
  display:flex;
  align-items:center;
  gap:12px;
  padding:8px 0 15px;
  border-bottom:1px solid #303c4c;
  margin-bottom:8px
}
.menu-avatar{
  width:44px;
  height:44px;
  border-radius:9px;
  background:#263649;
  color:#9bceff;
  display:grid;
  place-items:center;
  font-size:25px;
  font-style:italic;
  font-weight:1000
}
.menu-profile b{
  display:block;
  font-size:16px;
  font-style:italic;
  letter-spacing:.8px;
  color:white
}
.menu-profile small{
  color:var(--muted);
  font-size:11px
}
.menu-section{
  padding:4px 0;
  margin:4px 0;
  border-bottom:1px solid #303c4c
}
#modalBody .menu-row{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:12px;
  width:100%;
  border:0;
  background:transparent;
  color:#e8eef7;
  border-radius:7px;
  padding:14px 9px;
  text-align:left;
  font-size:13px;
  font-weight:700
}
#modalBody .menu-row:hover{
  background:#242f3d
}
.menu-row .menu-symbol{
  width:24px;
  display:inline-grid;
  place-items:center;
  color:#9fc3e7;
  font-weight:800;
  font-size:17px
}
.menu-row .menu-label{
  flex:1
}
.menu-chevron{
  color:#8191a6;
  font-size:23px;
  line-height:1
}
.menu-switch{
  display:inline-flex;
  align-items:center;
  gap:7px;
  font-size:10px;
  color:#aab8c9;
  font-weight:800
}
.switch-track{
  width:38px;
  height:21px;
  background:#394556;
  border-radius:20px;
  padding:3px;
  position:relative
}
.switch-track:after{
  content:"";
  display:block;
  background:#c6d1de;
  width:15px;
  height:15px;
  border-radius:50%;
  transition:transform .15s
}
.menu-row[aria-checked="true"] .switch-track{
  background:#3284cf
}
.menu-row[aria-checked="true"] .switch-track:after{
  transform:translateX(17px);
  background:#fff
}
.menu-note{
  font-size:11px;
  color:#8c9bae;
  line-height:1.5;
  margin:15px 0 0
}
.menu-footer{
  margin-top:20px;
  color:#71829a;
  font-size:10px;
  letter-spacing:.6px
}
.rules-list{
  padding-left:19px;
  margin-top:0
}
.rules-list li{
  padding:5px 0
}
.rules-list strong{
  color:#fff
}
.fair-block{
  padding:12px;
  border:1px solid #344153;
  border-radius:9px;
  background:#101720;
  margin:14px 0
}
.fair-block h3{
  font-size:12px;
  margin:0 0 7px;
  color:#eaf1fa
}
.fair-block p{
  margin:7px 0
}
#modalBody .proof-action{
  display:block;
  width:100%;
  background:#253b52;
  border-color:#52779c;
  padding:10px;
  margin-top:12px;
  font-weight:800
}
#modalBody .proof-status{
  display:block;
  margin:10px 0;
  color:#9bdac2;
  font-weight:700
}
@media(prefers-reduced-motion:reduce){
  .menu-drawer[open]{
  animation:none
}
.switch-track:after{
  transition:none
}
}
/* Viewport-first layout: consistent desktop arrangement at split-screen
   widths, with a stacked, touch-friendly layout on small screens. */
:root{
  --gap:clamp(6px,.7vw,16px);
  --pad:clamp(8px,1vw,20px);
  --control-height:clamp(36px,4.7dvh,62px)
}
html,body,#drive-root{min-width:0;min-height:100%;margin:0}
.shell{
  width:100%;max-width:none;margin:0;
  height:auto;min-height:100vh;min-height:100dvh;
  padding:var(--pad);
  padding-left:max(var(--pad),env(safe-area-inset-left));
  padding-right:max(var(--pad),env(safe-area-inset-right));
  padding-bottom:max(var(--pad),env(safe-area-inset-bottom));
  display:flex;flex-direction:column;gap:var(--gap)
}
header{height:auto;min-height:clamp(48px,6.5dvh,76px);padding:0 2px 5px;flex:none}
.history{height:auto;min-height:32px;flex:none;min-width:0;gap:8px}
#history{min-width:0;flex:1}
.history button{flex:none}
main{display:grid;min-width:0;flex:1;gap:var(--gap)}
main>*{min-width:0}
.stage{display:flex;flex-direction:column;min-height:0}
.stage-top{flex:none;padding:clamp(10px,1.2vw,20px);padding-bottom:3px;gap:8px;white-space:nowrap}
.gauge-wrap{
  flex:1;min-width:0;min-height:0;width:100%;max-width:none;height:auto;margin:0;
  display:flex;flex-direction:column;justify-content:center;align-items:center;
  padding:4px 4px 8px;gap:clamp(4px,.8dvh,12px);container-type:size
}
.gauge-wrap canvas{display:block;flex:1;min-height:0;width:100%;height:0;max-height:55cqw}
.gauge-readout{
  position:static;transform:none;flex:none;width:100%;
  padding:0 8px;text-align:center
}
#stateLabel{font-size:clamp(10px,.9vw,15px)}
#multiplier{font-size:clamp(40px,6.5dvh,100px);line-height:1.02;overflow-wrap:anywhere}
#stateHint{font-size:clamp(11px,.9vw,16px);line-height:1.25;margin-top:5px;min-height:1.25em}
.stage-bottom{padding:8px clamp(10px,1.2vw,20px) 10px;flex:none}
.progress{height:4px;margin-bottom:0}
.directions{font-size:clamp(10px,.9vw,15px);padding-bottom:8px;letter-spacing:.5px}
.controls{display:flex;flex-direction:column;min-width:0;min-height:0;gap:var(--gap)}
.mode-bar{margin:0;padding:clamp(8px,.9vw,16px);gap:6px;flex:none}
.mode-label{white-space:normal;min-width:0;line-height:1.2}
.mode-label span{white-space:normal;line-height:1.25;max-width:none}
.mode-options{flex:0 0 auto;min-width:0}
.mode-options button{min-width:0;padding:clamp(7px,1dvh,12px) clamp(8px,1vw,16px)}
.section-title{padding:0 2px;min-height:16px;gap:4px}
.bet-grid{gap:var(--gap);min-height:0;min-width:0}
.bet{min-width:0;display:flex;flex-direction:column;gap:clamp(6px,1dvh,14px)}
.bet-heading{margin:0;min-height:22px}
.bet-heading strong{font-size:clamp(14px,1.3vw,25px)}
.bet-body{min-width:0;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}
.bet-body>*{min-width:0}
.amount{
  height:var(--control-height);grid-template-columns:clamp(25px,2.5vw,44px) minmax(0,1fr) clamp(25px,2.5vw,44px)
}
.amount input{font-size:clamp(15px,1.25vw,24px)}
.chips{margin-top:6px;gap:4px}
.chips button{min-width:0;min-height:30px;padding:5px 0;font-size:clamp(10px,.95vw,15px)}
.action{min-width:0;min-height:52px;font-size:clamp(15px,1.4vw,26px);overflow-wrap:anywhere}
.action small{font-size:clamp(10px,.8vw,14px);max-width:100%;line-height:1.15}
.auto-row{margin-top:0;gap:4px;min-width:0}
.auto-row input{width:clamp(54px,7vw,110px);min-width:0;flex-shrink:0;min-height:29px}
.session{
  display:flex;flex-direction:column;min-height:0;min-width:0;margin:0;
  border:1px solid var(--border);background:#121923;border-radius:10px;overflow:hidden
}
.session .section-title{padding:9px 10px}
.table-head,.ledger-row{
  grid-template-columns:minmax(0,1.45fr) minmax(0,.75fr) minmax(0,.85fr) minmax(0,.8fr);
  gap:5px;padding:8px 10px;font-size:clamp(10px,.8vw,14px);border-left:0;border-right:0
}
.table-head{flex:none;border-radius:0}
.ledger-row>span{min-width:0;overflow-wrap:anywhere}
#ledger{flex:1;min-height:0;overflow-y:auto;scrollbar-width:thin;overscroll-behavior:contain}
.empty{margin:0;padding:14px 8px}
footer{padding:0 2px;flex:none;font-size:clamp(9px,.7vw,12px);line-height:1.35;align-items:center}
dialog{max-height:100dvh}
@media(min-width:640px){
  .shell{height:100vh;height:100dvh;min-height:620px}
  main{
    grid-template-columns:minmax(0,1fr) minmax(280px,36%);
    grid-template-rows:minmax(min-content,2.8fr) minmax(90px,1fr);
    grid-template-areas:"stage controls" "stage session"
  }
  .stage{grid-area:stage}
  .controls{grid-area:controls}
  .session{grid-area:session}
  .bet-grid{flex:1;grid-template-columns:minmax(0,1fr);grid-template-rows:repeat(2,minmax(min-content,1fr))}
  .bet{
    padding:clamp(9px,1vw,20px);justify-content:space-between
  }
  .bet-body{flex:1;align-items:stretch}
  .bet-body>div{display:flex;flex-direction:column;justify-content:center}
  .action{align-self:stretch}
  .mode-bar{flex-wrap:wrap}
  .mode-options{flex:1}
  .mode-options button{flex:1}
  .stage-top,.stage-bottom{padding-left:clamp(10px,1.5vw,28px);padding-right:clamp(10px,1.5vw,28px)}
}
@media(min-width:1000px){
  .mode-bar{flex-wrap:nowrap}
  .mode-options{flex:0 0 auto}
}
@media(min-width:640px) and (max-height:750px){
  .shell{min-height:620px}
  .bet{padding:8px;gap:5px}
  .mode-bar{padding:6px 8px}
  .mode-options button{padding:6px 9px}
  .auto-row input{min-height:24px;padding:3px}
  .chips button{min-height:24px;padding:3px 0}
  .section-title{min-height:12px}
  .session .section-title{padding:7px 9px}
}
@media(max-width:639px){
  .shell{--gap:6px;--pad:7px}
  main{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(230px,1fr) auto minmax(76px,auto)}
  header{min-height:48px}
  .header-right{gap:6px}
  .brand{gap:5px}
  .mark{font-size:27px;letter-spacing:-5px;margin-right:3px}
  h1{font-size:28px}
  .brand small{letter-spacing:1.3px;font-size:7px}
  .wallet strong{font-size:17px}
  .wallet small{font-size:8px}
  .icon{width:38px;height:38px}
  .history{min-height:29px}
  .stage{min-height:230px}
  .stage-top{font-size:9px}
  .gauge-wrap{padding:0 2px 4px;min-height:172px}
  .gauge-wrap canvas{min-height:112px}
  #multiplier{font-size:clamp(36px,5.9dvh,64px)}
  #stateHint{font-size:10px;min-height:2.5em}
  .stage-bottom{padding:4px 10px 8px}
  .directions{padding-bottom:5px}
  .mode-bar{padding:6px 8px}
  .mode-options button{padding:8px 9px}
  .bet-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .bet{padding:7px;gap:6px}
  .bet-body{grid-template-columns:minmax(0,1fr);gap:6px}
  .amount{height:36px;grid-template-columns:29px minmax(0,1fr) 29px}
  .chips button{min-height:28px}
  .action{min-height:52px}
  .auto-label{font-size:9px;gap:3px}
  .auto-label input{margin:0}
  .auto-row{font-size:9px}
  .auto-row input{width:53px}
  .session{max-height:154px}
  #ledger{max-height:105px}
  .table-head,.ledger-row{padding:7px 8px}
  footer{justify-content:space-between;gap:3px}
}
@media(max-width:350px){
  .mode-label span{font-size:9px}
  .mode-options button{padding:7px 6px}
  .bet-heading strong{font-size:12px}
  .auto-row{font-size:8px}
  .auto-row input{width:48px}
  .stage-top .muted{display:none}
}
@media(max-width:639px) and (min-height:810px){
  .shell{height:100dvh}
  main{grid-template-rows:minmax(245px,1fr) auto minmax(76px,104px)}
}
@media(prefers-reduced-motion:reduce){
  *{scroll-behavior:auto!important}
}
`;
