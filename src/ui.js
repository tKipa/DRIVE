(async()=>{
'use strict';
const $=id=>document.getElementById(id), {Game,sectors,verify,COUNTDOWN_MS}=DriveEngine;
const sound=DriveSound;
const g=new Game(), configs={reverse:{stake:10,auto:false,target:2},drive:{stake:10,auto:false,target:2}};
const sides=['reverse','drive'], colors={reverse:'#ff8846',drive:'#4de4ef',zero:'#f2f5fa'};
const fmt=n=>(n/100).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const mult=n=>(n/100).toFixed(2)+'×';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const canvas=$('gauge'), ctx=canvas.getContext('2d');let angle=0, displayPrevious={reverse:97,drive:97}, landing=null, raf=0, ledger=[];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function showError(e){$('stateHint').textContent=e.message;$('stateHint').classList.add('error');}
function buildPanels(){
$('bets').innerHTML=sides.map(s=>'<article class="bet" data-side="'+s+'"><div class="bet-heading"><strong>'+ (s==='reverse'?'REVERSE':'DRIVE')+'</strong><label class="auto-label"><input type="checkbox" id="'+s+'Auto"> Auto</label></div><div class="bet-body"><div><div class="amount"><button id="'+s+'Minus" aria-label="Decrease '+s+' stake">−</button><input id="'+s+'Stake" type="number" min="1" max="100" step="1" value="10" aria-label="'+s+' stake"><button id="'+s+'Plus" aria-label="Increase '+s+' stake">+</button></div><div class="chips">'+[1,5,10].map(n=>'<button data-add="'+n+'">+'+n+'</button>').join('')+'</div></div><button class="action" id="'+s+'Action"></button></div><div class="auto-row"><span>Auto cash-out</span><input id="'+s+'Target" type="number" min="1.01" max="1000" step=".01" value="2.00" aria-label="'+s+' auto cashout target"></div></article>').join('');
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
// A static night highway layer, redrawn only when the stage changes size.
const track=$('track'), stage=track.parentElement;
function landscape(){
 const W=stage.clientWidth,H=stage.clientHeight,d=Math.min(devicePixelRatio||1,2);
 if(!W||!H)return;
 track.width=W*d;track.height=H*d;
 const c=track.getContext('2d');c.scale(d,d);
 let seed=3879;const rand=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
 const x=W/2,y=H*.65;
 function line(x1,y1,x2,y2,color,width){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.strokeStyle=color;c.lineWidth=width;c.stroke()}
 function halo(a,b,r,col){let g=c.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,col);g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(a-r,b-r,2*r,2*r)}
 const sky=c.createLinearGradient(0,0,0,H);
 ['#101621','#080f1c','#101a2a','#27344a','#0b111d','#080b12'].forEach((v,i)=>sky.addColorStop([0,.26,.52,.65,.77,1][i],v));c.fillStyle=sky;c.fillRect(0,0,W,H);
 halo(0,y,W*.64,'#ed54122e');halo(W,y,W*.7,'#00dffc30');
 for(let i=0;i<200;i++){c.fillStyle='rgba(204,225,255,'+rand()*.35+')';c.fillRect(rand()*W,rand()*y,rand()*1.35,1)}
 for(let k=0;k<3;k++){
  let t=0;for(let a=0;a<W;a+=t){
    t=(.005+rand()*.026)*W;const h=H*(.012+rand()*.16)*(.25+1.5*Math.abs(a/W-.5))*(1-k*.25);
    c.fillStyle=['#11192577','#0a111ec7','#080d15'][k];c.fillRect(a,y-h,t,h+1);
    if(rand()>.87){line(a+t*.5,y-h,a+t*.5,y-h*1.23,'#222d3a',1);c.fillStyle='#ff6c434f';c.fillRect(a+t*.5,y-h*1.23,1.5,1.5)}
    for(let b=2;b<t-1;b+=4)for(let j=4;j<h;j+=5)if(rand()<.25){
      c.fillStyle=rand()<.25?'#ff925a57':'#aad9ff40';c.fillRect(a+b,y-j,1+rand()*2,1.3)}
  }
 }
 const road=c.createLinearGradient(0,y,0,H);road.addColorStop(0,'#151e2c');road.addColorStop(.6,'#0a0f18');road.addColorStop(1,'#090d13');c.fillStyle=road;c.fillRect(0,y,W,H-y);
 for(let i=0;i<2400;i++){const a=rand()*W,b=y+rand()*(H-y);line(a,b,a+(a-x)*rand()*.03,b+(b-y)*.02,'#b8d9fa09',.8)}
 for(const side of [-1,1]){
  const rgb=side===-1?'255,100,31':'37,224,255',end=x+side*W*.53;
  const tint=a=>'rgba('+rgb+','+a+')';
  for(let i=0;i<36;i++){
    const h=y+H*(rand()*.24-.073),f=rand()*.38;
    line(x+(end-x)*f,y+(h-y)*f,end,h,tint(rand()*.23),rand()*2.4)
  }
  for(const z of [-.018,.004,.078,.095,.212]){
    const f=.07+rand()*.32,tip=y+z*H;
    c.shadowColor=tint(.85);c.shadowBlur=10;
    line(x+(end-x)*f,y+(tip-y)*f,end,tip,tint(.9),z===.078?3:1.1);
    c.shadowBlur=0
  }
  for(let i=1;i<=10;i++){
    const q=(i/10)**2,a=x+side*x*q,b=y-H*.105*q;
    line(a,y,a,b,'#535a6855',q*2.5);
    halo(a,b,18*q,tint(.8));line(a,b,a-side*q*9,b,tint(.9),1+q)
  }
  halo(end,y+H*.055,W*.27,tint(.14))
 }
 const shade=c.createLinearGradient(0,y-H*.1,0,H);shade.addColorStop(0,'#070b1100');shade.addColorStop(.65,'#070a1090');shade.addColorStop(1,'#070a10ed');c.fillStyle=shade;c.fillRect(0,0,W,H);
}
new ResizeObserver(landscape).observe(stage);landscape();
function draw(){
 const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(devicePixelRatio||1,2);if(!w||!h)return;
 if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}
 ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h);
 const r=Math.min(.454*w,h*.835),cx=w/2,cy=(h+r)/2-r*.007,deg=Math.PI/180;
 ctx.save();ctx.translate(cx,cy);ctx.scale(r/400,r/400);
 function arc(a,b,rr,color,width,blur=0){ctx.beginPath();ctx.arc(0,0,rr,(a-90)*deg,(b-90)*deg);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.shadowColor=color;ctx.shadowBlur=blur;ctx.stroke();ctx.shadowBlur=0}
 function disk(rr,color){ctx.beginPath();ctx.arc(0,0,rr,0,Math.PI*2);ctx.fillStyle=color;ctx.fill()}
 const face=ctx.createRadialGradient(0,0,0,0,0,423);face.addColorStop(0,'#080c15c9');face.addColorStop(.6,'#0a101be0');face.addColorStop(.92,'#0a1019f3');face.addColorStop(1,'#03060cbb');
 ctx.beginPath();ctx.arc(0,0,421,-Math.PI,0);ctx.fillStyle=face;ctx.fill();
 arc(-90,90,421,'#758dac40',2);arc(-90,90,410,'#04070a',14);
 const values=[...sectors(displayPrevious.reverse,g.mode).reverse(),0,...sectors(displayPrevious.drive,g.mode)];
 for(const side of [-1,1]){
  const c=side===-1?colors.reverse:colors.drive;
  const start=side===-1?-90:5,end=side===-1?-5:90;
  arc(start,end,398,c,8,14);arc(start,end,401,'#ffffff88',1.5);
  arc(start,end,345,c+'44',2);arc(start,end,223,c+'27',2);
  for(let i=0;i<48;i++){
   const a=side*(5+i*1.79),big=i%6===0;
   ctx.save();ctx.rotate(a*deg);ctx.fillStyle=big?c:'#a5b6c9';ctx.globalAlpha=big?1:.68;
   ctx.fillRect(big?-2.5:-1,-383,big?5:2,big?27:13);ctx.restore()
  }
  for(let i=0;i<19;i++){let a=start+i*4.5;arc(a,a+3.15,414,c+'66',4)}
 }
 arc(-3.1,3.1,397,'#f4f6fc',9,8);
 for(let i=0;i<9;i++){
  const a=(i-4)*22*deg,tx=Math.sin(a)*289,ty=-Math.cos(a)*289-5,col=i===4?'#fff':i<4?colors.reverse:colors.drive;
  if(landing?.index===i){arc((i-4)*22-6,(i-4)*22+6,392,col,15,10);ctx.shadowColor=col;ctx.shadowBlur=12}
  ctx.font='italic 700 '+(i===4?48:40)+'px Race,Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=col;
  ctx.fillText(i===4?'0':mult(values[i]),tx,ty,101);ctx.shadowBlur=0
 }
 arc(-90,90,204,'#67778e44',1.5);
 for(let i=-18;i<=18;i++)arc(i*5-1.7,i*5+1.7,194,'#94a6bd33',5);
 const needleColor=landing?colors[landing.side]:'#eaf5ff';
 ctx.save();ctx.rotate(angle*deg);ctx.shadowColor=needleColor;ctx.shadowBlur=10;ctx.fillStyle=needleColor;
 ctx.beginPath();ctx.moveTo(-10,4);ctx.lineTo(-3,-208);ctx.lineTo(0,-249);ctx.lineTo(3,-208);ctx.lineTo(10,4);ctx.fill();ctx.restore();
 disk(32,'#05070c');arc(0,360,31,'#76869b',2);disk(24,'#232c3b');arc(0,360,22,'#3d4757',2);disk(13,'#090d15');disk(7,needleColor);
 ctx.restore()
}
function animate(to,ms){cancelAnimationFrame(raf);const from=angle,t0=performance.now();return new Promise(resolve=>{function frame(now){const t=clamp((now-t0)/ms,0,1);const ease=t*t*(3-2*t);angle=reduced?to:from+(to-from)*ease+Math.sin(t*Math.PI*5)*65*(1-t)*Math.sin(t*Math.PI);angle=clamp(angle,-88,88);draw();if(t<1)raf=requestAnimationFrame(frame);else{angle=to;draw();resolve()}}raf=requestAnimationFrame(frame)})}
function render(){
$('balance').innerHTML=fmt(g.balance)+' <span>CR</span>';
document.querySelectorAll('[data-mode]').forEach(b=>{b.disabled=g.phase!=='betting';b.setAttribute('aria-pressed',String(b.dataset.mode===g.mode))});
$('modeDescription').textContent={easy:'Lower multipliers · lower crash chance',medium:'Balanced multiplier growth',hard:'Higher multipliers · higher crash chance'}[g.mode];
$('stateHint').classList.remove('error');
let state='PLACE YOUR BETS',value='—',hint='Choose one or both directions',color='#ecf2fb';
if(g.phase==='preparing'){state='PREPARING';hint='Generating commitment'}
if(g.phase==='countdown'){state='STARTING';value=(Math.max(0,g.betDeadline-Date.now())/1000).toFixed(1)+'s';hint='Add your second directional bet before the timer ends'}
if(g.phase==='moving'){state='NEEDLE IN MOTION';value='···';hint='Cash-out locked until the next landing'}
if(g.phase==='window'){state=g.current.side.toUpperCase()+' ACTIVE';value=mult(g.current.multiplier);hint='Cash out on '+g.current.side.toUpperCase()+' or wait for the next landing';color=colors[g.current.side]}
if(g.phase==='crashed'){state='CRASHED';value='0.00×';hint='All unsettled bets are lost';color='#ff8a8a'}
document.querySelector('.gauge-readout').classList.toggle('idle',g.phase==='betting'||g.phase==='preparing');
$('stateLabel').textContent=state;$('multiplier').textContent=value;$('multiplier').style.color=color;$('stateHint').textContent=hint;
for(const s of sides){const c=configs[s], b=g.bets[s], button=$(s+'Action'), editable=(g.phase==='betting'||g.phase==='countdown')&&!b;
for(const el of document.querySelectorAll('[data-side='+s+'] input, [data-side='+s+'] .amount button, [data-side='+s+'] .chips button'))el.disabled=!editable;
$(s+'Target').disabled=!editable||!c.auto;button.className='action';let title,sub,disabled=false;
if(g.phase==='betting'||g.phase==='countdown'){title=b?'BET PLACED':'BET';sub=fmt((b?.stake||c.stake)*100)+' CR';disabled=!!b;if(b)button.classList.add('waiting');}
else if(b?.state==='cashed'){title='CASHED OUT';sub=fmt(b.payout)+' CR';disabled=true;button.classList.add('cashed')}
else if(b?.state==='lost'){title='LOST';sub=fmt(b.stake*100)+' CR';disabled=true;button.classList.add('waiting')}
else if(!b){title='NO BET';sub='Entry closed';disabled=true;button.classList.add('waiting')}
else if(g.phase==='window'&&g.current.side===s){title='CASH OUT';sub=fmt(b.stake*g.current.multiplier)+' CR';}
else{title='WAITING';sub='Cash-out locked';disabled=true;button.classList.add('waiting')}
button.innerHTML=title+'<small>'+sub+'</small>';button.disabled=disabled;
}
const active=Object.entries(g.bets).map(([side,b])=>({round:g.round,side,...b}));const rows=[...active,...ledger].slice(0,12);
$('ledger').innerHTML=rows.length?rows.map(b=>'<div class="ledger-row"><span class="'+b.side+'">#'+b.round+' · '+b.side.toUpperCase()+'</span><span>'+fmt(b.stake*100)+'</span><span>'+ (b.state==='cashed'?fmt(b.payout):'—')+'</span><span>'+b.state.toUpperCase()+'</span></div>').join(''):'<p class="empty">No bets this session</p>';
$('history').innerHTML=g.history.length?g.history.slice(0,16).map((r,i)=>'<button class="'+r.side+'" data-history="'+i+'" title="Result #'+r.round+' proof">'+(r.multiplier?mult(r.multiplier):'0.00×')+'</button>').join(''):'No results yet';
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
function updateSound(){
 const button=$('sound'),on=sound.getEnabled(),c=button.querySelector('canvas').getContext('2d');
 button.setAttribute('aria-pressed',String(on));button.title=on?'Mute sound':'Enable sound';
 c.clearRect(0,0,48,48);c.strokeStyle=on?'#4de4ef':'#e0e6f0';c.lineWidth=3.5;c.lineJoin='round';c.lineCap='round';
 c.beginPath();c.moveTo(4,18);c.lineTo(12,18);c.lineTo(23,9);c.lineTo(23,39);c.lineTo(12,30);c.lineTo(4,30);c.closePath();c.stroke();
 if(on){for(const r of [10,17]){c.beginPath();c.arc(24,24,r,-.77,.77);c.stroke()}}
 else{c.beginPath();c.moveTo(31,19);c.lineTo(41,29);c.moveTo(41,19);c.lineTo(31,29);c.stroke()}
}
$('sound').onclick=()=>{sound.setEnabled(!sound.getEnabled());updateSound()};updateSound();
document.fonts.load('italic 700 40px Race').then(draw, draw);
const menu=$('modal'), menuButton=$('menuButton');
let menuPage='main';
function modal(title,body,page='detail'){
  menuPage=page;$('modalTitle').textContent=title;$('modalBody').innerHTML=body;
  $('backMenu').hidden=page==='main';$('modalBody').scrollTop=0;
  if(!menu.open){menu.showModal();menuButton.setAttribute('aria-expanded','true')}
  if(page!=='main')$('backMenu').focus();
}
function openMenu(){
  modal('GAME MENU','<div class="menu-profile"><div class="menu-avatar">D</div><div><b>DRIVE</b><small>JUMPRIFF · Demo player</small></div></div><div class="menu-section"><button class="menu-row" id="soundToggle" role="switch" aria-checked="'+sound.getEnabled()+'" aria-label="Sound"><span class="menu-symbol" aria-hidden="true">♫</span><span class="menu-label">Sound</span><span class="menu-switch"><span id="soundText">'+(sound.getEnabled()?'ON':'OFF')+'</span><span class="switch-track" aria-hidden="true"></span></span></button></div><div class="menu-section"><button class="menu-row" id="menuRules"><span class="menu-symbol" aria-hidden="true">?</span><span class="menu-label">How to play</span><span class="menu-chevron" aria-hidden="true">›</span></button><button class="menu-row" id="menuFair"><span class="menu-symbol" aria-hidden="true">✓</span><span class="menu-label">Provably Fair</span><span class="menu-chevron" aria-hidden="true">›</span></button></div><p class="menu-note">Active rounds continue while the menu is open.</p><div class="menu-footer">DRIVE V0.4.0 · PLAY-CREDIT DEMO</div>','main');
  $('soundToggle').onclick=()=>{const next=!sound.getEnabled();sound.setEnabled(next);updateSound();$('soundToggle').setAttribute('aria-checked',String(next));$('soundText').textContent=next?'ON':'OFF'};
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
