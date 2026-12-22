// Short clips cut from real CC0 recordings: plank and door latch (ticks), staff swing (start), plank (stop), register bell (win).
const NAMES=["tick1","tick2","tick3","start","stop","win"],buf={};
let ac,on=true;
try{on=localStorage.getItem("wheel-sound")!=="0"}catch{}
const files=NAMES.map(n=>fetch(`sounds/${n}.wav`).then(r=>r.ok?r.arrayBuffer():null).catch(()=>null));

export const isOn=()=>on;
export function toggle(){on=!on;try{localStorage.setItem("wheel-sound",on?"1":"0")}catch{}return on}
// browsers only allow audio after a click or key press, so this runs from one
export function unlock(){
  if(!ac){ac=new AudioContext({latencyHint:"interactive"});NAMES.forEach(async(n,i)=>{const b=await files[i];if(b)buf[n]=await ac.decodeAudioData(b)})}
  if(ac.state==="suspended")ac.resume();
}
export function play(name,vol=1,rate=1,delay=0){
  if(!on||!ac||!buf[name])return;
  const s=ac.createBufferSource(),g=ac.createGain();s.buffer=buf[name];s.playbackRate.value=rate;g.gain.value=vol;
  s.connect(g).connect(ac.destination);s.start(ac.currentTime+delay);
}
export function tick(speed,delay=0){
  const fast=Math.min(Math.abs(speed)/500,1);
  play("tick"+(1+Math.floor(Math.random()*3)),(.6-.42*fast)*(.88+Math.random()*.24),.96+Math.random()*.08+fast*.08,delay);
}
