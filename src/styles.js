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
`;
