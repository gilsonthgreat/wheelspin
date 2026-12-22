// node test.mjs
import assert from "node:assert";
import {at,landing,launch} from "./physics.js";
for(const n of [98,80])for(let i=0;i<n;i++)for(const j of [-.2,0,.2]){
  const from=i*37.3,to=landing(from,i,n,j),s=launch(to-from,i%3*200);
  assert.equal(at(to,n),i);
  assert(Math.abs(s.travel(s.T-1e-6)-(to-from))<1e-3,"stops short or long");
  let p=0;for(let t=0;t<=s.T;t+=.01){const d=s.travel(t);assert(d>=p-1e-9,"runs backwards");p=d}
  assert(s.T>6&&s.T<11,"odd duration "+s.T);
}
const c=Array(98).fill(0);for(let k=0;k<98e3;k++)c[at(landing(k,Math.floor(Math.random()*98),98,Math.random()*.4-.2),98)]++;
const chi=c.reduce((s,x)=>s+(x-1000)**2/1000,0);
assert(chi<160,"uneven odds "+chi);
console.log("ok, chi² "+chi.toFixed(0)+" (97 expected)");
