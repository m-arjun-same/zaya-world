/* ZAYA interior — sample 03: palm/greenery ceiling, packed dance floor, DJ Stevie stage with orange
   neon ZAYA, long backlit marble bar (west), exactly 14 numbered VIP booths, lounge, green beams.
   New Potts Point interior is not public before 19 Dec: floor plan + old ZAYA look, not claimed exact. */
import * as THREE from 'three';
import { kit, materials, screen, plaque, V, rnd } from './kit.js?v=12';
import { roomMats, furniture, fittings, settle, room, cloth } from './inkit.js?v=12';

export async function buildInterior(env, manager, o) {
  const R = o.ROOM, G = new THREE.Group(), M0 = materials(env);
  const { M, own, mk } = roomMats(M0, ({ std }) => ({
    velvet: cloth(std({ color: 0x14261c, roughness: 0.95 })),
    velvet2: cloth(std({ color: 0x1d1d20, roughness: 0.95 })),
    neon: std({ color: 0x1a0d05, emissive: 0xff6a1a, emissiveIntensity: 1.5, roughness: 0.4 }),
    greenGlow: std({ color: 0x04140a, emissive: 0x18e06a, emissiveIntensity: 1.0, roughness: 0.4 }),
    warmGlow: std({ color: 0x2a1c0d, emissive: 0xffb45e, emissiveIntensity: 0.9, roughness: 0.5 }),
    darkWall: std({ color: 0x17181a, roughness: 0.85 }),
    marbleDark: std({ color: 0x232120, roughness: 0.28, metalness: 0.08 }),
    danceFloor: std({ color: 0x1b1d20, roughness: 0.12, metalness: 0.18, envMapIntensity: 1.2 }),
    mirror: std({ color: 0xb9c8cc, roughness: 0.06, metalness: 0.95, envMapIntensity: 1.6 }),
    exitGlow: std({ color: 0x03140a, emissive: 0x22e07a, emissiveIntensity: 1.3, roughness: 0.4 }),
    porcelain: std({ color: 0xf2f0ea, roughness: 0.25 }),
    coatA: cloth(std({ color: 0x2a2d34, roughness: 0.95 })), coatB: cloth(std({ color: 0x4a2430, roughness: 0.95 })),
    coatC: cloth(std({ color: 0x24382c, roughness: 0.95 })), coatD: cloth(std({ color: 0x5a4a38, roughness: 0.95 }))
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
  KS.box('darkWall', 20.4, 0.75, 0.35, -3.9, 0.37, 11.2);      /* front sill under glass */
  KS.box('darkWall', 20.4, 1.15, 0.35, -3.9, 4.82, 11.2);     /* front lintel over glass */
  for (let x = -13.6; x <= 5.6; x += 2.4) { KS.box('dark', 0.16, 3.5, 0.2, x, 2.5, 11.2); KS.box('glassClear', 2.2, 3.45, 0.06, x + 1.2, 2.5, 11.2); }
  KS.box('dark', 20.4, 0.14, 0.22, -3.9, 4.22, 11.2); KS.box('dark', 20.4, 0.14, 0.22, -3.9, 0.78, 11.2);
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
  KB.rbox('stone', 1.15, 1.12, 11, -12.2, 0.56, -3, 0.04);
  KB.box('stone', 1.45, 0.09, 11.4, -12.2, 1.16, -3);
  KB.box('greenGlow', 0.08, 0.09, 11, -11.58, 0.22, -3);
  KB.bar('brass', V(-11.45, 0.28, -8.4), V(-11.45, 0.28, 2.4), 0.035);
  for (let i = 0; i < 6; i++) F.stool(-10.9, 0, -7.4 + i * 1.75, -Math.PI / 2);
  for (let sh = 0; sh < 4; sh++) {
    KB.box('greenGlow', 0.32, 0.06, 10.5, -13.75, 1.55 + sh * 0.78, -3);
    for (let i = 0; i < 22; i++) {
      const z = -7.9 + i * 0.47, h = 0.34 + ((i * 37 + sh * 11) % 10) / 55;
      KB.cyl(i % 3 ? 'warmGlow' : 'greenGlow', 0.055, 0.065, h, -13.75, 1.58 + sh * 0.78 + h / 2, z, 10);
    }
  }
  for (let i = 0; i < 4; i++) { KB.cyl('steel', 0.035, 0.035, 0.42, -12.55, 1.4, -6.5 + i * 2.2, 10); KB.bar('steel', V(-12.55, 1.6, -6.5 + i * 2.2), V(-12.15, 1.6, -6.5 + i * 2.2), 0.03); }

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
    KB.box('stone', 1.74, 0.045, 0.89, bx, 0.645, bz);                      /* marble table top */
    for (let gi = 0; gi < 4; gi++) KB.cyl('glassClear', 0.032, 0.026, 0.1, bx - 0.55 + gi * 0.36, 0.72, bz + (gi % 2 ? 0.22 : -0.22), 10);
    KB.box('dark', 0.22, 0.3, 0.03, bx + 0.62, 0.82, bz - 0.2);             /* menu stand */
    { const [gx, gz] = at(0, -1.55); for (let pi = 0; pi < 6; pi++) { const [qx, qz] = at(-1.6 + pi * 0.64, -1.55);
        KG.add(pi % 2 ? 'plant' : 'plant2', (() => { const sp = new THREE.SphereGeometry(0.3, 7, 6); sp.scale(1, 0.75, 1); sp.translate(qx, 1.62, qz); return sp; })()); }
      for (let bi = 0; bi < 8; bi++) { const [qx, qz] = at(-1.4 + (bi % 4) * 0.93, -1.42); KB.cyl('velvet2', 0.035, 0.035, 0.03, qx, 0.75 + Math.floor(bi / 4) * 0.45, qz, 8); } }
    { const [px, pz] = at(0, -1.55); const side = Math.abs(Math.sin(face)) > 0.5; KB.box('greenGlow', side ? 0.07 : 3.9, 0.07, side ? 3.9 : 0.07, px, 0.12, pz); }
    const num = plaque(env, 'VIP ' + bn, 1.05, 0.42, { bg: '#0a0a0a', fg: '#ffb45e', glow: 0.85, weight: 700 });
    const [nx, nz] = at(0, -1.62); num.position.set(nx, 1.75, nz); num.rotation.y = face; num.userData.ghost = true; G.add(num);
    const [px, pz] = at(0, -1.55); const side = Math.abs(Math.sin(face)) > 0.5; KB.box('dark', side ? 0.18 : 3.9, 1.5, side ? 3.9 : 0.18, px, 0.75, pz);
  };
  for (let i = 0; i < 5; i++) booth(11.6, -7.2 + i * 3.2, -Math.PI / 2);      /* 1-5 east wall */
  for (let i = 0; i < 4; i++) booth(-8.2, -6.2 + i * 3.4, Math.PI / 2);      /* 6-9 west of floor */
  booth(-6, 8.6, Math.PI); booth(-1, 8.6, Math.PI); booth(4, 8.6, Math.PI); /* 10-12 under mezzanine */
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
  for (let i = 0; i < 5; i++) sparkAt.push([11.6, -7.2 + i * 3.2]);
  for (let i = 0; i < 4; i++) sparkAt.push([-8.2, -6.2 + i * 3.4]);
  sparkAt.push([-6, 8.6], [-1, 8.6], [4, 8.6], [-11.8, -9], [11.8, -9]);
  sparks.forEach((sp, i) => sp.position.set(sparkAt[i][0], 1.45, sparkAt[i][1]));


  /* ============ ALL sections (v11): lobby, cloak/tickets, toilets, mezzanine, LED, exits ============
     Standard venue sections (cloak/toilets/exits) are labelled as such; the new ZAYA interior itself
     is not public before 19 Dec, so layout follows the same-address floor plan + old ZAYA look. */
  const sign = (text, w, h, x, y, z, ry, fg) => { const q = plaque(env, text, w, h, { bg: '#0a0a0a', fg: fg || '#ffffff', glow: 0.85, weight: 700 });
    q.position.set(x, y, z); q.rotation.y = ry || 0; q.userData.ghost = true; G.add(q); return q; };
  const led = (title, sub, w, h, x, y, z, ry) => { const q = screen(env, w, h, (c, W, H) => {
      const gr = c.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#07130c'); gr.addColorStop(0.6, '#0a0a0a'); gr.addColorStop(1, '#1a0d05');
      c.fillStyle = gr; c.fillRect(0, 0, W, H); c.strokeStyle = '#18e06a'; c.lineWidth = 5; c.strokeRect(14, 14, W - 28, H - 28);
      c.textAlign = 'center'; c.fillStyle = '#ffffff'; c.font = '300 ' + Math.round(H * 0.34) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif';
      c.fillText(title, W / 2, H * 0.46); c.fillStyle = '#ff8a2a'; c.fillRect(W * 0.36, H * 0.58, W * 0.28, 6);
      c.fillStyle = '#ffb45e'; c.font = '600 ' + Math.round(H * 0.13) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif';
      c.fillText(sub, W / 2, H * 0.78); }, { px: 1536, glow: 0.95, chrome: false });
    q.position.set(x, y, z); q.rotation.y = ry || 0; q.userData.ghost = true; G.add(q);
    KB.box('dark', Math.abs(Math.sin(ry || 0)) > 0.5 ? 0.09 : w + 0.14, h + 0.14, Math.abs(Math.sin(ry || 0)) > 0.5 ? w + 0.14 : 0.09, x, y, z); return q; };

  /* dance floor inlay: glossy tiles, green edge, reflection strips under neon/bar */
  for (let ix = 0; ix < 7; ix++) for (let iz = 0; iz < 8; iz++)
    KS.box((ix + iz) % 2 ? 'danceFloor' : 'marbleDark', 1.68, 0.035, 1.68, -4.6 + ix * 1.72, 0.045, -5.9 + iz * 1.72);
  KS.box('greenGlow', 12.2, 0.05, 0.09, 0.55, 0.07, -6.85); KS.box('greenGlow', 12.2, 0.05, 0.09, 0.55, 0.07, 6.9);
  KS.box('greenGlow', 0.09, 0.05, 13.8, -5.55, 0.07, 0); KS.box('warmGlow', 0.09, 0.05, 13.8, 6.65, 0.07, 0);

  /* entrance lobby (south-east): glass partition, host podium, ticket check, cloak, queue ropes */
  for (let z = 8.8; z <= 10.8; z += 1.0) { KB.box('dark', 0.14, 2.5, 0.14, 5.8, 1.25, z); KB.box('glassClear', 0.05, 2.4, 0.92, 5.8, 1.25, z + 0.5); }
  KB.box('dark', 0.16, 0.14, 3.4, 5.8, 2.56, 9.7); KB.box('greenGlow', 0.06, 0.06, 3.4, 5.8, 2.42, 9.7);
  KB.rbox('stone', 0.75, 1.18, 0.55, 6.7, 0.59, 8.55, 0.03);                 /* host podium */
  KB.box('dark', 0.5, 0.06, 0.38, 6.7, 1.21, 8.55);
  sign('HOST', 0.85, 0.34, 6.7, 1.62, 8.24, Math.PI, '#ffb45e');
  KB.rbox('marbleDark', 2.6, 1.08, 0.8, 8.6, 0.54, 9.85, 0.04);             /* ticket check counter */
  KB.box('stone', 2.8, 0.07, 0.95, 8.6, 1.12, 9.85);
  KB.box('greenGlow', 2.6, 0.07, 0.06, 8.6, 0.2, 10.28);
  for (const sx of [7.9, 9.3]) { KB.box('dark', 0.42, 0.3, 0.04, sx, 1.38, 9.7); KB.box('greenGlow', 0.34, 0.2, 0.02, sx, 1.38, 9.73); KB.cyl('steel', 0.03, 0.05, 0.24, sx, 1.24, 9.85, 10); }
  sign('TICKETS', 1.7, 0.5, 8.6, 2.15, 10.32, 0, '#ffb45e');
  for (let i = 0; i < 3; i++) { KB.cyl('brass', 0.04, 0.04, 0.95, 7.2 + i * 1.4, 0.48, 10.75, 10); }
  KB.bar('velvet2', V(7.2, 0.9, 10.75), V(8.6, 0.76, 10.75), 0.035); KB.bar('velvet2', V(8.6, 0.76, 10.75), V(10, 0.9, 10.75), 0.035);
  /* cloak room east wall: counter, rail, hangers, coats, shelves, ticket stubs */
  KB.rbox('marbleDark', 0.8, 1.08, 3.6, 13.35, 0.54, 9.5, 0.04);
  KB.box('stone', 0.95, 0.07, 3.8, 13.35, 1.12, 9.5);
  KB.bar('brass', V(13.85, 1.95, 7.9), V(13.85, 1.95, 11.0), 0.03);
  const coatKeys = ['coatA', 'coatB', 'coatC', 'coatD', 'velvet2'];
  for (let i = 0; i < 11; i++) { const z = 8.05 + i * 0.28;
    KB.bar('steel', V(13.85, 1.95, z), V(13.85, 1.78, z), 0.012);
    KB.rbox(coatKeys[i % 5], 0.16, 0.95 + (i % 3) * 0.12, 0.42, 13.85, 1.28, z, 0.05); }
  for (let sh = 0; sh < 2; sh++) KB.box('dark', 0.4, 0.05, 3.2, 13.8, 0.35 + sh * 0.42, 9.5);
  sign('CLOAK', 1.4, 0.48, 13.0, 2.25, 9.5, -Math.PI / 2, '#ffb45e');
  led('ZAYA', 'SATURDAY 10PM-3AM', 3.4, 1.7, 10.4, 1.85, 11.0, Math.PI);
  F.bench(6.6, 0, 10.55, 1.8, Math.PI);
  planterRow: { for (const [x, z] of [[5.2, 10.6], [11.2, 7.6]]) { KB.rbox('dark', 1.1, 0.55, 0.55, x, 0.28, z, 0.03);
    for (let i = 0; i < 5; i++) KG.add(i % 2 ? 'plant' : 'plant2', (() => { const sp = new THREE.SphereGeometry(0.3, 7, 6); sp.translate(x - 0.4 + i * 0.2, 0.78, z); return sp; })()); } }

  /* toilets corridor (south-west, standard venue section): signed entry, cubicles, sinks, mirrors */
  KB.box('darkWall', 0.3, 2.6, 4.6, -10.55, 1.3, 8.7);                       /* east partition south part */
  KB.box('darkWall', 0.3, 2.6, 1.6, -10.55, 1.3, 5.2);                       /* east partition north part (entry gap z 6.0..6.8) */
  KB.box('darkWall', 0.3, 0.55, 0.9, -10.55, 2.32, 6.4);                     /* lintel over entry */
  KB.box('darkWall', 3.8, 2.6, 0.3, -12.3, 1.3, 4.55);                       /* north wall of block */
  sign('TOILETS', 1.8, 0.52, -10.35, 2.25, 6.4, Math.PI / 2, '#ffffff');
  sign('EXIT', 1.0, 0.4, -10.35, 2.28, 8.9, Math.PI / 2, '#22e07a');
  KS.box('porcelain', 3.4, 0.04, 6.2, -12.3, 0.05, 7.8);                     /* pale tiled floor */
  for (let i = 0; i < 4; i++) { const z = 5.6 + i * 1.45;                    /* cubicle doors west wall */
    KB.box('dark', 0.08, 2.05, 1.15, -13.55, 1.03, z);
    KB.box(i === 3 ? 'exitGlow' : 'greenGlow', 0.04, 0.09, 0.5, -13.49, 1.72, z);
    KB.cyl('steel', 0.025, 0.025, 0.22, -13.46, 1.02, z + 0.42, 8);
    KB.box('porcelain', 0.55, 0.42, 0.62, -13.85, 0.24, z); }
  sign('WC', 0.8, 0.4, -13.45, 2.3, 5.6, Math.PI / 2, '#ffffff');
  sign('ACCESSIBLE', 1.5, 0.42, -13.45, 2.3, 9.95, Math.PI / 2, '#22e07a');
  KB.rbox('stone', 0.62, 0.85, 3.6, -11.05, 0.43, 9.2, 0.03);                /* sink counter */
  for (let i = 0; i < 4; i++) { const z = 7.9 + i * 0.88;
    KB.cyl('porcelain', 0.21, 0.15, 0.14, -11.05, 0.9, z, 18);
    KB.cyl('steel', 0.025, 0.025, 0.3, -11.28, 1.02, z, 8);
    KB.box('mirror', 0.04, 1.05, 0.72, -10.72, 1.65, z); }
  KB.box('warmGlow', 0.05, 0.06, 3.6, -10.72, 2.28, 9.2);
  KB.box('steel', 0.28, 0.42, 0.16, -10.8, 1.25, 6.95);                      /* hand dryer */
  sign('WASH', 0.9, 0.38, -10.7, 2.3, 7.6, Math.PI / 2, '#ffb45e');

  /* mezzanine viewing lounge (south, over south booths + lobby): deck, glass rail, stairs west */
  KS.box('marbleDark', 23.4, 0.18, 2.9, 2.1, 2.6, 9.65);
  KS.box('greenGlow', 23.4, 0.07, 0.07, 2.1, 2.5, 8.18);
  for (const cx of [-6, -1, 4, 9, 13]) KS.box('stone', 0.5, 2.6, 0.5, cx, 1.3, 8.45);
  for (let x = -1.6; x <= 13.4; x += 1.9) { KB.box('glassClear', 1.8, 0.92, 0.05, x, 3.18, 8.28); KB.box('dark', 0.09, 1.0, 0.09, x - 0.92, 3.2, 8.28); }
  KB.bar('brass', V(-2.5, 3.68, 8.28), V(13.8, 3.68, 8.28), 0.04);
  F.stair({ x: -1.5, y: 0, z: 7.35 }, { x: -8.9, y: 2.69, z: 7.35 }, 1.5, { tread: 'marbleDark', steel: 'brass' });
  KS.box('marbleDark', 1.6, 0.18, 2.2, -9.3, 2.6, 7.9);                      /* stair landing into deck */
  sign('MEZZANINE', 2.2, 0.55, -4.6, 2.2, 6.55, Math.PI, '#ffb45e');
  sign('VIP LOUNGE', 2.6, 0.6, 5.5, 4.55, 11.0, Math.PI, '#ffffff');
  for (const x of [-4, 0.5, 5, 9.5]) { F.sofa(x, 2.69, 10.35, 2.6, Math.PI); F.table(x, 2.69, 9.55, 1.3, 0.7, 0.55);
    KB.cyl('steel', 0.16, 0.13, 0.3, x, 3.42, 9.55, 14); KB.cyl('warmGlow', 0.04, 0.055, 0.38, x + 0.06, 3.66, 9.55, 10); }
  for (const x of [-1, 3, 7, 11]) { F.table(x + 0.75, 2.69, 8.8, 0.62, 0.62, 1.02); F.stool(x + 0.75, 2.69, 9.45, Math.PI); }
  led('ZAYA', '#STEPINTOZAYA', 4.6, 1.9, -6.5, 4.35, 11.0, Math.PI);
  for (let i = 0; i < 6; i++) L.pendant(-7 + i * 3.6, 2.5, 9.8, 0.55, 0.26); /* under-deck pendants */
  sign('EXIT', 1.0, 0.4, -8.9, 4.1, 8.1, Math.PI, '#22e07a');

  /* LED branding screens east + bar menu screen + wall panels + mirrors */
  led('ZAYA', 'AFRO HOUSE · EURO ANTHEMS', 4.8, 2.2, 13.95, 3.6, -3.5, -Math.PI / 2);
  led('SATURDAY', '10PM-3AM · POTTS POINT', 4.8, 2.2, 13.95, 3.6, 3.2, -Math.PI / 2);
  led('BOTTLE SERVICE', '14 VIP BOOTHS', 5.6, 1.7, -13.95, 4.35, -3, Math.PI / 2);
  KB.box('mirror', 0.06, 3.1, 10.8, -14.0, 2.75, -3);                        /* mirror behind bar shelves */
  L.panelledZ('darkWall', -8.5, 2.5, 0.2, 5.2, 14.0, 1.35, -1);
  L.panelled('darkWall', -7, 7, 0.2, 5.2, -11.0, 1.4, 1);
  for (const [x, z] of [[-9, -6], [9, -6], [-9, 5], [9, 5]]) KB.box('brass', 0.92, 0.14, 0.92, x, 1.15, z);

  /* bar dressing: glassware, shakers, garnish, POS, ice well, speed rail */
  for (let i = 0; i < 14; i++) KB.cyl('glassClear', 0.034, 0.027, 0.11, -12.55 + (i % 2) * 0.22, 1.27, -7.6 + i * 0.62, 10);
  for (const z of [-6.2, -3.4, -0.6]) { KB.cyl('steel', 0.055, 0.07, 0.24, -12.1, 1.33, z, 14); KB.cyl('steel', 0.035, 0.05, 0.1, -12.1, 1.5, z, 12); }
  for (const z of [-5, -2, 1]) { KB.cyl('dark', 0.17, 0.13, 0.09, -12.35, 1.25, z, 16);
    for (let i = 0; i < 5; i++) KB.add('warmGlow', (() => { const sp = new THREE.SphereGeometry(0.045, 8, 6); sp.translate(-12.35 + (Rr() - 0.5) * 0.18, 1.32, z + (Rr() - 0.5) * 0.18); return sp; })()); }
  KB.box('dark', 0.7, 0.1, 1.1, -12.2, 1.18, 1.9);                           /* ice well */
  for (let i = 0; i < 9; i++) KB.cyl(i % 2 ? 'greenGlow' : 'warmGlow', 0.045, 0.055, 0.34, -11.82, 1.0, -7.4 + i * 0.55, 10);
  sign('BAR', 1.1, 0.45, -11.5, 2.5, -3, Math.PI / 2, '#ffb45e');

  /* DJ extras: mixer detail, headphones, mic, truss + moving heads + strobe bar + CO2 jets */
  for (let i = 0; i < 8; i++) KB.cyl('alu', 0.035, 0.035, 0.05, -0.42 + i * 0.12, 1.92, -8.72, 10);
  for (let i = 0; i < 4; i++) KB.box('greenGlow', 0.03, 0.03, 0.22, -0.3 + i * 0.2, 1.91, -8.45);
  KB.add('dark', (() => { const t = new THREE.TorusGeometry(0.17, 0.035, 8, 20, Math.PI); t.rotateZ(0); t.translate(-2.6, 1.95, -8.6); return t; })());
  KB.bar('steel', V(2.2, 1.8, -8.8), V(2.45, 2.35, -8.55), 0.022); KB.cyl('dark', 0.055, 0.055, 0.16, 2.48, 2.4, -8.53, 12);
  KB.box('greenGlow', 0.78, 0.45, 0.03, 0.9, 2.12, -8.91);
  KB.bar('steel', V(-7, 4.85, -7.6), V(7, 4.85, -7.6), 0.055);
  for (let i = 0; i < 7; i++) { const x = -6 + i * 2; KB.cyl('dark', 0.14, 0.18, 0.34, x, 4.55, -7.6, 14); KB.cyl(i % 2 ? 'greenGlow' : 'warmGlow', 0.1, 0.1, 0.04, x, 4.36, -7.6, 14); }
  led('STEVIE', 'ZAYA SATURDAYS', 3.2, 1.5, -8.6, 3.7, -10.95, 0);
  led('ZAYA', 'No.1 SATURDAY', 3.2, 1.5, 8.6, 3.7, -10.95, 0);
  sign('DANCE FLOOR', 2.4, 0.55, 6.65, 2.6, 6.2, -Math.PI / 2, '#22e07a');
  /* emergency exit east + main exit signs */
  KB.box('dark', 0.12, 2.3, 1.25, 14.0, 1.15, 6.9); KB.bar('steel', V(13.9, 1.05, 6.45), V(13.9, 1.05, 7.35), 0.035);
  sign('EXIT', 1.15, 0.45, 13.9, 2.65, 6.9, -Math.PI / 2, '#22e07a');
  sign('EXIT', 1.15, 0.45, 8, 3.85, 10.95, Math.PI, '#22e07a');
  sign('18+ · SAT 10PM-3AM', 2.8, 0.55, 8, 3.25, 10.95, Math.PI, '#ffb45e');

  KS.done(G).forEach((m) => { m.castShadow = false; });
  KG.done(G).forEach((m) => { m.castShadow = false; m.userData.ghost = true; });
  settle(KB, G);
  seats.things = (seats.things || []).concat([
    ['stage', 0, 0, -6.8, 'the DJ stage'], ['bar', -10.6, 0, -1, 'the long bar'],
    ['booth', 9.6, 0, -2.8, 'the VIP booths'], ['sign', 0, 0, -7.5, 'the orange neon ZAYA sign'],
    ['lobby', 8.4, 0, 8.6, 'the entrance lobby and ticket check'], ['cloak', 12.2, 0, 9.5, 'the cloak room'],
    ['toilets', -9.6, 0, 6.4, 'the toilets corridor'], ['mezzanine', -2.2, 0, 7.35, 'the stairs to the mezzanine VIP lounge'],
    ['dance', 0.5, 0, 0, 'the dance floor']]).slice(0, 40);
  /* strobe bar + CO2 jets (ghost, night only, budgeted pulses) */
  const strobeMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 2.3, 2.4), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const co2Mat = new THREE.MeshBasicMaterial({ color: 0xdff5e8, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
  const dayMat = new THREE.MeshBasicMaterial({ color: 0xfff2d8, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  own.push(strobeMat, co2Mat, dayMat);
  for (let i = 0; i < 6; i++) { const st = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.09, 0.09), strobeMat);
    st.position.set(-5 + i * 2, 4.78, -7.35); st.userData.ghost = true; G.add(st); }
  for (const x of [-4.6, 4.6]) { const jet = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.85, 3.4, 12, 1, true), co2Mat);
    jet.position.set(x, 2.4, -7.9); jet.rotation.z = x < 0 ? -0.5 : 0.5; jet.userData.ghost = true; G.add(jet); }
  for (const x of [-9, -4, 1, 5]) { const pool = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 5.5), dayMat);
    pool.rotation.x = -Math.PI / 2; pool.rotation.z = 0.35; pool.position.set(x, 0.09, 8.2); pool.renderOrder = 2; pool.userData.ghost = true; G.add(pool); }
  let t = 0;
  return room(G, seats, own, L, { tick(dt) {
    t += dt;
    const night = (window.MCW && MCW.day && MCW.day.night != null) ? MCW.day.night : 1;
    beamMat.opacity = (0.03 + 0.13 * night) * (0.65 + 0.35 * Math.abs(Math.sin(t * 2.2)));
    beams.rotation.y = Math.sin(t * 0.35) * 0.08;
    sparkMat.opacity = (0.25 + 0.65 * night) * (0.55 + 0.45 * Math.abs(Math.sin(t * 7)));
    strobeMat.opacity = night > 0.55 && Math.sin(t * 9.2) > 0.93 ? 0.85 : 0;
    co2Mat.opacity = night * Math.max(0, Math.sin(t * 0.55)) ** 6 * 0.34;
    dayMat.opacity = 0.2 * (1 - night);
    M.neon.emissiveIntensity = 0.55 + 1.15 * night;
    M.greenGlow.emissiveIntensity = 0.4 + 0.85 * night;
    M.warmGlow.emissiveIntensity = 0.5 + 0.55 * night;
  } });
}
