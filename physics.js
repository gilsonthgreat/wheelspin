// Angles in degrees. Rotation grows clockwise, the pointer sits at 3 o'clock,
// and slice i covers [i, i+1) * step clockwise from there.
const mod=(a,n)=>(a%n+n)%n;
const DRAG=.4,FRICTION=14,PUSH=.4; // air drag 1/s, bearing friction deg/s², seconds of hand push

export const at=(rot,n)=>Math.floor(mod(-rot,360)/(360/n));
// jit stays inside ±.2 so the wheel never rests with a peg touching the pointer
export const landing=(rot,i,n,jit)=>rot+360*4+mod(-(i+.5+jit)*360/n-rot,360);

const coast=v=>v/DRAG-FRICTION/DRAG**2*Math.log(1+DRAG*v/FRICTION);
// The winner is drawn first; this finds the launch speed whose natural slowdown covers exactly that distance.
export function launch(dist,v0=0){
  let lo=0,hi=5000;
  for(let i=0;i<60;i++){const v=(lo+hi)/2;(v0+v)/2*PUSH+coast(v)<dist?lo=v:hi=v}
  const v=(lo+hi)/2,T=PUSH+Math.log(1+DRAG*v/FRICTION)/DRAG;
  return{T,travel(t){
    if(t>=T)return dist;
    if(t<PUSH)return v0*t+(v-v0)*t*t/(2*PUSH);
    const s=t-PUSH;
    return(v0+v)/2*PUSH+(v+FRICTION/DRAG)/DRAG*(1-Math.exp(-DRAG*s))-FRICTION/DRAG*s;
  }};
}
