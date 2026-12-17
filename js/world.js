import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
/* ZAYA World v5 — Phase 1 sample (ZAYA only, other venues marked plots).
   Proper Ara characters ported from MindCurator World (Jai's): player =
   assets/char/driver.glb, NPCs = assets/npc/*.glb + shared motions.glb.
   Engine patterns adapted from MindCurator World (Jai's): clean road spec,
   Sample-D white UI, guided journey, manager tour, adaptive quality.
   Buildings/content are ZAYA's own, from full-view reference photos. */
const $=id=>document.getElementById(id);
const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), lerp=(a,b,t)=>a+(b-a)*t;
let seed=7; const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const pick=a=>a[Math.floor(rnd()*a.length)];

const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
let DPR=Math.min(devicePixelRatio||1,1.75);
renderer.setPixelRatio(DPR); renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace; renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.05;
$('c').appendChild(renderer.domElement);
const scene=new THREE.Scene(); scene.background=new THREE.Color(0x05090c); scene.fog=new THREE.Fog(0x05090c,180,900);
const camera=new THREE.PerspectiveCamera(58,innerWidth/innerHeight,.1,2000);

const hemi=new THREE.HemisphereLight(0xbfe3ff,0x2a3328,.25); scene.add(hemi);
const sun=new THREE.DirectionalLight(0xfff2dd,.2); sun.position.set(180,260,120); sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048); sun.shadow.camera.left=-160;sun.shadow.camera.right=160;sun.shadow.camera.top=160;sun.shadow.camera.bottom=-160;sun.shadow.camera.far=700; scene.add(sun); scene.add(sun.target);
const amb=new THREE.AmbientLight(0xffffff,.12); scene.add(amb);

/* materials */
const M={
 ground:new THREE.MeshStandardMaterial({color:0x3d4a3a,roughness:1}),
 plaza:new THREE.MeshStandardMaterial({color:0x9aa0a0,roughness:.95}),
 road:new THREE.MeshStandardMaterial({color:0x232628,roughness:.92}),
 kerb:new THREE.MeshStandardMaterial({color:0xb8bcbc,roughness:.9}),
 walk:new THREE.MeshStandardMaterial({color:0xc9cbc8,roughness:.95}),
 white:new THREE.MeshBasicMaterial({color:0xf5f7f5}),
 water:new THREE.MeshStandardMaterial({color:0x0d3d4d,roughness:.25,metalness:.1,transparent:true,opacity:.94}),
 black:new THREE.MeshStandardMaterial({color:0x0b0d0e,roughness:.55,metalness:.15}),
 darkGlass:new THREE.MeshStandardMaterial({color:0x10181c,roughness:.15,metalness:.55}),
 cream:new THREE.MeshStandardMaterial({color:0xe8e0d2,roughness:.85}),
 stone:new THREE.MeshStandardMaterial({color:0xcbbfa8,roughness:.9}),
 marble:new THREE.MeshStandardMaterial({color:0xf2f0ea,roughness:.35}),
 green:new THREE.MeshStandardMaterial({color:0x14532d,roughness:.9}),
 leaf:new THREE.MeshStandardMaterial({color:0x1d6b3a,roughness:.95}),
 leaf2:new THREE.MeshStandardMaterial({color:0x2e8b4f,roughness:.95}),
 trunk:new THREE.MeshStandardMaterial({color:0x5a4230,roughness:1}),
 chrome:new THREE.MeshStandardMaterial({color:0xd7dde2,roughness:.2,metalness:.9}),
};
/* procedural material textures: no flat-colour look */
function canvasTex(w,h,draw,rx=1,ry=1){const c=document.createElement('canvas');c.width=w;c.height=h;
 draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;
 t.repeat.set(rx,ry);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
const noise=(g,w,h,n,cols,aMax,sMax)=>{for(let i=0;i<n;i++){g.fillStyle=cols[i%cols.length];
 g.globalAlpha=.05+Math.random()*aMax;const s=1+Math.random()*sMax;g.fillRect(Math.random()*w,Math.random()*h,s,s)}g.globalAlpha=1};
M.cream.map=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#e9e1d2';g.fillRect(0,0,w,h);
 noise(g,w,h,9000,['#d8cbb2','#f6efe0','#c9b995','#ffffff'],.16,3);
 g.strokeStyle='rgba(150,135,110,.25)';for(let y=0;y<h;y+=64){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}},6,3);
M.stone.map=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#c8b99e';g.fillRect(0,0,w,h);
 noise(g,w,h,7000,['#b3a184','#e2d5ba','#9c8a6c'],.2,3)},4,2);
M.marble.map=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#f2efe8';g.fillRect(0,0,w,h);
 for(let i=0;i<34;i++){g.strokeStyle=i%4?'rgba(150,150,155,.4)':'rgba(90,95,100,.55)';g.lineWidth=.6+Math.random()*2.2;
  g.beginPath();let x=Math.random()*w,y=Math.random()*h;g.moveTo(x,y);
  for(let j=0;j<6;j++){x+=(Math.random()-.5)*260;y+=(Math.random()-.5)*140;g.lineTo(x,y)}g.stroke()}
 noise(g,w,h,1500,['#dcd8ce','#ffffff'],.12,2)},2,2);
M.road.map=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#26292b';g.fillRect(0,0,w,h);
 noise(g,w,h,16000,['#17191b','#34383b','#454a4e','#101214'],.3,2)},8,8);
M.walk.map=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#c7c9c5';g.fillRect(0,0,w,h);
 noise(g,w,h,8000,['#b2b5b0','#dededb','#9ea29d'],.2,3);
 g.strokeStyle='rgba(90,95,92,.65)';g.lineWidth=4;
 for(let i=0;i<=4;i++){g.beginPath();g.moveTo(i*128,0);g.lineTo(i*128,h);g.stroke();
  g.beginPath();g.moveTo(0,i*128);g.lineTo(w,i*128);g.stroke()}},10,10);
M.plaza.map=M.walk.map;
const darkMarbleTex=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#141210';g.fillRect(0,0,w,h);
 for(let i=0;i<26;i++){g.strokeStyle=i%3?'rgba(210,200,180,.28)':'rgba(46,160,90,.3)';g.lineWidth=.7+Math.random()*1.8;
  g.beginPath();let x=Math.random()*w,y=Math.random()*h;g.moveTo(x,y);
  for(let j=0;j<5;j++){x+=(Math.random()-.5)*300;y+=(Math.random()-.5)*200;g.lineTo(x,y)}g.stroke()}
 g.strokeStyle='rgba(220,210,190,.35)';g.lineWidth=3;
 for(let i=0;i<=2;i++){g.beginPath();g.moveTo(i*256,0);g.lineTo(i*256,h);g.stroke();
  g.beginPath();g.moveTo(0,i*256);g.lineTo(w,i*256);g.stroke()}},8,6);
const leatherTex=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#17301f';g.fillRect(0,0,w,h);
 noise(g,w,h,9000,['#0e2415','#21472c','#2a5a38'],.25,2)},3,2);
const woodTex=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#5a4030';g.fillRect(0,0,w,h);
 for(let i=0;i<70;i++){g.strokeStyle=i%2?'rgba(40,26,18,.5)':'rgba(140,105,75,.45)';g.lineWidth=1+Math.random()*3;
  g.beginPath();g.moveTo(0,Math.random()*h);g.bezierCurveTo(w*.3,Math.random()*h,w*.7,Math.random()*h,w,Math.random()*h);g.stroke()}},3,1);
const windowTex=canvasTex(256,512,(g,w,h)=>{g.fillStyle='#8f979c';g.fillRect(0,0,w,h);
 noise(g,w,h,2500,['#7d858b','#a8b0b4','#6e777d'],.2,3);
 for(let y=18;y<h-30;y+=52)for(let x=16;x<w-30;x+=48){
  g.fillStyle=Math.random()>.55?'#ffd9a0':'#22303a';g.fillRect(x,y,30,36);
  g.strokeStyle='rgba(20,24,28,.8)';g.strokeRect(x,y,30,36);
  g.beginPath();g.moveTo(x+15,y);g.lineTo(x+15,y+36);g.stroke()}},1,1);
const nightMats=[]; // {mat,day,night} emissive intensity lerp
function glowMat(color,intensity){const m=new THREE.MeshStandardMaterial({color:0x111111,emissive:color,emissiveIntensity:intensity,roughness:.4});nightMats.push({m,base:intensity});return m}
function box(w,h,d,mat,x=0,y=0,z=0,parent=scene,shadow=true){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);o.position.set(x,y,z);o.castShadow=shadow;o.receiveShadow=true;parent.add(o);return o}
function cyl(rt,rb,h,mat,x=0,y=0,z=0,parent=scene,seg=14){const o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),mat);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
function textTex(lines,w=1024,h=256,bg='#0a0a0a',fg='#f5f2ea',accent='#ff7a1a',marble=false){
 const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');
 g.fillStyle=bg;g.fillRect(0,0,w,h);
 if(marble){g.strokeStyle='rgba(160,160,160,.35)';for(let i=0;i<26;i++){g.beginPath();let x=rnd()*w,y=rnd()*h;g.moveTo(x,y);for(let j=0;j<5;j++){x+=(rnd()-.5)*220;y+=(rnd()-.5)*90;g.lineTo(x,y)}g.lineWidth=1+rnd()*2;g.stroke()}}
 g.textAlign='center';g.textBaseline='middle';
 lines.forEach((L,i)=>{g.fillStyle=L.color||fg;g.font=`${L.weight||900} ${L.size||90}px Inter,Arial,sans-serif`;
  if(L.spacing){try{g.letterSpacing=L.spacing+'px'}catch(e){}}
  g.fillText(L.t,w/2,(L.y!==undefined?L.y:h*(i+1)/(lines.length+1)))});
 if(accent){g.fillStyle=accent;g.fillRect(w/2-70,h-26,140,7)}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
function signPlane(w,h,tex,x,y,z,ry=0,parent=scene,emissive=.55){
 const m=new THREE.MeshStandardMaterial({map:tex,emissive:0xffffff,emissiveMap:tex,emissiveIntensity:emissive,roughness:.5});
 nightMats.push({m,base:emissive});const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);
 o.position.set(x,y,z);o.rotation.y=ry;parent.add(o);return o}
function nameTag(text,color='#111'){const t=textTex([{t:text,size:54,y:64}],512,128,'rgba(255,255,255,0.92)',color,null);
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthTest:false}));s.scale.set(3.4,.85,1);return s}

/* collision AABBs */
const solids=[];
function solid(x,z,w,d){solids.push({x1:x-w/2,x2:x+w/2,z1:z-d/2,z2:z+d/2})}
function collide(p,r=.55){for(const s of solids){const cx=clamp(p.x,s.x1,s.x2),cz=clamp(p.z,s.z1,s.z2);
 const dx=p.x-cx,dz=p.z-cz,d2=dx*dx+dz*dz;
 if(d2<r*r){if(d2<1e-6){p.x=s.x2+r}else{const d=Math.sqrt(d2);p.x=cx+dx/d*r;p.z=cz+dz/d*r}}}}

/* ---------- world layout ---------- */
const VENUES=[
 {n:'ZAYA',sub:'Potts Point',x:0,z:0,built:true},
 {n:'ANA',sub:'Double Bay',x:210,z:-30},
 {n:'ARCADE',sub:'Sydney CBD',x:-240,z:-10},
 {n:'NEW BRIGHTON',sub:'Manly',x:430,z:-560},
 {n:'GREENWOOD',sub:'North Sydney',x:-240,z:-430},
 {n:'LE MONTAGE',sub:'Lilyfield',x:-580,z:150},
 {n:'DOLTONE HOUSE',sub:'Pyrmont',x:-400,z:70},
];
/* ground + harbour */
const ground=new THREE.Mesh(new THREE.PlaneGeometry(1700,1300),M.ground);ground.rotation.x=-Math.PI/2;ground.position.set(-60,-.05,-200);ground.receiveShadow=true;scene.add(ground);
const water=new THREE.Mesh(new THREE.PlaneGeometry(1700,190),M.water);water.rotation.x=-Math.PI/2;water.position.set(-60,.02,-275);scene.add(water);
box(1700,1.2,6,M.stone,-60,.4,-182,scene,false); box(1700,1.2,6,M.stone,-60,.4,-368,scene,false);

/* roads: clean dark charcoal, white markings only, one edge line, kerb, footpath */
function road(x1,z1,x2,z2,w=13){
 const dx=x2-x1,dz=z2-z1,len=Math.hypot(dx,dz),ang=Math.atan2(dx,dz);
 const g=new THREE.Group();g.position.set((x1+x2)/2,0,(z1+z2)/2);g.rotation.y=ang;scene.add(g);
 const fp=new THREE.Mesh(new THREE.PlaneGeometry(w+7,len),M.walk);fp.rotation.x=-Math.PI/2;fp.position.y=.015;fp.receiveShadow=true;g.add(fp);
 const r=new THREE.Mesh(new THREE.PlaneGeometry(w,len),M.road);r.rotation.x=-Math.PI/2;r.position.y=.04;r.receiveShadow=true;g.add(r);
 [-w/2+.35,w/2-.35].forEach(x=>{const e=new THREE.Mesh(new THREE.PlaneGeometry(.22,len),M.white);e.rotation.x=-Math.PI/2;e.position.set(x,.055,0);g.add(e);
  box(.5,.22,len,M.kerb,x+(x<0?-.45:.45),.1,0,g,false)});
 for(let d=-len/2+4;d<len/2-3;d+=7){const dash=new THREE.Mesh(new THREE.PlaneGeometry(.28,3),M.white);dash.rotation.x=-Math.PI/2;dash.position.set(0,.055,d);g.add(dash)}
 return g}
road(-640,34,300,34);            // Bayswater / east-west south
road(210,34,210,-90);            // to ANA plot
road(-240,34,-240,-430);         // CBD -> bridge -> Greenwood
road(-240,-430,430,-430);        // north shore
road(430,-430,430,-520);         // to Manly
road(-400,34,-400,110);          // Pyrmont
road(-400,110,-580,150);         // Lilyfield
road(0,34,0,120,10);             // ZAYA side street
/* parking bays in front of ZAYA */
for(let i=0;i<7;i++){const x=-30+i*10;const p=new THREE.Mesh(new THREE.PlaneGeometry(8.6,5.4),M.road);p.rotation.x=-Math.PI/2;p.position.set(x,.045,24.5);p.receiveShadow=true;scene.add(p);
 const l=new THREE.Mesh(new THREE.PlaneGeometry(.2,5.4),M.white);l.rotation.x=-Math.PI/2;l.position.set(x-4.3,.06,24.5);scene.add(l)}
/* bridge */
(function(){const g=new THREE.Group();scene.add(g);
 const deck=box(15,1,196,M.road,-240,2.2,-275,g);box(1.2,26,1.2,M.stone,-247,13,-275,g);box(1.2,26,1.2,M.stone,-233,13,-275,g);
 box(16,1.4,2,M.stone,-240,25,-275,g);
 for(let i=0;i<12;i++){const z=-360+i*16;box(.35,9,.35,M.chrome,-247,7,z,g,false);box(.35,9,.35,M.chrome,-233,7,z,g,false)}
 const arch=new THREE.Mesh(new THREE.TorusGeometry(88,1.1,8,40,Math.PI),M.chrome);
 arch.position.set(-240,3,-275);arch.rotation.y=Math.PI/2;g.add(arch)})();
/* street lights + signals + trees */
const lampHeads=[];
function lamp(x,z){cyl(.09,.12,6.4,M.black,x,3.2,z,scene,8);const h=new THREE.Mesh(new THREE.SphereGeometry(.32,10,8),glowMat(0xffd9a0,0));h.position.set(x,6.6,z);scene.add(h);lampHeads.push(h)}
for(let x=-620;x<=280;x+=46){lamp(x,25.5);lamp(x+23,42.5)}
for(let z=-400;z<=-60;z+=46)lamp(-231,z);
function signal(x,z,ry){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;scene.add(g);
 cyl(.08,.1,4.6,M.black,0,2.3,0,g,8);box(.55,1.5,.4,M.black,0,5.1,0,g);
 [0xff3b30,0xffcc00,0x2ee66b].forEach((c,i)=>{const s=new THREE.Mesh(new THREE.CircleGeometry(.16,12),glowMat(c,i===2?1.6:.25));s.position.set(0,5.55-i*.45,.21);g.add(s)})}
signal(14,25,Math.PI);signal(-14,43,0);signal(-226,20,Math.PI);signal(196,20,Math.PI);
function tree(x,z,s=1,palm=false){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
 if(palm){const t=cyl(.14,.22,7,M.trunk,0,3.5,0,g,8);t.rotation.z=.06;
  for(let i=0;i<8;i++){const f=new THREE.Mesh(new THREE.ConeGeometry(.5,4.6,5),M.leaf2);const a=i/8*Math.PI*2;
   f.position.set(Math.cos(a)*1.7,7.4,Math.sin(a)*1.7);f.rotation.z=Math.cos(a)*1.15;f.rotation.x=-Math.sin(a)*1.15;f.castShadow=true;g.add(f)}}
 else{cyl(.18,.3,3.2,M.trunk,0,1.6,0,g,8);
  [[0,4.6,0,2.3],[1.3,3.8,.5,1.6],[-1.2,3.9,-.4,1.5]].forEach(p=>{const c=new THREE.Mesh(new THREE.IcosahedronGeometry(p[3]*s,1),rnd()>.5?M.leaf:M.leaf2);c.position.set(p[0],p[1],p[2]);c.castShadow=true;g.add(c)})}
 return g}
for(let x=-90;x<=110;x+=18){if(Math.abs(x)>38)tree(x,18.5)}
[-52,-44,44,52].forEach(x=>tree(x,16,1,true));
for(let i=0;i<70;i++){const x=-700+rnd()*1250,z=-640+rnd()*820;
 if(z>-375&&z<-175)continue; if(Math.abs(z-34)<16||Math.abs(x+240)<16)continue; if(Math.hypot(x,z)<70)continue; tree(x,z,.8+rnd()*.7,rnd()>.75)}
/* district context blocks (background only, muted, not venues) */
const ctxMats=[0xffffff,0xe8ddca,0xd6e2e6,0xf0e2c8,0xdde8dd].map(c=>new THREE.MeshStandardMaterial({color:c,map:windowTex,roughness:.85}));
function contextBlocks(cx,cz,n,spread){for(let i=0;i<n;i++){const x=cx+(rnd()-.5)*spread,z=cz+(rnd()-.5)*spread*.6;
 if(Math.abs(z-34)<24||Math.abs(x+240)<22)continue;let near=false;for(const v of VENUES)if(Math.hypot(x-v.x,z-v.z)<62)near=true;if(near)continue;
 const w=16+rnd()*22,h=12+rnd()*38,d=16+rnd()*20;const b=box(w,h,d,pick(ctxMats),x,h/2,z);b.rotation.y=(rnd()-.5)*.12;
 const win=new THREE.Mesh(new THREE.PlaneGeometry(w*.82,h*.8),glowMat(0xffd9a0,.12));win.position.set(x,h/2,z+d/2+.06);scene.add(win)}}
contextBlocks(-240,-90,16,240);contextBlocks(90,-60,10,220);contextBlocks(-240,-470,10,240);contextBlocks(430,-480,8,180);contextBlocks(-500,40,8,220);
/* marked plots for venues not built yet (Phase order, no fake buildings) */
VENUES.slice(1).forEach((v,i)=>{
 const plot=new THREE.Mesh(new THREE.PlaneGeometry(72,52),M.plaza);plot.rotation.x=-Math.PI/2;plot.position.set(v.x,.03,v.z);plot.receiveShadow=true;scene.add(plot);
 const edge=new THREE.Mesh(new THREE.RingGeometry(26,27,48),glowMat(0xff7a1a,.7));edge.rotation.x=-Math.PI/2;edge.position.set(v.x,.08,v.z);scene.add(edge);
 signPlane(34,8.5,textTex([{t:v.n,size:86,y:88},{t:v.sub.toUpperCase()+' · PHASE '+(i+2),size:40,y:178,color:'#9fd8b4'}],1024,256),v.x,7,v.z+18,0,scene,.8);
 cyl(.18,.18,7,M.black,v.x-15,3.5,v.z+18);cyl(.18,.18,7,M.black,v.x+15,3.5,v.z+18);
 const tag=nameTag(v.n);tag.position.set(v.x,13,v.z);scene.add(tag)});

/* ---------- people: proper Ara characters (ported from MindCurator World) ----------
   Player: driver.glb with its own Idle/Walk/Run/Open door/Board/Alight/Sit clips.
   NPCs: Ara bodies (manager/host/DJ/bar staff/crowd) driven by shared motions.glb
   (Idle/Walk/Talk/Talk with gestures/Wave/Point/Sit idle). No capsule/blocky people.
   Crowd uses low-tri Ara bodies, counts scaled on mobile, mixers throttled by distance. */
const MOBILE=matchMedia('(pointer:coarse)').matches||innerWidth<760;
const gltfLoader=new GLTFLoader();
const araCache=new Map();
function loadGLB(url){if(!araCache.has(url))araCache.set(url,gltfLoader.loadAsync(url+'?v=5'));return araCache.get(url)}
const motionsReady=loadGLB('assets/npc/motions.glb').then(g=>{const m={};for(const c of g.animations)m[c.name]=c;return m}).catch(()=>({}));
function cloneSkinned(src){const dst=src.clone(true),bones={},made=new Map();
 dst.traverse(o=>{if(o.isBone)bones[o.name]=o});
 dst.traverse(o=>{if(!o.isSkinnedMesh)return;let sk=made.get(o.skeleton);
  if(!sk){sk=new THREE.Skeleton(o.skeleton.bones.map(b=>bones[b.name]),o.skeleton.boneInverses);made.set(o.skeleton,sk)}
  o.bind(sk,o.bindMatrix)});return dst}
const blobTex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');
 const gr=g.createRadialGradient(32,32,1,32,32,32);gr.addColorStop(0,'rgba(0,0,0,.8)');gr.addColorStop(.5,'rgba(0,0,0,.4)');gr.addColorStop(1,'rgba(0,0,0,0)');
 g.fillStyle=gr;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
const blobGeo=new THREE.PlaneGeometry(1,1);blobGeo.rotateX(-Math.PI/2);
const blobMat=new THREE.MeshBasicMaterial({map:blobTex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,toneMapped:false});
const CROWD_MODELS=['street-man-68','street-man-33','office-staff-man-45','manager-woman'];
const TINTS=[0xffffff,0xd8e6ff,0xffe2c4,0xc9f0d4,0xf3c6d3,0xcfc4ff,0xfff3b0,0xb8d8d8];
const araPeople=[];let playerAraReady=null;
const MODE_CLIP={idle:'Idle',walk:'Walk',run:'Run',talk:'Talk',talk2:'Talk with gestures',wave:'Wave',point:'Point',
 sit:'Sit idle',dance:'Talk with gestures',dj:'Talk with gestures',work:'Talk with gestures'};
function person(opts={}){const g=new THREE.Group();
 const holder=new THREE.Group();g.add(holder);
 const blob=new THREE.Mesh(blobGeo,blobMat);blob.position.y=.025;blob.scale.set(.9,1,.9);blob.renderOrder=2;g.add(blob);
 if(opts.tag){const t=nameTag(opts.tag);t.position.y=2.35;g.add(t)}
 const e={g,holder,blob,mode:'idle',speed:0,phase:rnd()*Math.PI*2,mixer:null,actions:{},weights:{},once:null,onceT:0,onceW:0,
   key:opts.key||null,frame:araPeople.length%2,baseY:0};
 g.userData.ara=e;araPeople.push(e);
 const model=opts.model||pick(CROWD_MODELS);
 const ready=(async()=>{try{
   const gltf=await loadGLB(opts.player?'assets/char/driver.glb':'assets/npc/'+model+'.glb');
   const clips=opts.player?Object.fromEntries(gltf.animations.map(c=>[c.name,c])):await motionsReady;
   const body=cloneSkinned(gltf.scene);
   let top=1.77;body.updateMatrixWorld(true);
   body.traverse(o=>{if(o.name==='HeadTop_End')top=o.getWorldPosition(new THREE.Vector3()).y});
   const H=opts.height||(1.66+rnd()*.16);body.scale.setScalar(H/Math.max(.5,top));
   const tint=opts.tint!==undefined?opts.tint:(opts.player||opts.noTint?null:pick(TINTS));
   body.traverse(o=>{if(!o.isMesh)return;o.frustumCulled=false;o.castShadow=false;o.receiveShadow=false;
     const mats=Array.isArray(o.material)?o.material:[o.material];
     o.material=mats.map(m=>{let mm=m;
       if(tint&&/outfit|shirt|tee|jeans|trousers|suit/i.test(m.name||'')){mm=m.clone();mm.color=m.color.clone().multiply(new THREE.Color(tint))}
       if(/hair/i.test(mm.name||'')){if(mm===m)mm=m.clone();mm.transparent=true;mm.alphaTest=.08;mm.depthWrite=true}
       else if(mm.transparent)mm.depthWrite=false;
       mm.metalness=0;mm.envMapIntensity=.55;return mm});
     if(!Array.isArray(o.material)&&o.material.length===1)o.material=o.material[0]});
   holder.add(body);e.body=body;
   e.mixer=new THREE.AnimationMixer(body);
   for(const mode of ['idle','walk','run','talk','talk2','wave','point','sit']){let name=MODE_CLIP[mode];
     if(opts.player&&mode==='sit')name='Sit idle (chair)';
     const clip=clips[name];if(!clip||e.actions[mode])continue;
     const a=e.mixer.clipAction(clip);a.play();a.setEffectiveWeight(mode==='idle'?1:0);
     a.time=rnd()*clip.duration;e.actions[mode]=a;e.weights[mode]=mode==='idle'?1:0}
   if(opts.player){for(const [key,name] of [['door','Open door'],['board','Board SUV (driver)'],['alight','Alight from SUV (driver)']]){
     const clip=clips[name];if(!clip)continue;const a=e.mixer.clipAction(clip);
     a.setLoop(THREE.LoopOnce,1);a.clampWhenFinished=true;e.actions[key]=a}}
   e.ready=true;return true;
  }catch(err){console.info('Ara character failed to load',model,err&&err.message);return false}})();
 if(opts.player)playerAraReady=ready;
 return g}
function playOnce(p,key){const e=p.userData.ara,a=e&&e.actions[key];if(!a)return 0;
 if(e.once)e.once.stop();a.reset();a.timeScale=1.15;a.play();a.setEffectiveWeight(0);
 e.once=a;e.onceT=a.getClip().duration/1.15;return e.onceT}
function animPerson(p,t,mode,speed=1){const e=p.userData.ara;if(!e)return;
 e.mode=mode;e.speed=speed}
let araFrame=0;
function updateAra(dt,t){araFrame++;
 for(const e of araPeople){if(!e.mixer)continue;
  const wp=e.g.getWorldPosition(new THREE.Vector3());
  const dist=wp.distanceTo(player.position);
  const keyPerson=e.key==='player'||e.key==='manager'||e.key==='host'||e.key==='dj';
  if(!keyPerson&&dist>95)continue;                       /* far crowd: no mixer cost */
  if(!keyPerson&&dist>38&&(araFrame+e.frame)%2)continue; /* mid crowd: half rate */
  const step=(!keyPerson&&dist>38)?dt*2:dt;
  let want=e.mode;
  if(want==='dance'||want==='dj'||want==='work')want='talk2'; /* same Ara clip, bounce differs */
  if(want==='walk'&&e.speed>1.4&&e.actions.run)want='run';
  if(!e.actions[want])want=e.actions.idle?'idle':Object.keys(e.actions)[0];
  for(const mode in e.weights){e.weights[mode]+=((mode===want?1:0)-e.weights[mode])*Math.min(1,step*7);
    if(e.actions[mode])e.actions[mode].setEffectiveWeight(e.weights[mode]*(1-e.onceW))}
  if(e.once){e.onceT-=step;e.onceW+=((e.onceT>.25?1:0)-e.onceW)*Math.min(1,step*9);
    e.once.setEffectiveWeight(e.onceW);
    if(e.onceT<=0){e.once.stop();e.once=null;e.onceW=0}}
  if(e.actions.walk)e.actions.walk.timeScale=clamp(e.speed/1.45,.6,2.4);
  if(e.actions.run)e.actions.run.timeScale=clamp((e.speed*3.4)/4.2,.7,2);
  if(e.actions.talk2)e.actions.talk2.timeScale=e.mode==='dj'?1.5:e.mode==='dance'?1.35:1;
  e.mixer.update(step);
  /* beat bounce for dance floor / DJ (Ara has no dance clip: gestures + bounce) */
  if(e.mode==='dance')e.holder.position.y=Math.abs(Math.sin(t*4.6+e.phase))*.13;
  else if(e.mode==='dj')e.holder.position.y=Math.abs(Math.sin(t*4.6))*.06;
  else e.holder.position.y=0;
  if(e.mode==='dance')e.holder.rotation.y=Math.sin(t*1.15+e.phase)*.35;
  else e.holder.rotation.y=0}}
const animated=[]; // {p,mode}

/* ---------- ZAYA building (from full-view refs: corner block, balconies, black frontage) ---------- */
const Z={w:66,d:46,h:24,front:16}; // front wall z=16, interior z -30..16
const zaya=new THREE.Group();scene.add(zaya);
/* upper residential block */
box(Z.w,15,Z.d,M.cream,0,9+7.5,-7,zaya);
box(Z.w+2,1,Z.d+2,M.stone,0,24.4,-7,zaya);
for(let f=0;f<3;f++){const y=12.2+f*4.6;
 box(Z.w+.6,.35,3.2,M.stone,0,y-1.5,Z.front+1.4,zaya); // balcony slab
 box(Z.w+.6,1,.12,M.darkGlass,0,y-.6,Z.front+2.9,zaya,false);
 for(let i=0;i<9;i++){const x=-28+i*7;const win=box(4.4,3.2,.18,f%2?M.darkGlass:glowMat(0xffd9a0,.35),x,y+.6,Z.front+.1,zaya,false)}}
/* side windows */
for(let f=0;f<3;f++)for(let i=0;i<5;i++){box(.18,3.2,4.4,M.darkGlass,-Z.w/2-.1,12.8+f*4.6,-24+i*9,zaya,false);box(.18,3.2,4.4,M.darkGlass,Z.w/2+.1,12.8+f*4.6,-24+i*9,zaya,false)}
/* ground black frontage with glass, door gap centre */
box(26,9,.8,M.black,-20,4.5,Z.front,zaya);box(26,9,.8,M.black,20,4.5,Z.front,zaya);box(14,2.6,.8,M.black,0,7.7,Z.front,zaya);
for(let i=0;i<4;i++){box(5,6.4,.15,glowMat(0x1d5c38,.5),-29.5+i*6.4,3.4,Z.front+.45,zaya,false);box(5,6.4,.15,glowMat(0x1d5c38,.5),10.3+i*6.4,3.4,Z.front+.45,zaya,false)}
/* door frame + open glass doors */
box(.5,6.4,.6,M.chrome,-3.4,3.2,Z.front,zaya);box(.5,6.4,.6,M.chrome,3.4,3.2,Z.front,zaya);
const doorL=box(3.1,6.2,.12,M.darkGlass,-4.6,3.1,Z.front+1.2,zaya,false);doorL.rotation.y=.7;
const doorR=box(3.1,6.2,.12,M.darkGlass,4.6,3.1,Z.front+1.2,zaya,false);doorR.rotation.y=-.7;
/* GIANT marble ZAYA sign */
const fascia=signPlane(36,3.1,textTex([{t:'Z A Y A',size:190,y:100,spacing:18},{t:"SYDNEY'S NO.1 SATURDAY",size:46,y:226,color:'#0d7a43'}],1400,300,'#f2efe8','#141414','#ff7a1a',true),0,8.35,Z.front+4.35,0,zaya,.55);fascia.rotation.x=-.18;
box(48,.5,2.4,M.black,0,5.1,Z.front+1.2,zaya); // canopy
[-16,16].forEach(x=>cyl(.14,.14,5,M.chrome,x,2.5,Z.front+2.2,zaya,8));
/* rope queue */
const queuePeople=[];
[-7.5,7.5].forEach(x=>{for(let i=0;i<4;i++)cyl(.07,.07,1,M.chrome,x,.5,20+i*3.4,scene,8);
 const rope=cyl(.05,.05,10.4,glowMat(0x0d7a43,.4),x,.95,25.1,scene,6);rope.rotation.x=Math.PI/2});
for(let i=0;i<(MOBILE?8:11);i++){const p=person({});p.position.set((i%2?2.6:-2.6)+(rnd()-.5),0,21.5+i*1.65);p.rotation.y=Math.PI+(rnd()-.5)*.5;scene.add(p);queuePeople.push(p);animated.push({p,mode:'idle'})}
const host=person({model:'office-staff-man-30',height:1.8,noTint:true,tag:'Door Host',key:'host'});host.position.set(4.8,0,19);host.rotation.y=.4;scene.add(host);animated.push({p:host,mode:'idle'});
const beacon=new THREE.Mesh(new THREE.CylinderGeometry(1.6,1.6,26,20,1,true),new THREE.MeshBasicMaterial({color:0xff7a1a,transparent:true,opacity:.22,side:THREE.DoubleSide,depthWrite:false}));
beacon.position.set(0,13,20);scene.add(beacon);

/* ---------- ZAYA interior ---------- */
const interior=new THREE.Group();scene.add(interior);
const floor=new THREE.Mesh(new THREE.PlaneGeometry(64,44),new THREE.MeshStandardMaterial({map:darkMarbleTex,color:0xffffff,roughness:.16,metalness:.18,envMapIntensity:1.1}));
floor.rotation.x=-Math.PI/2;floor.position.set(0,.06,-7);floor.receiveShadow=true;interior.add(floor);
const dance=new THREE.Mesh(new THREE.PlaneGeometry(26,24),glowMat(0x0d5c33,.55));dance.rotation.x=-Math.PI/2;dance.position.set(0,.09,-9);interior.add(dance);
for(let i=0;i<6;i++)for(let j=0;j<5;j++){const tile=new THREE.Mesh(new THREE.PlaneGeometry(3.9,4.4),glowMat((i+j)%3?0x0d7a43:0xff7a1a,.35));
 tile.rotation.x=-Math.PI/2;tile.position.set(-10.5+i*4.2,.11,-18.5+j*4.7);interior.add(tile)}
/* walls + ceiling */
box(64,9,.6,M.black,0,4.5,-29.5,interior);box(.6,9,46,M.black,-32,4.5,-7,interior);box(.6,9,46,M.black,32,4.5,-7,interior);
box(64,.5,46,new THREE.MeshStandardMaterial({color:0x0e1511,roughness:1}),0,9.1,-7,interior,false);
solid(0,-29.8,66,1.4);solid(-32.3,-7,1.4,48);solid(32.3,-7,1.4,48);
solid(-20,16,27,1.6);solid(20,16,27,1.6); // front wall, door gap centre
/* palm / greenery ceiling */
for(let i=0;i<46;i++){const x=-29+rnd()*58,z=-27+rnd()*40;
 const s=new THREE.Mesh(new THREE.IcosahedronGeometry(.9+rnd()*1.1,1),rnd()>.45?M.leaf:M.leaf2);
 s.position.set(x,8.2-rnd()*.7,z);s.castShadow=false;interior.add(s);
 if(i%3===0)for(let k=0;k<5;k++){const f=new THREE.Mesh(new THREE.ConeGeometry(.32,3.4,5),M.leaf2);const a=k/5*Math.PI*2;
  f.position.set(x+Math.cos(a)*1.2,7.7,z+Math.sin(a)*1.2);f.rotation.z=Math.cos(a)*1.2;f.rotation.x=-Math.sin(a)*1.2;interior.add(f)}}
/* hanging Edison bulbs */
for(let i=0;i<26;i++){const x=-27+rnd()*54,z=-26+rnd()*38;cyl(.02,.02,1.1,M.black,x,8.4,z,interior,4);
 const b=new THREE.Mesh(new THREE.SphereGeometry(.14,8,8),glowMat(0xffc37a,.9));b.position.set(x,7.8,z);interior.add(b)}
/* DJ stage + orange neon */
box(20,1.1,6,M.black,0,.55,-25.5,interior);solid(0,-25.5,20,6);
box(7,1.15,1.6,M.black,0,1.7,-24.6,interior);
[-7.5,7.5].forEach(x=>{box(2.2,4.6,1.6,M.black,x,2.3,-26.5,interior);
 [1.2,2.5,3.8].forEach(y=>{const c=new THREE.Mesh(new THREE.CircleGeometry(.55,16),M.darkGlass);c.position.set(x,y,-25.68);interior.add(c)})});
signPlane(24,5.4,textTex([{t:'ZAYA',size:170,y:110,spacing:20}],1200,260,'#050505','#ff8c2e',null),0,6.6,-29.1,0,interior,1.5);
signPlane(15,3.2,textTex([{t:'WELCOME TO ZAYA',size:74,y:80}],1100,170,'#07130c','#bff0cf','#ff7a1a'),0,7.6,15.4,Math.PI,interior,.9);
const dj=person({model:'street-man-33',height:1.78,noTint:true,tag:'DJ Stevie',key:'dj'});dj.position.set(0,1.1,-25.8);interior.add(dj);animated.push({p:dj,mode:'dj'});
/* light beams */
const beams=[];
[[-9,-22],[9,-22],[-9,2],[9,2],[0,-10]].forEach((p,i)=>{
 const beam=new THREE.Mesh(new THREE.ConeGeometry(3.4,15,18,1,true),
  new THREE.MeshBasicMaterial({color:i%2?0xff7a1a:0x2ee66b,transparent:true,opacity:.13,side:THREE.DoubleSide,depthWrite:false}));
 beam.position.set(p[0],4.6,p[1]);beam.rotation.z=.35;interior.add(beam);beams.push(beam)});
const clubLights=[];
[[0xff7a1a,0,7.5,-18],[0x2ee66b,-14,7.5,-4],[0x2ee66b,14,7.5,-4],[0xffc37a,0,7.5,8]].forEach(a=>{
 const L=new THREE.PointLight(a[0],0,42,1.6);L.position.set(a[1],a[2],a[3]);interior.add(L);clubLights.push(L)});
/* long backlit bar (left) + staff */
box(3,1.25,30,M.black,-27.5,.62,-7,interior);box(3.5,.18,30.6,M.marble,-27.5,1.32,-7,interior);solid(-27.5,-7,3.6,31);
box(.5,6.5,30,M.black,-31.2,3.25,-7,interior);
for(let s=0;s<3;s++){box(.7,.12,29,M.chrome,-30.6,2.2+s*1.5,-7,interior,false);
 for(let i=0;i<22;i++){const b=cyl(.11,.13,.75,glowMat(pick([0xff7a1a,0x2ee66b,0xffd9a0,0x7ad0ff]),.8),-30.6,2.65+s*1.5,-20.5+i*1.25,interior,7);b.castShadow=false}}
signPlane(18,3,textTex([{t:'ZAYA BAR',size:92,y:80,spacing:14}],1000,180,'#050505','#f5f2ea','#ff7a1a'),-30.85,7.6,-7,Math.PI/2,interior,.9);
for(let i=0;i<4;i++){const st=person({model:i%2?'cafe-worker-woman-26':'manager-woman',height:1.7,noTint:true,tag:i?'Bar Staff':'Bar Manager'});st.position.set(-29.6,0,-17+i*6.5);st.rotation.y=Math.PI/2;interior.add(st);animated.push({p:st,mode:'work'})}
/* EXACTLY 14 numbered VIP booths */
const booths=[];
function booth(n,x,z,ry){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;interior.add(g);
 const couchM=new THREE.MeshStandardMaterial({color:0x14301f,roughness:.75});
 box(4.6,.75,1.5,couchM,0,.55,-1,g);box(4.6,1.7,.45,couchM,0,1.25,-1.75,g);
 box(.45,1.15,2.4,couchM,-2.35,.85,-.7,g);box(.45,1.15,2.4,couchM,2.35,.85,-.7,g);
 box(2.6,.14,1.2,M.marble,0,.78,.55,g);box(2.2,.7,.9,M.black,0,.36,.55,g);
 const bucket=cyl(.42,.32,.55,M.chrome,-.7,1.12,.55,g,12);
 const bottle=cyl(.1,.13,.85,glowMat(0xffc37a,1),-.7,1.75,.55,g,8);bottle.rotation.z=.18;
 [.35,.75].forEach(dx=>cyl(.05,.08,.42,M.darkGlass,dx,1.05,.55,g,7));
 signPlane(1.7,1.15,textTex([{t:'VIP',size:52,y:48},{t:String(n),size:86,y:132,color:'#ff7a1a'}],340,220,'#0a0f0c','#ffffff',null),0,3.1,-1.95,0,g,1);
 /* sparkler */
 const sp=new THREE.Points(new THREE.BufferGeometry(),new THREE.PointsMaterial({color:0xffd27a,size:.14,transparent:true,opacity:.95}));
 const pos=new Float32Array(42*3);for(let i=0;i<42;i++){pos[i*3]=-.7+(rnd()-.5)*.9;pos[i*3+1]=2.15+rnd()*.8;pos[i*3+2]=.55+(rnd()-.5)*.9}
 sp.geometry.setAttribute('position',new THREE.BufferAttribute(pos,3));g.add(sp);
 booths.push({n,g,spark:sp});
 for(let i=0;i<(MOBILE?1:2);i++){const p=person({});p.position.set(-.8+i*1.6,.25,-.95);p.rotation.y=(rnd()-.5)*.4;g.add(p);animated.push({p,mode:'sit'})}
 solid(x,z,5.4,4.2)}
let bn=1;
for(let i=0;i<5;i++)booth(bn++,24.5,-20+i*8.4,-Math.PI/2);       // right wall 1-5
for(let i=0;i<5;i++)booth(bn++,-20.5,-20+i*8.4,Math.PI/2);      // left of dance floor 6-10 (bar behind)
for(let i=0;i<2;i++)booth(bn++,-15+i*30,-25.5,0);               // stage sides 11-12... adjusted below
booth(bn++,17,10.5,Math.PI);booth(bn++,-17,10.5,Math.PI);       // lounge front 13-14
/* lounge tables */
[[-8,10],[8,10],[0,11.5]].forEach(p=>{cyl(1.1,1.1,.14,M.marble,p[0],.95,p[1],interior,16);cyl(.12,.16,.95,M.chrome,p[0],.48,p[1],interior,8);
 for(let i=0;i<(MOBILE?2:3);i++){const a=i/3*Math.PI*2;const st=person({});st.position.set(p[0]+Math.cos(a)*1.8,0,p[1]+Math.sin(a)*1.8);st.rotation.y=-a+Math.PI/2;interior.add(st);animated.push({p:st,mode:'idle'})}});
/* packed dance crowd */
const crowd=[];
for(let i=0;i<(MOBILE?26:44);i++){const p=person({});p.position.set(-11.5+rnd()*23,0,-19+rnd()*21);p.rotation.y=rnd()*Math.PI*2;interior.add(p);crowd.push(p);animated.push({p,mode:'dance'})}
/* manager */
const manager=person({model:'manager-m',height:1.78,noTint:true,tag:'ZAYA Manager',key:'manager'});
manager.position.set(6,0,12);manager.rotation.y=0;interior.add(manager);animated.push({p:manager,mode:'idle'});

/* ---------- designer-grade detail pass (samples 01 day / 02 night / 03 interior) ---------- */
(function detailPass(){
 const iron=new THREE.MeshStandardMaterial({color:0x14171a,roughness:.45,metalness:.7});
 const brass=new THREE.MeshStandardMaterial({color:0xc9973f,roughness:.3,metalness:.9});
 const warmWin=glowMat(0xffc37a,.85), warmWin2=glowMat(0xffe3b0,.6);
 const glassMat=new THREE.MeshStandardMaterial({color:0x9fd8c8,roughness:.08,metalness:.4,transparent:true,opacity:.32,envMapIntensity:1.4});
 const shrubM=[M.leaf,M.leaf2,new THREE.MeshStandardMaterial({color:0x14532d,roughness:1})];
 const shrub=(x,y,z,r,parent=scene)=>{const s=new THREE.Mesh(new THREE.IcosahedronGeometry(r,1),pick(shrubM));
   s.position.set(x,y,z);s.scale.y=.78;s.castShadow=true;parent.add(s);return s};
 /* ===== facade: cornices, pilasters, parapet, chimneys ===== */
 [9.15,14.55,19.15].forEach(y=>{box(Z.w+1.6,.42,Z.d+1.6,M.stone,0,y,-7,zaya);
   box(Z.w+2.2,.22,Z.d+2.2,M.cream,0,y+.32,-7,zaya)});
 box(Z.w+2.4,.7,Z.d+2.4,M.stone,0,24.9,-7,zaya);                 // parapet cap
 box(Z.w+1,.5,Z.d+1,M.cream,0,25.45,-7,zaya);
 [-26,26].forEach(x=>{box(3.4,3.2,3.4,M.cream,x,27,-18,zaya);box(3.9,.5,3.9,M.stone,x,28.8,-18,zaya)}); // chimneys
 for(let i=0;i<10;i++){const x=-31.5+i*7;box(1.1,15,.55,M.cream,x,16.5,Z.front+.22,zaya)} // pilasters
 [-Z.w/2-.25,Z.w/2+.25].forEach(x=>{for(let i=0;i<6;i++)box(.55,15,1.1,M.cream,x,16.5,-26+i*7.6,zaya)});
 /* ===== windows: frames, mullions, sills, shutters, curtains, balcony rails ===== */
 const railPostGeo=new THREE.BoxGeometry(.07,1.05,.07);
 for(let f=0;f<3;f++){const y=12.2+f*4.6,wy=y+.6;
  for(let i=0;i<9;i++){const x=-28+i*7;
   box(4.9,3.7,.22,iron,x,wy,Z.front+.06,zaya,false);                       // frame
   const gl=box(4.3,3.15,.1,(i+f)%3?warmWin:warmWin2,x,wy,Z.front+.16,zaya,false); // warm lit interior
   box(.12,3.15,.08,iron,x,wy,Z.front+.24,zaya,false);                      // mullions
   box(4.3,.12,.08,iron,x,wy+.5,Z.front+.24,zaya,false);
   box(5.3,.28,.7,M.stone,x,wy-1.95,Z.front+.3,zaya);                       // sill
   if(f<2){box(1.05,3.5,.14,iron,x-3.05,wy,Z.front+.14,zaya,false);        // shutters
           box(1.05,3.5,.14,iron,x+3.05,wy,Z.front+.14,zaya,false);
           for(let sl=0;sl<6;sl++){box(.9,.09,.05,M.black,x-3.05,wy-1.4+sl*.55,Z.front+.23,zaya,false);
                                  box(.9,.09,.05,M.black,x+3.05,wy-1.4+sl*.55,Z.front+.23,zaya,false)}}
   if((i*3+f)%4===0)box(1.5,3.1,.06,new THREE.MeshStandardMaterial({color:0xf3ead8,roughness:.9}),x-1.35,wy,Z.front+.2,zaya,false); // curtain
   /* wall sconce between windows on balcony floors */
   if(f<2&&i<8){const sc=new THREE.Mesh(new THREE.SphereGeometry(.17,10,8),glowMat(0xffc37a,1.1));
     sc.position.set(x+3.5,wy+.9,Z.front+.55);zaya.add(sc);box(.12,.5,.3,brass,x+3.5,wy+.55,Z.front+.35,zaya,false)}
  }
  /* balcony railing: posts + handrail + planter boxes (top floor: juliet rails) */
  const railZ=Z.front+2.9,railY=y-.55;
  box(Z.w+.6,.14,.14,iron,0,railY+.55,railZ,zaya,false);
  box(Z.w+.6,.1,.1,iron,0,railY-.45,railZ,zaya,false);
  const posts=new THREE.InstancedMesh(railPostGeo,iron,90);const m4=new THREE.Matrix4();
  for(let i=0;i<90;i++){m4.setPosition(-32.5+i*.73,railY,railZ);posts.setMatrixAt(i,m4)}
  posts.instanceMatrix.needsUpdate=true;zaya.add(posts);
  if(f<2)for(let i=0;i<7;i++){const x=-27+i*9;box(4.6,.65,.8,M.black,x,railY-.75,railZ-.15,zaya);
    shrub(x-1.4,railY-.25,railZ-.15,.75,zaya);shrub(x+.2,railY-.15,railZ-.1,.9,zaya);shrub(x+1.6,railY-.28,railZ-.15,.7,zaya)}
 }
 /* side windows frames */
 for(let f=0;f<3;f++)for(let i=0;i<5;i++){const y=12.8+f*4.6,z=-24+i*9;
  [-1,1].forEach(sd=>{box(.2,3.7,4.9,iron,sd*(Z.w/2+.08),y,z,zaya,false);
   box(.1,3.15,4.3,(i+f)%2?warmWin:M.darkGlass,sd*(Z.w/2+.18),y,z,zaya,false);
   box(.08,3.15,.12,iron,sd*(Z.w/2+.26),y,z,zaya,false)})}
 /* ===== ground frontage: glass mullions, awning, planters, uplights ===== */
 for(let i=0;i<17;i++){const x=-32+i*4;if(Math.abs(x)<4.4)continue;
   box(.32,7.6,.32,iron,x,3.8,Z.front+.55,zaya,false)}                    // mullion columns
 box(64,.4,.4,iron,0,7.55,Z.front+.55,zaya,false);                        // transom
 box(64,.5,.5,iron,0,.28,Z.front+.55,zaya,false);                         // plinth
 const awn=box(60,.18,5.2,new THREE.MeshStandardMaterial({color:0x173d28,roughness:.7}),0,7.9,Z.front+2.7,zaya);
 awn.rotation.x=.22;                                                      // sloped awning
 box(60,.16,.16,glowMat(0xffb45e,1.2),0,7.28,Z.front+5.15,zaya,false);   // awning underlight strip
 for(let i=0;i<9;i++){const x=-28+i*7;const rod=cyl(.035,.035,4.6,iron,x,8.6,Z.front+3.4,zaya,6);rod.rotation.x=1.05}
 [-1,1].forEach(sd=>{for(let i=0;i<4;i++){const x=sd*(10.5+i*6.8);
   box(6.2,1.05,1.5,M.black,x,.55,Z.front+2.1,scene);                     // planter boxes
   shrub(x-2,1.35,Z.front+2.1,.95);shrub(x,1.55,Z.front+2.1,1.15);shrub(x+2,1.35,Z.front+2.1,.95);
   const up=new THREE.Mesh(new THREE.SphereGeometry(.14,8,8),glowMat(0x2ee66b,1.4));
   up.position.set(x,1.15,Z.front+2.95);scene.add(up)}});                 // green uplights
 /* blade sign at corner */
 signPlane(2.2,7.5,textTex([{t:'Z',size:150,y:70},{t:'A',size:150,y:190},{t:'Y',size:150,y:310},{t:'A',size:150,y:430}],260,520,'#0a0f0c','#f5f2ea',null),
   Z.w/2+1.4,12.5,Z.front+.4,Math.PI/2,zaya,.9);
 /* ===== entrance: arched canopy, steps, rails, sconces, podium, menu ===== */
 const canopySlab=box(10.5,.28,5.4,new THREE.MeshStandardMaterial({color:0x14532d,roughness:.5}),0,7.05,Z.front+2.6,scene);
 canopySlab.rotation.x=.16;
 const canopyUnder=box(10.3,.1,5.2,new THREE.MeshStandardMaterial({color:0x2a1a08,emissive:0xff9a3c,emissiveIntensity:.8}),0,6.88,Z.front+2.6,scene,false);
 canopyUnder.rotation.x=.16;nightMats.push({m:canopyUnder.material,base:.8});
 const arch=new THREE.Mesh(new THREE.TorusGeometry(4.4,.32,10,28,Math.PI),
   new THREE.MeshStandardMaterial({color:0x14532d,roughness:.45,metalness:.25}));
 arch.position.set(0,6.75,Z.front+5.15);arch.castShadow=true;scene.add(arch);
 const archGlow=new THREE.Mesh(new THREE.TorusGeometry(4.05,.1,8,28,Math.PI),glowMat(0xffb45e,1.25));
 archGlow.position.set(0,6.75,Z.front+5.2);scene.add(archGlow);
 [-4.4,4.4].forEach(x=>cyl(.16,.2,6.75,iron,x,3.37,Z.front+5.15,scene,10));
 for(let i=0;i<3;i++)box(9.5-i*1.1,.22,1.15,M.stone,0,.11+i*.22,Z.front+4.6-i*1.05,scene); // entrance steps
 [-4.6,4.6].forEach(x=>{const r=cyl(.05,.05,4.4,brass,x,1.15,Z.front+3.6,scene,8);r.rotation.x=1.25;
   cyl(.06,.06,1.15,brass,x,.6,Z.front+5.4,scene,8);cyl(.06,.06,1.5,brass,x,.8,Z.front+1.9,scene,8)});
 [-5.6,5.6].forEach(x=>{const sc=new THREE.Mesh(new THREE.SphereGeometry(.24,12,10),glowMat(0xffc37a,1.3));
   sc.position.set(x,4.9,Z.front+.8);scene.add(sc);box(.16,.7,.4,brass,x,4.35,Z.front+.55,scene,false)});
 box(1.1,1.25,.7,new THREE.MeshStandardMaterial({map:woodTex,roughness:.6}),6.4,.62,19.6,scene); // host podium
 signPlane(1.5,2.1,textTex([{t:'ZAYA',size:64,y:52},{t:'SAT 10PM-3AM',size:34,y:118,color:'#9fd8b4'},{t:'VIP BOOTHS',size:34,y:168}],320,440,'#0a0f0c','#ffffff','#ff7a1a'),
   -6.6,1.35,19.8,.35,scene,.7);                                          // menu board
 /* door handles */
 [-.45,.45].forEach(x=>{const h=cyl(.045,.045,1.7,brass,x,3.1,Z.front+.75,scene,8)});
 /* ===== street furniture + pavement plaza + crossing ===== */
 const plaza=new THREE.Mesh(new THREE.PlaneGeometry(96,17),new THREE.MeshStandardMaterial({map:M.walk.map,roughness:.9}));
 plaza.rotation.x=-Math.PI/2;plaza.position.set(0,.035,23.5);plaza.receiveShadow=true;scene.add(plaza);
 for(let i=0;i<6;i++){const s=new THREE.Mesh(new THREE.PlaneGeometry(1.1,9),M.white);
   s.rotation.x=-Math.PI/2;s.position.set(42+i*2.6,.06,34);scene.add(s)} // zebra crossing
 [-38,38].forEach(x=>{box(4.6,.16,1.1,new THREE.MeshStandardMaterial({map:woodTex,roughness:.7}),x,.75,21,scene);
   box(4.6,.9,.14,new THREE.MeshStandardMaterial({map:woodTex,roughness:.7}),x,1.25,20.5,scene);
   [-1.9,1.9].forEach(dx=>box(.16,.75,.9,iron,x+dx,.38,21,scene))});      // benches
 [-34,34].forEach(x=>{cyl(.42,.36,1.05,iron,x,.52,24,scene,12);cyl(.46,.46,.12,iron,x,1.1,24,scene,12)}); // bins
 for(let i=0;i<5;i++){const x=-46+i*2.2;const hoop=new THREE.Mesh(new THREE.TorusGeometry(.75,.05,8,18,Math.PI),chromeMat());
   hoop.position.set(x,0,22);scene.add(hoop)}                              // bike hoops
 function chromeMat(){return M.chrome}
 for(let i=0;i<9;i++){const x=-40+i*10;if(Math.abs(x)<7)continue;
   cyl(.14,.17,.95,iron,x,.48,27.5,scene,10);
   const cap=new THREE.Mesh(new THREE.SphereGeometry(.16,10,8),glowMat(0xffd9a0,.8));cap.position.set(x,1.02,27.5);scene.add(cap)} // bollards
 /* big street trees framing facade (sample) */
 [[-44,20],[46,19],[-58,26],[60,27]].forEach(p=>{const g=tree(p[0],p[1],1.5,false);g.scale.setScalar(1.7)});

 /* ===== interior: marble columns + green walls + wall panels ===== */
 const marbleMat=new THREE.MeshStandardMaterial({map:M.marble.map,roughness:.28,metalness:.05,envMapIntensity:.9});
 [[-16.5,-22],[16.5,-22],[-16.5,6],[16.5,6]].forEach(p=>{
   box(2.2,9,2.2,marbleMat,p[0],4.5,p[1],interior);
   box(2.45,.55,2.45,iron,p[0],7.6,p[1],interior,false);
   box(2.45,.55,2.45,iron,p[0],.5,p[1],interior,false);
   for(let i=0;i<7;i++)shrub(p[0]+(rnd()-.5)*2.4,2.2+i*.95,p[1]+(rnd()-.5)*2.4,.62,interior)});
 /* green living-wall panels on side walls */
 [-31.6,31.6].forEach(x=>{for(let i=0;i<4;i++){const z=-22+i*10;
   box(.25,6.4,7.6,new THREE.MeshStandardMaterial({color:0x10281a,roughness:1}),x,4.4,z,interior,false);
   for(let k=0;k<9;k++)shrub(x+(x<0?.45:-.45),2+rnd()*5,z-3+rnd()*6,.55+rnd()*.4,interior);
   box(.12,6.4,.12,glowMat(0xffb45e,.9),x+(x<0?.3:-.3),4.4,z-3.9,interior,false)}});
 /* LED screens side walls */
 [-31.5,31.5].forEach((x,i)=>signPlane(11,4.6,textTex(
   [{t:'ZAYA',size:120,y:88,spacing:14},{t:'SATURDAY 10PM - 3AM',size:44,y:178,color:'#9fd8b4'}],1000,300,'#04120a','#ffffff','#ff7a1a'),
   x,6.9,-8,i? -Math.PI/2:Math.PI/2,interior,1.1));
 /* ===== ceiling: beams, LED strips, rattan pendants, hanging vines ===== */
 for(let i=0;i<6;i++)box(64,.45,.7,iron,0,8.75,-26+i*7.6,interior,false);
 for(let i=0;i<5;i++){box(58,.09,.09,glowMat(i%2?0xff7a1a:0x2ee66b,1.25),0,8.48,-22.2+i*7.6,interior,false);
   box(.09,.09,40,glowMat(i%2?0x2ee66b:0xff7a1a,.9),-24+i*12,8.48,-7,interior,false)}
 const rattan=new THREE.MeshStandardMaterial({color:0xb07a45,roughness:.9,wireframe:true});
 for(let i=0;i<14;i++){const x=-26+(i%7)*8.6,z=i<7?-16:4;
   cyl(.025,.025,1.5,iron,x,8.1,z,interior,5);
   const shade=new THREE.Mesh(new THREE.SphereGeometry(.55,12,9),rattan);shade.position.set(x,7.15,z);interior.add(shade);
   const bulb=new THREE.Mesh(new THREE.SphereGeometry(.17,10,8),glowMat(0xffc37a,1.2));bulb.position.set(x,7.1,z);interior.add(bulb)}
 for(let i=0;i<60;i++){const x=-30+rnd()*60,z=-27+rnd()*40,len=1+rnd()*2.2;
   const vine=cyl(.03,.05,len,M.leaf,x,8.6-len/2,z,interior,5);vine.castShadow=false;
   shrub(x,8.6-len,z,.34,interior)}
 /* interior palm trees in planters */
 [[-24,-24],[24,-24],[-24,12],[24,12]].forEach(p=>{
   cyl(1.05,.85,1.1,iron,p[0],.55,p[1],interior,14);shrub(p[0],1.25,p[1],.95,interior);
   const trunk=cyl(.13,.2,5.6,M.trunk,p[0],3.6,p[1],interior,8);trunk.rotation.z=.05;
   for(let i=0;i<9;i++){const a=i/9*Math.PI*2;const f=new THREE.Mesh(new THREE.ConeGeometry(.42,4.4,5),M.leaf2);
     f.position.set(p[0]+Math.cos(a)*1.6,6.9,p[1]+Math.sin(a)*1.6);
     f.rotation.z=Math.cos(a)*1.18;f.rotation.x=-Math.sin(a)*1.18;interior.add(f)}});
 /* ===== DJ booth: marble front, decks, mixer, laptop, neon frame, speaker stacks ===== */
 box(13,1.5,.5,marbleMat,0,1.85,-23.6,interior);
 box(13,.14,.14,glowMat(0x2ee66b,1.3),0,1.12,-23.3,interior,false);
 [-3.4,3.4].forEach(x=>{const deck=cyl(.62,.62,.16,iron,x,2.72,-24.4,interior,24);
   const disc=cyl(.5,.5,.05,M.black,x,2.82,-24.4,interior,24);
   const label=cyl(.17,.17,.06,glowMat(0xff7a1a,.8),x,2.84,-24.4,interior,16)});
 box(2.4,.22,1.5,iron,0,2.72,-24.4,interior);
 for(let i=0;i<8;i++)box(.12,.1,.5,glowMat(i%2?0x2ee66b:0xff7a1a,1),-0.9+i*.26,2.86,-24.4,interior,false);
 const lap=box(1.15,.75,.06,M.darkGlass,1.9,3.15,-24.9,interior,false);lap.rotation.x=-.35;
 signPlane(1.05,.62,textTex([{t:'ZAYA',size:90,y:60}],300,170,'#04120a','#ffffff',null),1.9,3.18,-24.83,0,interior,1);
 /* neon frame around ZAYA backdrop */
 const frameM=glowMat(0xff8c2e,1.5);
 box(27,.16,.16,frameM,0,9.35,-29.05,interior,false);box(27,.16,.16,frameM,0,3.9,-29.05,interior,false);
 box(.16,5.6,.16,frameM,-13.5,6.6,-29.05,interior,false);box(.16,5.6,.16,frameM,13.5,6.6,-29.05,interior,false);
 box(26,5.4,.25,new THREE.MeshStandardMaterial({map:darkMarbleTex,roughness:.35}),0,6.6,-29.25,interior,false);
 [-10.5,10.5].forEach(x=>{for(let i=0;i<3;i++)box(2.5,1.5,1.7,iron,x,1.85+i*1.55,-26.8,interior);
   const strip=box(.14,4.6,.14,glowMat(0xffb45e,1),x+(x<0?-1.7:1.7),3.4,-26.2,interior,false)});
 /* ===== bar: marble front, underglow, foot rail, stools, mirror shelves, taps ===== */
 box(.35,1.15,30,marbleMat,-25.85,.62,-7,interior);
 box(.14,.14,30,glowMat(0x2ee66b,1.35),-25.6,.18,-7,interior,false);
 const rail=cyl(.05,.05,29,brass,-25.15,.42,-7,interior,8);rail.rotation.x=Math.PI/2;
 for(let i=0;i<9;i++){const z=-19.5+i*3.1;
   cyl(.52,.52,.16,new THREE.MeshStandardMaterial({map:leatherTex,roughness:.65}),-24.3,1.18,z,interior,16);
   cyl(.07,.07,1.1,iron,-24.3,.58,z,interior,8);cyl(.34,.38,.08,iron,-24.3,.05,z,interior,14)}
 box(.18,5.6,29,new THREE.MeshStandardMaterial({color:0x2a3438,roughness:.1,metalness:.75,envMapIntensity:1.5}),-31.45,4.6,-7,interior,false);
 for(let s=0;s<3;s++)box(.1,.1,29,glowMat(s%2?0xffb45e:0x2ee66b,1.1),-30.95,1.95+s*1.5,-7,interior,false);
 for(let i=0;i<5;i++){const z=-17+i*5;const tap=cyl(.06,.06,.85,brass,-28.6,1.75,z,interior,8);
   const spout=cyl(.045,.045,.6,brass,-28.35,2.12,z,interior,8);spout.rotation.z=Math.PI/2.4}
 for(let i=0;i<16;i++)cyl(.07,.09,.5,glassMat,-26.6,1.68,-20+i*1.7,interior,8); // glasses on bar
 /* ===== booths: tufted cushions, piping, planter dividers, LED, glassware ===== */
 const leather=new THREE.MeshStandardMaterial({map:leatherTex,roughness:.62});
 booths.forEach((b,bi)=>{const g=b.g;
   for(let i=0;i<4;i++){const cushion=box(1.02,1.25,.34,leather,-1.62+i*1.08,1.42,-1.48,g);
     for(let btn=0;btn<3;btn++){const dot=new THREE.Mesh(new THREE.SphereGeometry(.045,8,6),iron);
       dot.position.set(-1.62+i*1.08,1.05+btn*.38,-1.29);g.add(dot)}}
   box(4.7,.12,.12,brass,0,2.14,-1.62,g,false);
   box(2.7,.1,1.3,marbleMat,0,.88,.55,g);
   box(2.5,.09,.09,glowMat(0xff7a1a,1.1),0,.32,1.12,g,false);
   box(5.1,.85,.7,iron,0,.45,-2.45,g);                                     // planter divider
   shrub(-1.8,1.15,-2.45,.72,g);shrub(0,1.3,-2.45,.85,g);shrub(1.8,1.15,-2.45,.72,g);
   [.05,.45].forEach(dx=>cyl(.055,.04,.34,glassMat,dx,1.1,.75,g,8));
   const menu=box(.5,.7,.04,M.marble,1.05,1.28,.35,g,false);menu.rotation.x=-.3});
 /* ===== raised lounge deck + steps + rail (front lounge) ===== */
 box(20,.24,7.5,new THREE.MeshStandardMaterial({map:woodTex,roughness:.55}),0,.12,11.8,interior);
 box(20,.12,.12,glowMat(0xffb45e,1.1),0,.26,8.05,interior,false);
 for(let i=0;i<2;i++)box(6,.12,1.1,M.stone,0,.06+i*.12,7.2-i*1.0,interior);
 [-9.8,9.8].forEach(x=>{const r=cyl(.045,.045,7.4,brass,x,1.45,11.8,interior,8);r.rotation.x=Math.PI/2;
   for(let i=0;i<5;i++)cyl(.04,.04,.95,brass,x,.98,8.6+i*1.6,interior,6)});
 /* dance-floor edge LED + reflective sheen plane */
 box(27,.1,.1,glowMat(0x2ee66b,1.4),0,.14,3.2,interior,false);
 box(27,.1,.1,glowMat(0xff7a1a,1.2),0,.14,-21.2,interior,false);
})();

/* ---------- player + car ---------- */
const player=person({player:true,height:1.77,key:'player'});
player.position.set(0,0,52);player.rotation.y=Math.PI;scene.add(player);
const car=new THREE.Group();scene.add(car);
(function buildCar(){const paint=new THREE.MeshStandardMaterial({color:0x0c2e1c,roughness:.22,metalness:.65});
 const body=box(4.9,.78,2.05,paint,0,.72,0,car);box(4.95,.3,2.1,M.black,0,.38,0,car);
 const cabin=box(2.6,.72,1.85,M.darkGlass,-.25,1.42,0,car);box(2.7,.12,1.9,paint,-.25,1.82,0,car);
 box(.18,.34,1.7,glowMat(0xfff3cf,.4),2.5,.82,0,car,false);
 box(.16,.26,1.7,glowMat(0xff2a1a,.8),-2.5,.86,0,car,false);
 box(1.1,.16,1.5,M.black,2.15,1.06,0,car);
 car.userData.wheels=[];
 [[1.65,.98],[1.65,-.98],[-1.65,.98],[-1.65,-.98]].forEach(p=>{
  const wg=new THREE.Group();wg.position.set(p[0],.42,p[1]);car.add(wg);
  const tyre=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.3,20),M.black);tyre.rotation.x=Math.PI/2;tyre.castShadow=true;wg.add(tyre);
  const hub=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,.32,12),M.chrome);hub.rotation.x=Math.PI/2;wg.add(hub);
  car.userData.wheels.push(wg)});
 const beam=new THREE.SpotLight(0xfff3cf,0,55,.5,.45,1.2);beam.position.set(2.5,1,0);car.add(beam);
 beam.target.position.set(26,0,0);car.add(beam.target);car.userData.beam=beam})();
car.position.set(-18,0,27.5);car.rotation.y=0;
let mode='walk',carSpeed=0,carSteer=0,heading=Math.PI,camYaw=Math.PI,camPitch=.32;
const keys={};let joyVec={x:0,y:0},touchDrive={gas:0,brake:0,steer:0};
addEventListener('keydown',e=>{keys[e.code]=true;if(e.code==='KeyE')interact();if(e.code==='KeyT')startTour()});
addEventListener('keyup',e=>keys[e.code]=false);
let dragging=false,lastPX=0,lastPY=0;
renderer.domElement.addEventListener('pointerdown',e=>{dragging=true;lastPX=e.clientX;lastPY=e.clientY});
addEventListener('pointerup',()=>dragging=false);
addEventListener('pointermove',e=>{if(!dragging)return;camYaw-=(e.clientX-lastPX)*.005;camPitch=clamp(camPitch+(e.clientY-lastPY)*.004,.05,1.15);lastPX=e.clientX;lastPY=e.clientY});
/* joystick (floating origin within pad) */
(function(){const joy=$('joy'),knob=joy.querySelector('i');let id=null;
 const set=e=>{const r=joy.getBoundingClientRect();let dx=(e.clientX-r.left-59)/44,dy=(e.clientY-r.top-59)/44;
  const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m}joyVec={x:dx,y:dy};knob.style.left=(38+dx*36)+'px';knob.style.top=(38+dy*36)+'px'};
 joy.addEventListener('pointerdown',e=>{id=e.pointerId;joy.setPointerCapture(id);set(e)});
 joy.addEventListener('pointermove',e=>{if(e.pointerId===id)set(e)});
 const end=()=>{id=null;joyVec={x:0,y:0};knob.style.left='38px';knob.style.top='38px'};
 joy.addEventListener('pointerup',end);joy.addEventListener('pointercancel',end)})();
[['gas','gas'],['brk','brake'],['steerL','left'],['steerR','right']].forEach(([id,k])=>{const el=$(id);
 const on=e=>{e.preventDefault();touchDrive[k]=1},off=()=>touchDrive[k]=0;
 el.addEventListener('pointerdown',on);el.addEventListener('pointerup',off);el.addEventListener('pointerleave',off);el.addEventListener('pointercancel',off)});
function nearCar(){return player.position.distanceTo(car.position)<5.2}
let transit=null; /* {kind:'board'|'alight',t} — Ara board/alight clip, then seated / standing */
function carSide(sign=1){return new THREE.Vector3(
 car.position.x+Math.sin(car.rotation.y)*2.3*sign,0,car.position.z+Math.cos(car.rotation.y)*2.3*sign)}
function seatPlayer(){scene.remove(player);car.add(player);
 player.position.set(-.3,.52,.48);player.rotation.y=Math.PI/2;player.userData.ara.blob.visible=false; /* driver seat, facing car forward (+x) */
 animPerson(player,0,'sit')}
function unseatPlayer(){car.remove(player);scene.add(player);
 const side=carSide(1);player.position.copy(side);player.rotation.y=car.rotation.y+Math.PI/2;player.userData.ara.blob.visible=true;heading=player.rotation.y}
function interact(){if(transit)return;
 if(mode==='walk'&&nearCar()){mode='transit';transit={kind:'board',t:0};
  const side=carSide(1);player.position.copy(side);
  player.rotation.y=Math.atan2(car.position.x-side.x,car.position.z-side.z);heading=player.rotation.y;
  transit.dur=Math.max(.9,playOnce(player,'board')||1.4)}
 else if(mode==='drive'&&Math.abs(carSpeed)<.6){mode='transit';unseatPlayer();
  transit={kind:'alight',t:0};transit.dur=Math.max(.9,playOnce(player,'alight')||1.4);
  $('driveUI').style.display='none';$('modePill').textContent='🚶 Walk'}}
$('act').onclick=interact;

/* ---------- day / night ---------- */
let dayT=0,dayTarget=0,autoCycle=false; // 0 night, 1 day
function setMode(m){autoCycle=m==='auto';if(m==='day')dayTarget=1;if(m==='night')dayTarget=0;
 $('dayBtn').classList.toggle('on',m==='day');$('nightBtn').classList.toggle('on',m==='night');$('autoBtn').classList.toggle('on',m==='auto')}
$('dayBtn').onclick=()=>setMode('day');$('nightBtn').onclick=()=>setMode('night');$('autoBtn').onclick=()=>setMode('auto');
const skyNight=new THREE.Color(0x05090c),skyDay=new THREE.Color(0x8ec9ee),tmpC=new THREE.Color();
function applyDayNight(t,dt){if(autoCycle){dayTarget=(Math.sin(t*.05)+1)/2}
 dayT+=(dayTarget-dayT)*Math.min(1,dt*1.6);const d=dayT,n=1-d;
 tmpC.copy(skyNight).lerp(skyDay,d);scene.background.copy(tmpC);scene.fog.color.copy(tmpC);
 scene.fog.near=lerp(150,260,d);scene.fog.far=lerp(760,1150,d);
 sun.intensity=lerp(.18,2.6,d);sun.color.setHSL(.1,.55,lerp(.75,.92,d));
 hemi.intensity=lerp(.28,1.05,d);amb.intensity=lerp(.16,.5,d);
 renderer.toneMappingExposure=lerp(1.08,1.0,d);
 for(const e of nightMats)e.m.emissiveIntensity=e.base*lerp(1,.22,d);
 clubLights.forEach((L,i)=>L.intensity=lerp(260,26,d)*(i?0.75:1));
 beams.forEach((b,i)=>{b.material.opacity=lerp(.15,.025,d);b.rotation.z=.35+Math.sin(t*1.3+i*1.7)*.3;b.rotation.x=Math.cos(t*1.1+i)*.18});
 car.userData.beam.intensity=lerp(320,0,d);
 beacon.material.opacity=lerp(.26,.13,d);
 sun.position.set(player.position.x+170,260,player.position.z+110);sun.target.position.copy(player.position)}

/* ---------- manager tour ---------- */
const TOUR=[
 {who:'ZAYA MANAGER · STOP 1/3',x:6,z:12,txt:'Welcome to ZAYA — Sydney\'s No.1 Saturday. This is the dance floor: Afro House and Euro anthems, DJ Stevie on stage, palm ceiling above you.'},
 {who:'ZAYA MANAGER · STOP 2/3',x:-19,z:-7,txt:'Our long bar runs the full left side. Staff are working the backlit shelves — premium bottle service goes out to the booths all night.'},
 {who:'ZAYA MANAGER · STOP 3/3',x:18,z:-6,txt:'Exactly 14 numbered VIP booths around the floor. Tables and birthdays are booked on WhatsApp — tap a booth number, then message us. Doors every Saturday 10PM–3AM.'},
];
let tourIdx=-1,tourTimer=0;
function showStop(){animPerson(manager,0,'talk2');const s=TOUR[tourIdx];$('subWho').textContent=s.who;$('subTxt').textContent=s.txt;
 $('sub').style.display='block';manager.position.set(s.x,0,s.z);manager.rotation.y=Math.atan2(player.position.x-s.x,player.position.z-s.z);
 $('prog').querySelector('i').style.width=((tourIdx+1)/3*100)+'%';
 $('objTitle').textContent='Manager tour';$('objBody').textContent='Stop '+(tourIdx+1)+' of 3 — follow the manager. Finish / Skip anytime.'}
function startTour(){if(player.position.distanceTo(manager.position)>14&&tourIdx<0)return;tourIdx=0;tourTimer=0;showStop()}
function endTour(done){animPerson(manager,0,'idle');tourIdx=-1;$('sub').style.display='none';manager.position.set(6,0,12);
 if(done){$('stepTxt').textContent='STEP 1 / 7 · COMPLETE ✓';$('objTitle').textContent='ZAYA done — free roam';
  $('objBody').textContent='Phase 1 sample complete. Other locations are marked on the map and built one by one after your verdict. Explore Sydney, drive the bridge.'}}
$('talk').onclick=startTour;
$('subNext').onclick=()=>{tourIdx++;if(tourIdx>=TOUR.length)endTour(true);else{tourTimer=0;showStop()}};
$('subSkip').onclick=()=>endTour(true);

/* ---------- countdown / maps / HUD ---------- */
function countdown(){const now=new Date();const d=new Date(now);d.setHours(22,0,0,0);
 let add=(6-now.getDay()+7)%7;if(add===0&&now>d)add=7;d.setDate(d.getDate()+add);
 const ms=d-now,days=Math.floor(ms/864e5),hrs=Math.floor(ms/36e5)%24,min=Math.floor(ms/6e4)%60;
 $('cd').textContent='🎉 Next Sat '+days+'d '+hrs+'h '+min+'m'}
countdown();setInterval(countdown,60000);
function drawMap(cv,full){const g=cv.getContext('2d'),W=cv.width,H=cv.height;
 g.fillStyle='#dcead9';g.fillRect(0,0,W,H);
 const sx=x=>(x+720)/1420*W,sz=z=>(z+680)/980*H;
 g.fillStyle='#7fc4de';g.fillRect(0,sz(-368),W,sz(-182)-sz(-368));
 g.strokeStyle='#3a3f42';g.lineWidth=full?7:4;g.lineCap='round';
 const seg=(a,b,c,d)=>{g.beginPath();g.moveTo(sx(a),sz(b));g.lineTo(sx(c),sz(d));g.stroke()};
 seg(-640,34,300,34);seg(210,34,210,-90);seg(-240,34,-240,-430);seg(-240,-430,430,-430);seg(430,-430,430,-520);seg(-400,34,-400,110);seg(-400,110,-580,150);
 VENUES.forEach((v,i)=>{g.fillStyle=v.built?'#ff7a1a':'#ffffff';g.strokeStyle='#111';g.lineWidth=2;
  g.beginPath();g.arc(sx(v.x),sz(v.z),full?11:7,0,7);g.fill();g.stroke();
  g.fillStyle='#111';g.font=`800 ${full?19:12}px Inter,Arial`;g.textAlign='center';
  g.fillText((i+1)+' '+v.n,sx(v.x),sz(v.z)-(full?18:12))});
 const p=mode==='walk'?player.position:car.position;
 g.fillStyle='#0d7a43';g.beginPath();g.arc(sx(p.x),sz(p.z),full?9:6,0,7);g.fill();
 g.strokeStyle='#fff';g.lineWidth=3;g.stroke()}
$('mapWrap').onclick=()=>{$('fullmap').style.display='flex';drawMap($('fm'),true)};
$('closeMap').onclick=()=>$('fullmap').style.display='none';

/* ---------- main loop ---------- */
const clock=new THREE.Clock();let elapsed=0,frameAcc=0,frameN=0,mapTick=0;
function step(){requestAnimationFrame(step);const dt=Math.min(clock.getDelta(),.05);elapsed+=dt;const t=elapsed;
 /* adaptive quality */
 frameAcc+=dt;frameN++;if(frameN>=90){const avg=frameAcc/frameN;frameAcc=0;frameN=0;
  if(avg>.026&&DPR>.85){DPR=Math.max(.85,DPR-.25);renderer.setPixelRatio(DPR)}
  else if(avg<.013&&DPR<Math.min(devicePixelRatio||1,1.75)){DPR+=.15;renderer.setPixelRatio(DPR)}}
 applyDayNight(t,dt);
 const fwd=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0);
 const strafe=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0);
 if(mode==='walk'){
  let mx=strafe+joyVec.x,mz=fwd-joyVec.y;const m=Math.hypot(mx,mz);
  const run=keys.ShiftLeft||keys.ShiftRight;const sp=run?8:3.4;
  if(m>.12){const a=Math.atan2(mx,mz)+camYaw;const vx=Math.sin(a)*sp*Math.min(1,m),vz=Math.cos(a)*sp*Math.min(1,m);
   player.position.x+=vx*dt;player.position.z+=vz*dt;heading=a;
   animPerson(player,t,'walk',run?2.35:1)}
  else animPerson(player,t,'idle');
  let dh=heading-player.rotation.y;while(dh>Math.PI)dh-=Math.PI*2;while(dh<-Math.PI)dh+=Math.PI*2;
  player.rotation.y+=dh*Math.min(1,dt*12);
  player.position.x=clamp(player.position.x,-760,760);player.position.z=clamp(player.position.z,-700,320);
  collide(player,.55);
 }else{
  const gas=(keys.KeyW||keys.ArrowUp||touchDrive.gas)?1:0,brk=(keys.KeyS||keys.ArrowDown||touchDrive.brake)?1:0;
  const steerIn=((keys.KeyA||keys.ArrowLeft||touchDrive.left)?1:0)-((keys.KeyD||keys.ArrowRight||touchDrive.right)?1:0);
  carSteer+=(steerIn*.55-carSteer)*Math.min(1,dt*7);
  if(gas)carSpeed+=13*dt; if(brk)carSpeed-=(carSpeed>.4?26:9)*dt;
  carSpeed-=carSpeed*.55*dt;carSpeed=clamp(carSpeed,-9,30);
  if(Math.abs(carSpeed)>.05)car.rotation.y+=carSteer*dt*clamp(carSpeed/7,-1.6,1.6)*1.15;
  car.position.x+=Math.cos(car.rotation.y)*carSpeed*dt; // forward = local +x
  car.position.z+= -Math.sin(car.rotation.y)*carSpeed*dt;
  car.position.x=clamp(car.position.x,-760,760);car.position.z=clamp(car.position.z,-700,320);
  const cp=car.position.clone();collide(cp,1.7);car.position.x=cp.x;car.position.z=cp.z;
  car.userData.wheels.forEach((w,i)=>{w.rotation.z-=carSpeed*dt/.42;if(i<2)w.rotation.y=carSteer*.7});
 }
 /* camera follows action */
 const target=(mode==='drive'||mode==='transit')?car.position:player.position;
 const camDist=mode==='drive'?15:10.5,camH=mode==='drive'?6.2:5.2;
 const desired=V3(target.x-Math.sin(camYaw)*Math.cos(camPitch)*camDist,
   target.y+camH+Math.sin(camPitch)*camDist*.55,
   target.z-Math.cos(camYaw)*Math.cos(camPitch)*camDist);
 camera.position.lerp(desired,Math.min(1,dt*(mode==='drive'?3.2:5)));
 camera.lookAt(target.x,target.y+2.1,target.z);
 sun.target.position.copy(target);
 /* car board/alight transit (never stuck: timed) */
 if(mode==='transit'&&transit){transit.t+=dt;
   if(transit.t>=transit.dur){if(transit.kind==='board'){seatPlayer();mode='drive';
      $('driveUI').style.display='flex';$('modePill').textContent='🚗 Drive'}
     else{mode='walk';animPerson(player,t,'idle')}transit=null}}
 /* door clip when crossing ZAYA doorway */
 if(mode==='walk'&&Math.abs(player.position.x)<3.2&&player.position.z>14.2&&player.position.z<17.8){
   if(!player.userData.doorCd||t>player.userData.doorCd){player.userData.doorCd=t+4;playOnce(player,'door')}}
 /* host waves as you arrive at the door */
 if(mode==='walk'&&player.position.distanceTo(host.position)<7)animPerson(host,t,'wave');
 /* people + fx */
 for(const a of animated)if(a.p!==host)animPerson(a.p,t,a.mode);
 if(!(mode==='walk'&&player.position.distanceTo(host.position)<7))animPerson(host,t,'idle');
 if(tourIdx>=0)animPerson(manager,t,'talk2');
 updateAra(dt,t);
 booths.forEach((b,i)=>{b.spark.material.opacity=.55+Math.abs(Math.sin(t*7+i*2.1))*.45;b.spark.rotation.y=t*2+i});
 beacon.rotation.y=t*.8;beacon.position.y=13+Math.sin(t*2)*.5;
 water.position.y=.02+Math.sin(t*.7)*.03;
 /* tour timer: never stuck */
 if(tourIdx>=0){tourTimer+=dt;if(tourTimer>26){tourIdx++;tourTimer=0;if(tourIdx>=TOUR.length)endTour(true);else showStop()}}
 /* HUD */
 const dDoor=Math.hypot(target.x-0,target.z-20);
 $('dist').textContent=Math.round(dDoor)+' m';
 const act=$('act');
 if(mode==='walk'&&nearCar()){act.style.display='block';act.textContent='🚗 Enter car (E)'}
 else if(mode==='drive'&&Math.abs(carSpeed)<.6){act.style.display='block';act.textContent='🚶 Exit car (E)'}
 else act.style.display='none';
 $('talk').style.display=(mode==='walk'&&player.position.distanceTo(manager.position)<14&&tourIdx<0)?'block':'none';
 if(tourIdx<0&&dDoor<7&&target.z>14){$('objTitle').textContent='Enter ZAYA';$('objBody').textContent='Through the front door, then speak with the ZAYA Manager inside (Talk button / T).'}
 if(tourIdx<0&&target.z<14&&Math.abs(target.x)<32){$('objTitle').textContent='Speak with the manager';$('objBody').textContent='Find the ZAYA Manager near the entrance and press Talk for the 3-stop tour.'}
 if(++mapTick%12===0)drawMap($('mm'),false);
 renderer.render(scene,camera)}
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
drawMap($('mm'),false);step();
Promise.race([playerAraReady||Promise.resolve(),new Promise(r=>setTimeout(r,7000))]).then(()=>{
 const l=$('load');if(l){l.style.opacity='0';setTimeout(()=>l.remove(),700)}});
