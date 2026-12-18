const assert=require('node:assert/strict');
const {Game,sectors,resultFor,verify,MODES,slots}=require('../src/engine.js');
(async()=>{
for(const [mode,m] of Object.entries(MODES)){
 const weight=m.weights.reduce((a,b)=>a+b), pool=slots(mode);
 assert.equal(pool.length,2*weight+m.zero);assert.equal(pool.filter(x=>x===4).length,m.zero);
 for(let p=97;p<100000;p+=113){const s=sectors(p,mode);assert.equal(s.reduce((sum,x,i)=>sum+x*m.weights[i],0),(weight+m.zero)*p);assert.ok(s.every(x=>x>p));}
 const first=sectors(97,mode);console.log(mode,'crash',m.zero/pool.length,'first multipliers',first.map(n=>n/100));
 const g=new Game();await g.prepare();assert.equal(g.selectMode(mode),true);
 assert.equal(g.place('reverse',10,null),true);assert.equal(g.phase,'countdown');
 assert.equal(g.start(),false);assert.equal(g.selectMode(mode==='hard'?'easy':'hard'),false);
 assert.equal(g.place('drive',20,1.01),false);assert.equal(g.balance,97000);
 assert.throws(()=>g.place('reverse',10,null));g.betDeadline=Date.now()-1;
 assert.equal(g.start(),true);assert.equal(g.cash('reverse'),false);
 const r=resultFor(8,g.previous,mode);g.land(r);assert.equal(g.cash('reverse'),false);assert.equal(g.bets.drive.state,'cashed');assert.equal(g.bets.drive.payout,20*r.multiplier);assert.equal(g.cash('drive'),false);g.resume();g.land(resultFor(4,g.previous,mode));assert.equal(g.bets.reverse.state,'lost');assert.equal(g.bets.drive.state,'cashed');
 await g.prepare();assert.equal(g.mode,mode);g.place('reverse',10,null);g.betDeadline=Date.now()-1;assert.throws(()=>g.place('drive',10,null));g.start();
 while(g.phase==='moving'){g.land(await g.next());if(g.phase==='window')g.resume();}
 assert.equal(await verify(g.history[0]),true);const altered=structuredClone(g.history[0]);altered.records[0].index=(altered.records[0].index+1)%9;assert.equal(await verify(altered),false);
}
console.log('PASS: 3 modes, exact weighted multiplier expectation, first-bet auto countdown, second-bet window, difficulty lock, direction gating, auto cash-out, crash, replay and tamper tests');
})();
