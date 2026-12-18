const assert=require('node:assert/strict');
let created=0, played=0, lastMaster=null, stored={};
global.localStorage={getItem:k=>stored[k]??null,setItem:(k,v)=>{stored[k]=v}};
const param=()=>({value:0,setValueAtTime(v){this.value=v},exponentialRampToValueAtTime(v){this.value=v}});
class Audio{
 constructor(){created++;this.state='suspended';this.currentTime=0;this.destination={};}
 async resume(){this.state='running'}
 createGain(){const n={gain:param(),connect(){},disconnect(){}};if(!lastMaster)lastMaster=n;return n}
 createOscillator(){return{frequency:param(),connect(){},disconnect(){},start(){played++},stop(){}}}
}
global.window={AudioContext:Audio};require('../src/sound.js');
(async()=>{
 const snd=global.DriveSound;
 assert.equal(snd.getEnabled(),false);assert.equal(await snd.play('bet'),false);assert.equal(created,0);
 snd.setEnabled(true);await snd.play('cash');assert.equal(snd.getEnabled(),true);assert.equal(created,1);assert.equal(stored['drive.sound.enabled'],'true');assert.ok(played>=3);
 snd.setEnabled(false);assert.equal(lastMaster.gain.value,0);let count=played;assert.equal(await snd.play('crash'),false);assert.equal(played,count);
 assert.equal(stored['drive.sound.enabled'],'false');
 console.log('PASS: sound toggle, preference persistence, Web Audio initialization, cues and mute');
})()
