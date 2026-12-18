module.exports = require('./fonts.js') + `dialog{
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

:root{--bg:#080a0f;--panel:#151922;--border:#282e39;--muted:#9aa5b6;--amber:#ff8846;--blue:#4de4ef;--text:#f6f8fc;color-scheme:dark;font:16px Dash,Arial,sans-serif;--gap:clamp(10px,1vw,20px);--edge:clamp(12px,1.45vw,32px)}
*{box-sizing:border-box}
body{margin:0;color:var(--text);background:var(--bg);font-variant-numeric:tabular-nums}
button,input{font:inherit;color:inherit;min-width:0}
button{cursor:pointer;background:none;border:none;touch-action:manipulation}
button:disabled{cursor:default;opacity:.54}
button:focus-visible,input:focus-visible{outline:2px solid white;outline-offset:2px}
button:not(:disabled):hover{filter:brightness(1.16)}
button:not(:disabled):active{transform:translateY(1px)}
.shell{height:100dvh;min-height:640px;padding:0 var(--edge) var(--edge);display:flex;flex-direction:column}
header,.header-right,.brand,.history,#history,.wallet,.stage-top,.directions,.mode-bar,.mode-options,.bet-heading,.auto-label,.auto-row,.section-title,.chips{display:flex;align-items:center}
header,.stage-top,.directions,.mode-bar,.bet-heading,.auto-row,.section-title{justify-content:space-between}
header{flex-shrink:0;min-height:clamp(66px,8dvh,92px);border-bottom:1px solid #252932;gap:12px}
.brand{gap:12px}
.mark{height:25px;width:34px;transform:skew(-25deg);background:linear-gradient(90deg,var(--amber) 23%,transparent 23% 35%,white 35% 59%,transparent 59% 71%,var(--blue) 71%);margin-left:6px}
h1{margin:0;font:italic 700 39px/.96 Race,sans-serif;transform:scaleX(1.26);transform-origin:left;letter-spacing:-1.2px}
.brand small{display:none}
.header-right{gap:10px}
.demo,.history>span,.stage-top,.mode-label,.section-title,.auto-row,.auto-label,.table-head,.wallet small{font-size:12px;font-weight:700;letter-spacing:1px;color:var(--muted)}
.demo{color:#c7ced9;border:1px solid #373d49;border-radius:6px;padding:5px 8px}
.wallet{gap:12px;border-right:1px solid #303540;padding:5px 18px 5px 12px;margin-right:6px}
.wallet strong{font-size:19px;white-space:nowrap}
.wallet strong span{font-size:13px;color:var(--blue)}
.icon{display:grid;place-content:center;width:40px;height:40px;background:#171b23;border:1px solid #2d333d;border-radius:11px;font-size:22px}
.icon[hidden]{display:none}
.menu-icon{gap:4px}
.menu-icon span{height:2px;width:18px;background:#eaf1fd;border-radius:2px}
#sound canvas{width:21px;height:21px}
.history{flex-shrink:0;gap:18px;min-height:clamp(44px,6dvh,62px);white-space:nowrap}
.history>span{display:flex;align-items:center;gap:8px}
.clock{display:inline-block;width:15px;height:15px;border-radius:50%;border:1.5px solid #9aa5b6;position:relative}
.clock:before{content:'';position:absolute;width:3px;height:4px;border-left:1.5px solid #9aa5b6;border-bottom:1.5px solid #9aa5b6;top:2px;left:5px;transform:skewY(23deg)}
#history{gap:6px;overflow:auto;scrollbar-width:none;color:#8792a4;font-size:13px}
#history button{flex-shrink:0;border:1px solid var(--border);background:#171b22;border-radius:6px;padding:4px 10px;font-weight:700}
main{min-height:0;flex:1;display:grid;gap:var(--gap);grid-template-columns:minmax(0,1fr) clamp(330px,35vw,840px);grid-template-rows:max-content minmax(104px,1fr);grid-template-areas:"gauge bets" "gauge session"}
main>*{min-width:0;min-height:0}
.stage,.mode-bar,.bet,.session{border:1px solid var(--border);border-radius:16px;overflow:hidden}
.stage{grid-area:gauge;background:#090d15;position:relative;isolation:isolate;display:flex;flex-direction:column}
#track{position:absolute;inset:0;height:100%;width:100%;z-index:-1}
.stage-top{justify-content:flex-end;padding:clamp(14px,1.65vw,30px);color:#ced5e0}
.stage-top .brandline{font-size:11px;letter-spacing:2px;color:#8d99ae}
.gauge-wrap{display:flex;flex-direction:column;min-height:0;flex:1;align-items:center;justify-content:center;gap:clamp(8px,2dvh,26px);container-type:size}
#gauge{width:100%;height:0;min-height:0;flex:1;max-height:58cqw;display:block}
.gauge-readout{flex:none;text-align:center;padding:0 8px;width:100%;text-shadow:0 2px 12px #020610}
#stateLabel,.directions,.bet-heading strong,.action{font-family:Race,Impact,sans-serif;font-style:italic;font-weight:700}
#stateLabel{font-size:clamp(20px,2vw,42px);letter-spacing:1.5px;line-height:1.1}
#multiplier{font:italic 700 clamp(42px,7.2dvh,100px)/1 Race,sans-serif;letter-spacing:-1px}
#stateHint{font-size:clamp(13px,1vw,18px);color:#c1ccdd;line-height:1.4;margin-top:7px}
.gauge-readout.idle #multiplier{display:none}
.gauge-readout.idle #stateLabel{font-size:clamp(31px,3.4vw,72px);letter-spacing:.4px}
.stage-bottom{padding:clamp(16px,1.8vw,32px)}
.directions{font-size:clamp(18px,1.6vw,36px);letter-spacing:1px;line-height:1.1}
.neutral{font:700 12px Dash,Arial;letter-spacing:2px;color:#9faabb}
.reverse{color:var(--amber)}
.drive{color:var(--blue)}
.progress{height:4px;border-radius:5px;background:#303744;overflow:hidden;margin-top:14px}
#progress{height:100%;transform-origin:left;background:linear-gradient(90deg,#ff7c38,#ff965c 39%,#fff 50%,#69edf5 61%,#32d4ef)}
.controls{grid-area:bets;display:flex;flex-direction:column;gap:var(--gap)}
.mode-bar,.session,.bet{background:#131720}
.mode-bar{gap:6px;padding:clamp(10px,1.08vw,20px)}
.mode-label{color:#d1d8e2}
#modeDescription{display:none}
.mode-options{background:#090c12;border:1px solid #2b303c;padding:3px;gap:2px;border-radius:10px}
.mode-options button{padding:9px clamp(9px,1.15vw,28px);color:#a5adbe;font-size:14px;font-weight:700;border-radius:7px}
.mode-options [aria-pressed=true]{background:#343b4b;color:white;box-shadow:inset 0 1px 0 #566175;opacity:1}
.bet-grid{display:grid;gap:var(--gap);grid-template-columns:minmax(0,1fr)}
.bet{--accent:var(--amber);--rgb:255,125,58;position:relative;display:grid;gap:clamp(9px,1.45dvh,23px);padding:clamp(12px,1.26vw,28px);background:linear-gradient(110deg,rgba(var(--rgb),.072),transparent 60%),#141820;border-color:rgba(var(--rgb),.25)}
.bet[data-side=drive]{--accent:var(--blue);--rgb:54,221,235}
.bet-heading strong{font-size:clamp(21px,1.85vw,38px);color:var(--accent);line-height:1.06;letter-spacing:.8px}
.auto-label{gap:8px;cursor:pointer;letter-spacing:.6px;color:#c9cdd7}
.auto-label input{appearance:none;position:relative;width:35px;height:20px;border-radius:12px;background:#3a414e;margin:0;cursor:pointer}
.auto-label input:after{content:'';position:absolute;left:3px;top:3px;width:14px;height:14px;border-radius:100%;background:white;transition:transform .15s}
.auto-label input:checked{background:var(--accent)}
.auto-label input:checked:after{transform:translateX(15px);background:#10141c}
.bet-body{display:grid;grid-template-columns:minmax(0,1.06fr) minmax(0,1fr);gap:clamp(10px,1vw,22px)}
.bet-body>*{min-width:0}
.amount,.auto-row input{border:1px solid #363c48;background:#090c11;border-radius:9px;text-align:center}
.amount{display:grid;grid-template-columns:24% minmax(0,1fr) 24%;height:clamp(39px,5.3dvh,72px);align-items:stretch}
.amount input,input[type=number]{appearance:textfield;min-width:0}
input::-webkit-inner-spin-button{appearance:none}
.amount input{background:transparent;border:0;color:white;text-align:center;font-weight:700;font-size:clamp(17px,1.45vw,28px);padding:0}
.amount button{padding:0;color:#dce2ef;font-size:22px;border-radius:8px}
.amount button:hover,.chips button:hover{background:#363f50}
.chips{margin-top:6px;gap:5px}
.chips button{flex:1;height:clamp(28px,3.8dvh,52px);background:#242a35;border:1px solid #343a46;border-radius:7px;font-size:14px;font-weight:700;padding:0}
.action{background:linear-gradient(155deg,#ffffff33,transparent 54%),var(--accent);color:#100e0d;border-radius:11px;display:flex;align-items:center;justify-content:center;flex-direction:column;font-size:clamp(21px,2.1vw,40px);line-height:1;letter-spacing:.3px;box-shadow:inset 0 1px 0 #fff7,inset 0 -4px 0 #1113,0 3px 20px rgba(var(--rgb),.085);overflow-wrap:anywhere;padding:6px}
.action small{font:700 clamp(12px,1.03vw,18px) Dash,sans-serif;letter-spacing:0;margin-top:5px}
.action.waiting,.action.cashed{background:#252b35;color:white;box-shadow:none;opacity:1}
.action.cashed{color:var(--accent)}
.auto-row{font-size:12px;letter-spacing:.25px;font-weight:400;text-transform:none;gap:5px}
.auto-row input{font-size:14px;font-weight:700;padding:5px;width:80px;border-radius:7px;color:#f2f5fb}
.auto-row input:disabled{color:#9096a3;background:#11141a;border-color:#303541}
.session{grid-area:session;display:flex;flex-direction:column}
.section-title{padding:14px 16px;color:#e8eaf2}
.table-head,.ledger-row{display:grid;grid-template-columns:1.45fr .8fr 1fr 1fr;gap:6px;padding:10px 16px;font-size:12px;letter-spacing:0}
.table-head{background:#1b202b}
.ledger-row{border-top:1px solid #2a303b;overflow-wrap:anywhere}
#ledger{min-height:0;flex:1;overflow:auto;scrollbar-width:thin}
.empty{display:grid;height:100%;place-items:center;margin:0;padding:10px;text-align:center;color:var(--muted);font-size:14px}
@media(min-width:681px) and (max-height:800px){
.shell{--gap:9px;--edge:12px;min-height:650px}
header{min-height:58px}.history{min-height:40px}
.mode-bar{padding:7px 12px}.bet{padding:10px 13px;gap:8px}
.section-title,.table-head{padding:9px 12px}
.auto-row input{padding:3px}.bet-heading strong{font-size:22px}
.stage-top,.stage-bottom{padding:16px}
}
@media(min-width:681px) and (max-width:1050px){
main{grid-template-columns:minmax(0,1fr) 318px}.wallet small,.stage-top{display:none}
.mode-options button{padding:8px}.stage-top{font-size:11px}
.table-head,.ledger-row{padding-inline:9px;font-size:11px}
.bet-heading strong{font-size:22px}.directions{font-size:16px}.neutral{letter-spacing:1px}
}
@media(max-width:680px){
.shell{height:auto;min-height:0;padding:8px 9px max(8px,env(safe-area-inset-bottom));--gap:7px}
header{min-height:58px;gap:5px}.header-right{gap:6px}
.brand{gap:7px}.mark{height:18px;width:23px;margin-left:4px}h1{font-size:29px}
.demo,.wallet small,.brandline{display:none}
.wallet{padding:0;border:none;margin-right:3px}.wallet strong{font-size:16px}.wallet strong span{font-size:11px}
header .icon{width:34px;height:34px;border-radius:9px}
.history{gap:10px;min-height:39px}.history>span,#history,.stage-top,.mode-label,.section-title{font-size:11px;letter-spacing:.4px}
main{display:block}.stage,.session,.mode-bar,.bet{border-radius:12px}
.stage-top{padding:12px 12px 0}.gauge-wrap{height:260px;flex:none;gap:4px;padding:0 0 3px}
#gauge{max-height:193px}.gauge-readout.idle #stateLabel{font-size:27px}
#stateLabel{font-size:16px}#stateHint{font-size:11px;margin-top:3px}
#multiplier{font-size:34px}.stage-bottom{padding:8px 11px 11px}.directions{font-size:16px}
.neutral{font-size:10px}.progress{margin-top:8px;height:3px}
.controls{margin-top:9px}.mode-bar{padding:8px 10px}
.mode-options button{font-size:13px;padding:8px 11px}
.bet-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
.bet{padding:9px;gap:9px}.bet-heading strong{font-size:19px;letter-spacing:0}
.auto-label{font-size:10px;gap:5px;letter-spacing:0}.auto-label input{width:30px;height:18px}
.auto-label input:after{width:12px;height:12px}.auto-label input:checked:after{transform:translateX(12px)}
.bet-body{grid-template-columns:minmax(0,1fr);gap:7px}.chips button{font-size:13px;height:28px}.amount{height:36px}
.action{min-height:54px;font-size:21px;border-radius:8px}.action small{margin-top:3px}
.auto-row{font-size:11px;letter-spacing:0}.auto-row input{width:54px;font-size:13px;padding:4px}
.session{margin-top:9px}.section-title{padding:12px}.table-head,.ledger-row{font-size:11px;padding:8px;gap:3px}.empty{padding:17px;font-size:13px}
}
@media(max-width:370px){
.wallet strong{font-size:14px}.header-right{gap:4px}.bet{padding:7px}.auto-label{font-size:0;gap:0}
.bet-heading strong{font-size:17px}.mode-options button{padding:7px}.auto-row{font-size:10px}
}

.mobile-demo{display:none}
@media(max-width:680px){.mobile-demo{display:inline;color:#adbbca}}
.menu-drawer{background:#131720}.menu-row[aria-checked="true"] .switch-track{background:#17a8b8}
.menu-drawer .modal-head .icon{display:grid}.menu-drawer .modal-head .icon[hidden]{display:none}
`;