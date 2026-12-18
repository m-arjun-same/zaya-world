/* Pure guided-journey logic, shared by js/tour.js and qa/tour.test.mjs.
   The order is the studio process order, matching SITE.STOPS in js/city.js:
   every building visited one by one, in procedure.
   Strict gates per step (Jai, 2026-12-14): arriving is not enough. The
   visitor must (1) go to the building, (2) go INTO it, (3) speak with its
   manager — only then does the step complete and the next building open.
   Free roam stays free; it just does not advance the journey out of order. */
export const TOUR_STEPS = [
  { id: 'studio', name: 'ZAYA', task: 'Step into ZAYA, 36 Bayswater Rd Potts Point. Every Saturday 10 PM-3 AM.' },
  { id: 'understand', name: 'ANA', task: 'ANA Double Bay, 53 Cross St — ZAYA\u2019s old home.' },
  { id: 'build', name: 'Arcade Bar', task: 'Arcade Bar & Club, 16 O\u2019Connell St — Club Santanna.' },
  { id: 'go-live', name: 'New Brighton Hotel', task: 'New Brighton Hotel L3, Manly — Soho Manly.' },
  { id: 'free-sample', name: 'Greenwood Hotel', task: 'Greenwood Hotel, North Sydney — Elite Events U18s.' },
  { id: 'quote', name: 'Le Montage', task: 'Le Montage, Lilyfield — Navarra events.' },
  { id: 'handover', name: 'Doltone House', task: 'Doltone House Jones Bay Wharf, Pyrmont.' },
];
/* the three gates of one step, in order */
export const STAGES = ['go', 'enter', 'speak'];
export const cleanDone = (done) => {
  const ids = new Set(TOUR_STEPS.map((s) => s.id));
  const out = [];
  for (const id of Array.isArray(done) ? done : []) if (ids.has(id) && !out.includes(id)) out.push(id);
  /* progress is a prefix of the journey: anything past a gap does not count yet */
  const prefix = [];
  for (const s of TOUR_STEPS) { if (!out.includes(s.id)) break; prefix.push(s.id); }
  return prefix;
};
/* saved progress: { done: [...], stage }. The v196 save was a bare done
   array (arrival completed a step); it migrates with its done kept and the
   current step back at its first gate, so every step from here is strict. */
export function cleanState(raw) {
  if (Array.isArray(raw)) return { done: cleanDone(raw), stage: 'go' };
  const done = cleanDone(raw && raw.done);
  const stage = raw && STAGES.includes(raw.stage) ? raw.stage : 'go';
  const out = { done, stage: done.length >= TOUR_STEPS.length ? 'go' : stage };
  /* a manager explanation in progress, kept across reloads so it can always
     be finished or skipped; only valid at the speak gate of its own step */
  const t = raw && raw.talk, cur = done.length < TOUR_STEPS.length ? TOUR_STEPS[done.length] : null;
  if (out.stage === 'speak' && cur && t && t.id === cur.id && Number.isFinite(t.startedAt)) {
    out.talk = { id: t.id, startedAt: t.startedAt,
      cap: Math.min(120, Math.max(8, +t.cap || talkCap(t.id))),
      parts: Math.min(4, Math.max(1, Math.round(+t.parts || 4))) };
  }
  return out;
}
/* journey-mode manager talk is short by design (Jai, 2026-12-15: Step 1 took
   too long): Studio about 28 s, every other building about 38 s, hard-capped
   by the objective card even if voice, brain or the manager's path stalls */
export const talkCap = () => 25;
export function startTalk(state, id, now, parts, capOverride) {
  const s = cleanState(state), cur = currentStep(s);
  if (!cur || cur.id !== id || s.stage !== 'speak') return { state: s, started: false };
  if (s.talk && s.talk.id === id) return { state: s, started: true };
  return { state: { done: s.done, stage: 'speak',
    talk: { id, startedAt: now, cap: capOverride ? Math.min(120, Math.max(8, capOverride)) : talkCap(id), parts: Math.min(4, Math.max(1, Math.round(parts || 4))) } },
    started: true };
}
export function talkStatus(state, now) {
  const s = cleanState(state); if (!s.talk) return null;
  const elapsed = Math.max(0, (now - s.talk.startedAt) / 1000);
  const part = Math.min(s.talk.parts, 1 + Math.floor(elapsed / s.talk.cap * s.talk.parts));
  return { id: s.talk.id, elapsed, cap: s.talk.cap, parts: s.talk.parts, part,
    remaining: Math.max(0, Math.ceil(s.talk.cap - elapsed)), done: elapsed >= s.talk.cap };
}
/* finish/skip a started explanation, or let its cap finish it. A greeting
   alone (no started talk) completes nothing. Advances exactly once: the
   talk record is cleared with the step. */
export function finishTalk(state, id, now, force) {
  const s = cleanState(state), st = talkStatus(s, now);
  if (!st || st.id !== id || (!force && !st.done))
    return { state: s, advanced: false, stageChanged: false, complete: isComplete(s) };
  return gate(s, 'speak', id);
}
export const currentStep = (state) => {
  const d = cleanState(state).done;
  return d.length >= TOUR_STEPS.length ? null : TOUR_STEPS[d.length];
};
export const currentIndex = (state) => {
  const d = cleanState(state).done;
  return d.length >= TOUR_STEPS.length ? -1 : d.length;
};
export const isComplete = (state) => cleanState(state).done.length >= TOUR_STEPS.length;
/* one gate event for one building: 'reach' (arrived at it), 'enter' (went
   inside it), 'speak' (spoke with its manager, interaction completed).
   Only the current step's next gate opens; anything else — arriving,
   entering or speaking anywhere else, or speaking before entering —
   changes nothing. Entering implies reaching, so a teleport straight
   inside still passes gates 1 and 2 in order. */
export function gate(state, kind, id) {
  const s = cleanState(state), cur = currentStep(s);
  const no = { state: s, advanced: false, stageChanged: false, complete: !cur };
  if (!cur || cur.id !== id) return no;
  if (kind === 'reach') {
    if (s.stage !== 'go') return no;
    return { state: { done: s.done, stage: 'enter' }, advanced: false, stageChanged: true, complete: false };
  }
  if (kind === 'enter') {
    if (s.stage === 'speak') return no;
    return { state: { done: s.done, stage: 'speak' }, advanced: false, stageChanged: true, complete: false };
  }
  if (kind === 'speak') {
    if (s.stage !== 'speak') return no;   /* must be inside first */
    const done = s.done.concat(id);
    return { state: { done, stage: 'go' }, advanced: true, stageChanged: true,
      complete: done.length >= TOUR_STEPS.length };
  }
  return no;
}

/* ---- Auto Tour (Client only): pure phase machine. Manual is the default;
   auto is never persisted, so a reload always resumes in Manual.
   Proper procedure per building (Jai, 2026-12-16): get the car, drive on
   the roads to its parking bay, park, get out, enter, speak with the
   manager, exit, walk back to the car, drive to the next building. ---- */
export const AUTO_PHASES = ['getcar', 'drive', 'park', 'enter', 'manager', 'speak', 'exit', 'return', 'done'];
export const createAuto = () => ({ on: false, phase: 'getcar', stepId: null, stuck: 0, recoveries: 0 });
export function autoEvent(auto, ev) {
  const a = { ...createAuto(), ...(auto || {}) };
  if (ev === 'start') return { ...a, on: true, phase: 'getcar', stuck: 0, recoveries: 0 };
  if (ev === 'cancel' || ev === 'manual-input' || ev === 'reload') return { ...a, on: false, phase: 'getcar', stuck: 0 };
  if (!a.on) return a;
  if (ev === 'in-car') return { ...a, phase: 'drive', stuck: 0 };
  if (ev === 'at-parking') return { ...a, phase: 'park' };
  if (ev === 'parked') return { ...a, phase: 'enter', stuck: 0 };
  if (ev === 'inside') return { ...a, phase: 'manager' };
  if (ev === 'at-manager') return { ...a, phase: 'speak' };
  if (ev === 'step-done') return { ...a, phase: 'exit', stuck: 0 };
  if (ev === 'exited') return a.stepId === 'handover'
    ? { ...a, on: false, phase: 'done', stuck: 0 }
    : { ...a, phase: 'return', stuck: 0 };
  if (ev === 'stuck') return { ...a, stuck: a.stuck + 1, recoveries: a.recoveries + 1 };
  if (ev === 'moving') return { ...a, stuck: 0 };
  return a;
}
/* Auto resume (Jai bug: Auto -> Manual, finish work manually, Auto again
   drove back and repeated the same building). Auto must start from the
   saved journey step + sub-gate and where the client actually is:
   completed sub-gates never repeat. ctx: {insideId, atId, inCar,
   carAtBayId} — inside a building, at a building on foot, seated, car
   parked at a bay. Manual gate/talk completion saves state at once
   (js/tour.js), so this also holds after reload. */
export function autoResume(state,ctx){
  const s=cleanState(state),cur=currentStep(s);
  if(!cur)return{phase:'done'};
  const c=ctx||{};
  if(c.insideId&&s.done.includes(c.insideId))
    return{phase:'exit',exitStepId:c.insideId};      /* manager done: exit -> car -> next */
  if(c.insideId===cur.id)
    return{phase:s.talk?'speak':'manager'};          /* already inside: no drive/park/enter */
  if(s.stage==='speak'&&s.talk)return{phase:'speak'}; /* talk running: let it finish */
  if(c.atId===cur.id&&!c.inCar)return{phase:'enter'}; /* at the door on foot: walk in */
  if(c.inCar)return{phase:'drive'};                   /* seated (at its bay: just park) */
  const prev=s.done[s.done.length-1];
  if(prev&&c.atId===prev)return{phase:'return'};      /* outside finished building: to car */
  return{phase:'getcar'};
}
/* ---- v216 Auto Tour controllers (pure, simulated in qa/tour.test.mjs).
   Root causes of "all bad" in v212: invented radial door points (walked at
   walls), 2.2 m waypoint acceptance (cut corners through doors), full-speed
   walking with no slowing, raw 8 m route points with saturated steering at
   11 m/s through turns, parking accepted 1.6 m out at any heading then
   hard-stopped, camera yaw snapped/frame-dependent, and visible teleports
   on every timeout. Below: audited real door/manager paths, precise slowing
   walk, smoothed route with curvature speed profile + rate-limited pedals
   and steering, heading-aligned parking. ---- */
export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const angDiff=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
export const easeAngle=(cur,want,k,dt)=>cur+angDiff(want,cur)*(1-Math.exp(-k*dt));

/* Audited walking path per building in its own local metres (the landmark
   group's metres; Studio's are offset from its centre at z=-98): street ->
   real door -> manager stand point. Sources: js/lm/*.js door constants and
   js/npc/at/*.js manager posts. Tags: 'slow' (stairs), 'lift1'/'lift0'
   (board the lift here, ride to that floor). Every door/manager below was
   re-audited against js/lm/*.js + js/npc/at/*.js for v17 (all 7 built). */
export const AUTO_PATHS={
  'studio':[[8,26],[8,20],[8,15.5],[8,12.5],[6.5,10.5]],
  'understand':[[0,15],[0,11.5],[0,9],[1.4,8.5]],
  'build':[[0,15],[0,11.5],[0,9.5],[1.4,8.8]],
  'go-live':[[0,16],[0,11.5],[0,9.5],[1.4,8.8]],
  'free-sample':[[0,15],[0,11.5],[0,6],[0,0.5],[0,-1.2],[1.3,-3.2]],
  'quote':[[6.8,16],[6.8,12.8],[4.5,10.6],[0.8,9.6],[1.2,8.0]],
  'handover':[[0,16],[0,12.5],[0,9.6],[1.2,8.0]],
};
/* local path -> world points, using the landmark transform of
   js/landmarks.js (position, rot, grow) */
export function autoPathWorld(stop){
  const path=AUTO_PATHS[stop.id]||[];
  if(!stop.lm) return path.map(([x,z,tag])=>({x,z:z-98,tag}));
  const c=Math.cos(stop.lm.rot),sn=Math.sin(stop.lm.rot),g=stop.grow||1;
  return path.map(([x,z,tag])=>({x:stop.lm.x+(x*c+z*sn)*g,z:stop.lm.z+(-x*sn+z*c)*g,tag}));
}
/* walking step towards one waypoint: precise acceptance at doors/final,
   speed eases down as he arrives instead of charging and orbiting */
export function walkStep(pos,target,final){
  const dx=target.x-pos.x,dz=target.z-pos.z,dist=Math.hypot(dx,dz);
  const done=dist<(final?0.22:0.38);
  /* brisk walk (not a run): up to about 2.55 m/s in the clear, easing to a
     careful pace at doors and the manager. factor is speed / 1.75 m/s. */
  const speed=done?0:final?clamp(0.55+dist*0.95,0.65,2.35):clamp(1.05+dist*0.72,1.3,2.55);
  return {dir:dist>1e-6?{x:dx/dist,z:dz/dist}:{x:0,z:0},factor:speed/1.75,speed,dist,done};
}

/* the road route from where the car is to a stop (moved here from
   js/drive.js so the exact route is simulated in tests): down the street
   in the left lane, clockwise round the island, out along the stop's
   street to its bay */
const ARMS={S:{u:[0,1],a:0},W:{u:[-1,0],a:Math.PI/2},N:{u:[0,-1],a:Math.PI},E:{u:[1,0],a:Math.PI*1.5}};
const RING=(12+23)/2+2.2,LANE=3.25;
const lanePt=(arm,along,off)=>{const u=ARMS[arm].u;return{x:u[0]*along+u[1]*off,z:u[1]*along-u[0]*off};};
const ringPt=(a)=>({x:-RING*Math.sin(a),z:RING*Math.cos(a)});
const laneOff=(arm)=>(arm==='N'?1.3:LANE);
/* final approach: line up on the bay's own heading well before it, so he
   rolls in straight and aligned instead of arriving diagonally */
function finishRoute(P,stop,x,z){
  const fx=Math.sin(stop.th),fz=Math.cos(stop.th);
  const pre={x:stop.x-fx*16,z:stop.z-fz*16};
  if(Math.hypot(x-pre.x,z-pre.z)>18)P.push(pre,{x:stop.x-fx*7,z:stop.z-fz*7});
  P.push({x:stop.x,z:stop.z});
  return P;
}
export function autoRoute(stop,x,z,th){
  /* No U-turn arc in the route: its 4.2 m radius is tighter than the
     car's turning circle and crossed the far kerb. The driver K-turns
     (createDriver planExit) when the route leaves back down the street. */
  const P=[{x,z}],r=Math.hypot(x,z);let a0;
  if(r>26){
    const arm=Math.abs(x)>Math.abs(z)?(x>0?'E':'W'):(z>0?'S':'N'),u=ARMS[arm].u,
      along=x*u[0]+z*u[1],side=x*u[1]-z*u[0];
    const outbound=Math.atan2(u[0],u[1]);
    if(arm===stop.arm&&along<stop.along-4&&(side>-0.5||arm==='N'||
      (th!=null&&Math.abs(angDiff(th,outbound))<1.25))){ /* already facing out: keep going, merge to the lane */
      for(let d=along+6;d<stop.along-20;d+=8)P.push(lanePt(arm,d,laneOff(arm)));
      return finishRoute(P,stop,x,z);
    }
    const off=laneOff(arm);
    for(let d=along-6;d>31;d-=8)P.push(lanePt(arm,d,-off));
    a0=ARMS[arm].a+Math.asin(off/RING)+0.12;
  }else a0=Math.atan2(-x,z)+0.25;
  const off=laneOff(stop.arm);let a1=ARMS[stop.arm].a-Math.asin(off/RING)-0.12;
  while(a1<a0+0.2)a1+=Math.PI*2;
  const n=Math.max(2,Math.round((a1-a0)/0.2));
  for(let i=0;i<=n;i++)P.push(ringPt(a0+(a1-a0)*i/n));
  for(let d=31;d<stop.along-20;d+=8)P.push(lanePt(stop.arm,d,off));
  return finishRoute(P,stop,x,z);
}
/* smooth the raw route (Catmull-Rom, resampled every ~1.6 m) and give every
   point a speed limit from its curvature, with braking/acceleration
   passes so the car slows BEFORE a turn and before the bay */
export function smoothRoute(raw){
  const pts=[];
  const P=[raw[0],...raw,raw[raw.length-1]];
  for(let i=1;i<P.length-2;i++){
    const p0=P[i-1],p1=P[i],p2=P[i+1],p3=P[i+2];
    const seg=Math.hypot(p2.x-p1.x,p2.z-p1.z),n=Math.max(1,Math.round(seg/1.6));
    for(let j=0;j<n;j++){const t=j/n,t2=t*t,t3=t2*t;
      pts.push({x:0.5*((2*p1.x)+(-p0.x+p2.x)*t+(2*p0.x-5*p1.x+4*p2.x-p3.x)*t2+(-p0.x+3*p1.x-3*p2.x+p3.x)*t3),
                z:0.5*((2*p1.z)+(-p0.z+p2.z)*t+(2*p0.z-5*p1.z+4*p2.z-p3.z)*t2+(-p0.z+3*p1.z-3*p2.z+p3.z)*t3)});}
  }
  pts.push({...raw[raw.length-1]});
  let s=0;
  for(let i=0;i<pts.length;i++){
    if(i)s+=Math.hypot(pts[i].x-pts[i-1].x,pts[i].z-pts[i-1].z);
    pts[i].s=s;
  }
  for(let i=0;i<pts.length;i++){
    const a=pts[Math.max(0,i-2)],b=pts[Math.min(pts.length-1,i+2)];
    const h1=Math.atan2(pts[i].x-a.x,pts[i].z-a.z),h2=Math.atan2(b.x-pts[i].x,b.z-pts[i].z);
    const ds=Math.max(1.6,b.s-a.s),k=Math.abs(angDiff(h2,h1))/ds;
    pts[i].vlim=clamp(Math.sqrt(1.6/Math.max(k,0.004)),2.1,8.33); /* 30 km/h cap; tight U-turn arcs crawl */
  }
  pts[pts.length-1].vlim=0;pts[0].vlim=Math.min(pts[0].vlim,3.4);
  for(let i=pts.length-2;i>=0;i--){ /* brake in time */
    const ds=pts[i+1].s-pts[i].s;
    pts[i].vlim=Math.min(pts[i].vlim,Math.sqrt(pts[i+1].vlim**2+2*2.0*ds));
  }
  for(let i=1;i<pts.length;i++){ /* pull away gently */
    const ds=pts[i].s-pts[i-1].s;
    pts[i].vlim=Math.min(pts[i].vlim,Math.sqrt(pts[i-1].vlim**2+2*2.2*ds));
  }
  return {pts,length:s};
}
export const parkReady=(car,bay)=>
  Math.hypot(car.x-bay.x,car.z-bay.z)<0.6&&
  Math.abs(angDiff(car.th,bay.th))<0.13&&Math.abs(car.v||0)<0.35;
/* stateful driver: pure pursuit on the smoothed route, curvature speed,
   rate-limited steering and pedals, aligned creep into the bay.
   v218 (Jai screenshot: nose to the kerb, Auto unable to reverse out;
   turning not coming): the old stuck recovery reversed for 0.9 s on a
   weak brake, then recreated the same forward route and drove into the
   kerb again, forever. Steering was also capped twice (normalised cap
   in here AND the wheel-angle limit in drive.js), leaving ~7 degrees of
   wheel at speed. Now: full steering lock at low speed/reverse, one
   cap only, shorter lookahead so corners are followed not cut, and a
   real exit manoeuvre — if the car starts nose-in to the kerb or facing
   the wrong way at a bay, it reverses straight out into the road, then
   reverses in an arc (multi-point K-turn if needed) until the nose
   points along the exit heading, brakes, and only then drives forward.
   recover() runs the same manoeuvre when forward progress is blocked. */
export function createDriver(raw,bay,opts){
  let {pts,length}=smoothRoute(raw);
  let i=0;const prev={steer:0,gas:0,brake:0};
  const rate=(cur,want,maxStep)=>cur+clamp(want-cur,-maxStep,maxStep);
  const bays=(opts&&opts.bays)||[];
  /* exit manoeuvre state */
  let mode='',segFrom=null,segDist=0,segT=0,turnSign=1,exitTh=null,kerbTh=null,checked=false,escalate=0,nextMode='';
  const segLen=(car)=>segFrom?Math.max(segDist,Math.hypot(car.x-segFrom.x,car.z-segFrom.z)):0;
  const startSeg=(car)=>{segFrom={x:car.x,z:car.z};segDist=0;segT=0;};
  function planExit(car,force){
    /* Desired nose heading = direction the route travels ~20 m ahead
       (outbound lane, inbound lane, or south out of the Studio
       forecourt). Kerb direction from the nearest bay, for choosing
       reverse-straight first and K-turn swing direction. */
    let near=null,nd=1e9;
    for(const b of bays){const d=Math.hypot(car.x-b.x,car.z-b.z);if(d<nd){nd=d;near=b;}}
    kerbTh=near&&nd<14?(near.id==='studio'?Math.PI:near.th+Math.PI/2):null;
    let j=i;while(j<pts.length-1&&pts[j].s-pts[i].s<20)j++;
    exitTh=Math.atan2(pts[j].x-pts[Math.max(0,j-4)].x,pts[j].z-pts[Math.max(0,j-4)].z);
    const alpha=angDiff(exitTh,car.th);
    if(!force&&Math.abs(alpha)<1.0)return false; /* already facing the route */
    turnSign=Math.sign(alpha)||1;
    if(force&&Math.abs(alpha)<0.6){turnSign=escalate%2?-1:1;exitTh=car.th+turnSign*0.85;}
    const fwdKerb=kerbTh==null?0:Math.cos(angDiff(car.th,kerbTh));
    if(fwdKerb>0.45)mode='rev-straight';
    else if(Math.abs(alpha)>2.35&&kerbTh!=null){
      /* facing opposite the route (parked outbound, route inbound, or
         wrong-way at a bay): multi-point K-turn, forward swing towards
         the road centre first. The old forward U-turn arc (r=4.2 m) is
         tighter than the car's turning circle and crossed the kerb. */
      turnSign=Math.sign(angDiff(kerbTh+Math.PI,car.th))||1;
      mode='fwd-arc';
    }else mode='rev-arc'; /* nose to kerb: reverse out first (above) */
    startSeg(car);nextMode='';
    return true;
  }
  function maneuver(car,dt){
    const v=car.v||0,alpha=angDiff(exitTh,car.th);
    const narrow=car.z<-26&&Math.abs(car.x)<6; /* Studio forecourt */
    const arcMax=(narrow?3.4:7.0)+escalate*0.8; /* ~90deg swing across the road */
    segDist+=Math.abs(v)*dt;segT+=dt;
    let steer=0,gas=0,brake=0,targetSpeed=0;
    if(mode==='brake'){
      /* brake pedal reverses once stopped/slow: stop a reversing car
         with the gas pedal, a forward car with the brake */
      if(v<-0.15)gas=0.65;else if(v>0.15)brake=0.75;
      targetSpeed=0;steer=prev.steer*0.8;
      if(Math.abs(v)<0.15){const nx=nextMode;mode=nx;startSeg(car);nextMode='';
        if(!nx){/* route was planned from old heading/position: replan
           from here, then re-check exit (may start a K-turn) */
          const r=smoothRoute(autoRoute(bay,car.x,car.z,car.th));
          pts=r.pts;length=r.length;i=0;planExit(car,false);}}
    }else if(mode==='rev-straight'){
      targetSpeed=-1.7;steer=0;
      if(v>-1.7)brake=0.42;else if(v<-2.0)gas=0.35;
      if(segLen(car)>=(narrow?3.0:3.8)||segT>8){mode='rev-arc';startSeg(car);}
    }else if(mode==='rev-arc'||mode==='fwd-arc'){
      const rev=mode==='rev-arc';
      /* reverse: steering opposite the wanted nose rotation (bicycle
         model yaw flips with v); forward: steering with it. Full lock. */
      const want=Math.abs(alpha)>2.4?turnSign*2.6:alpha;
      steer=clamp((rev?-1:1)*want*1.5,-0.97,0.97);
      if(Math.abs(steer)<0.55)steer=0.55*(rev?-turnSign:turnSign);
      targetSpeed=rev?-1.8:1.9;
      if(rev){if(v>-1.8)brake=0.45;else if(v<-2.1)gas=0.35;}
      else{if(v<1.9)gas=0.4;else if(v>2.2)brake=0.4;}
      if(Math.abs(alpha)<0.68&&segLen(car)>2.2){mode='brake';nextMode='';}
      else if(segLen(car)>=arcMax||segT>12){mode='brake';nextMode=rev?'fwd-arc':'rev-arc';}
    }
    prev.steer=rate(prev.steer,steer,3.2*dt);
    prev.gas=rate(prev.gas,gas,2.6*dt);
    prev.brake=rate(prev.brake,brake,3.6*dt);
    const lim=0.66/(1+Math.abs(v)*0.075);
    return {steer:prev.steer,gas:prev.gas,brake:prev.brake,targetSpeed,
      remaining:Math.max(0,length-pts[i].s),distEnd:Math.hypot(car.x-bay.x,car.z-bay.z),
      headErr:angDiff(car.th,bay.th),parked:false,mode:mode||'exit',
      reversing:v<-0.15,wheel:prev.steer*lim};
  }
  return {
    length,
    get mode(){return mode;},
    /* forward progress blocked: brake, reverse out in an arc (K-turn if
       needed), then rejoin the same route — never recreate it blindly */
    recover(car){escalate++;if(!mode)planExit(car,true);
      else{turnSign=-turnSign;mode='brake';nextMode='rev-arc';}
      return mode;},
    update(car,dt){
      while(i<pts.length-2){
        const d0=(car.x-pts[i].x)**2+(car.z-pts[i].z)**2,
              d1=(car.x-pts[i+1].x)**2+(car.z-pts[i+1].z)**2;
        if(d1<d0&&d1<225)i++;else break; /* never skip ahead to a far segment */
      }
      if(parkReady(car,bay))return{steer:prev.steer,gas:0,brake:0.6,targetSpeed:0,remaining:0,
        distEnd:Math.hypot(car.x-bay.x,car.z-bay.z),headErr:angDiff(car.th,bay.th),
        parked:true,mode:'parked',reversing:false,wheel:0};
      if(!checked){checked=true;if(Math.abs(car.v||0)<1.2)planExit(car,false);}
      if(mode)return maneuver(car,dt);
      const here=pts[i],remaining=Math.max(0,length-here.s);
      const distEnd=Math.hypot(car.x-bay.x,car.z-bay.z);
      const headErr=angDiff(car.th,bay.th);
      const v=car.v||0;
      /* overshot the bay: creep back in reverse, steering to align */
      const fx=Math.sin(bay.th),fz=Math.cos(bay.th);
      const along=(car.x-bay.x)*fx+(car.z-bay.z)*fz;
      let steer,gas=0,brake=0,targetSpeed;
      if(along>0.55&&distEnd>0.6&&distEnd<6&&Math.abs(v)<0.6){
        targetSpeed=-0.9;
        steer=clamp(headErr*1.8,-0.85,0.85);
        brake=v>-0.9?0.3:0; /* brake pedal = reverse once stopped */
        if(v<-1.1)gas=0.3;
      }else{
        /* shorter lookahead: follow the corner arc, do not chord across it */
        const Ld=clamp(2.8+Math.abs(v)*0.62,3.2,8.4);
        let j=i;while(j<pts.length-1&&pts[j].s-here.s<Ld)j++;
        let tx=pts[j].x,tz=pts[j].z;
        if(remaining<7){ /* final: aim through the bay so the nose aligns,
             converging on the bay itself as he gets close */
          const ahead=clamp(distEnd*0.9,0,3.2);
          tx=bay.x+fx*ahead;tz=bay.z+fz*ahead;
        }
        const dx=tx-car.x,dz=tz-car.z,dist=Math.hypot(dx,dz)||1;
        const alpha=angDiff(Math.atan2(dx,dz),car.th);
        const delta=Math.atan2(2*2.86*Math.sin(alpha),Math.max(dist,remaining<7?1.2:2.0));
        const lim=0.66/(1+Math.abs(v)*0.075); /* same limit drive.js applies */
        /* one cap only (the wheel-angle limit): full lock is available at
           parking/reverse speed, easing naturally with speed; plus a
           lateral-acceleration cap so a turn at 30 km/h stays smooth */
        steer=clamp(delta/lim+(remaining<7?-headErr*1.1:0),-1,1);
        const latCap=Math.atan(2.86*2.15/Math.max(v*v,1))/lim;
        steer=clamp(steer,-Math.min(1,latCap),Math.min(1,latCap));
        targetSpeed=here.vlim;
        /* look ahead: never carry speed the next points forbid */
        for(let k=i;k<Math.min(pts.length,i+14);k++)
          targetSpeed=Math.min(targetSpeed,Math.sqrt(pts[k].vlim**2+2*2.0*Math.max(0,pts[k].s-here.s)));
        if(remaining<7)targetSpeed=Math.min(targetSpeed,Math.max(0.75,distEnd*0.65));
        /* heading far off the route (missed turn): slow right down and
           steer back, never carry 30 km/h across the road */
        targetSpeed=Math.min(targetSpeed,clamp(8.33-Math.abs(alpha)*7.5,2.3,8.33));
        if(distEnd<0.42)targetSpeed=0;
        const err=targetSpeed-v;
        if(err>0.12)gas=clamp(err*0.34,0,0.82);
        else if(err<-0.2)brake=clamp(-err*0.38,0,0.82);
        if(targetSpeed===0&&v>0.25)brake=0.6;
      }
      prev.steer=rate(prev.steer,steer,2.4*dt);
      prev.gas=rate(prev.gas,gas,2.4*dt);
      prev.brake=rate(prev.brake,brake,3.4*dt);
      const lim=0.66/(1+Math.abs(v)*0.075);
      return {steer:prev.steer,gas:prev.gas,brake:prev.brake,
        targetSpeed,remaining,distEnd,headErr,parked:parkReady(car,bay),
        mode:along>0.55&&distEnd<6?'reverse':'drive',reversing:v<-0.15,
        wheel:prev.steer*lim};
    },
  };
}
export const AUTO_TALK_CAP = 95;   /* Auto manager tour: greet + 3 stops, timer-owned cap */

/* Clear manager explanation for every building, used in Manual and Auto.
   Four parts in the same order: welcome/what this place is, what we do
   here, the benefit to the client, and what happens next. Simple English,
   short sentences, one idea per subtitle. */
export const MANAGER_TALK = {
  studio: ['Welcome to ZAYA Sydney, Sydney\u2019s No.1 Saturday destination.','We are at 36 Bayswater Rd, Potts Point, every Saturday 10 PM to 3 AM.','Afro House, House and Euro anthems, with 14 VIP booths and premium bottle service.','Next, we visit ANA in Double Bay, our old home.'],
  understand: ['Welcome to ANA, 53 Cross St, Double Bay. This was ZAYA\u2019s home.','Sixteen months of sold-out Saturdays ran in this room, dining by day, dancing by night.','The last dance here was 3 October 2026, before the move to Potts Point.','Next, we visit Arcade Bar in the city.'],
  build: ['Welcome to Arcade Bar and Club, 16 O\u2019Connell St, in the city.','Stevie\u2019s Club Santanna European club night runs in this heritage hall.','Three levels: dance floor and island bar, mezzanine, and the upper club, by lift or stairs.','Next, we visit the New Brighton Hotel in Manly.'],
  'go-live': ['Welcome to the New Brighton Hotel, 71 The Corso, Manly, built in 1926.','Soho Manly, Manly\u2019s premium dance event, runs on Level 3, the old Shark Bar.','Take the lift or the stairs: Balcony Bar, Function Level, then Shark Bar at the top.','Next, Greenwood Hotel in North Sydney.'],
  'free-sample': ['Welcome to Greenwood Hotel, 36 Blue St, North Sydney.','Elite Events U18s, Sydney\u2019s biggest U18s dance event, has held events here.','Sandstone hall, picket-fence courtyard, stage and dance floor under the string lights.','Next, Le Montage in Lilyfield.'],
  quote: ['Welcome to Le Montage, 38 Frazer St, Lilyfield.','Stevie led the events team here with Navarra Group.','A grand ballroom: banquet tables, chandeliers, stage and dance floor, with a mezzanine gallery by lift or stairs.','Next, Doltone House at Jones Bay Wharf.'],
  handover: ['Welcome to Doltone House, Jones Bay Wharf, Pirrama Rd, Pyrmont.','Stevie was a senior event manager at Doltone House.','A long heritage wharf hall: banquet tables, chandeliers, stage and dance floor, harbour windows, and a mezzanine gallery by lift or stairs.','That completes all seven places. Thank you for touring Stevie\u2019s event locations.'],
};
export const managerTalk = (id) => (MANAGER_TALK[id] || []).slice();

/* Auto manager tour (Jai: managers must give a proper tour, showing
   screens, not stand and talk). Three real stops per building — main
   screen/display, work/feature area, benefit/next-step point — using
   each building's audited manager paths (js/npc/at/*.js cfg.stops).
   client: where the client stands at that stop (building local metres,
   beside the manager, facing the screen). Lines are spoken sentence by
   sentence as subtitles while the manager points at the screen. */
export const MANAGER_TOUR = {
  studio: [
    { title: 'DJ stage', client: [0, -6], line: 'Look at the DJ stage. Orange neon ZAYA, green beams, Afro House and Euro anthems every Saturday.' },
    { title: 'Long bar', client: [-9, 0], line: 'This is our long backlit bar. Premium bottle service goes out to the booths all night.' },
    { title: 'VIP booths', client: [9, 2], line: 'Exactly 14 numbered VIP booths. Tables and birthdays are booked on WhatsApp, plus 61 470 528 741.' }],
  understand: [
    { title: 'Dining room', client: [-1.3, 0.2], line: 'Look at the dining room. White sculpted arches, leather banquettes and rattan pendants, exactly as ANA was.' },
    { title: 'The bar', client: [4.3, -5.4], line: 'This is the timber-slat bar, with arched backlit bottle shelves. Bottle service ran from here all night.' },
    { title: 'DJ end', client: [-3.9, -4.6], line: 'And the DJ end. Sixteen months of sold-out Saturdays, ending with the last dance on 3 October 2026.' }],
  build: [
    { title: 'Dance floor & DJ', client: [-0.6, 0.6], line: 'Look at the dance floor and DJ stage. Club Santanna, Stevie\u2019s European club night, fills this hall.' },
    { title: 'Island bar', client: [1.9, -3.2], line: 'This is the long island bar, backlit bottles on both sides, under the big heritage pendants.' },
    { title: 'Lift & levels', client: [11.4, -5.6], line: 'Here is the lift. Ride it, or take the stairs, to the mezzanine and the upper club level.' }],
  'go-live': [
    { title: 'Soho Manly screen', client: [-14.2, 3.8], line: 'Look at the Soho Manly screen. This white 1926 heritage hotel on the Corso is its home.' },
    { title: 'The ground bar', client: [15.7, 2.4], line: 'This is the ground bar and lobby, under the balcony level with its tables over the Corso.' },
    { title: 'Lift to Shark Bar', client: [16.8, -4.8], line: 'Here is the lift. Ride it, or take the stairs, to Level 3: the Shark Bar, with DJ, dance floor and long bar.' }],
  'free-sample': [
    { title: 'Elite Events screen', client: [-10.2, -5.4], line: 'Look at the Elite Events U18s screen in the sandstone hall, under the white trusses and chandeliers.' },
    { title: 'Soft-drink bar', client: [10.4, -5.4], line: 'This is the long bar. For U18s events it runs as a soft-drink and water station.' },
    { title: 'Courtyard stage', client: [-0.8, 5.6], line: 'And the courtyard: stage and DJ, dance floor, umbrella tables and string lights inside the picket fence.' }],
  quote: [
    { title: 'Stage & dance floor', client: [1.1, 2.4], line: 'Look at the stage and dance floor, under the crystal chandeliers. The MC and DJ run the night from here.' },
    { title: 'Banquet & bar', client: [4.2, -1.4], line: 'These are the set banquet tables, black cloths and centrepieces, with the bar along the side wall.' },
    { title: 'Lift & mezzanine', client: [13.6, -7.6], line: 'Here is the lift. Ride it, or take the west stairs, to the mezzanine gallery over the ballroom.' }],
  handover: [
    { title: 'Stage & dance floor', client: [1.1, 2.4], line: 'Look at the stage and dance floor, under the wharf trusses and chandeliers. The MC and DJ run the night from here.' },
    { title: 'Banquet & bar', client: [4.3, -1.4], line: 'These are the set banquet tables on the patterned carpet, with the bar along the side wall and harbour windows behind.' },
    { title: 'Lift & mezzanine', client: [16.2, -7.6], line: 'Here is the lift. Ride it, or take the west stairs, to the mezzanine gallery over the hall. This is the last of the seven places.' }],
};
export const managerTour = (id) => (MANAGER_TOUR[id] || []).map((s) => ({ ...s, client: s.client.slice() }));
