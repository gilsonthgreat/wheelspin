import * as THREE from "three";
import {RoomEnvironment} from "./vendor/RoomEnvironment.js";

// wheel radius is 1; the wheel faces +z
const HUB=.3,RIM=1.035,CONTACT=.018,rad=Math.PI/180;
const LOOK={
  species:{rim:["#39434f",.9,.38],peg:["#d5dbe1",1,.25],hub:["#58636f",.9,.42],arm:"#e9edf1",fin:"#0a1016"},
  androids:{rim:["#4a2f1f",0,.55],peg:["#c39a55",1,.3],hub:["#3a271b",0,.6],arm:"#efe4cb",fin:"#2a1d14"}
};
// same breakpoints as the stylesheet
const wide=()=>!matchMedia("(max-width:640px),(max-width:1000px) and (min-height:601px)").matches,short=()=>innerHeight<=600;

export function createScene(canvas,calm){
  const gl=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
  gl.setPixelRatio(Math.min(devicePixelRatio,2));
  gl.shadowMap.enabled=true;gl.toneMapping=THREE.NeutralToneMapping;
  const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(28,1,.1,30);
  const pm=new THREE.PMREMGenerator(gl);scene.environment=pm.fromScene(new RoomEnvironment(),.04).texture;scene.environmentIntensity=.45;
  const sun=new THREE.DirectionalLight("#fff4e6",2.3);sun.position.set(-1.6,2.4,3.2);sun.castShadow=true;
  sun.shadow.mapSize.setScalar(wide()?2048:1024);sun.shadow.radius=3;sun.shadow.bias=-.0004;sun.shadow.normalBias=.003;
  Object.assign(sun.shadow.camera,{left:-1.5,right:1.5,top:1.5,bottom:-1.5,near:1,far:8});scene.add(sun);
  const mat=([color,metalness,roughness])=>new THREE.MeshStandardMaterial({color,metalness,roughness});
  const add=(to,geo,m,cast=true)=>{const o=new THREE.Mesh(geo,m);o.castShadow=cast;o.receiveShadow=true;to.add(o);return o};

  // wall patch that catches only the wheel's shadow, so the pointer's never runs behind the text
  const wall=new THREE.Mesh(new THREE.CircleGeometry(1.125,96),new THREE.ShadowMaterial({opacity:.28}));wall.position.set(.1,-.15,-.24);wall.receiveShadow=true;scene.add(wall);

  const face=document.createElement("canvas");face.width=face.height=Math.min(gl.capabilities.maxTextureSize,wide()?4096:2560);
  const tex=new THREE.CanvasTexture(face);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=gl.capabilities.getMaxAnisotropy();
  const lacquer=()=>new THREE.MeshPhysicalMaterial({map:tex,roughness:.62,clearcoat:.35,clearcoatRoughness:.3});

  const wheel=new THREE.Group();scene.add(wheel);
  const faceMat=lacquer();add(wheel,new THREE.CircleGeometry(1,256),faceMat,false);
  const profile=[[.9,-.12],[1.055,-.12],[1.068,-.112],[1.07,-.1],[1.07,.018],[1.066,.03],[1.055,.035],[1.014,.035],[1.004,.031],[1,.02],[1,-.01]].map(p=>new THREE.Vector2(...p));
  const rimMat=mat(LOOK.species.rim),rim=add(wheel,new THREE.LatheGeometry(profile,256),rimMat);rim.rotation.x=Math.PI/2;

  // pegs and thin fins, one per slice edge
  const pegMat=mat(LOOK.species.peg),finMat=mat(["#000",.2,.6]);
  const pegGeo=new THREE.CapsuleGeometry(.0085,.04,4,12).rotateX(Math.PI/2),finGeo=new THREE.BoxGeometry(1-HUB,.0032,.014);
  let pegs,fins,wedge,step,n=0;

  const hub=new THREE.Group();scene.add(hub);
  const capMat=mat(LOOK.species.hub);

  // pointer: a stiff flapper on a pivot, bent by the pegs
  const arm=new THREE.Group(),armMat=new THREE.MeshPhysicalMaterial({roughness:.4,clearcoat:.5});
  arm.position.set(1.145,0,.058);scene.add(arm);
  const tip=new THREE.Shape();tip.moveTo(-.172,0);tip.lineTo(-.02,.026);tip.absarc(0,0,.03,Math.PI*.62,-Math.PI*.62,true);tip.lineTo(-.02,-.026);tip.closePath();
  add(arm,new THREE.ExtrudeGeometry(tip,{depth:.012,bevelSize:.003,bevelThickness:.003,bevelSegments:2,curveSegments:24}),armMat);
  const screw=add(arm,new THREE.CylinderGeometry(.013,.013,.034,24).rotateX(Math.PI/2),pegMat);screw.position.z=.008;
  const post=add(scene,new THREE.CylinderGeometry(.021,.026,.29,32).rotateX(Math.PI/2),rimMat);post.position.set(1.145,0,-.095);

  function paint(items,font){
    const S=face.width,R=S/2,a=2*Math.PI/items.length,g=face.getContext("2d");
    g.setTransform(1,0,0,1,R,R);g.textAlign="right";g.textBaseline="middle";
    items.forEach((x,i)=>{
      g.beginPath();g.moveTo(0,0);g.arc(0,0,R,i*a-.002,(i+1)*a+.002);g.fillStyle=x.fill;g.fill();
      g.save();g.rotate((i+.5)*a);g.fillStyle=x.ink;g.font=`600 ${R*.0295}px ${font}`;g.fillText(x.name,R*.93,0);g.restore()});
    tex.needsUpdate=true;
  }
  // the android's pixel sprite as solid blocks
  function robot(svg){
    const t=document.createElement("template"),g=document.createElement("canvas").getContext("2d"),bot=new THREE.Group(),u=.0205;t.innerHTML=svg;
    [...t.content.querySelectorAll("rect:not(.ec)")].forEach((r,i)=>{
      const [x,y,w,h]=["x","y","width","height"].map(k=>+r.getAttribute(k));g.fillStyle=r.getAttribute("fill");
      const d=.03+i*.0007,b=add(bot,new THREE.BoxGeometry(w*u,h*u,d),mat([g.fillStyle,0,.6]));
      b.position.set((x+w/2-8)*u,(10-y-h/2)*u,d/2)});
    return bot;
  }
  function clear(group){group.traverse(o=>{if(o.isMesh){o.geometry.dispose();if(o.material!==capMat&&o.material!==pegMat)o.material.dispose()}});group.clear()}

  function setWheel(mode,items,font,svg){
    const L=LOOK[mode];n=items.length;step=2*Math.PI/n;
    for(const [m,[c,me,ro]] of [[rimMat,L.rim],[pegMat,L.peg],[capMat,L.hub]]){m.color.set(c);m.metalness=me;m.roughness=ro}
    armMat.color.set(L.arm);finMat.color.set(L.fin);
    for(const o of [pegs,fins])if(o){wheel.remove(o);o.dispose()}
    pegs=new THREE.InstancedMesh(pegGeo,pegMat,n);fins=new THREE.InstancedMesh(finGeo,finMat,n);
    const d=new THREE.Object3D();
    for(let i=0;i<n;i++){const a=-i*step;d.rotation.z=a;
      d.position.set(Math.cos(a)*RIM,Math.sin(a)*RIM,.054);d.updateMatrix();pegs.setMatrixAt(i,d.matrix);
      const r=(1+HUB)/2;d.position.set(Math.cos(a)*r,Math.sin(a)*r,.004);d.updateMatrix();fins.setMatrixAt(i,d.matrix)}
    pegs.castShadow=fins.castShadow=pegs.receiveShadow=true;wheel.add(pegs,fins);
    clear(hub);
    if(mode==="androids"){
      const s=new THREE.Shape();for(let i=0;i<6;i++){const a=Math.PI/6+i*Math.PI/3;s[i?"lineTo":"moveTo"](Math.cos(a)*(HUB+.03),Math.sin(a)*(HUB+.03))}s.closePath();
      add(hub,new THREE.ExtrudeGeometry(s,{depth:.06,bevelSize:.012,bevelThickness:.012,bevelSegments:3}),capMat);
      const b=robot(svg);b.position.z=.07;hub.add(b);
    }else{
      const p=[[HUB+.015,0],[HUB+.015,.05],[HUB+.005,.062],[HUB-.03,.062],[HUB-.036,.056],[HUB-.04,.04],[.13,.04],[.126,.044],[.122,.075],[.112,.086],[0,.092]].map(q=>new THREE.Vector2(...q));
      add(hub,new THREE.LatheGeometry(p,160).rotateX(Math.PI/2),capMat);
      for(let i=0;i<6;i++){const b=add(hub,new THREE.CylinderGeometry(.014,.014,.02,6).rotateX(Math.PI/2),pegMat),a=i*Math.PI/3;b.position.set(Math.cos(a)*.2,Math.sin(a)*.2,.048)}
    }
    paint(items,font);dirty=true;
  }

  // the winning slice as its own solid piece, hidden inside the wheel until it rises
  function setWinner(i,colour){
    if(wedge){wheel.remove(wedge);wedge.geometry.dispose();wedge.material.forEach(m=>m.dispose());wedge=null}
    lift=liftV=0;
    if(i!=null){
      const gap=.0025,a0=-(i+1)*step,a1=-i*step,r0=HUB+.02,s=new THREE.Shape();
      s.absarc(0,0,.997,a0+gap,a1-gap,false);s.absarc(0,0,r0,a1-gap/r0,a0+gap/r0,true);
      const geo=new THREE.ExtrudeGeometry(s,{depth:.05,bevelEnabled:false,curveSegments:8}),uv=geo.attributes.uv;
      for(let k=0;k<uv.count;k++)uv.setXY(k,uv.getX(k)*.5+.5,uv.getY(k)*.5+.5);
      const g=document.createElement("canvas").getContext("2d");g.fillStyle=colour;
      wedge=new THREE.Mesh(geo,[lacquer(),mat([g.fillStyle,.1,.5])]);wedge.castShadow=wedge.receiveShadow=true;wedge.position.z=-.051;wheel.add(wedge);
      if(calm())lift=1;
    }
    dirty=true;
  }

  let W=0,H=0,dist=5,dirty=true,lift=0,liftV=0,dim=0,bend=0,bendV=0,zoom=0,yaw=0,pitch=0,lastRot=null,slow=0,frames=0;
  const target=new THREE.Vector3(.86,0,0),v=new THREE.Vector3();
  function aim(z,y,p){
    const d=dist*(1-z),Y=.36+y,P=.05+p;
    cam.position.set(target.x+d*Math.sin(Y)*Math.cos(P),d*Math.sin(P),d*Math.cos(Y)*Math.cos(P));cam.lookAt(target);
  }
  function resize(){
    W=canvas.clientWidth;H=canvas.clientHeight;gl.setSize(W,H,false);
    const R=wide()&&!short()?Math.max(600,H*.7):440,x=wide()?innerWidth*(short()?.46:.52):W-74; // wheel radius and rim position in css px
    cam.aspect=W/H;cam.clearViewOffset();dist=H/R/(2*Math.tan(14*rad));aim(0,0,0);cam.updateMatrixWorld();cam.updateProjectionMatrix();
    v.set(1,0,0).project(cam);
    cam.setViewOffset(W,H,(v.x+1)/2*W-x,(1-v.y)/2*H-H/2,W,H);dirty=true;
  }
  new ResizeObserver(resize).observe(canvas);resize();

  // speed in deg/s; mouse is -.5 to .5
  function render(rot,speed,mouse,dt){
    const still=calm(),ease=k=>1-Math.exp(-k*dt);
    if(rot!==lastRot){wheel.rotation.z=-rot*rad;lastRot=rot;dirty=true}
    // flapper: pushed down by the next peg, springs back once it slips past
    const gap=(((-rot*rad/step)%1+1)%1)*step*RIM,push=gap<CONTACT?(CONTACT-gap)/.11:0,flutter=Math.min(Math.abs(speed)/900,1)*.09;
    for(let i=0;i<4;i++){const h=dt/4;bendV+=((flutter-bend)*9000-bendV*38)*h;bend+=bendV*h;if(bend<push){bend=push;bendV=0}}
    if(Math.abs(bend)+Math.abs(bendV)*.01>1e-4)dirty=true;else bend=bendV=0;
    arm.rotation.z=bend;
    // winner lift is a light spring, everything else fades back
    if(wedge){for(let i=0;i<4;i++){const h=dt/4;liftV+=((1-lift)*150-liftV*13)*h;lift+=liftV*h}
      if(Math.abs(1-lift)+Math.abs(liftV)>1e-3)dirty=true;wedge.position.z=-.051+lift*.052}
    const ease2=(a,b,k)=>{const c=still?b:a+(b-a)*ease(k);if(Math.abs(c-b)>1e-4)dirty=true;return c};
    dim=ease2(dim,wedge?1:0,5);faceMat.color.setScalar(1-dim*.6);
    // camera: back off at speed, lean in as the wheel slows and lands
    zoom=ease2(zoom,still?0:wedge?.13:speed?.1-Math.min(Math.abs(speed)/700,1)*.15:0,1.8);
    yaw=ease2(yaw,still?0:mouse.x*.12-zoom*.5,3);pitch=ease2(pitch,still?0:-mouse.y*.1,3);
    if(!dirty)return;dirty=false;
    aim(zoom,yaw,pitch);gl.render(scene,cam);
    // slow machine: drop to 1x pixels once
    if(speed&&!document.hidden&&++frames>20){slow+=dt>.03?1:-1;if(slow>30&&gl.getPixelRatio()>1){gl.setPixelRatio(1);resize()}if(slow<0)slow=0}
  }
  return{setWheel,setWinner,render,redraw:(items,font)=>{paint(items,font);dirty=true},degPerPx:()=>1/(H/(2*Math.tan(14*rad)*dist))/rad};
}
