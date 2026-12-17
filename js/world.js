'use strict';
/* ZAYA World v2 — one connected Sydney, his 7 event locations only.
   Built from full-view references in workspace/zaya-sydney/refs/full.
   Crowd/lighting techniques rebuilt in own code (beat dance, beams). */
const V=2, $=id=>document.getElementById(id);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
let PR=Math.min(devicePixelRatio||1,1.75);renderer.setPixelRatio(PR);
renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;$('c').appendChild(renderer.domElement);
const scene=new THREE.Scene();scene.background=new THREE.Color(0x060a12);scene.fog=new THREE.Fog(0x060a12,180,760);
const camera=new THREE.PerspectiveCamera(58,innerWidth/innerHeight,.1,1600);
const hemi=new THREE.HemisphereLight(0xbfe3ff,0x2a3a2e,.25);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xffffff,.15);sun.position.set(180,260,120);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-160;sun.shadow.camera.right=160;sun.shadow.camera.top=160;sun.shadow.camera.bottom=-160;sun.shadow.camera.far=700;scene.add(sun);scene.add(sun.target);
const M=(c,r=.85,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});
const E=(c,i=1)=>new THREE.MeshStandardMaterial({color:0x111111,emissive:c,emissiveIntensity:i,roughness:.5});
const boxGeo=new THREE.BoxGeometry(1,1,1),cylGeo=new THREE.CylinderGeometry(.5,.5,1,10),sphGeo=new THREE.SphereGeometry(.5,12,10);
const colliders=[],nightMats=[],dayNight={t:1,target:1,auto:false}; // t:0 day 1 night
function box(parent,x,y,z,w,h,d,mat,ry=0,shadow=true){const o=new THREE.Mesh(boxGeo,mat);o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.y=ry;o.castShadow=shadow;o.receiveShadow=true;parent.add(o);return o}
function cyl(parent,x,y,z,r,h,mat,seg=10){const o=new THREE.Mesh(seg===10?cylGeo:new THREE.CylinderGeometry(.5,.5,1,seg),mat);o.position.set(x,y,z);o.scale.set(r*2,h,r*2);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
function sph(parent,x,y,z,r,mat){const o=new THREE.Mesh(sphGeo,mat);o.position.set(x,y,z);o.scale.setScalar(r*2);o.castShadow=true;parent.add(o);return o}
function collide(x,z,w,d){colliders.push({x1:x-w/2,x2:x+w/2,z1:z-d/2,z2:z+d/2})}
function canvasTex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
function sign(parent,text,x,y,z,w,h,fg='#fff',bg='#0a0f0c',ry=0,glow=0xff7a1a){
 const tex=canvasTex(1024,256,(g)=>{g.fillStyle=bg;g.fillRect(0,0,1024,256);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';
  let fs=150;g.font=`900 ${fs}px Arial`;while(g.measureText(text).width>940&&fs>30){fs-=8;g.font=`900 ${fs}px Arial`}
  g.shadowColor='#'+new THREE.Color(glow).getHexString();g.shadowBlur=26;g.fillText(text,512,132)});
 const mat=new THREE.MeshStandardMaterial({map:tex,emissive:0xffffff,emissiveMap:tex,emissiveIntensity:.15,roughness:.6});
 nightMats.push({mat,day:.12,night:1.15});
 const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);o.position.set(x,y,z);o.rotation.y=ry;parent.add(o);return o}
function windowsTex(base,win,cols,rows,lit=.35){return canvasTex(512,512,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);
 for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){g.fillStyle=Math.random()<lit?'#ffd9a0':win;g.fillRect(18+i*(w-36)/cols,18+j*(h-36)/rows,(w-36)/cols-14,(h-36)/rows-16)}})}
/* ---------- people (instanced, beat dance) ---------- */
const people=[];const SKIN=[0xf2c9a4,0xd9a066,0x8d5524,0xffdbac,0xc68642],CLOTH=[0x111111,0xffffff,0x0d7a43,0xff7a1a,0x243b6b,0x7a1030,0xd8cfc0,0x222831];
function person(x,z,ry=0,opt={}){people.push({x,z,y:opt.y||0,ry,ph:Math.random()*6.28,dance:opt.dance?1:0,seat:opt.seat?1:0,
 skin:SKIN[(Math.random()*SKIN.length)|0],cloth:opt.cloth??CLOTH[(Math.random()*CLOTH.length)|0],hair:[0x1a120b,0x3a2410,0x111111,0x6b4a2a,0xd9c08a][(Math.random()*5)|0]})}
function queue(x,z,n,dx,dz){for(let i=0;i<n;i++)person(x+dx*i+(Math.random()-.5)*.5,z+dz*i+(Math.random()-.5)*.5,Math.atan2(-dx,-dz))}
function crowd(cx,cz,w,d,n,y=0){for(let i=0;i<n;i++)person(cx+(Math.random()-.5)*w,cz+(Math.random()-.5)*d,Math.random()*6.28,{dance:1,y})}
let pBody,pHead,pHair,pArmL,pArmR,pLegL,pLegR;
function buildPeople(){const n=people.length;
 const mk=(geo)=>{const m=new THREE.InstancedMesh(geo,new THREE.MeshStandardMaterial({roughness:.8}),n);m.castShadow=true;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(m);return m};
 pBody=mk(new THREE.CapsuleGeometry(.21,.62,3,8));pHead=mk(sphGeo);pHair=mk(sphGeo);
 pArmL=mk(new THREE.CapsuleGeometry(.07,.5,2,6));pArmR=mk(new THREE.CapsuleGeometry(.07,.5,2,6));
 pLegL=mk(new THREE.CapsuleGeometry(.09,.55,2,6));pLegR=mk(new THREE.CapsuleGeometry(.09,.55,2,6));
 const c=new THREE.Color();people.forEach((p,i)=>{pBody.setColorAt(i,c.set(p.cloth));pHead.setColorAt(i,c.set(p.skin));
  pHair.setColorAt(i,c.set(p.hair));pArmL.setColorAt(i,c.set(p.cloth));pArmR.setColorAt(i,c.set(p.cloth));
  pLegL.setColorAt(i,c.set(0x1c1f26));pLegR.setColorAt(i,c.set(0x1c1f26))})}
const _m=new THREE.Matrix4(),_q=new THREE.Quaternion(),_e=new THREE.Euler(),_v=new THREE.Vector3(),_s=new THREE.Vector3(1,1,1);
function setInst(mesh,i,x,y,z,rx,ry,rz,s=1){_e.set(rx,ry,rz);_q.setFromEuler(_e);_v.set(x,y,z);_s.setScalar(s);_m.compose(_v,_q,_s);mesh.setMatrixAt(i,_m)}
function updatePeople(t,px,pz){const beat=Math.pow(Math.max(0,Math.sin(t*7.2)),2); // ~137bpm bounce
 for(let i=0;i<people.length;i++){const p=people[i];const dx=p.x-px,dz=p.z-pz;if(dx*dx+dz*dz>16000)continue;
  const b=p.dance?beat*.14*(0.6+0.4*Math.sin(p.ph)):Math.sin(t*1.6+p.ph)*.015;
  const sway=p.dance?Math.sin(t*3.6+p.ph)*.14:0,base=p.y+(p.seat?.45:0);
  const sy=p.seat?.78:1;
  setInst(pBody,i,p.x,base+1.02*sy+b,p.z,sway*.4,p.ry,sway,sy);
  setInst(pHead,i,p.x,base+1.62*sy+b,p.z,0,p.ry,sway,.34);
  setInst(pHair,i,p.x-Math.sin(p.ry)*.03,base+1.68*sy+b,p.z,0,p.ry,sway,.36);
  const armUp=p.dance?(-2.4+Math.sin(t*7.2+p.ph)*.7):.15;
  const ax=Math.cos(p.ry)*.3,az=-Math.sin(p.ry)*.3;
  setInst(pArmL,i,p.x+ax,base+1.18*sy+b,p.z+az,armUp,p.ry,.25);
  setInst(pArmR,i,p.x-ax,base+1.18*sy+b,p.z-az,p.dance?armUp+.5:.15,p.ry,-.25);
  setInst(pLegL,i,p.x+ax*.45,base+.42*sy,p.z+az*.45,p.seat?-1.4:0,p.ry,0);
  setInst(pLegR,i,p.x-ax*.45,base+.42*sy,p.z-az*.45,p.seat?-1.4:0,p.ry,0)}
 [pBody,pHead,pHair,pArmL,pArmR,pLegL,pLegR].forEach(m=>m.instanceMatrix.needsUpdate=true)}
/* ---------- ground, harbour, roads ---------- */
const grass=M(0x4a7a45,1),sand=M(0xd9c49a,1),waterMat=new THREE.MeshStandardMaterial({color:0x0e4d6e,roughness:.25,metalness:.1,transparent:true,opacity:.94});
function ground(x,z,w,d,mat,y=0){const o=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mat);o.rotation.x=-Math.PI/2;o.position.set(x,y,z);o.receiveShadow=true;scene.add(o);return o}
ground(0,60,1100,560,grass,-.02);ground(0,-330,1100,340,grass,-.02);
ground(120,-125,900,150,waterMat,.02); // harbour
ground(-430,-125,260,150,grass,-.01);
const roadMat=M(0x2b2e33,1),pathMat=M(0xb9b3a6,1),lineMat=E(0xffffff,.25);
function road(x1,z1,x2,z2,w=13){const dx=x2-x1,dz=z2-z1,len=Math.hypot(dx,dz),ang=Math.atan2(dx,dz);
 const g=new THREE.Group();g.position.set((x1+x2)/2,0,(z1+z2)/2);g.rotation.y=ang;scene.add(g);
 box(g,0,.03,0,w,.06,len,roadMat,0,false);box(g,-w/2-1.6,.05,0,3.2,.1,len,pathMat,0,false);box(g,w/2+1.6,.05,0,3.2,.1,len,pathMat,0,false);
 for(let s=-len/2+4;s<len/2-2;s+=7)box(g,0,.08,s,.28,.02,3,lineMat,0,false);
 box(g,-w/2+.4,.08,0,.25,.02,len,lineMat,0,false);box(g,w/2-.4,.08,0,.25,.02,len,lineMat,0,false);return g}
road(-360,105,330,105,15);            // main east-west: Lilyfield-Pyrmont-CBD-Potts-Double Bay
road(-70,105,-70,-215,15);            // bridge road north
road(-70,-215,330,-215,14);           // north shore to Manly
road(90,105,90,58,11);road(230,105,230,86,11);road(-60,105,-60,66,11);road(-160,105,-160,52,11);
road(-320,105,-320,92,11);road(300,-215,300,-238,11);road(-70,-215,-70,-178,11);
function bridge(){const g=new THREE.Group();scene.add(g);const steel=M(0x5a646e,.5,.6);
 box(g,-70,7,-125,17,1.2,160,roadMat);for(const sx of[-78.5,-61.5]){box(g,sx,11,-125,.7,8,160,steel);
  for(let z=-195;z<=-55;z+=14){const d=box(g,sx,13,z,.35,10,.35,steel);d.rotation.x=.7;const d2=box(g,sx,13,z+7,.35,10,.35,steel);d2.rotation.x=-.7}}
 for(const z of[-165,-85])for(const sx of[-78,-62])box(g,sx,10,z,3,20,3,M(0x9a938a));
 sign(g,'SYDNEY HARBOUR',-70,17,-125,26,3,'#fff','#10231a',0,0x39d98a)}
bridge();
function tree(x,z,palm=false,s=1){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
 if(palm){const tr=cyl(g,0,3.4*s,0,.16*s,6.8*s,M(0x8a7355));tr.rotation.z=.06;
  for(let i=0;i<8;i++){const f=box(g,Math.cos(i/8*6.28)*1.7*s,7*s,Math.sin(i/8*6.28)*1.7*s,3.6*s,.08,0.7*s,M(0x1e7a3d,1));f.rotation.y=-i/8*6.28;f.rotation.z=Math.cos(i/8*6.28)*.45}}
 else{cyl(g,0,1.6*s,0,.18*s,3.2*s,M(0x5a4632));sph(g,0,4.4*s,0,1.9*s,M(0x2e6b34,1));sph(g,1*s,3.6*s,.5*s,1.3*s,M(0x357a3c,1));sph(g,-1*s,3.8*s,-.4*s,1.25*s,M(0x2a6130,1))}}
const lampMat=E(0xffc98a,.1);nightMats.push({mat:lampMat,day:.05,night:2.2});
function lamp(x,z){cyl(scene,x,3,z,.09,6,M(0x333a40,.6,.5));sph(scene,x,6.1,z,.28,lampMat)}
for(let x=-340;x<=320;x+=44){lamp(x,96);lamp(x+22,114)}
for(let z=-200;z<=-20;z+=44){lamp(-79,z);lamp(-61,z+20)}
for(let x=-40;x<=320;x+=44)lamp(x,-224);
[[-300,130],[-210,132],[-110,130],[10,132],[150,130],[280,132],[-120,-240],[40,-238],[180,-240],[-350,60],[330,60]].forEach(p=>tree(p[0],p[1]));
function signal(x,z,ry){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;scene.add(g);
 cyl(g,0,2.4,0,.09,4.8,M(0x2c3136));box(g,0,5.1,0,.55,1.5,.4,M(0x14181c));
 sph(g,0,5.55,.24,.16,E(0xff2a2a,1.4));sph(g,0,5.1,.24,.16,E(0xffb020,.25));sph(g,0,4.65,.24,.16,E(0x22dd66,.25))}
signal(82,96,0);signal(98,114,Math.PI);signal(-78,96,0);signal(-62,-206,Math.PI);signal(222,96,0);
/* background city blocks (context only, not venues) */
function cityBlock(x,z,w,d,h,base){const tex=windowsTex(base,'#22303c',Math.max(3,w/6|0),Math.max(3,h/7|0));
 const m=new THREE.MeshStandardMaterial({map:tex,roughness:.9});nightMats.push({mat:m,day:0,night:.35,emissiveMap:tex});
 const o=box(scene,x,h/2,z,w,h,d,m);collide(x,z,w,d);return o}
[[-350,150,40,34,52,'#8d8578'],[-250,155,34,30,70,'#7d8894'],[-150,150,38,32,44,'#97897a'],[-95,150,30,28,86,'#6f7d8c'],
 [-25,152,36,30,64,'#8a7f72'],[35,150,32,30,48,'#7e8a94'],[155,152,38,32,56,'#948678'],[290,150,40,34,42,'#8d8578'],
 [-140,-255,36,30,58,'#7d8894'],[-10,-252,40,32,72,'#8a7f72'],[120,-255,36,30,50,'#97897a'],[230,-300,38,32,44,'#8d8578'],
 [350,-260,36,30,60,'#7e8a94'],[-390,40,34,30,40,'#948678'],[360,40,34,30,46,'#8a7f72']].forEach(b=>cityBlock(...b));
/* ---------- venue helpers ---------- */
const venues=[],beams=[],lifts=[],venueLights=[];
function venue(name,sub,x,z){const v={name,sub,x,z};venues.push(v);return v}
function shell(x,z,w,d,h,wallMat,floorMat,doorW=4){ // room, front wall (+z) with door gap, returns group at floor y=0
 const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
 const fl=box(g,0,.06,0,w,.12,d,floorMat,0,false);fl.receiveShadow=true;
 box(g,0,h/2,-d/2,w,h,.5,wallMat);box(g,-w/2,h/2,0,.5,h,d,wallMat);box(g,w/2,h/2,0,.5,h,d,wallMat);
 const seg=(w-doorW)/2;box(g,-(doorW/2+seg/2),h/2,d/2,seg,h,.5,wallMat);box(g,doorW/2+seg/2,h/2,d/2,seg,h,.5,wallMat);
 box(g,0,h-.7,d/2,doorW,1.4,.5,wallMat);box(g,0,h+.15,0,w+.8,.3,d+.8,M(0x2e3238));
 collide(x,z-d/2,w,1);collide(x-w/2,z,1,d);collide(x+w/2,z,1,d);
 collide(x-(doorW/2+seg/2),z+d/2,seg,1);collide(x+doorW/2+seg/2,z+d/2,seg,1);
 return g}
function facade(g,w,h,mat,zOff){const o=box(g,0,h/2,zOff,w,h,.4,mat);return o}
function winRow(g,y,z,n,w,ww,wh,mat){for(let i=0;i<n;i++){const x=n===1?0:-w/2+(i+.5)*w/n;box(g,x,y,z,ww,wh,.15,mat,0,false)}}
const glassDay=M(0x9fc8dd,.15,.4),glassNight=E(0xffc98a,.8);
function glassMat(){const m=new THREE.MeshStandardMaterial({color:0x9fc8dd,roughness:.15,metalness:.4,emissive:0xffc98a,emissiveIntensity:.05});
 nightMats.push({mat:m,day:.04,night:.85});return m}
function bar(g,x,z,len,ry=0,top=0x1a1d20){const b=new THREE.Group();b.position.set(x,0,z);b.rotation.y=ry;g.add(b);
 box(b,0,.55,0,len,1.1,1.1,M(0x2a2019));box(b,0,1.14,0,len+.3,.1,1.4,M(top,.3,.2));
 box(b,0,1.7,-1.5,len,3.4,.35,M(0x17130f)); // back bar
 const cols=[0x39d98a,0xff7a1a,0xffd9a0,0x7ad0ff,0xff5a7a];
 for(let s=0;s<3;s++){box(b,0,.9+s*.85,-1.28,len-.6,.07,.4,M(0x4a3826));
  for(let i=0;i<len*2.2;i++){const bm=E(cols[(Math.random()*cols.length)|0],.55);nightMats.push({mat:bm,day:.15,night:.9});
   cyl(b,-len/2+.5+i*.45,1.18+s*.85,-1.28,.07,.5,bm,6)}}
 for(let i=0;i<Math.max(2,len/4|0);i++)person(g.position.x+x+Math.cos(ry)*(-len/2+2+i*4)-Math.sin(ry)*-.8,
   g.position.z+z-Math.sin(ry)*(-len/2+2+i*4)-Math.cos(ry)*-.8,ry+Math.PI,{cloth:0x111111});
 return b}
function booth(g,x,z,ry,num,label){const b=new THREE.Group();b.position.set(x,0,z);b.rotation.y=ry;g.add(b);
 const couch=M(0x14352a,.95),cush=M(0x1d4a38,.95);
 box(b,0,.45,-.9,3.4,.9,.8,couch);box(b,0,1.05,-1.25,3.4,1.3,.35,couch);
 box(b,-1.65,.7,-.2,.4,1.4,1.6,couch);box(b,1.65,.7,-.2,.4,1.4,1.6,couch);
 for(let i=-1;i<=1;i++)box(b,i*1.05,.95,-.85,.95,.22,.7,cush);
 box(b,0,.42,.45,1.7,.08,1,M(0xf2ede2,.35));cyl(b,0,.2,.45,.09,.4,M(0x333333,.4,.6));
 cyl(b,-.45,.68,.45,.22,.34,M(0xc0c8cc,.25,.8));cyl(b,-.45,.95,.45,.06,.5,E(0x39d98a,.5),6); // bucket+bottle
 cyl(b,.4,.62,.5,.06,.3,E(0xff7a1a,.5),6);
 if(num)sign(b,String(num),0,2.15,-1.42,1.1,.55,'#ffb066','#0a0f0c',0);
 const wx=g.position.x+x,wz=g.position.z+z;collide(wx,wz,3.6,2.6);
 person(wx-.8,wz-.7,ry,{seat:1});person(wx+.8,wz-.7,ry,{seat:1});return b}
function tableSet(g,x,z,n=6,cloth=0xf5f1e8,y=0){const vx=g.position.x,vz=g.position.z;
 const gg=new THREE.Group();gg.position.y=y;g.add(gg);
 cyl(gg,x,.74,z,1.05,.08,M(cloth,.9),18);cyl(gg,x,.37,z,.09,.74,M(0x888888,.5,.5));
 for(let i=0;i<n;i++){const a=i/n*6.28,cx=x+Math.cos(a)*1.55,cz=z+Math.sin(a)*1.55;
  box(gg,cx,.46,cz,.52,.08,.52,M(0xe8e2d4));box(gg,cx-Math.cos(a)*.26,.85,cz-Math.sin(a)*.26,.52,.85,.08,M(0xe8e2d4),-a+Math.PI/2);
  if(i%2===0)person(vx+cx,vz+cz,-a+Math.PI/2,{seat:1,y})}
 cyl(gg,x,.95,z,.16,.35,E(0xffc98a,.6),8);collide(vx+x,vz+z,2.4,2.4)}
function djBooth(g,x,z,ry,name){const b=new THREE.Group();b.position.set(x,0,z);b.rotation.y=ry;g.add(b);
 box(b,0,.5,0,6,1,4,M(0x14181c));box(b,0,1.25,1.2,4.6,.9,1.1,M(0x0c0f12));
 box(b,-1.2,1.78,1.2,1.1,.08,1.1,M(0x222831));box(b,1.2,1.78,1.2,1.1,.08,1.1,M(0x222831));
 cyl(b,-1.2,1.86,1.2,.42,.05,M(0x050505,.3),20);cyl(b,1.2,1.86,1.2,.42,.05,M(0x050505,.3),20);
 for(const sx of[-3.6,3.6]){box(b,sx,1.5,.6,1.1,3,1.1,M(0x101216));cyl(b,sx,2.1,1.18,.38,.1,M(0x2a2f36),16);cyl(b,sx,1,.18+1,.48,.1,M(0x2a2f36),16)}
 sign(b,name,0,3.6,-1.6,7,1.7,'#ffffff','#070b09',0,0xff7a1a);
 person(g.position.x+x,g.position.z+z+.4,ry,{cloth:0x0d7a43}); // DJ
 const pl=new THREE.PointLight(0x39d98a,0,42,1.6);pl.position.set(g.position.x+x,5,g.position.z+z+4);scene.add(pl);venueLights.push(pl);
 for(let i=0;i<4;i++){const cone=new THREE.Mesh(new THREE.ConeGeometry(2.6,15,14,1,true),
   new THREE.MeshBasicMaterial({color:i%2?0xff7a1a:0x39d98a,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
  cone.position.set(g.position.x+x-4.5+i*3,5.6,g.position.z+z+1);cone.rotation.x=2.6;scene.add(cone);
  beams.push({cone,ph:i*1.7,cx:g.position.x+x,cz:g.position.z+z})}
 collide(g.position.x+x,g.position.z+z,7,4.5);return b}
function chandelier(g,x,y,z){cyl(g,x,y+1,z,.04,2,M(0x555555,.4,.7));
 const ring=new THREE.Mesh(new THREE.TorusGeometry(1.1,.09,8,24),E(0xffd9a0,.9));ring.position.set(x,y,z);ring.rotation.x=Math.PI/2;g.add(ring);
 nightMats.push({mat:ring.material,day:.35,night:1.6});
 for(let i=0;i<10;i++){const a=i/10*6.28;sph(g,x+Math.cos(a)*1.1,y+.18,z+Math.sin(a)*1.1,.11,E(0xffe6bb,1))}}
function palmCeiling(g,w,d,y){for(let i=0;i<26;i++){const x=(Math.random()-.5)*(w-3),z=(Math.random()-.5)*(d-3);
  const leaf=box(g,x,y-Math.random()*.5,z,2.6,.06,.55,M(i%3?0x14532d:0x1e7a3d,1));leaf.rotation.y=Math.random()*3.14;leaf.rotation.z=(Math.random()-.5)*.7}
 for(let i=0;i<14;i++)sph(g,(Math.random()-.5)*(w-4),y-.7,(Math.random()-.5)*(d-4),.12,E(0xffc98a,1))}
function stairs(g,x,z,ry,steps,rise=.32,run=.42,w=2.4){const s=new THREE.Group();s.position.set(x,0,z);s.rotation.y=ry;g.add(s);
 for(let i=0;i<steps;i++)box(s,0,rise*(i+.5),-run*i,w,rise*(i+1),run,M(0x3a3f46));
 box(s,-w/2-.1,steps*rise/2+.6,-run*steps/2,.12,.12,run*steps,M(0x9aa4ac,.35,.8)).rotation.x=Math.atan2(steps*rise,run*steps);
 return{topY:steps*rise,topZ:-run*steps}}
function lift(g,x,z,levels,label){ // levels: [y,...] cabin at local x,z ; world pos stored
 const shaft=new THREE.Group();shaft.position.set(x,0,z);g.add(shaft);
 box(shaft,0,levels[levels.length-1]/2+1.6,-1.25,3,levels[levels.length-1]+3.2,.3,M(0x8f979e,.35,.7));
 box(shaft,-1.5,levels[levels.length-1]/2+1.6,0,.3,levels[levels.length-1]+3.2,2.8,M(0x8f979e,.35,.7));
 box(shaft,1.5,levels[levels.length-1]/2+1.6,0,.3,levels[levels.length-1]+3.2,2.8,M(0x8f979e,.35,.7));
 const cab=new THREE.Group();shaft.add(cab);
 box(cab,0,.08,0,2.7,.16,2.5,M(0x2c3136));box(cab,0,2.7,0,2.7,.16,2.5,M(0x2c3136));
 box(cab,0,1.4,-1.18,2.7,2.6,.14,M(0xb9c2c9,.25,.8));
 const doorL=box(cab,-.68,1.35,1.2,1.3,2.6,.12,M(0xd3dade,.25,.85)),doorR=box(cab,.68,1.35,1.2,1.3,2.6,.12,M(0xd3dade,.25,.85));
 sign(shaft,label,0,levels[levels.length-1]+3.6,1.35,3.4,.8,'#fff','#10231a',0,0x39d98a);
 const L={x:g.position.x+x,z:g.position.z+z,levels,cab,doorL,doorR,y:levels[0],target:null,idx:0,label};
 lifts.push(L);collide(L.x-1.6,L.z,.6,3);collide(L.x+1.6,L.z,.6,3);return L}
function marker(x,z,label){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(2.2,.14,8,36),E(0xff7a1a,1.2));ring.rotation.x=Math.PI/2;ring.position.y=.25;g.add(ring);
 sign(g,label,0,9,0,15,2.6,'#ffffff','#0a120d',0,0xff7a1a);
 const beam=cyl(g,0,16,0,.35,32,new THREE.MeshBasicMaterial({color:0xff7a1a,transparent:true,opacity:.16,blending:THREE.AdditiveBlending,depthWrite:false}),8);
 beams.push({marker:g,ring,ph:Math.random()*6});return g}
/* ===== 1 ZAYA Potts Point — ref: corner building full front (The Lincoln bldg),
   black ground frontage, balconies above; interior floor-plan + old ZAYA look ===== */
(function(){const x=90,z=34;venue('ZAYA','36 Bayswater Rd, Potts Point',x,z);
 const g=shell(x,z,36,36,9,M(0x11150f,.95),M(0x17130f,.6),5);
 // upper building like reference: rendered facade, balcony rows, lit windows
 const up=box(g,0,13.5,-2,34,9,32,new THREE.MeshStandardMaterial({map:windowsTex('#8a7f70','#2c3844',7,3,.6),roughness:.9}));
 for(let f=0;f<2;f++){box(g,0,10.6+f*3.4,14.6,30,.25,2.2,M(0x4a443c));for(let i=0;i<16;i++)box(g,-14+i*1.87,11.4+f*3.4,15.6,.09,1.5,.09,M(0x2c2c2c))}
 box(g,0,18.4,-2,35,.8,33,M(0x5d564c));
 // black club frontage + marble sign + awning
 box(g,-10,4.5,18.2,15,9,.5,M(0x0a0d0b));box(g,10,4.5,18.2,15,9,.5,M(0x0a0d0b));
 sign(g,'ZAYA',0,7.6,18.6,17,3.6,'#ffffff','#050807',0,0xffffff);
 sign(g,'SYDNEY · NO.1 SATURDAY',0,5.3,18.6,13,1.1,'#9fd8b4','#050807',0,0x39d98a);
 box(g,0,4.35,19.6,20,.18,3,M(0x0d3b26)).rotation.x=.18;
 winRow(g,2.2,18.5,2,26,7,3.6,glassMat());
 queue(x-6,56,9,-.4,1.7);queue(x+7,56,7,.5,1.7);
 person(x-2.2,54,Math.PI,{cloth:0x111111});person(x+2.2,54,Math.PI,{cloth:0x111111}); // door hosts
 for(const rx of[-4.5,4.5])for(let i=0;i<5;i++){cyl(scene,x+rx,0.55,54+i*3.4,.07,1.1,M(0xc0c8cc,.3,.8));if(i<4)box(scene,x+rx,.95,55.7+i*3.4,.08,.08,3.4,E(0x0d7a43,.5))}
 marker(x,60,'ZAYA');
 // interior: palm ceiling, dance floor, DJ north, long bar east, 14 booths west+south, lounge
 palmCeiling(g,34,34,8.4);
 box(g,0,.16,2,17,.06,19,M(0x241a12,.35)); // dance floor
 for(let i=0;i<8;i++)box(g,-7.5+i*2.15,.2,2,.14,.03,19,E(i%2?0x39d98a:0xff7a1a,.7),0,false);
 djBooth(g,0,-13.5,0,'ZAYA');
 sign(g,'WELCOME TO ZAYA',-17.6,4.6,4,11,1.6,'#ffffff','#0a120d',Math.PI/2,0xff7a1a);
 bar(g,15.2,-2,24,-Math.PI/2);
 let n=0;for(let i=0;i<7;i++)booth(g,-15.2,-12+i*4.4,Math.PI/2,++n);
 for(let i=0;i<7;i++)booth(g,-12.5+i*4.2,15.2,Math.PI,++n); // total 14
 crowd(x,36,13,15,64);crowd(x+10,30,6,16,18);
 const pl=new THREE.PointLight(0xff7a1a,0,50,1.5);pl.position.set(x,7,z+6);scene.add(pl);venueLights.push(pl);
 tree(x-24,58);tree(x+24,58,true);lamp(x-16,60);lamp(x+16,60);
})();
/* ===== 2 ANA Double Bay — ref: glass frontage, stone sign wall, upper terrace;
   interior: white sculpted niche walls, banquettes, timber tables, greenery, bar ===== */
(function(){const x=230,z=68;venue('ANA Double Bay','53 Cross St, Double Bay',x,z);
 const g=shell(x,z,32,26,7.5,M(0xe9e2d4,.95),M(0xcbb894,.8),5);
 box(g,0,9.6,-1,32,4.2,24,new THREE.MeshStandardMaterial({map:windowsTex('#a99c88','#33424e',6,2,.4),roughness:.9}));
 box(g,0,12,-1,33,.6,25,M(0x6b5f4e));
 winRow(g,3.4,13.2,4,28,5.6,5.4,glassMat());
 sign(g,'ANA',9,2.2,14.6,7,1.8,'#ffb066','#3a342a',0,0xff7a1a);
 box(g,9,.8,14.2,10,1.6,1.2,M(0xd8cfbc));box(g,9,.25,15.6,10,.5,1.6,M(0x2e6b7a,.3));
 queue(x-5,86,6,-.3,1.6);person(x-2,83.5,Math.PI,{cloth:0x111111});marker(x,88,'ANA');
 // interior: sculpted white niche wall west, banquettes, timber tables, bar east, DJ north, greenery
 for(let i=0;i<5;i++){box(g,-15.4,3.4,-9+i*4.6,.5,3.6,3.2,M(0xf6f1e6));
  const arch=cyl(g,-15.1,5.1,-9+i*4.6,1.15,.4,M(0xe4dac6),16);arch.rotation.z=Math.PI/2;
  sph(g,-15,3.6,-9+i*4.6,.34,M(i%2?0x7a1030:0x243b6b))}
 for(let i=0;i<4;i++){box(g,-13.6,.55,-8+i*5.4,2.2,1.1,4.4,M(0xd9d2c2));
  box(g,-11.2,.74,-8+i*5.4,2.6,.1,3.6,M(0xb98a56,.7));
  person(x-13.6,z-8+i*5.4-1,Math.PI/2,{seat:1});person(x-10,z-8+i*5.4+1,-Math.PI/2,{seat:1})}
 palmCeiling(g,30,24,7);
 bar(g,14.2,0,18,-Math.PI/2,0x6b4a2a);
 djBooth(g,-4,-9.5,0,'ANA');
 for(let i=0;i<4;i++)tableSet(g,-2+i*4.6,7.5,4);
 crowd(x+2,z+1,12,9,26);
 tree(x-22,86);tree(x+22,86);lamp(x-14,88);lamp(x+14,88);
})();
/* ===== 3 Arcade Bar — ref: heritage stone bank, giant arch, columns, deco windows;
   interior: main bar, pendants, mezzanine, upstairs club. 3 levels, stairs+lift ===== */
(function(){const x=-60,z=38;venue('Arcade Bar & Club','16 O\u2019Connell St, Sydney · Club Santanna',x,z);
 const stone=new THREE.MeshStandardMaterial({map:windowsTex('#8a7a66','#3a2f26',8,5,.25),roughness:.95});
 const g=shell(x,z,34,40,13,M(0x241c16,.95),M(0x2e2620,.5),5);
 facade(g,34,17,stone,20.3);
 const arch=new THREE.Mesh(new THREE.TorusGeometry(7.5,1.1,10,28,Math.PI),M(0x77664f,.95));
 arch.position.set(0,10.5,20.8);g.add(arch);
 for(const cx of[-11,-6.5,6.5,11]){cyl(g,cx,6,20.9,1.15,12,M(0x84735c,.95),14);box(g,cx,12.4,20.9,3,1,2.4,M(0x77664f))}
 winRow(g,14.8,20.7,6,28,3,2.6,glassMat());winRow(g,3.6,20.7,2,22,6,5.5,glassMat());
 sign(g,'ARCADE',0,7.4,21,13,2.2,'#ffb066','#1c1410',0,0xff5a2a);
 sign(g,'BAR & CLUB',0,5.9,21,8,1,'#ffffff','#1c1410',0,0xff5a2a);
 box(g,0,17.6,0,35,1.2,41,M(0x5d5346));
 queue(x-7,63,10,-.5,1.7);queue(x+8,63,8,.5,1.7);
 person(x-2.2,60.5,Math.PI,{cloth:0x111111});person(x+2.2,60.5,Math.PI,{cloth:0x111111});
 marker(x,66,'ARCADE');
 // interior ground: long bar west, pendants, booths east, dance centre, DJ north
 for(let i=0;i<6;i++){cyl(g,-8+(i%3)*8,7.6,-12+((i/3)|0)*16,.05,3,M(0x333333));
  sph(g,-8+(i%3)*8,6,-12+((i/3)|0)*16,.42,E(0xffc98a,1))}
 bar(g,-15,-2,26,Math.PI/2);
 for(let i=0;i<5;i++)booth(g,14.6,-13+i*5.6,-Math.PI/2,0);
 djBooth(g,0,-16,0,'CLUB SANTANNA');
 crowd(x,z+2,14,18,52);
 // mezzanine slab south + upper club slab north, stairs + lift
 box(g,0,4.3,13,32,.35,13,M(0x3a2f26));box(g,0,5.15,6.8,32,.12,.18,E(0xff7a1a,.8));
 for(let i=0;i<4;i++)tableSet(g,-11+i*7,14,4,0xf5f1e8,4.5);
 stairs(g,13.5,5,0,13);lift(g,-13.5,13,[0,4.5,8.6],'LIFT · ARCADE');
 box(g,0,8.5,-11,32,.35,17,M(0x2c231c));
 for(let i=0;i<4;i++)booth(g,-12+i*8,-16.5,0,0);
 crowd(x,z-11,18,8,22,8.7);
 tree(x-24,62);tree(x+24,62);lamp(x-16,64);lamp(x+16,64);
})();
/* ===== 4 New Brighton Hotel Manly — ref: white 1926 facade, balconies, palms;
   interior Shark Bar L3: club room, windows, DJ, bar, booths. Lift+stairs ===== */
(function(){const x=300,z=-262;venue('New Brighton Hotel','71 The Corso, Manly · Soho Manly L3',x,z);
 const g=shell(x,z,52,30,14,M(0xf0ead9,.95),M(0x8a7355,.7),6);
 const white=M(0xf5f0e2,.9);
 facade(g,52,14,white,15.3);
 box(g,0,14.6,15.2,30,1.8,.6,white);sign(g,'1926',0,14.6,15.7,5,1.4,'#243b6b','#f5f0e2',0,0x243b6b);
 for(let f=0;f<3;f++){box(g,0,3.4+f*4.1,16.8,50,.3,3,M(0xd9d2c2));
  for(let i=0;i<26;i++)box(g,-24+i*1.92,4.1+f*4.1,18.2,.09,1.4,.09,M(0x4a4a4a));
  winRow(g,5.6+f*4.1,15.7,9,46,3.2,2.8,glassMat())}
 sign(g,'NEW BRIGHTON HOTEL',0,2.4,15.8,26,1.7,'#243b6b','#f5f0e2',0,0xff7a1a);
 sign(g,'SOHO MANLY',14,7.8,15.8,13,1.6,'#ffffff','#0a120d',0,0x39d98a);
 box(g,0,15.8,0,53,.7,31,M(0x9a8a76));
 queue(x-8,-242,8,-.5,1.7);person(x-2.5,-244,Math.PI,{cloth:0x111111});person(x+2.5,-244,Math.PI,{cloth:0x111111});
 marker(x,-238,'SOHO MANLY');
 for(let i=0;i<6;i++)tree(x-25+i*10,-240,true,1.15);
 // ground lobby: reception, lounge, lift+stairs
 bar(g,-20,6,16,Math.PI/2,0x6b4a2a);
 for(let i=0;i<4;i++)tableSet(g,-6+i*8,8,4);
 stairs(g,20,8,0,28,.32,.42,3);lift(g,14,10,[0,4.5,9],'LIFT · SHARK BAR L3');
 // L3 Shark Bar room slab y=9 north half
 box(g,0,9,-6,50,.35,18,M(0x1c2026));
 djBooth(g,0,-11,0,'SOHO');
 for(let i=0;i<5;i++)booth(g,-20+i*10,-12.6,0,0);
 crowd(x,z-5,26,9,44,9.2);
 const pl=new THREE.PointLight(0x39d98a,0,46,1.5);pl.position.set(x,13,z-4);scene.add(pl);venueLights.push(pl);
 lamp(x-18,-238);lamp(x+18,-238);
})();
/* ===== 5 Greenwood Hotel — ref: sandstone church-like building, steep slate roofs,
   spire, white picket fence, courtyard umbrellas; interior courtyard event ===== */
(function(){const x=-70,z=-196;venue('Greenwood Hotel','36 Blue St, North Sydney · Elite U18s',x,z);
 const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
 const stone=new THREE.MeshStandardMaterial({map:windowsTex('#b08d5f','#4a3826',6,3,.2),roughness:1});
 box(g,0,4,-6,34,8,20,stone);collide(x,z-6,34,20);
 for(const sx of[-11,11]){const roof=box(g,sx,10.5,-6,15,.5,22,M(0x4a4f55,.9));roof.rotation.z=sx<0?.62:-.62;
  const gable=box(g,sx*.55,8.6,4.2,12,5,.6,stone)}
 cyl(g,15,13,-12,1.6,10,stone,8);const spire=cyl(g,15,20.5,-12,.1,6,M(0x3f6b5a,.7),8);spire.scale.x=3.4;spire.scale.z=3.4;
 const rose=cyl(g,0,6.4,4.4,1.5,.3,E(0xffd9a0,.5),20);rose.rotation.x=Math.PI/2;
 winRow(g,3.4,4.3,5,26,2.6,4.4,glassMat());
 sign(g,'GREENWOOD',0,8.9,4.7,15,1.9,'#ffffff','#2c2419',0,0xffc98a);
 // courtyard: picket fence, umbrellas, tables, stage, string lights, crowd
 ground(x,z+16,52,24,M(0xcbb894,1),.04);
 for(let i=0;i<34;i++)box(scene,x-25+i*1.52,.55,z+27,.14,1.1,.08,M(0xffffff));
 box(scene,x,.95,z+27,51,.12,.08,M(0xffffff));box(scene,x,.4,z+27,51,.12,.08,M(0xffffff));
 collide(x,z+27,52,.6);
 for(let i=0;i<6;i++){const ux=x-18+(i%3)*16,uz=z+12+((i/3)|0)*9;
  cyl(scene,ux,1.5,uz,.07,3,M(0x777777,.5,.5));
  const um=cyl(scene,ux,3.15,uz,2.6,.5,M(0x9fc8a8,.95),12);um.scale.y=.5;
  tableSet(scene,ux,uz,4)}
 box(g,0,.7,7.5,16,1.4,5,M(0x222831));sign(g,'ELITE U18s',0,4.6,5.2,13,1.8,'#ffffff','#0a120d',0,0x39d98a);
 person(x,z+7.5,0,{cloth:0xff7a1a});person(x-3,z+7.5,0,{cloth:0x111111});person(x+3,z+7.5,0,{cloth:0x0d7a43});
 for(let i=0;i<5;i++){box(scene,x-20+i*10,5.6,z+18,.06,.06,18,M(0x222222),0,false);
  for(let j=0;j<7;j++)sph(scene,x-20+i*10,5.3-Math.sin(j/6*Math.PI)*.7,z+10+j*2.7,.13,E(0xffc98a,1))}
 crowd(x,z+19,34,10,54);
 queue(x-6,z+31,7,-.4,1.6);person(x-2,z+29,Math.PI,{cloth:0x111111});
 marker(x,z+34,'GREENWOOD');
 tree(x-28,z+14);tree(x+28,z+14);lamp(x-20,z+30);lamp(x+20,z+30);
})();
/* ===== 6 Le Montage — ref: dark glass waterfront venue, roof sign, stone sign wall,
   hedges; interior Sarah Grand Ballroom: rounds, chandeliers, stage, water windows ===== */
(function(){const x=-320,z=66;venue('Le Montage','38 Frazer St, Lilyfield · Navarra Venues',x,z);
 const g=shell(x,z,44,34,10,M(0xe8e0d0,.95),M(0xd9cfba,.45),6);
 box(g,0,5,17.3,44,10,.5,M(0x2c3136,.6,.3));
 winRow(g,5.6,17.7,7,38,4.4,6.4,glassMat());
 box(g,0,10.6,10,30,1.6,10,M(0x22272c));
 sign(g,'LE MONTAGE',0,11.8,15.4,20,2.4,'#ffffff','#14181c',0,0xffc98a);
 box(g,0,1,24,16,2,1.4,M(0xd8cfbc));sign(g,'LE MONTAGE',0,1.25,24.8,13,1.5,'#ffb066','#d8cfbc',0,0xff7a1a);
 sign(g,'NAVARRA VENUES',0,.45,24.8,9,.7,'#5a4a36','#d8cfbc',0,0xffc98a);
 for(const hx of[-16,16]){box(g,hx,.7,23,12,1.4,2.4,M(0x1e4a2e,1));tree(x+hx,z+20,false,.9)}
 queue(x-7,90,7,-.4,1.6);person(x-2.5,87,Math.PI,{cloth:0x111111});person(x+2.5,87,Math.PI,{cloth:0x111111});
 marker(x,92,'LE MONTAGE');
 ground(x,z-30,70,26,waterMat,.02); // Iron Cove water north
 // ballroom: rounds, chandeliers, stage north, water windows, bar, mezzanine+lift
 for(let r=0;r<3;r++)for(let c=0;c<4;c++)tableSet(g,-15+c*10,-4+r*8.5,6);
 for(let i=0;i<6;i++)chandelier(g,-14+(i%3)*14,7.6,-9+((i/3)|0)*15);
 box(g,0,.6,-14.5,20,1.2,5,M(0x2c2620));sign(g,'LE MONTAGE',0,5.4,-16.6,14,2,'#ffb066','#241c14',0,0xffc98a);
 person(x-3,z-14.5,0,{cloth:0x111111});person(x+3,z-14.5,0,{cloth:0x7a1030});
 winRow(g,5.6,-16.7,6,36,4.6,6.4,glassMat());
 bar(g,19.5,4,16,-Math.PI/2,0x8a7355);
 box(g,0,5.2,13.5,42,.35,7,M(0xcbb894));stairs(g,-18,8,0,16);lift(g,18,13,[0,5.4],'LIFT · LE MONTAGE');
 crowd(x,z+12,24,5,16,5.4);
 const pl=new THREE.PointLight(0xffc98a,0,52,1.5);pl.position.set(x,8,z);scene.add(pl);venueLights.push(pl);
 lamp(x-18,90);lamp(x+18,90);
})();
/* ===== 7 Doltone House Jones Bay Wharf — ref: long heritage finger wharf, pitched
   roof, harbour deck; interior event hall: rounds, stage, harbour windows ===== */
(function(){const x=-160,z=22;venue('Doltone House','Jones Bay Wharf, Pirrama Rd, Pyrmont',x,z);
 const g=shell(x,z,64,30,9,M(0xe4dccb,.95),M(0xb98a56,.55),6);
 const wharf=new THREE.MeshStandardMaterial({map:windowsTex('#c9bda6','#33424e',14,2,.35),roughness:.95});
 facade(g,64,9,wharf,15.3);
 for(const s of[-1,1]){const roof=box(g,0,11.6,s*7.4,66,.45,17,M(0x8f979e,.7,.3));roof.rotation.x=s*.42}
 box(g,0,14.6,0,66,.6,2.4,M(0x6e777f,.7,.3));
 sign(g,'DOLTONE HOUSE',0,7.6,15.8,26,2.6,'#243b6b','#e4dccb',0,0xffc98a);
 winRow(g,3.4,15.7,10,56,3.6,4.6,glassMat());
 // deck + piles north to harbour
 box(g,0,.35,-19,64,.7,8,M(0x8a7355,.9));
 for(let i=0;i<14;i++)cyl(g,-30+i*4.6,-.6,-22.5,.32,2.4,M(0x4a3a28),8);
 queue(x-8,42,7,-.4,1.6);person(x-2.5,39.5,Math.PI,{cloth:0x111111});person(x+2.5,39.5,Math.PI,{cloth:0x111111});
 marker(x,45,'DOLTONE HOUSE');
 // hall: rounds, chandeliers, stage west, harbour windows north, bar east, mezzanine+lift
 for(let r=0;r<2;r++)for(let c=0;c<5;c++)tableSet(g,-14+c*9.5,-5+r*10,6);
 for(let i=0;i<8;i++)chandelier(g,-21+(i%4)*14,7,-7+((i/4)|0)*13);
 box(g,-27,.6,0,7,1.2,16,M(0x2c2620));sign(g,'DOLTONE HOUSE',-30.6,5,0,13,1.9,'#ffb066','#241c14',Math.PI/2,0xffc98a);
 person(x-27,z-3,Math.PI/2,{cloth:0x111111});person(x-27,z+3,Math.PI/2,{cloth:0x243b6b});
 winRow(g,5,-14.7,9,56,4.6,5.6,glassMat());
 bar(g,28.5,0,18,-Math.PI/2,0x6b4a2a);
 box(g,8,5,11.5,44,.35,7,M(0xcbb894));stairs(g,26,6,0,16);lift(g,-26,11,[0,5.2],'LIFT · DOLTONE');
 crowd(x+8,z+11.5,30,5,18,5.2);
 const pl=new THREE.PointLight(0xffc98a,0,56,1.5);pl.position.set(x,7.5,z);scene.add(pl);venueLights.push(pl);
 lamp(x-24,42);lamp(x+24,42);tree(x-38,40);tree(x+38,40);
})();
buildPeople();
/* ---------- player + car ---------- */
function makePersonMesh(cloth){const g=new THREE.Group();
 const body=new THREE.Mesh(new THREE.CapsuleGeometry(.24,.68,3,10),M(cloth,.85));body.position.y=1.05;body.castShadow=true;g.add(body);
 const head=new THREE.Mesh(sphGeo,M(0xd9a066,.7));head.scale.setScalar(.36);head.position.y=1.68;g.add(head);
 const hair=new THREE.Mesh(sphGeo,M(0x1a120b,.9));hair.scale.set(.38,.3,.38);hair.position.set(0,1.78,-.03);g.add(hair);
 const mkArm=sx=>{const a=new THREE.Mesh(new THREE.CapsuleGeometry(.08,.52,2,6),M(cloth,.85));a.position.set(sx,1.15,0);g.add(a);return a};
 const mkLeg=sx=>{const l=new THREE.Mesh(new THREE.CapsuleGeometry(.1,.58,2,6),M(0x1c1f26,.9));l.position.set(sx,.45,0);g.add(l);return l};
 g.userData={armL:mkArm(-.34),armR:mkArm(.34),legL:mkLeg(-.15),legR:mkLeg(.15)};scene.add(g);return g}
const player={mesh:makePersonMesh(0x0d7a43),x:90,z:68,y:0,ry:Math.PI,speed:0,walkPh:0};
const car={g:new THREE.Group(),x:104,z:76,ry:Math.PI/2,speed:0,steer:0};
(function buildCar(){const g=car.g;scene.add(g);const paint=M(0x101418,.25,.7),glass=M(0x1c2c38,.12,.6);
 box(g,0,.62,0,2.05,.72,4.9,paint);box(g,0,.34,2.28,1.9,.34,.5,paint);box(g,0,.34,-2.28,1.9,.34,.5,paint);
 const cab=box(g,0,1.22,-.15,1.78,.62,2.5,glass);cab.rotation.x=.04;
 box(g,0,1.56,-.25,1.7,.1,1.7,paint);
 box(g,-.72,.72,2.52,.5,.2,.1,E(0xfff2cc,1.6));box(g,.72,.72,2.52,.5,.2,.1,E(0xfff2cc,1.6));
 box(g,0,.78,-2.52,1.7,.16,.1,E(0xff2a2a,1.4));
 box(g,0,.5,2.54,1.1,.34,.06,M(0x0a0a0a));sign(g,'ZAYA',0,.5,2.58,.95,.3,'#fff','#0a0a0a',0,0xff7a1a);
 car.wheels=[];for(const [wx,wz] of[[-.95,1.55],[.95,1.55],[-.95,-1.55],[.95,-1.55]]){
  const w=cyl(g,wx,.42,wz,.42,.3,M(0x0c0c0e,.9),18);w.rotation.z=Math.PI/2;
  const hub=cyl(g,wx*1.02,.42,wz,.2,.32,M(0xc0c8cc,.3,.85),12);hub.rotation.z=Math.PI/2;car.wheels.push(w,hub)}
 const hl=new THREE.SpotLight(0xfff2cc,0,60,.5,.5,1.2);hl.position.set(0,1,2.4);g.add(hl);hl.target.position.set(0,0,26);g.add(hl.target);car.head=hl;
 g.position.set(car.x,0,car.z);g.rotation.y=car.ry})();
let mode='walk',camYaw=Math.PI,camPitch=.34,camDist=11;
const keys={};addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(e.key.toLowerCase()==='e')action()});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
let drag=null;renderer.domElement.addEventListener('pointerdown',e=>drag={x:e.clientX,y:e.clientY});
addEventListener('pointermove',e=>{if(!drag)return;camYaw-=(e.clientX-drag.x)*.005;camPitch=Math.max(.06,Math.min(1.15,camPitch+(e.clientY-drag.y)*.004));drag={x:e.clientX,y:e.clientY}});
addEventListener('pointerup',()=>drag=null);
addEventListener('wheel',e=>camDist=Math.max(5,Math.min(26,camDist+e.deltaY*.02)));
const joy={x:0,y:0};(function(){const el=$('joy'),knob=el.querySelector('i');let id=null;
 el.addEventListener('pointerdown',e=>{id=e.pointerId;el.setPointerCapture(id)});
 el.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;const r=el.getBoundingClientRect();
  joy.x=Math.max(-1,Math.min(1,(e.clientX-r.left-56)/42));joy.y=Math.max(-1,Math.min(1,(e.clientY-r.top-56)/42));
  knob.style.left=36+joy.x*34+'px';knob.style.top=36+joy.y*34+'px'});
 const end=()=>{id=null;joy.x=joy.y=0;knob.style.left='36px';knob.style.top='36px'};
 el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end)})();
let gas=false,brk=false;
$('gas').addEventListener('pointerdown',()=>gas=true);$('gas').addEventListener('pointerup',()=>gas=false);
$('brk').addEventListener('pointerdown',()=>brk=true);$('brk').addEventListener('pointerup',()=>brk=false);
function resolve(x,z,r){for(const c of colliders){const nx=Math.max(c.x1,Math.min(c.x2,x)),nz=Math.max(c.z1,Math.min(c.z2,z));
  const dx=x-nx,dz=z-nz,d2=dx*dx+dz*dz;if(d2<r*r){if(d2<1e-6){x=c.x2+r}else{const d=Math.sqrt(d2);x=nx+dx/d*r;z=nz+dz/d*r}}}return[x,z]}
function floorY(x,z,cur){ // upper floors reached by lift
 if(x>-77&&x<-43&&z>18&&z<58&&cur>3)return z>44?4.5:8.7;                 // Arcade mezz/upper
 if(x>274&&x<326&&z<-262&&z>-278&&cur>3)return 9.2;                       // Shark Bar L3
 if(x>-342&&x<-298&&z>72&&z<86&&cur>3)return 5.4;                         // Le Montage mezz
 if(x>-182&&x<-138&&z>26&&z<40&&cur>3)return 5.2;                         // Doltone mezz
 if(x>-70-9&&x<-70+9&&z<-50&&z>-200)return 7.6;                           // bridge deck
 return 0}
let liftRide=null;
function nearLift(){let best=null,bd=9;for(const L of lifts){const d=Math.hypot(player.x-L.x,player.z-(L.z+2.6));if(d<bd){bd=d;best=L}}return best}
function action(){if(mode==='walk'&&Math.hypot(player.x-car.x,player.z-car.z)<5){mode='drive';player.mesh.visible=false;$('pedals').style.display='flex';return}
 if(mode==='drive'&&Math.abs(car.speed)<1.2){mode='walk';player.x=car.x+Math.cos(car.ry)*2.4;player.z=car.z-Math.sin(car.ry)*2.4;player.y=floorY(player.x,player.z,0);
  player.mesh.visible=true;$('pedals').style.display='none';return}
 const L=nearLift();if(L&&!liftRide){L.idx=(L.idx+1)%L.levels.length;L.target=L.levels[L.idx];liftRide=L;
  player.x=L.x;player.z=L.z+.2}}
$('act').onclick=action;
/* ---------- day / night ---------- */
const skyDay=new THREE.Color(0x87c5eb),skyNight=new THREE.Color(0x060a12),fogDay=new THREE.Color(0xbfe0f2),fogNight=new THREE.Color(0x060a12);
function setDayNight(t){dayNight.t=t;scene.background.copy(skyDay).lerp(skyNight,t);scene.fog.color.copy(fogDay).lerp(fogNight,t);
 sun.intensity=2.6*(1-t)+.12;sun.position.set(180-140*t,260-150*t,120);hemi.intensity=.95*(1-t)+.22;
 waterMat.color.set(0x1a7aa8).lerp(new THREE.Color(0x0a2e44),t);
 for(const n of nightMats){if(n.emissiveMap&&!n.mat.emissiveMap){n.mat.emissive=new THREE.Color(0xffffff);n.mat.emissiveMap=n.emissiveMap}
  if(n.mat.emissiveIntensity!==undefined)n.mat.emissiveIntensity=n.day+(n.night-n.day)*t}
 for(const pl of venueLights)pl.intensity=260*t;
 car.head.intensity=900*t;
 $('dayBtn').classList.toggle('on',t<.5&&!dayNight.auto);$('nightBtn').classList.toggle('on',t>=.5&&!dayNight.auto);
 $('autoBtn').classList.toggle('on',dayNight.auto)}
$('dayBtn').onclick=()=>{dayNight.auto=false;dayNight.target=0};
$('nightBtn').onclick=()=>{dayNight.auto=false;dayNight.target=1};
$('autoBtn').onclick=()=>{dayNight.auto=!dayNight.auto;setDayNight(dayNight.t)};
/* ---------- HUD ---------- */
function countdown(){const now=new Date(),d=new Date(now);d.setHours(22,0,0,0);
 while(d.getDay()!==6||d<now)d.setDate(d.getDate()+1);
 const s=Math.max(0,(d-now)/1000|0),dd=s/86400|0,hh=s%86400/3600|0,mm=s%3600/60|0;
 $('cd').textContent=`Next Saturday in ${dd}d ${hh}h ${mm}m`}
countdown();setInterval(countdown,30000);
const mm=$('mm').getContext('2d');
function minimap(px,pz){mm.fillStyle='#0d2c1c';mm.fillRect(0,0,336,280);
 const X=x=>(x+400)/800*336,Y=z=>(z+330)/560*280;
 mm.fillStyle='#155e86';mm.fillRect(0,Y(-200),336,Y(-50)-Y(-200));
 mm.strokeStyle='#3c4249';mm.lineWidth=7;mm.beginPath();
 mm.moveTo(X(-360),Y(105));mm.lineTo(X(330),Y(105));mm.moveTo(X(-70),Y(105));mm.lineTo(X(-70),Y(-215));
 mm.lineTo(X(330),Y(-215));mm.stroke();
 mm.font='bold 13px Arial';for(const v of venues){mm.fillStyle='#ff7a1a';mm.beginPath();mm.arc(X(v.x),Y(v.z),6,0,7);mm.fill();
  mm.fillStyle='#fff';mm.fillText(v.name.split(' ')[0],X(v.x)+8,Y(v.z)+4)}
 mm.fillStyle='#ffe14d';mm.beginPath();mm.arc(X(px),Y(pz),7,0,7);mm.fill();
 mm.strokeStyle='#fff';mm.lineWidth=2;mm.stroke()}
let locName='';
function updateLoc(px,pz){let best=null,bd=1e9;for(const v of venues){const d=Math.hypot(px-v.x,pz-v.z);if(d<bd){bd=d;best=v}}
 const name=bd<55?`${best.name} — ${best.sub}`:'Sydney · drive to an orange marker';
 if(name!==locName){locName=name;$('loc').textContent=name}}
/* ---------- main loop ---------- */
const clock=new THREE.Clock();let elapsed=0,frames=0,fpsT=0;
function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.05);elapsed+=dt;
 if(dayNight.auto)dayNight.target=(Math.sin(elapsed*.05)+1)/2;
 if(Math.abs(dayNight.t-dayNight.target)>.001)setDayNight(dayNight.t+Math.sign(dayNight.target-dayNight.t)*Math.min(dt*.45,Math.abs(dayNight.target-dayNight.t)));
 const fwd=(keys.w||keys.arrowup?1:0)-(keys.s||keys.arrowdown?1:0)-joy.y;
 const side=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)+joy.x;
 if(mode==='walk'&&!liftRide){
  const run=keys.shift?1.8:1,sp=7*run,mv=Math.hypot(fwd,side);
  if(mv>.1){const ang=camYaw+Math.atan2(side,fwd);player.ry=ang;
   let nx=player.x+Math.sin(ang)*sp*dt*Math.min(1,mv),nz=player.z+Math.cos(ang)*sp*dt*Math.min(1,mv);
   [nx,nz]=resolve(nx,nz,.55);player.x=nx;player.z=nz;player.walkPh+=dt*9*run}
  player.y+=(floorY(player.x,player.z,player.y)-player.y)*Math.min(1,dt*7);
  player.mesh.position.set(player.x,player.y+Math.abs(Math.sin(player.walkPh))*.06,player.z);
  player.mesh.rotation.y=player.ry;
  const sw=Math.sin(player.walkPh)*.65,u=player.mesh.userData;
  u.armL.rotation.x=sw;u.armR.rotation.x=-sw;u.legL.rotation.x=-sw;u.legR.rotation.x=sw;
 }else if(mode==='drive'){
  const accel=(gas?1:fwd),brake=brk?-1:0;
  car.speed+=((accel>0?14:accel<0?-9:0)+brake*16)*dt;car.speed*=Math.pow(.35,dt);
  car.speed=Math.max(-11,Math.min(30,car.speed));if(Math.abs(car.speed)<.05&&!accel)car.speed=0;
  car.steer+=(((keys.a||keys.arrowleft)?1:0)-((keys.d||keys.arrowright)?1:0)-joy.x-car.steer)*Math.min(1,dt*7);
  car.ry+=car.steer*dt*Math.max(-1,Math.min(1,car.speed/9))*.85;
  let nx=car.x+Math.sin(car.ry)*car.speed*dt,nz=car.z+Math.cos(car.ry)*car.speed*dt;
  const onBridge=Math.abs(nx+70)<8&&nz<-50&&nz>-200;
  if(!onBridge)[nx,nz]=resolve(nx,nz,1.5);
  car.x=Math.max(-390,Math.min(390,nx));car.z=Math.max(-320,Math.min(190,nz));
  car.g.position.set(car.x,floorY(car.x,car.z,car.g.position.y>3?8:0),car.z);car.g.rotation.y=car.ry;
  car.wheels.forEach(w=>w.rotation.x+=car.speed*dt/.42);
  player.x=car.x;player.z=car.z;
 }
 if(liftRide){const L=liftRide;const dy=L.target-L.y;L.y+=Math.sign(dy)*Math.min(Math.abs(dy),dt*2.6);
  L.cab.position.y=L.y;player.y=L.y;player.mesh.position.set(L.x,L.y,L.z+.2);
  const open=Math.abs(dy)<.05?1:0;L.doorL.position.x=-.68-open*.95;L.doorR.position.x=.68+open*.95;
  if(open){player.z=L.z+3.4;liftRide=null}}
 for(const L of lifts)if(L!==liftRide){L.cab.position.y=L.y}
 const tx=mode==='drive'?car.x:player.x,tz=mode==='drive'?car.z:player.z,ty=(mode==='drive'?car.g.position.y:player.y)+2.2;
 const cx=tx-Math.sin(camYaw)*Math.cos(camPitch)*camDist,cz=tz-Math.cos(camYaw)*Math.cos(camPitch)*camDist;
 camera.position.lerp(new THREE.Vector3(cx,ty+Math.sin(camPitch)*camDist,cz),Math.min(1,dt*7));
 camera.lookAt(tx,ty,tz);
 sun.position.x=tx+180-140*dayNight.t;sun.position.z=tz+120;sun.target.position.set(tx,0,tz);
 updatePeople(elapsed,tx,tz);
 for(const b of beams){if(b.marker){b.ring.scale.setScalar(1+Math.sin(elapsed*2.4+b.ph)*.1);b.marker.children.forEach(c=>{if(c.material&&c.material.transparent)c.material.opacity=.1+.1*dayNight.t})}
  else if(b.cone){b.cone.material.opacity=.13*dayNight.t*(0.55+0.45*Math.sin(elapsed*7.2+b.ph));
   b.cone.rotation.z=Math.sin(elapsed*1.7+b.ph)*.55;b.cone.rotation.x=2.6+Math.cos(elapsed*1.3+b.ph)*.3}}
 const act=$('act'),L=mode==='walk'?nearLift():null;
 if(mode==='drive'){act.style.display=Math.abs(car.speed)<1.2?'block':'none';act.textContent='Exit car (E)'}
 else if(Math.hypot(player.x-car.x,player.z-car.z)<5){act.style.display='block';act.textContent='Enter car (E)'}
 else if(L){act.style.display='block';act.textContent=`${L.label} — press E`}
 else act.style.display='none';
 updateLoc(tx,tz);minimap(tx,tz);
 frames++;fpsT+=dt;if(fpsT>2.5){const fps=frames/fpsT;frames=0;fpsT=0;
  if(fps<38&&PR>1){PR=Math.max(1,PR-.25);renderer.setPixelRatio(PR)}
  else if(fps>57&&PR<Math.min(devicePixelRatio||1,1.75)){PR+=.15;renderer.setPixelRatio(PR)}}
 renderer.render(scene,camera)}
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
setDayNight(1);player.mesh.position.set(player.x,0,player.z);
animate();
setTimeout(()=>{const l=$('load');l.style.opacity=0;setTimeout(()=>l.remove(),700)},600);
console.log('ZAYA World v'+V);
