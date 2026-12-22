import {at,landing,launch} from "./physics.js";
import {createScene} from "./scene.js";
import * as sound from "./sound.js";

const $=s=>document.querySelector(s),esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const SITE="https://gilsonthgreat.github.io/";
// tier: [key colour, slice fill, label, bell strikes]
const TIER={Uncommon:["#7fae93","#20352f","#c4dccd",1],Rare:["#5f92c9","#2b5480","#eaf2fa",1],Epic:["#a184c9","#64488c","#f5f0fb",2],Legendary:["#d9a94e","#d3a045","#241803",3]};

const species=(window.PARTS||[]).flatMap(d=>d[3].map(s=>({name:s[0],desc:s[2],div:d[0],ref:s[1],group:(window.RARITY||{})[s[0]]})))
  .filter(x=>TIER[x.group]).map(x=>{const [key,fill,ink,bells]=TIER[x.group];return{...x,key,fill,ink,bells}});
const androids=DIRECTORY.flatMap(([div,ms],ci)=>ms.map(([code,name,desc,status="active"],i)=>({name,desc,div,ci,code,status,group:div.split(" & ")[0],bells:1,key:`hsl(${HUES[ci]}, 32%, 60%)`,fill:`hsl(${HUES[ci]}, 30%, ${i%2?58:65}%)`,ink:"#241810"})));
const photo=x=>{const r=(window.REFS||{})[x.ref],u=r&&(r.m||r.t);return u?u.replace(/\?.*$/,""):""};

// start in the middle of a slice, clear of the pegs
const rest=n=>n?-180/n:0;
const WHEELS={
  species:{items:species,rot:rest(species.length),win:null,font:'"Segoe UI",system-ui,sans-serif',title:"Species",
    intro:species.length?`${species.length} species, Uncommon and above. Equal odds.`:"The species list did not load. Refresh to try again.",
    show:x=>`${photo(x)?`<img class="pic" src="${esc(photo(x))}" alt="${esc(x.ref)}" referrerpolicy="no-referrer" onerror="this.remove()">`:""}
<h1>${esc(x.name)}</h1><p class="dim"><span style="color:${x.key}">${x.group}</span>, ${esc(x.div)}</p><p>${esc(x.desc)}</p><p><a href="${SITE}ara-flare-species/#species=${encodeURIComponent(x.name)}" target="_blank" rel="noopener">Full entry</a></p>`},
  androids:{items:androids,rot:rest(androids.length),win:null,font:'"Courier New",monospace',title:"Androids",
    intro:`${androids.length} models from ${DIRECTORY.length} divisions. Equal odds.`,
    show:x=>`<div class="pic">${sprite(x.ci,x.code)}</div><h1>${esc(x.name)}</h1><p class="dim">${x.code}, ${esc(x.div)}${x.status==="prototype"?", prototype":""}</p><p>${esc(x.desc)}</p><p><a href="${SITE}onrith-androids/" target="_blank" rel="noopener">Android registry</a></p>`}
};

const cv=$("#cv"),go=$("#go"),out=$("#out"),snd=$("#snd"),tabs=[...document.querySelectorAll("[data-m]")];
const quiet=matchMedia("(prefers-reduced-motion:reduce)"),calm=()=>quiet.matches;
let scene=null;
try{scene=createScene(cv,calm)}catch(e){console.warn("3D is unavailable, spinning without it",e);document.body.classList.add("flat")}

let mode,w,job=null,drag=null,peg=0,speed=0;
const mouse={x:0,y:0},pegAt=()=>Math.floor(-w.rot*w.items.length/360);

function paint(){
  out.innerHTML=w.win?`<div class="in">${w.show(w.win)}</div>`:`<h1>${w.title}</h1><p>${w.intro}</p>`;
  go.textContent=w.win?"Spin again":"Spin";go.disabled=!w.items.length;
}
function swap(m){
  mode=m;w=WHEELS[m];document.body.classList.toggle("androids",m==="androids");
  tabs.forEach(b=>b.setAttribute("aria-pressed",b.dataset.m===m));
  const seen=new Map();w.items.forEach(x=>{const s=seen.get(x.group)||{c:x.key,n:0};s.n++;seen.set(x.group,s)});
  const order=m==="species"?Object.keys(TIER).filter(t=>seen.has(t)):[...seen.keys()];
  $("#key").innerHTML=order.map(t=>`<li><i style="background:${seen.get(t).c}"></i>${esc(t)} ${seen.get(t).n}</li>`).join("");
  if(w.items.length)scene?.setWheel(m,w.items,w.font,sprite(9,"AL-10"));
  scene?.setWinner(w.win?w.items.indexOf(w.win):null,w.win?.key);
  peg=pegAt();paint();history.replaceState(null,"","#"+m);
}
function spin(v0=0){
  const n=w.items.length;if(job||!n)return;
  const to=landing(w.rot,Math.floor(Math.random()*n),n,Math.random()*.4-.2),win=w.items[at(to,n)];
  if(win.ref&&photo(win)){const im=new Image();im.referrerPolicy="no-referrer";im.src=photo(win)}
  scene?.setWinner(null);
  job={from:w.rot,to,win,start:performance.now(),...launch(to-w.rot,v0)};if(calm())job.T=0;
  go.disabled=true;go.textContent="Spinning";tabs.forEach(b=>b.disabled=true);
  sound.play("start",.7);
}
function finish(){
  const {to,win}=job;job=null;w.rot=to%360;w.win=win;peg=pegAt();
  scene?.setWinner(w.items.indexOf(win),win.key);
  sound.play("stop",.8);for(let i=0;i<win.bells;i++)sound.play("win",.55,.84*[1,1.122,1.26][i],.16+i*.17);
  tabs.forEach(b=>b.disabled=false);paint();
}

let last=performance.now();
function frame(now){
  requestAnimationFrame(frame);
  const dt=Math.min(Math.max((now-last)/1000,.001),.05),before=w.rot;last=now;
  if(job){const t=Math.max(0,(now-job.start)/1000);w.rot=t>=job.T?job.to:job.from+job.travel(t)}
  else if(drag)w.rot=drag.rot;
  else if(w.home!=null){w.rot+=(w.home-w.rot)*(1-Math.exp(-9*dt));if(Math.abs(w.home-w.rot)<.01){w.rot=w.home;w.home=null}}
  speed=(w.rot-before)/dt;
  // one tick per peg, spread across the frame when several pass at once
  const p=pegAt(),hits=Math.min(Math.abs(p-peg),3);peg=p;
  for(let i=0;i<hits;i++)sound.tick(speed,i*dt/hits);
  if(job&&w.rot===job.to)finish();
  scene?.render(w.rot,job||drag?speed:0,mouse,dt);
}

// drag the wheel down to throw it; a small nudge settles back
cv.addEventListener("pointerdown",e=>{if(job||!scene||e.button)return;sound.unlock();cv.setPointerCapture(e.pointerId);
  w.home??=w.rot;drag={id:e.pointerId,y:e.clientY,y0:e.clientY,rot:w.rot,t:e.timeStamp,v:0}});
cv.addEventListener("pointermove",e=>{if(!drag||e.pointerId!==drag.id)return;
  const d=(e.clientY-drag.y)*scene.degPerPx(),dt=Math.max(e.timeStamp-drag.t,1)/1000;
  drag.v+=(d/dt-drag.v)*.4;drag.rot+=d;drag.y=e.clientY;drag.t=e.timeStamp});
const drop=e=>{if(!drag||e.pointerId!==drag.id)return;
  const {v,y,y0,t}=drag;drag=null;
  if(e.type==="pointerup"&&v>25&&y-y0>30&&e.timeStamp-t<120){w.home=null;spin(Math.min(v,500))}};
cv.addEventListener("pointerup",drop);cv.addEventListener("pointercancel",drop);
addEventListener("pointermove",e=>{if(e.pointerType==="mouse"){mouse.x=e.clientX/innerWidth-.5;mouse.y=e.clientY/innerHeight-.5}});

const label=()=>{snd.textContent=sound.isOn()?"Sound on":"Sound off";snd.setAttribute("aria-pressed",sound.isOn())};
snd.onclick=()=>{sound.unlock();sound.toggle();label();sound.tick(0)};label();
go.onclick=()=>{sound.unlock();if(w.home!=null){w.rot=w.home;w.home=null;peg=pegAt()}spin()};
tabs.forEach(b=>b.onclick=()=>{if(b.dataset.m===mode)return;sound.unlock();if(w.home!=null){w.rot=w.home;w.home=null}swap(b.dataset.m);sound.tick(0)});
swap(location.hash==="#androids"?"androids":"species");
requestAnimationFrame(frame);
