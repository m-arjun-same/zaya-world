/* ZAYA interior — sample 03: palm/greenery ceiling, packed dance floor, DJ Stevie stage with orange
   neon ZAYA, long backlit marble bar (west), exactly 14 numbered VIP booths, lounge, green beams.
   New Potts Point interior is not public before 19 Dec: floor plan + old ZAYA look, not claimed exact. */
import * as THREE from 'three';
import { kit, materials, screen, plaque, V, rnd } from './kit.js?v=10';
import { roomMats, furniture, fittings, settle, room, cloth } from './inkit.js?v=10';

export async function buildInterior(env, manager, o) {
  const R = o.ROOM, G = new THREE.Group(), M0 = materials(env);
  const { M, own, mk } = roomMats(M0, ({ std }) => ({
    velvet: cloth(std({ color: 0x14261c, roughness: 0.95 })),
    velvet2: cloth(std({ color: 0x1d1d20, roughness: 0.95 })),
    neon: std({ color: 0x1a0d05, emissive: 0xff6a1a, emissiveIntensity: 1.5, roughness: 0.4 }),
    greenGlow: std({ color: 0x04140a, emissive: 0x18e06a, emissiveIntensity: 1.0, roughness: 0.4 }),
    warmGlow: std({ color: 0x2a1c0d, emissive: 0xffb45e, emissiveIntensity: 0.9, roughness: 0.5 }),
    darkWall: std({ color: 0x17181a, roughness: 0.85 }),
    marbleDark: std({ color: 0x232120, roughness: 0.28, metalness: 0.08 })
  }));
  const KS = kit(M), KB = kit(M), KG = kit(M), seats = [];
  const F = furniture(KB, seats, { fabric: 'velvet', base: 'steel', wood: 'oak', leg: 'steel', hide: 'velvet2', fine: true });
  const L = fittings(env, KB, G, mk);
  const Rr = rnd(1717);

  /* shell: reflective dark floor, walls, ceiling */
  KS.box('marbleDark', 28.6, 0.18, 22.6, 0, -0.02, 0);
  KS.box('darkWall', 28.6, 5.4, 0.35, 0, 2.7, -11.2);
  KS.box('darkWall', 0.35, 5.4, 22.6, -14.2, 2.7, 0);
  KS.box('darkWall', 0.35, 5.4, 22.6, 14.2, 2.7, 0);
  KS.box('darkWall', 20.4, 5.4, 0.35, -3.9, 2.7, 11.2);       /* front wall west of door */
  KS.box('darkWall', 4.4, 5.4, 0.35, 11.9, 2.7, 11.2);        /* front wall east of door */
  KS.box('darkWall', 3.6, 1.9, 0.35, 8, 4.45, 11.2);          /* lintel over door */
  KS.box('darkWall', 28.6, 0.3, 22.6, 0, 5.45, 0);            /* ceiling */
  for (let x = -12; x <= 12; x += 4) KS.box('dark', 0.35, 0.35, 22, x, 5.15, 0);
  for (let x = -12; x <= 12; x += 4) KS.box(x % 8 ? 'greenGlow' : 'warmGlow', 0.07, 0.07, 21, x + 1.8, 5.0, 0);
  /* marble columns with greenery */
  for (const [x, z] of [[-9, -6], [9, -6], [-9, 5], [9, 5]]) {
    KS.box('stone', 0.85, 5.3, 0.85, x, 2.65, z);
    KS.box('dark', 0.95, 0.18, 0.95, x, 4.4, z);
    for (let i = 0; i < 7; i++) KG.add('plant', (() => { const s = new THREE.SphereGeometry(0.34 + Rr() * 0.25, 7, 6); s.scale(1, 1.5, 1); s.translate(x + (Rr() - 0.5) * 1.1, 3.4 + Rr() * 1.7, z + (Rr() - 0.5) * 1.1); return s; })());
  }
  /* living walls */
  for (let i = 0; i < 90; i++) { const side = i % 2 ? -13.9 : 13.9; KG.add(i % 3 ? 'plant' : 'plant2', (() => { const s = new THREE.SphereGeometry(0.3 + Rr() * 0.4, 7, 6); s.scale(0.55, 1, 1); s.translate(side, 0.6 + Rr() * 4.4, -10 + Rr() * 20); return s; })()); }

  /* palm ceiling (ghost foliage) */
  for (let i = 0; i < 46; i++) {
    const x = -13 + Rr() * 26, z = -10.5 + Rr() * 21;
    for (let f = 0; f < 5; f++) {
      const a = Rr() * Math.PI * 2, len = 1.4 + Rr() * 1.5;
      KG.bar('plant', V(x, 5.25, z), V(x + Math.cos(a) * len, 4.55 + Rr() * 0.35, z + Math.sin(a) * len), 0.05, 0.015);
    }
    KG.add('plant2', (() => { const s = new THREE.SphereGeometry(0.5 + Rr() * 0.45, 7, 6); s.scale(1.4, 0.55, 1.4); s.translate(x, 5.05, z); return s; })());
  }
  for (const [x, z] of [[-11, -8], [11, -8], [-11, 8], [12, 7]]) {   /* interior palms */
    KG.bar('bark', V(x, 0, z), V(x + 0.4, 3.6, z), 0.14, 0.09);
    for (let f = 0; f < 8; f++) { const a = f / 8 * Math.PI * 2; KG.bar('plant', V(x + 0.4, 3.7, z), V(x + 0.4 + Math.cos(a) * 1.9, 3.05, z + Math.sin(a) * 1.9), 0.06, 0.02); }
  }
  for (let i = 0; i < 8; i++) L.pendant(-11 + i * 3.1, 5.3, 8.6, 1.1, 0.34);

  /* DJ stage north: marble booth, decks, speaker stacks, neon frame */
  KS.box('dark', 13, 0.55, 3.4, 0, 0.28, -9.2);
  KB.rbox('stone', 7.5, 1.25, 1.1, 0, 1.15, -8.6, 0.05);
  KB.box('greenGlow', 7.5, 0.08, 0.08, 0, 0.62, -8.02);
  for (const dx of [-1.5, 1.5]) { KB.cyl('dark', 0.42, 0.42, 0.09, dx, 1.83, -8.6, 28); KB.cyl('alu', 0.1, 0.1, 0.12, dx, 1.86, -8.6, 16); }
  KB.box('dark', 1.1, 0.12, 0.7, 0, 1.84, -8.6);
  KB.box('dark', 0.9, 0.55, 0.06, 0.9, 2.1, -8.95);
  for (const sx of [-5.6, 5.6]) for (let i = 0; i < 3; i++) { KB.rbox('dark', 1.15, 1.05, 0.95, sx, 1.05 + i * 1.08, -9.3, 0.04); KB.cyl('steel', 0.34, 0.34, 0.08, sx, 1.05 + i * 1.08, -8.8, 24); }
  const neonSign = screen(env, 11.5, 3.1, (c, W, H) => {
    c.fillStyle = '#100d0b'; c.fillRect(0, 0, W, H);
    c.strokeStyle = '#ff8a2a'; c.lineWidth = 7; c.shadowColor = '#ff6a1a'; c.shadowBlur = 34;
    c.strokeRect(26, 26, W - 52, H - 52);
    c.fillStyle = '#ffb45e'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = '300 ' + Math.round(H * 0.52) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif';
    c.fillText('Z A Y A', W / 2, H / 2 + 6);
  }, { px: 2048, glow: 1.0, chrome: false });
  neonSign.position.set(0, 3.55, -10.95); neonSign.userData.ghost = true; G.add(neonSign);
  const welcome = plaque(env, 'WELCOME TO ZAYA', 4.2, 0.65, { bg: '#0a0a0a', fg: '#ffb45e', glow: 0.9, weight: 700 });
  welcome.position.set(0, 4.35, 10.95); welcome.rotation.y = Math.PI; welcome.userData.ghost = true; G.add(welcome);

  /* long bar west: marble front, green underglow, backlit bottle shelves */
  KB.rbox('stone', 1.15, 1.12, 15.5, -12.2, 0.56, -1, 0.04);
  KB.box('marbleDark', 1.45, 0.09, 16, -12.2, 1.16, -1);
  KB.box('greenGlow', 0.08, 0.09, 15.5, -11.58, 0.22, -1);
  KB.bar('brass', V(-11.45, 0.28, -8.6), V(-11.45, 0.28, 6.6), 0.035);
  for (let i = 0; i < 8; i++) F.stool(-10.9, 0, -7.6 + i * 1.95, -Math.PI / 2);
  for (let sh = 0; sh < 4; sh++) {
    KB.box('greenGlow', 0.32, 0.06, 14.5, -13.75, 1.55 + sh * 0.78, -1);
    for (let i = 0; i < 30; i++) {
      const z = -7.9 + i * 0.48, h = 0.34 + ((i * 37 + sh * 11) % 10) / 55;
      KB.cyl(i % 3 ? 'warmGlow' : 'greenGlow', 0.055, 0.065, h, -13.75, 1.58 + sh * 0.78 + h / 2, z, 10);
    }
  }
  for (let i = 0; i < 5; i++) { KB.cyl('steel', 0.035, 0.035, 0.42, -12.55, 1.4, -6 + i * 2.6, 10); KB.bar('steel', V(-12.55, 1.6, -6 + i * 2.6), V(-12.15, 1.6, -6 + i * 2.6), 0.03); }

  /* exactly 14 numbered VIP booths */
  let bn = 0;
  const booth = (x, z, face) => {
    bn++;
    const c = Math.cos(face), s = Math.sin(face);
    const at = (lx, lz) => [x + lx * c + lz * s, z - lx * s + lz * c];
    let [bx, bz] = at(0, -0.85); F.sofa(bx, 0, bz, 3.1, face);
    [bx, bz] = at(-1.75, 0.15); F.bench(bx, 0, bz, 1.9, face + Math.PI / 2);
    [bx, bz] = at(1.75, 0.15); F.bench(bx, 0, bz, 1.9, face - Math.PI / 2);
    [bx, bz] = at(0, 0.25); F.table(bx, 0, bz, 1.7, 0.85, 0.62);
    KB.cyl('steel', 0.19, 0.15, 0.34, bx, 0.79, bz, 16);                    /* ice bucket */
    KB.cyl('warmGlow', 0.045, 0.06, 0.42, bx + 0.08, 1.05, bz, 10);        /* bottle */
    { const [px, pz] = at(0, -1.55); const side = Math.abs(Math.sin(face)) > 0.5; KB.box('greenGlow', side ? 0.07 : 3.9, 0.07, side ? 3.9 : 0.07, px, 0.12, pz); }
    const num = plaque(env, 'VIP ' + bn, 1.05, 0.42, { bg: '#0a0a0a', fg: '#ffb45e', glow: 0.85, weight: 700 });
    const [nx, nz] = at(0, -1.62); num.position.set(nx, 1.75, nz); num.rotation.y = face; num.userData.ghost = true; G.add(num);
    const [px, pz] = at(0, -1.55); const side = Math.abs(Math.sin(face)) > 0.5; KB.box('dark', side ? 0.18 : 3.9, 1.5, side ? 3.9 : 0.18, px, 0.75, pz);
  };
  for (let i = 0; i < 5; i++) booth(11.6, -6.4 + i * 3.6, -Math.PI / 2);      /* 1-5 east wall */
  for (let i = 0; i < 4; i++) booth(-8.6, -5.4 + i * 3.6, Math.PI / 2);      /* 6-9 west of floor */
  booth(-8.5, 8.6, Math.PI); booth(-3.2, 8.6, Math.PI); booth(2.1, 8.6, Math.PI); /* 10-12 lounge front */
  booth(-11.8, -9.0, Math.PI / 2); booth(11.8, -9.0, -Math.PI / 2);          /* 13-14 stage sides */

  /* lounge deck south-east + dance floor light pools */
  KS.box('dark', 7, 0.32, 3.6, 10.2, 0.16, 8.9);
  for (const [x, z] of [[0, -3], [0, 1.5], [-4, -1], [4, -1], [0, 5]]) L.pool(x, 0.09, z, 5.5, 5.5);
  L.wash(0, 2.6, -10.9, 13, 4.6, 0);

  /* green beams (ghost, pulsing in tick) */
  const beamMat = new THREE.MeshBasicMaterial({ color: 0x18e06a, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
  own.push(beamMat);
  const beams = new THREE.Group(); beams.userData.ghost = true; G.add(beams);
  for (const [x0, x1] of [[-6, 5], [6, -5], [-3, 8], [3, -8]]) {
    const len = Math.hypot(x1 - x0, 4.4, 9);
    const bm = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.55, len, 10, 1, true), beamMat);
    bm.position.set((x0 + x1) / 2, 2.9, -4.5);
    bm.lookAt(new THREE.Vector3(x1, 0.4, 0).add(G.position)); bm.rotateX(Math.PI / 2);
    beams.add(bm);
  }
  /* sparkler glows over booths */
  const sparkMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.7, 0.8), transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  own.push(sparkMat);
  const sparks = [];
  for (let i = 0; i < 14; i++) { const sp = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), sparkMat); sp.userData.ghost = true; G.add(sp); sparks.push(sp); }
  const sparkAt = [];
  for (let i = 0; i < 5; i++) sparkAt.push([11.6, -6.4 + i * 3.6]);
  for (let i = 0; i < 4; i++) sparkAt.push([-8.6, -5.4 + i * 3.6]);
  sparkAt.push([-8.5, 8.6], [-3.2, 8.6], [2.1, 8.6], [-11.8, -9], [11.8, -9]);
  sparks.forEach((sp, i) => sp.position.set(sparkAt[i][0], 1.45, sparkAt[i][1]));

  KS.done(G).forEach((m) => { m.castShadow = false; });
  KG.done(G).forEach((m) => { m.castShadow = false; m.userData.ghost = true; });
  settle(KB, G);
  seats.things = (seats.things || []).concat([
    ['stage', 0, 0, -6.8, 'the DJ stage'], ['bar', -10.6, 0, -1, 'the long bar'],
    ['booth', 9.6, 0, -2.8, 'the VIP booths'], ['sign', 0, 0, -7.5, 'the orange neon ZAYA sign']]).slice(0, 40);
  let t = 0;
  return room(G, seats, own, L, { tick(dt) {
    t += dt;
    beamMat.opacity = 0.11 + 0.08 * Math.abs(Math.sin(t * 2.2));
    beams.rotation.y = Math.sin(t * 0.35) * 0.08;
    sparkMat.opacity = 0.55 + 0.4 * Math.abs(Math.sin(t * 7));
  } });
}
