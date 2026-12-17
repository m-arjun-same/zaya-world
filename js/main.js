'use strict';
/* ZAYA event-locations 3D world — fresh own code.
   Venues built from reference photos/descriptions of each real location.
   ZAYA new interior is not public before opening: layout from same-address
   floor plan + old Double Bay ZAYA look. No invented prices/capacity. */
const canvas=document.getElementById('c');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true});
let pr=Math.min(devicePixelRatio||1,1.6);
renderer.setPixelRatio(pr);renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=false;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
const scene=new THREE.Scene();scene.background=new THREE.Color(0x05080a);scene.fog=new THREE.Fog(0x05080a,42,95);
const camera=new THREE.PerspectiveCamera(68,innerWidth/innerHeight,.1,220);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
scene.add(new THREE.HemisphereLight(0xbfe8d2,0x1a1208,.85));
const key=new THREE.DirectionalLight(0xfff2df,1.1);key.position.set(12,22,16);scene.add(key);

/* ---------- helpers ---------- */
const M=(c,r=.85,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});
const E=(c,i=1)=>new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i)});
const boxG=new THREE.BoxGeometry(1,1,1),cylG=new THREE.CylinderGeometry(.5,.5,1,14),sphG=new THREE.SphereGeometry(.5,16,12);
function box(p,w,h,d,x,y,z,mat,ry=0){const o=new THREE.Mesh(boxG,mat);o.scale.set(w,h,d);o.position.set(x,y,z);o.rotation.y=ry;p.add(o);return o}
function cyl(p,r,h,x,y,z,mat){const o=new THREE.Mesh(cylG,mat);o.scale.set(r*2,h,r*2);o.position.set(x,y,z);p.add(o);return o}
function sph(p,r,x,y,z,mat,sy=1){const o=new THREE.Mesh(sphG,mat);o.scale.set(r*2,r*2*sy,r*2);o.position.set(x,y,z);p.add(o);return o}
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const pick=a=>a[Math.floor(rnd()*a.length)];
function tex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
function signTex(main,sub,bg,fg,ac){return tex(1024,256,(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);
 // marble veins
 g.strokeStyle='rgba(255,255,255,.16)';for(let i=0;i<26;i++){g.beginPath();let x=rnd()*w,y=0;g.moveTo(x,y);
  while(y<h){x+=(rnd()-.5)*90;y+=28;g.lineTo(x,y)}g.stroke()}
 g.textAlign='center';g.fillStyle=fg;g.font='800 118px Arial';g.fillText(main,w/2,sub?128:158);
 if(sub){g.fillStyle=ac;g.font='700 40px Arial';g.fillText(sub,w/2,196)}
 g.fillStyle=ac;g.fillRect(w/2-180,h-26,360,6)})}
function floorTex(c1,c2){const t=tex(256,256,(g,w,h)=>{g.fillStyle=c1;g.fillRect(0,0,w,h);g.strokeStyle=c2;g.lineWidth=3;
 for(let i=0;i<=4;i++){g.beginPath();g.moveTo(i*64,0);g.lineTo(i*64,h);g.stroke();g.beginPath();g.moveTo(0,i*64);g.lineTo(w,i*64);g.stroke()}});
 t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(10,14);return t}
function plane(p,w,h,x,y,z,mat,rx=0,ry=0){const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);
 o.position.set(x,y,z);o.rotation.set(rx,ry,0);p.add(o);return o}

/* ---------- people (coded, elegant) ---------- */
const skins=[0xe8b48f,0xc98a5e,0x8a5a3b,0xf2c9a4,0x6e4530];
const dresses=[0x111111,0x7a1020,0x0d4d33,0xe8e2d4,0x1c2a5e,0x5e1c4d,0xb85c1e,0x22262b,0x8c8f94];
const suits=[0x14161a,0x232830,0x3a3f47,0x1d2b26,0x2e2118];
const dancers=[];
function person(p,x,z,opt={}){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=opt.ry??rnd()*6.28;p.add(g);
 const fem=opt.fem??rnd()<.55,skin=M(pick(skins),.6),cloth=M(opt.color??pick(fem?dresses:suits),.75);
 const hipY=fem?.92:.98;
 if(fem){cyl(g,.17,.62,0,.62,0,cloth);box(g,.3,.5,.2,0,1.18,0,cloth)} // dress + torso
 else{box(g,.15,.95,.17,-.1,.48,0,M(0x17191d));box(g,.15,.95,.17,.1,.48,0,M(0x17191d));box(g,.42,.62,.24,0,1.28,0,cloth)}
 sph(g,.135,0,1.68,0,skin,1.12);
 const hair=M(pick([0x17110c,0x2e1d12,0x59402a,0x0c0c0c,0x8a6a44]),.9);
 sph(g,.145,0,1.74,-.02,hair,1.05);if(fem)box(g,.24,.55,.1,0,1.38,-.13,hair);
 const arms=[];
 for(const s of[-1,1]){const a=new THREE.Group();a.position.set(s*.26,1.5,0);g.add(a);
  const m=cyl(a,.05,.62,0,-.3,0,opt.sleeve?cloth:skin);arms.push(a)}
 const d={g,arms,ph:rnd()*6.28,amp:opt.amp??.5,baseY:0,sit:!!opt.sit};
 if(opt.sit){g.position.y=-.42;d.baseY=-.42}
 dancers.push(d);return g}

/* ---------- venue configs (real locations) ---------- */
const VENUES=[
{id:'zaya',name:'ZAYA Sydney',tag:'36 Bayswater Rd, Potts Point · Saturdays 10PM–3AM',
 desc:'New home from Sat 19 Dec 2026. 14 VIP booths, central dance floor, long backlit bar, DJ stage. Tap a booth for WhatsApp enquiry.',
 maps:'https://www.google.com/maps/search/?api=1&query=36+Bayswater+Rd+Potts+Point+NSW+2011',
 type:'club',sign:'ZAYA',signSub:"SYDNEY'S NO.1 SATURDAY",facade:0x0a0d0b,wall:0x101613,floor:['#0c100e','#1d2b22'],
 accent:0x18c96e,accent2:0xff7a1a,booths:14,greenery:1,led:1,welcome:1,queue:1,crowd:46,dj:'STEVIE MELANI'},
{id:'ana',name:'ANA Double Bay',tag:'53 Cross St, Double Bay · old ZAYA home',
 desc:'ZAYA/ZUMA Saturdays here until 3 Oct 2026. Restaurant-club room: greenery ceiling, curved lounge booths, dining tables, bar.',
 maps:'https://www.google.com/maps/search/?api=1&query=53+Cross+St+Double+Bay+NSW+2028',
 type:'restaurant',sign:'ANA',signSub:'DOUBLE BAY',facade:0x241a12,wall:0x2a2018,floor:['#241a12','#453322'],
 accent:0x2fae5f,accent2:0xffa03c,booths:8,greenery:1,tables:8,queue:1,crowd:34,dj:'ZAYA SATURDAYS'},
{id:'arcade',name:'Arcade Bar & Club',tag:"16 O'Connell St, Sydney · Club Santanna",
 desc:'Heritage former bank, Egyptian art-deco front. Club Santanna launch venue: upstairs-style club room, booths, long bar, DJ.',
 maps:'https://www.google.com/maps/search/?api=1&query=Arcade+Bar+16+O%27Connell+St+Sydney+NSW+2000',
 type:'club',sign:'ARCADE',signSub:'BAR & CLUB · CLUB SANTANNA',facade:0xcbb894,wall:0x2b2620,floor:['#17130f','#3a2f22'],
 accent:0x1fb6a6,accent2:0xff8a3c,booths:10,columns:1,deco:1,queue:1,crowd:38,dj:'CLUB SANTANNA'},
{id:'brighton',name:'New Brighton Hotel L3',tag:'71 The Corso, Manly · Soho Manly',
 desc:'Level 3 club room (old Shark Bar) on The Corso. Soho Manly: house/techno room, DJ stage, bar, booths and tables.',
 maps:'https://www.google.com/maps/search/?api=1&query=New+Brighton+Hotel+71+The+Corso+Manly+NSW+2095',
 type:'club',sign:'SOHO',signSub:'MANLY · NEW BRIGHTON HOTEL L3',facade:0xe8e0d0,wall:0x1a1d24,floor:['#12141a','#2a2f3a'],
 accent:0x8a5cff,accent2:0x22d3ee,booths:8,windows:1,queue:1,crowd:36,dj:'SOHO MANLY'},
{id:'greenwood',name:'Greenwood Hotel',tag:'36 Blue St, North Sydney · Elite U18s',
 desc:'Greenwood Plaza rooftop. Elite U18s outdoor festival: open-air stage, festival crowd, rooftop deck, hotel bar and tables.',
 maps:'https://www.google.com/maps/search/?api=1&query=Greenwood+Hotel+36+Blue+St+North+Sydney+NSW+2060',
 type:'rooftop',sign:'GREENWOOD',signSub:'HOTEL · ELITE U18S ROOFTOP',facade:0x8a4a34,wall:0x3a2c22,floor:['#4a3a2c','#6b5540'],
 accent:0xffc93c,accent2:0xff5c8a,booths:0,tables:8,open:1,crowd:44,dj:'ELITE U18S'},
{id:'montage',name:'Le Montage',tag:'38 Frazer St, Lilyfield · Navarra Venues',
 desc:'Waterfront ballroom on Iron Cove (Sarah Grand Ballroom). Stevie led its events team: banquet rounds, stage, chandeliers, water windows.',
 maps:'https://www.google.com/maps/search/?api=1&query=Le+Montage+38+Frazer+St+Lilyfield+NSW+2040',
 type:'ballroom',sign:'LE MONTAGE',signSub:'BY NAVARRA VENUES · LILYFIELD',facade:0xf0e9dc,wall:0xe9e1d2,floor:['#d8cbb2','#b8a684'],
 accent:0xc9a86a,accent2:0x7fb6c9,booths:0,tables:12,windows:1,chandeliers:1,water:1,crowd:30,dj:'SARAH GRAND BALLROOM'},
{id:'doltone',name:'Doltone House Jones Bay',tag:'26–32 Pirrama Rd, Pyrmont · Jones Bay Wharf',
 desc:'Heritage finger wharf on Sydney Harbour. Stevie senior event manager: wharf hall, harbour deck windows, banquet/corporate tables, stage.',
 maps:'https://www.google.com/maps/search/?api=1&query=Doltone+House+Jones+Bay+Wharf+Pirrama+Rd+Pyrmont',
 type:'ballroom',sign:'DOLTONE HOUSE',signSub:'JONES BAY WHARF · PYRMONT',facade:0x9a6a4a,wall:0x6b4a34,floor:['#5a4030','#7d5c42'],
 accent:0xffb27a,accent2:0x5cc8e8,booths:0,tables:12,windows:1,wharf:1,water:1,crowd:30,dj:'JONES BAY WHARF'},
];

/* ---------- venue builder ---------- */
const W=15,D=36,H=6.4; // interior half-width, depth, height; facade z=0, inside z<0
function buildVenue(v){
 const g=new THREE.Group();g.visible=false;scene.add(g);
 const colliders=[],boothHits=[],beams=[],spinners=[];
 const wallM=M(v.wall,.92),facM=M(v.facade,.9),accM=E(v.accent),acc2M=E(v.accent2);
 const dark=M(0x0b0d0c,.9);
 /* street */
 const street=plane(g,90,40,0,0,20,new THREE.MeshStandardMaterial({map:floorTex('#15181a','#262b2e'),roughness:.95}),-Math.PI/2);
 box(g,90,.18,3,0,.09,2.2,M(0x3a3f42)); // kerb/footpath edge
 for(let i=-3;i<=3;i++){if(i===0)continue;cyl(g,.07,4.6,i*11,2.3,7.5,M(0x22262a,.6,.4));sph(g,.16,i*11,4.7,7.5,E(0xffd9a0))}
 // neighbouring fronts (street context only)
 for(const s of[-1,1]){box(g,16,11,1.2,s*23,5.5,-.4,M(s<0?0x2a2d30:0x33302c));
  for(let r=0;r<3;r++)for(let c=0;c<4;c++)plane(g,1.6,1.9,s*23-5.4+c*3.6,2.6+r*3,.22,E(rnd()<.5?0xffd9a0:0x27313a))}
 /* facade with real door gap */
 const fh=v.type==='rooftop'?8:10.5;
 box(g,W-1.5,fh,1,-(1.5+(W-1.5)/2),fh/2,0,facM);box(g,W-1.5,fh,1,(1.5+(W-1.5)/2),fh/2,0,facM);
 box(g,3,fh-3.6,1,0,3.6+(fh-3.6)/2,0,facM);
 colliders.push({x1:-W,x2:-1.5,z1:-.6,z2:.6},{x1:1.5,x2:W,z1:-.6,z2:.6});
 const signMat=new THREE.MeshBasicMaterial({map:signTex(v.sign,v.signSub,
   v.id==='zaya'?'#050807':v.type==='ballroom'?'#f4eee0':'#101216',
   v.id==='zaya'||v.type!=='ballroom'?'#ffffff':'#2a2118',
   '#'+new THREE.Color(v.accent2).getHexString())});
 plane(g,Math.min(19,v.sign.length*1.7+5),3.4,0,fh-2.1,.56,signMat);
 box(g,7,.18,2.6,0,3.75,1.3,M(0x0d100e)); // awning
 plane(g,6.6,.5,0,3.35,2.62,new THREE.MeshBasicMaterial({map:signTex(v.tag.split('·')[0].toUpperCase(),'', '#0d100e','#fff','#'+new THREE.Color(v.accent).getHexString())}));
 if(v.columns)for(let i=-2;i<=2;i++){if(!i)continue;cyl(g,.42,fh-1,i*5.4,(fh-1)/2,.9,M(0xd8c8a8,.8));box(g,1.1,.5,1.1,i*5.4,fh-.7,.9,M(0xbfa87e))}
 if(v.wharf){const roof=box(g,W*2+2,.35,3,0,fh+.4,.6,M(0x4a3426));roof.rotation.x=.18;
  for(let i=-4;i<=4;i++)plane(g,2.2,3,i*3.2,5.6,.56,E(0x9fd4e8))}
 if(v.id==='brighton'||v.id==='montage'||v.id==='greenwood')
  for(let r=0;r<2;r++)for(let i=-3;i<=3;i++){if(!i&&!r)continue;plane(g,2.1,2.2,i*3.9,5.4+r*3,.56,E(rnd()<.6?0xffe2b0:0x2c3844))}
 // door leaves open
 for(const s of[-1,1]){const d=box(g,1.45,3.6,.12,s*1.5,1.8,-.7,M(0x14181a,.5,.3));d.rotation.y=s*.9;
  plane(g,1.1,2.6,s*1.5,1.9,-.62,E(v.accent,.35)).rotation.y=s*.9}
 person(g,2.3,1.6,{fem:false,color:0x101216,amp:.06,ry:2.6}); // door host
 if(v.queue){for(const s of[-1,1])for(let i=0;i<4;i++)cyl(g,.05,.95,s*1.9,.48,3+i*2.1,M(0xb8bcc2,.35,.8));
  for(const s of[-1,1]){const rope=cyl(g,.035,6.4,s*1.9,.88,6.1,E(v.id==='zaya'?0x18c96e:0x8a1020));rope.rotation.x=Math.PI/2}
  for(let i=0;i<9;i++)person(g,(rnd()-.5)*1.6,3.4+i*1.05,{amp:.14,ry:Math.PI+(rnd()-.5)*.6})}
 /* interior shell */
 const fl=plane(g,W*2,D,0,.01,-D/2,new THREE.MeshStandardMaterial({map:floorTex(v.floor[0],v.floor[1]),roughness:v.type==='ballroom'?.45:.7}),-Math.PI/2);
 box(g,.6,H,D,-W,H/2,-D/2,wallM);box(g,.6,H,D,W,H/2,-D/2,wallM);box(g,W*2,H,.6,0,H/2,-D,wallM);
 colliders.push({x1:-W-.4,x2:-W+.4,z1:-D,z2:0},{x1:W-.4,x2:W+.4,z1:-D,z2:0},{x1:-W,x2:W,z1:-D-.4,z2:-D+.4});
 if(!v.open){box(g,W*2,.4,D,0,H,-D/2,M(v.type==='ballroom'?0xf2ead8:0x0a0c0b))}
 else{ // rooftop: parapet + skyline + string lights
  box(g,W*2,1.1,.4,0,.55,-D,M(0x6b4a38));for(const s of[-1,1])box(g,.4,1.1,D,s*W,.55,-D/2,M(0x6b4a38));
  for(let i=0;i<16;i++){const bh=6+rnd()*16;box(g,4+rnd()*5,bh,4,-42+i*5.6,bh/2,-D-14-rnd()*10,M(0x1c2733))}
  for(let r=0;r<4;r++)for(let i=0;i<=14;i++){const x=-13+i*1.85,z=-5-r*8;
   sph(g,.07,x,4.6-Math.sin(i/14*Math.PI)*.5,z,E(i%2?v.accent:v.accent2))}}
 if(v.windows&&!v.open)for(const s of[-1,1])for(let i=0;i<5;i++)
   plane(g,3.6,3.4,s*(W-.28),3.4,-6-i*6.4,E(v.water?0x8fc8dd:0xffe0ae,.85),0,s<0?Math.PI/2:-Math.PI/2);
 if(v.water)plane(g,120,26,0,-.4,-D-16,E(0x14455e),-Math.PI/2);
 /* entrance corridor signs */
 if(v.welcome)plane(g,7,1.15,0,4.6,-3.4,new THREE.MeshBasicMaterial({map:signTex('WELCOME TO ZAYA','','#03140a','#c9ffe0','#ff7a1a')}));
 plane(g,5.4,.85,-W+.35,3.1,-5,new THREE.MeshBasicMaterial({map:signTex(v.sign,v.signSub,'#0a0d0b','#fff','#'+new THREE.Color(v.accent).getHexString())}),0,Math.PI/2);
 /* dance floor */
 const dfZ=-19,df=plane(g,13,15,0,.04,dfZ,new THREE.MeshStandardMaterial({color:v.type==='ballroom'?0xe6d9bc:0x0d1512,roughness:.25,metalness:.25}),-Math.PI/2);
 for(let i=0;i<6;i++)box(g,13,.03,.14,0,.07,dfZ-6+i*2.4,i%2?accM:acc2M);
 /* stage / DJ far end */
 box(g,13,1,5,0,.5,-D+3,M(0x111417));colliders.push({x1:-6.5,x2:6.5,z1:-D+.4,z2:-D+5.6});
 if(v.led){const led=plane(g,12,4.6,0,4.1,-D+.35,new THREE.MeshBasicMaterial({map:signTex('ZAYA','SATURDAY · 10PM–3AM','#04070a','#ffffff','#18c96e')}));
  spinners.push({o:led,led:1})}
 else plane(g,11,3.6,0,4,-D+.35,new THREE.MeshBasicMaterial({map:signTex(v.dj,v.signSub,'#0a0d10','#ffffff','#'+new THREE.Color(v.accent2).getHexString())}));
 for(const s of[-1,1]){box(g,1.5,3.4,1.2,s*7.6,1.7,-D+3.4,M(0x08090a)); // speaker stacks
  for(let r=0;r<3;r++)cyl(g,.42,.16,s*7.6,.8+r*1.05,-D+4.05,M(0x1c2126)).rotation.x=Math.PI/2}
 box(g,3.6,1.05,1,0,1.55,-D+4.4,M(0x14181c,.4,.4)); // DJ booth/decks
 for(const s of[-1,1]){const t=cyl(g,.34,.07,s*.8,2.12,-D+4.4,M(0x22262c,.3,.7));spinners.push({o:t,spin:1})}
 const dj=person(g,0,-D+3.6,{fem:false,color:0x101216,amp:.35,ry:0});dj.position.y=1;
 /* long bar (right) with backlit bottles */
 const barX=W-2.1;box(g,2.2,1.15,17,barX,.58,-15,M(v.type==='ballroom'?0x8a6f4d:0x15181b,.5,.2));
 box(g,2.5,.12,17.4,barX,1.2,-15,M(0xe8e2d4,.25,.3));
 colliders.push({x1:barX-1.3,x2:barX+1.3,z1:-23.8,z2:-6.2});
 box(g,.5,3.6,17,W-.7,2.6,-15,M(0x0e1210));
 for(let sh=0;sh<3;sh++){box(g,.7,.08,16.4,W-1.05,1.7+sh*1.05,-15,E(v.accent,.8));
  for(let i=0;i<26;i++){const b=cyl(g,.09,.52,W-1.05,2+sh*1.05,-22.6+i*.62,
    E(pick([0x18c96e,0xffa03c,0x7fd8ff,0xff5c8a,0xf2e6c9]),.85))}}
 for(let i=0;i<3;i++)person(g,W-3.6,-9-i*5.5,{amp:.22,ry:Math.PI/2,sleeve:1,color:0xf0eadc});
 for(let i=0;i<7;i++)cyl(g,.32,.75,barX-1.9,.38,-8-i*2.3,M(0x2a2e33,.5,.5));
 /* booths (left + right-front) / tables */
 const boothPos=[];
 if(v.booths){const per=Math.ceil(v.booths/2);
  for(let i=0;i<v.booths;i++){const side=i<per?-1:1,idx=i%per;
   const x=side*(W-3.1),z=-7.5-idx*(19/Math.max(per-1,1))*(side<0?1:.82);
   boothPos.push({x,z,side,n:i+1})}}
 for(const b of boothPos){
  const couchM=M(v.id==='zaya'?0x123527:v.id==='ana'?0x5e3420:0x2c2438,.95);
  box(g,3.4,.55,1.1,b.x,.45,b.z-1.25,couchM);box(g,3.4,1.15,.35,b.x,.95,b.z-1.85,couchM); // back couch
  box(g,1.1,.55,2.6,b.x-b.side*1.55,.45,b.z,couchM);box(g,.35,1.15,2.6,b.x-b.side*2.05,.95,b.z,couchM);
  box(g,1.7,.14,1,b.x,.62,b.z,M(0xe9e4d8,.3,.2));box(g,.18,.6,.18,b.x,.3,b.z,M(0x33383e,.4,.6));
  cyl(g,.26,.42,b.x-.4,.9,b.z,E(0xc9d4da,.9)); // bottle bucket
  cyl(g,.07,.5,b.x-.4,1.3,b.z,E(0x18c96e));cyl(g,.07,.5,b.x+.35,.95,b.z+.2,E(0xffa03c));
  const num=plane(g,.85,.5,b.x,2.5,b.z-1.95,new THREE.MeshBasicMaterial({map:signTex(String(b.n).padStart(2,'0'),'VIP','#050807','#fff','#ff7a1a')}));
  const hit=box(g,3.8,2.6,3.4,b.x,1.3,b.z,new THREE.MeshBasicMaterial({visible:false}));
  hit.userData.booth=b.n;boothHits.push(hit);
  colliders.push({x1:b.x-1.9,x2:b.x+1.9,z1:b.z-2,z2:b.z+1.5});
  person(g,b.x-.8,b.z-1.15,{sit:1,amp:.3,ry:0});person(g,b.x+.85,b.z-1.15,{sit:1,amp:.3,ry:.3});
 }
 if(v.tables){const cols=v.type==='ballroom'?4:3,rows=Math.ceil(v.tables/cols);
  for(let i=0;i<v.tables;i++){const cx=(i%cols-(cols-1)/2)*6.4,cz=-9-Math.floor(i/cols)*6.2;
   if(Math.abs(cx)<3.4&&v.type!=='ballroom')continue;
   cyl(g,1.05,.1,cx,.78,cz,M(0xf4efe2,.6));cyl(g,.12,.78,cx,.39,cz,M(0x8a7a5c,.5,.4));
   cyl(g,.3,.5,cx,1.05,cz,E(v.accent,.75)); // centrepiece
   for(let c=0;c<6;c++){const a=c/6*6.28;box(g,.45,.85,.45,cx+Math.sin(a)*1.45,.45,cz+Math.cos(a)*1.45,M(0x3a332a,.8))}
   colliders.push({x1:cx-1.5,x2:cx+1.5,z1:cz-1.5,z2:cz+1.5});
   person(g,cx-1.45,cz,{sit:1,amp:.18,ry:Math.PI/2});person(g,cx+1.45,cz,{sit:1,amp:.18,ry:-Math.PI/2});
  }}
 /* lounge near entrance (left) */
 if(v.type==='club'||v.type==='restaurant'){
  box(g,4.6,.55,1.2,-W+3.4,.45,-3.6,M(0x1d2b22,.95));box(g,4.6,1.1,.35,-W+3.4,.95,-4.25,M(0x1d2b22,.95));
  box(g,2,.14,1,-W+3.4,.6,-2.4,M(0xe9e4d8,.3));colliders.push({x1:-W+1,x2:-W+5.8,z1:-4.6,z2:-1.8});
  person(g,-W+2.6,-3.5,{sit:1,amp:.2,ry:0});person(g,-W+4.3,-3.5,{sit:1,amp:.2,ry:-.3});
 }
 /* greenery / palm ceiling */
 if(v.greenery){for(let i=0;i<90;i++){const x=(rnd()-.5)*(W*2-3),z=-3-rnd()*29;
   const leaf=box(g,.16,1.5+rnd(),.5,x,H-.7,z,M(pick([0x14532d,0x1b6b3a,0x0f4023]),.95));
   leaf.rotation.set(rnd()*.9-.45,rnd()*3.14,rnd()*.9-.45)}
  for(const s of[-1,1])for(let i=0;i<4;i++){cyl(g,.14,2.6,s*(W-1.4),1.3,-5-i*8,M(0x4a3421));
   for(let l=0;l<7;l++){const lf=box(g,.14,.05,1.9,s*(W-1.4),2.9,-5-i*8,M(0x1b6b3a,.95));
    lf.rotation.y=l/7*6.28;lf.rotation.x=.5;lf.position.x+=Math.sin(lf.rotation.y)*.8;lf.position.z+=Math.cos(lf.rotation.y)*.8}}}
 if(v.chandeliers)for(let i=0;i<4;i++){const z=-8-i*7;cyl(g,.04,1.2,0,H-.6,z,M(0x8a7a5c,.4,.7));
  sph(g,.75,0,H-1.5,z,E(0xffe6b8,.95),.75);for(let c=0;c<8;c++){const a=c/8*6.28;
   sph(g,.11,Math.sin(a)*.85,H-1.35,z+Math.cos(a)*.85,E(0xfff2cf))}}
 if(v.deco)for(let i=0;i<5;i++)for(const s of[-1,1]){ // deco arches
   const arch=new THREE.Mesh(new THREE.TorusGeometry(1.7,.13,8,20,Math.PI),E(v.accent2,.75));
   arch.position.set(s*(W-.5),3.1,-6-i*6.4);arch.rotation.y=Math.PI/2;g.add(arch)}
 /* moving light beams + haze feel */
 if(v.type!=='ballroom'&&!v.open)for(let i=0;i<6;i++){
  const beam=new THREE.Mesh(new THREE.ConeGeometry(1.5,11,18,1,true),
   new THREE.MeshBasicMaterial({color:i%2?v.accent:v.accent2,transparent:true,opacity:.13,side:THREE.DoubleSide,depthWrite:false}));
  beam.position.set(-7.5+i*3,H-1.2,-D+6);beam.rotation.x=.55;g.add(beam);beams.push({o:beam,ph:i*1.1});
  sph(g,.17,-7.5+i*3,H-.35,-D+4.6,E(i%2?v.accent:v.accent2))}
 const pl1=new THREE.PointLight(v.accent,55,42,1.7);pl1.position.set(0,5,-18);g.add(pl1);
 const pl2=new THREE.PointLight(v.accent2,34,34,1.7);pl2.position.set(0,4.4,-29);g.add(pl2);
 const pl3=new THREE.PointLight(0xffe2b8,20,26,1.8);pl3.position.set(0,4,-4);g.add(pl3);
 /* crowd on dance floor */
 const n=v.crowd;
 for(let i=0;i<n;i++){const x=(rnd()-.5)*11.5,z=dfZ+(rnd()-.5)*12.5;
  person(g,x,z,{amp:.55+rnd()*.5,ry:Math.PI+(rnd()-.5)*1.2})}
 if(v.id==='zaya'){ // bottle-service sparkler carrier
  const carrier=person(g,4.6,-13,{fem:true,color:0x111111,amp:.25,ry:-.6});
  cyl(carrier,.3,.4,.45,1.75,.2,E(0xdfe8ee));sph(carrier,.2,.45,2.25,.2,E(0xffd98a));
  spinners.push({o:carrier,spark:1})}
 return {v,g,colliders,boothHits,beams,spinners,lights:[pl1,pl2]};
}
const built=VENUES.map(buildVenue);

/* ---------- player / controls ---------- */
let cur=0,px=0,pz=13.5,yaw=0,pitch=-.02,tour=null;
const keys={};addEventListener('keydown',e=>keys[e.key.toLowerCase()]=1);
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=0);
let drag=null,moved=0;
canvas.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY};moved=0});
addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 moved+=Math.abs(dx)+Math.abs(dy);yaw-=dx*.0042;pitch=Math.max(-1.1,Math.min(1.1,pitch-dy*.0035));
 drag={x:e.clientX,y:e.clientY};if(tour)stopTour()});
addEventListener('pointerup',e=>{if(drag&&moved<7)tap(e);drag=null});
const joy=document.getElementById('joy'),joyKnob=joy.querySelector('i');let joyVec={x:0,y:0},joyId=null;
joy.addEventListener('pointerdown',e=>{joyId=e.pointerId;joy.setPointerCapture(e.pointerId)});
joy.addEventListener('pointermove',e=>{if(e.pointerId!==joyId)return;const r=joy.getBoundingClientRect();
 let dx=(e.clientX-r.left-56)/44,dy=(e.clientY-r.top-56)/44;const l=Math.hypot(dx,dy)||1;
 if(l>1){dx/=l;dy/=l}joyVec={x:dx,y:dy};joyKnob.style.transform=`translate(${dx*34}px,${dy*34}px)`;if(tour)stopTour()});
const joyEnd=()=>{joyId=null;joyVec={x:0,y:0};joyKnob.style.transform=''};
joy.addEventListener('pointerup',joyEnd);joy.addEventListener('pointercancel',joyEnd);
function collide(nx,nz){const r=.38;
 for(const c of built[cur].colliders)
  if(nx>c.x1-r&&nx<c.x2+r&&nz>c.z1-r&&nz<c.z2+r)return true;
 return nx<-W+.6||nx>W-.6||nz<-D+.7||nz>24}
function tap(e){const hits=built[cur].boothHits;if(!hits.length)return;
 const nd=new THREE.Vector2(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);
 const rc=new THREE.Raycaster();rc.setFromCamera(nd,camera);
 const hit=rc.intersectObjects(hits,false)[0];const card=document.getElementById('card');
 if(hit){const n=hit.object.userData.booth;
  card.innerHTML=`<b>${built[cur].v.name} — VIP Booth ${String(n).padStart(2,'0')}</b><br><small>Enquire for tables &amp; birthdays</small><br>
  <a target="_blank" rel="noopener" href="https://wa.me/61470528741?text=${encodeURIComponent('Hi ZAYA, I want VIP Booth '+n+' enquiry for Saturday')}">WhatsApp +61 470 528 741</a>`;
  card.style.display='block'}else card.style.display='none'}

/* ---------- UI ---------- */
const placesEl=document.getElementById('places'),whereEl=document.getElementById('where');
VENUES.forEach((v,i)=>{const b=document.createElement('button');
 b.innerHTML=`${i+1}. ${v.name}<small>${v.tag}</small>`;b.onclick=()=>go(i);placesEl.appendChild(b)});
function go(i){cur=i;built.forEach((b,j)=>b.g.visible=j===i);
 [...placesEl.children].forEach((b,j)=>b.classList.toggle('on',j===i));
 px=0;pz=13.5;yaw=0;pitch=-.02;stopTour();document.getElementById('card').style.display='none';
 const v=VENUES[i];
 whereEl.innerHTML=`<b>${v.name}</b><p>${v.desc}<br>${v.tag} · <a target="_blank" rel="noopener" href="${v.maps}">Google Maps</a></p>`}
function nextSaturday(){const now=new Date(),d=new Date(now);d.setHours(22,0,0,0);
 let add=(6-now.getDay()+7)%7;if(add===0&&now>d)add=7;d.setDate(d.getDate()+add);return d}
function tickCount(){const t=nextSaturday()-new Date(),el=document.getElementById('countval');
 if(t<0){el.textContent='TONIGHT · 10PM–3AM';return}
 const dd=Math.floor(t/864e5),hh=Math.floor(t/36e5)%24,mm=Math.floor(t/6e4)%60,ss=Math.floor(t/1e3)%60;
 el.textContent=`${dd}d ${hh}h ${mm}m ${ss}s`}
setInterval(tickCount,1000);tickCount();

/* ---------- auto tour ---------- */
const tourBtn=document.getElementById('tour');
const PATH=[[0,13.5,0],[0,4,0],[0,-4,0],[-4,-13,.5],[0,-20,0],[5.5,-22,-.7],[8,-11,-1.2],[-8,-15,1.1],[0,-8,0],[0,6,0],[0,13.5,0]];
function stopTour(){tour=null;tourBtn.textContent='▶ Auto Tour'}
tourBtn.onclick=()=>{if(tour){stopTour();return}tour={t:0};tourBtn.textContent='■ Stop Tour'};

/* ---------- procedural beat (tap only) ---------- */
let audio=null,beatTimer=null;const soundBtn=document.getElementById('sound');
soundBtn.onclick=()=>{if(audio){clearInterval(beatTimer);audio.close();audio=null;soundBtn.textContent='♪ Beat: Off';return}
 audio=new (window.AudioContext||window.webkitAudioContext)();let step=0;
 const play=()=>{if(!audio)return;const t=audio.currentTime;
  if(step%4===0){const o=audio.createOscillator(),gn=audio.createGain();o.frequency.setValueAtTime(120,t);
   o.frequency.exponentialRampToValueAtTime(42,t+.16);gn.gain.setValueAtTime(.5,t);
   gn.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(gn).connect(audio.destination);o.start(t);o.stop(t+.22)}
  if(step%2===1){const len=audio.sampleRate*.05,buf=audio.createBuffer(1,len,audio.sampleRate),
   ch=buf.getChannelData(0);for(let i=0;i<len;i++)ch[i]=(Math.random()*2-1)*(1-i/len);
   const src=audio.createBufferSource();src.buffer=buf;const f=audio.createBiquadFilter();f.type='highpass';f.frequency.value=6500;
   const gn=audio.createGain();gn.gain.value=.12;src.connect(f).connect(gn).connect(audio.destination);src.start(t)}
  step++};
 play();beatTimer=setInterval(play,468);soundBtn.textContent='♪ Beat: On'}; // ~128bpm

/* ---------- minimap ---------- */
const mapC=document.getElementById('map').getContext('2d');
function drawMap(){const g=mapC;g.clearRect(0,0,118,148);g.fillStyle='rgba(10,16,12,.9)';g.fillRect(8,8,102,132);
 g.strokeStyle='#37e08b';g.strokeRect(8,8,102,132);g.fillStyle='#ff7a1a';g.fillRect(38,12,42,12);
 g.fillStyle='#fff';g.font='8px Arial';g.fillText('DJ / STAGE',40,21);g.fillText('BAR',92,80);g.fillText('DOOR',48,136);
 g.fillStyle='#37e08b';g.fillRect(88,34,16,74);
 const mx=59+px/W*48,mz=74+(pz+11)/47*128;
 g.fillStyle='#fff';g.beginPath();g.arc(Math.max(11,Math.min(107,mx)),Math.max(11,Math.min(137,mz)),4,0,7);g.fill()}

/* ---------- loop ---------- */
let last=performance.now(),fpsAcc=0,fpsN=0,fpsT=0;
function animate(now){requestAnimationFrame(animate);
 const dt=Math.min((now-last)/1000,.05);last=now;const t=now/1000;
 // adaptive pixel ratio
 fpsAcc+=dt;fpsN++;fpsT+=dt;
 if(fpsT>2.5){const avg=fpsAcc/fpsN;
  if(avg>.026&&pr>.85){pr=Math.max(.85,pr-.25);renderer.setPixelRatio(pr)}
  else if(avg<.014&&pr<Math.min(devicePixelRatio||1,1.6)){pr+=.15;renderer.setPixelRatio(pr)}
  fpsAcc=0;fpsN=0;fpsT=0}
 if(tour){tour.t+=dt/26;const ft=tour.t*(PATH.length-1),i=Math.min(PATH.length-2,Math.floor(ft)),f=ft-i;
  const a=PATH[i],b=PATH[i+1],e=f*f*(3-2*f);
  px=a[0]+(b[0]-a[0])*e;pz=a[1]+(b[1]-a[1])*e;yaw=a[2]+(b[2]-a[2])*e;pitch=-.03;
  if(tour.t>=1)stopTour()}
 else{let mx=0,mz=0;
  if(keys.w||keys.arrowup)mz+=1;if(keys.s||keys.arrowdown)mz-=1;
  if(keys.a||keys.arrowleft)mx-=1;if(keys.d||keys.arrowright)mx+=1;
  mx+=joyVec.x;mz-=joyVec.y;
  const l=Math.hypot(mx,mz);if(l>.01){const sp=(keys.shift?7.5:4.4)*dt/Math.max(l,1);
   const sin=Math.sin(yaw),cos=Math.cos(yaw);
   const dx=(mx*cos-mz*sin)*sp,dz=(-mz*cos-mx*sin)*sp;
   if(!collide(px+dx,pz))px+=dx;if(!collide(px,pz+dz))pz+=dz}}
 camera.position.set(px,1.68,pz);
 camera.rotation.order='YXZ';camera.rotation.y=yaw;camera.rotation.x=pitch;
 // living animation (active venue only matters visually; cheap shared update)
 const beat=Math.pow(Math.abs(Math.sin(t*2*Math.PI*128/60/2)),3);
 for(const d of dancers){if(!d.g.parent||!d.g.parent.visible)continue;
  const b=Math.sin(t*6.7+d.ph)*.09*d.amp;
  d.g.position.y=d.baseY+Math.abs(b);d.g.rotation.z=Math.sin(t*3.35+d.ph)*.06*d.amp;
  d.arms[0].rotation.x=-.4-Math.max(0,Math.sin(t*6.7+d.ph))*1.5*d.amp;
  d.arms[1].rotation.x=-.4-Math.max(0,Math.cos(t*6.7+d.ph))*1.5*d.amp;
  d.arms[0].rotation.z=.35+Math.sin(t*3.35+d.ph)*.3*d.amp;
  d.arms[1].rotation.z=-.35-Math.sin(t*3.35+d.ph)*.3*d.amp}
 const B=built[cur];
 B.beams.forEach((b,i)=>{b.o.rotation.z=Math.sin(t*1.4+b.ph)*.55;b.o.material.opacity=.09+beat*.12});
 B.spinners.forEach(s=>{if(s.spin)s.o.rotation.y+=dt*7;
  if(s.spark)s.o.position.x=4.6+Math.sin(t*.55)*2.2});
 if(B.lights[0])B.lights[0].intensity=42+beat*36;
 drawMap();renderer.render(scene,camera)}
go(0);requestAnimationFrame(animate);
setTimeout(()=>{const l=document.getElementById('load');l.style.opacity=0;setTimeout(()=>l.remove(),650)},500);
window.__zaya={built,VENUES,go};
