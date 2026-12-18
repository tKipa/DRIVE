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
const mobileLayout=matchMedia('(max-width:680px)');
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
// Mobile uses the original 260px canvas with the readout below the needle.
const mobile=mobileLayout.matches;
const r=mobile ? Math.min(w*.39,h*.61) : Math.max(12,Math.min(w*.455,h*.87));
const scale=mobile ? 1 : clamp(r/190,.72,3.5);
const cx=w/2, cy=mobile ? h*.69 : (h+r)/2-scale*4, labelR=r*(mobile ? .76 : .73);
const labelSize=mobile ? clamp(r*.087,10,15) : clamp(r*.084,9,32);
const point=(a,rr)=>[cx+Math.sin(a*Math.PI/180)*rr,cy-Math.cos(a*Math.PI/180)*rr];
const arc=(a,b,rr,color,width)=>{ctx.beginPath();ctx.arc(cx,cy,rr,(a-90)*Math.PI/180,(b-90)*Math.PI/180);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()};
let glow=ctx.createRadialGradient(cx,cy,r*.1,cx,cy,r*1.3);glow.addColorStop(0,'#1e2938');glow.addColorStop(1,'#11172000');ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
arc(-94,94,r+11*scale,'#303b4a',scale);arc(-92,92,r+5*scale,'#080d15',9*scale);
arc(-89,-4,r,'#ffba55',4*scale);arc(4,89,r,'#4ca8ff',4*scale);arc(-3,3,r,'#e9eff9',4*scale);
for(let i=0;i<=48;i++){let a=-88+i*176/48;let isMajor=i%6===0;let p=point(a,r-7*scale),q=point(a,r-(isMajor?23:15)*scale);ctx.beginPath();ctx.moveTo(...p);ctx.lineTo(...q);ctx.lineWidth=(isMajor?2:1)*scale;ctx.strokeStyle=isMajor?'#cfdae8':'#566478';ctx.stroke()}
const ls=sectors(displayPrevious.reverse,g.mode).reverse(), rs=sectors(displayPrevious.drive,g.mode), vals=[...ls,0,...rs];
for(let i=0;i<9;i++){let a=(i-4)*22,p=point(a,labelR);ctx.font='800 '+labelSize+'px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=i===4?'#f4f6fa':i<4?colors.reverse:colors.drive;const label=i===4?'0':mult(vals[i]);if(mobile)ctx.fillText(label,...p);else ctx.fillText(label,...p,labelR*.34)}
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
