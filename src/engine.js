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
