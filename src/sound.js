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
