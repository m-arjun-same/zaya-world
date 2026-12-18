/* Doltone House interior — from 07-doltone-wide-interior: long heritage
   wharf hall, dark steel pitched trusses, black-cloth banquet rounds set
   with plates/glasses/centrepieces, black chairs, patterned black carpet
   aisle, ring chandeliers, stage with MC/DJ + screen, dance floor, bar,
   harbour windows with bridge backdrop, mezzanine gallery with rail
   tables. Ground 0.12 / mezzanine 3.72, west stair + working lift
   back-right (js/lm/handover.js). Tour aisle kept clear. Day: daylight
   through harbour glass; night: warm gala. */
import * as THREE from 'three';
import { kit, screen, plaque, V } from '../kit.js?v=17';
import { roomMats, furniture, fittings, settle, room, cloth } from '../inkit.js?v=17';

const GY = 0.12, MY = 3.72;

export default async function ({ env, M: M0 }, host) {
  const G = new THREE.Group();
  const { M, own, mk } = roomMats(M0, ({ std, tint }) => ({
    panelCream: std({ color: 0xded3bf, roughness: 0.85 }),
    panelTrim: std({ color: 0x2a2c30, roughness: 0.5, metalness: 0.4 }),
    ceilCream: std({ color: 0xe6ddca, roughness: 0.9 }),
    clothBlack: cloth(std({ color: 0x141416, roughness: 0.96 })),
    clothWhite: cloth(std({ color: 0xf6f1e6, roughness: 0.95 })),
    silver: std({ color: 0xc9ccd2, metalness: 0.9, roughness: 0.32, envMapIntensity: 0.9 }),
    cushionCream: cloth(std({ color: 0xe6dcc8, roughness: 0.95 })),
    crystalGlow: std({ color: 0x2a2118, emissive: 0xffe2b8, emissiveIntensity: 0.95, roughness: 0.4 }),
    warmGlow: std({ color: 0x2a1c0d, emissive: 0xffb45e, emissiveIntensity: 0.9, roughness: 0.5 }),
    coveGlow: std({ color: 0x2a1c0d, emissive: 0xffc98a, emissiveIntensity: 0.7, roughness: 0.6 }),
    flowerW: std({ color: 0xf8f4ec, roughness: 0.9 }),
    flowerB: std({ color: 0x2c4a8a, roughness: 0.9 }),
    leafGreen: std({ color: 0x3d6b34, roughness: 0.9 }),
    curtain: cloth(std({ color: 0x17181c, roughness: 0.98 })),
    danceA: std({ color: 0xe9e2d4, roughness: 0.3, envMapIntensity: 0.6 }),
    danceB: std({ color: 0x23242a, roughness: 0.3, envMapIntensity: 0.6 }),
    darkTimber: tint(M0.timber, 0x4a3423, 0.35),
    carpet: std({ color: 0x141519, roughness: 0.98 }),
    carpetLine: std({ color: 0xd8cfba, roughness: 0.9 }),
    truss: std({ color: 0x1d1f24, metalness: 0.65, roughness: 0.45 }),
    chairBlack: std({ color: 0x17181c, roughness: 0.6 }),
    exitGlow: std({ color: 0x03140a, emissive: 0x22e07a, emissiveIntensity: 1.2, roughness: 0.4 })
  }));
  const KS = kit(M), KB = kit(M), seats = [];
  const F = furniture(KB, seats, { fabric: 'cushionCream', base: 'silver', wood: 'darkTimber', leg: 'silver', hide: 'cushionCream' });
  const L = fittings(env, KB, G, mk);

  /* ---- shell: pale stone floor, panelled side walls, coffered ceiling ---- */
  KS.box('carpet', 45.4, 0.16, 21.4, 0, 0.04, -1.4);
  for (let x = -22; x <= 22; x += 4.5) KS.box('carpetLine', 0.06, 0.02, 21.2, x, 0.13, -1.4);
  for (let z = -11; z <= 8.5; z += 4.5) KS.box('carpetLine', 45.2, 0.02, 0.06, 0, 0.13, z);
  KS.box('panelCream', 0.3, 7.9, 21.4, -22.55, 3.95, -1.4);
  KS.box('panelCream', 0.3, 7.9, 21.4, 22.55, 3.95, -1.4);
  for (const [cz, ang] of [[3.85, 0.242], [-6.85, -0.242]]) {
    const g = new THREE.BoxGeometry(45.4, 0.18, 11.3); g.rotateX(ang); g.translate(0, 8.82, cz); KS.add('ceilCream', g); }
  for (let x = -20; x <= 20; x += 5) {
    KB.bar('truss', V(x, 7.55, 8.6), V(x, 7.55, -11.4), 0.16, 0.2);
    KB.bar('truss', V(x, 7.55, 8.6), V(x, 10.05, -1.5), 0.14, 0.18);
    KB.bar('truss', V(x, 10.05, -1.5), V(x, 7.55, -11.4), 0.14, 0.18);
    KB.bar('truss', V(x, 7.55, -1.5), V(x, 10.05, -1.5), 0.11);
    for (const z of [-8.5, -5, 2, 5.5]) KB.bar('truss', V(x, 7.55, z), V(x, 7.55 + (10.1 - Math.abs(z + 1.5)) * 0.247, z), 0.07);
    KB.bar('truss', V(x, 7.55, -8.5), V(x, 8.6, -5), 0.06); KB.bar('truss', V(x, 7.55, 5.5), V(x, 8.6, 2), 0.06);
    for (const z of [-6, 0, 4]) KB.cyl('crystalGlow', 0.05, 0.05, 0.07, x, 7.42, z, 10);
  }
  KB.bar('truss', V(-22.4, 10.0, -1.5), V(22.4, 10.0, -1.5), 0.14, 0.18);
  for (const sx of [-2.3, 2.3]) KS.box('carpetLine', 0.14, 0.025, 17.5, sx, 0.135, -0.6);
  for (let z = -8.6; z <= 7.6; z += 1.55) {
    KS.box('carpetLine', 4.45, 0.025, 0.1, 0, 0.135, z);
    KS.box('carpetLine', 1.1, 0.025, 0.1, -1.55, 0.135, z + 0.72); KS.box('carpetLine', 1.1, 0.025, 0.1, 1.55, 0.135, z + 0.72);
    KS.box('carpetLine', 0.1, 0.025, 0.72, -2.05, 0.135, z + 0.38); KS.box('carpetLine', 0.1, 0.025, 0.72, 2.05, 0.135, z + 0.38);
  }
  /* wall panels with dark trim (ref), both sides, both levels */
  for (const sx of [-22.36, 22.36]) for (let z = -9.5; z <= 7; z += 2.75) for (const y of [1.85, 5.55]) {
    KB.box('panelTrim', 0.06, 3.1, 2.3, sx, y, z);
    KB.box('panelCream', 0.08, 2.9, 2.1, sx - Math.sign(sx) * 0.02, y, z);
    KB.box('warmGlow', 0.05, 2.9, 0.05, sx - Math.sign(sx) * 0.06, y, z - 1.08);
  }
  /* front lining: door gap centre, glass sidelights, panels either side */
  KS.box('panelCream', 45.4, 4.4, 0.3, 0, 5.7, 8.7);
  for (const sx of [-12.6, 12.6]) KS.box('panelCream', 19.6, 3.5, 0.3, sx, 1.87, 8.7);
  KS.box('panelCream', 5.6, 0.55, 0.3, 0, 3.42, 8.7);
  for (const sx of [-2.75, 2.75]) { KB.box('panelTrim', 1.9, 3.2, 0.12, sx, 1.72, 8.62); KB.box('glassClear', 1.7, 3.0, 0.06, sx, 1.72, 8.58); }

  /* ---- water-view windows: harbour backdrop behind rear + side glass ---- */
  const harbour = (c, W, H) => {
    const sky = c.createLinearGradient(0, 0, 0, H * 0.55);
    sky.addColorStop(0, '#bcd6e8'); sky.addColorStop(0.7, '#e8ddc4'); sky.addColorStop(1, '#f4d9ae');
    c.fillStyle = sky; c.fillRect(0, 0, W, H * 0.55);
    c.fillStyle = '#5a6e5e'; c.beginPath(); c.moveTo(0, H * 0.55);
    c.quadraticCurveTo(W * 0.22, H * 0.4, W * 0.45, H * 0.52); c.quadraticCurveTo(W * 0.7, H * 0.44, W, H * 0.54);
    c.lineTo(W, H * 0.58); c.lineTo(0, H * 0.58); c.fill();
    const wat = c.createLinearGradient(0, H * 0.56, 0, H);
    wat.addColorStop(0, '#7fa8bc'); wat.addColorStop(0.4, '#4e7d96'); wat.addColorStop(1, '#2e546e');
    c.fillStyle = wat; c.fillRect(0, H * 0.56, W, H * 0.44);
    c.fillStyle = 'rgba(255,230,190,0.75)';
    for (let i = 0; i < 90; i++) { const x = (i * 173) % W, y = H * (0.6 + ((i * 37) % 36) / 100); c.fillRect(x, y, 14 + (i % 5) * 9, 2.5); }
    c.strokeStyle = 'rgba(40,48,58,0.85)'; c.lineWidth = Math.max(3, H * 0.012);
    c.beginPath(); c.arc(W * 0.5, H * 0.58, W * 0.16, Math.PI, 0); c.stroke();
    c.beginPath(); c.moveTo(W * 0.3, H * 0.58); c.lineTo(W * 0.7, H * 0.58); c.stroke();
    for (let i = 0; i <= 10; i++) { const bx2 = W * (0.36 + i * 0.028); c.beginPath(); c.moveTo(bx2, H * 0.58); c.lineTo(bx2, H * (0.58 - 0.13 * Math.sin(i / 10 * Math.PI))); c.stroke(); }
    c.fillStyle = '#f6f1e6';
    for (const [bx, by, s] of [[0.18, 0.62, 1], [0.62, 0.68, 1.4], [0.84, 0.6, 0.8]]) {
      c.beginPath(); c.moveTo(W * bx, H * by); c.lineTo(W * bx, H * (by - 0.1 * s)); c.lineTo(W * (bx + 0.035 * s), H * by); c.fill();
      c.fillStyle = '#2a2c30'; c.fillRect(W * (bx - 0.012 * s), H * by, W * 0.06 * s, H * 0.012); c.fillStyle = '#f6f1e6';
    }
  };
  const bay = screen(env, 44, 7.4, harbour, { px: 2048, glow: 0.92, chrome: false });
  bay.position.set(0, 3.95, -11.88); bay.userData.ghost = true; G.add(bay);
  for (const sx of [-15.2, 15.2]) {
    KB.box('glassClear', 14.2, 6.9, 0.06, sx, 3.85, -11.55);
    for (let i = 0; i <= 5; i++) KB.box('panelTrim', 0.1, 6.9, 0.1, sx - 7.1 + i * 2.84, 3.85, -11.52);
    KB.box('panelTrim', 14.2, 0.12, 0.1, sx, 3.85, -11.52);
    KB.box('curtain', 1.1, 7.2, 0.22, sx + Math.sign(sx) * 7.4, 3.85, -11.45);
  }
  KB.box('curtain', 1.1, 7.2, 0.22, -6.9, 3.85, -11.45); KB.box('curtain', 1.1, 7.2, 0.22, 6.9, 3.85, -11.45);

  /* ---- mezzanine gallery: front strip + east strip (lift) + west landing ---- */
  const slab = (x0, x1, z0, z1, y) => KS.box('darkTimber', x1 - x0, 0.28, z1 - z0, (x0 + x1) / 2, y - 0.14, (z0 + z1) / 2);
  slab(-22.4, 22.4, 5.8, 8.7, MY);
  slab(18.2, 22.4, -8.6, 5.8, MY);
  slab(-22.4, -18.2, -11.2, -4.8, MY);
  const fascia = (x0, z0, x1, z1) => { KB.bar('panelTrim', V(x0, MY - 0.16, z0), V(x1, MY - 0.16, z1), 0.3, 0.34);
    KB.bar('warmGlow', V(x0, MY - 0.32, z0), V(x1, MY - 0.32, z1), 0.05); };
  fascia(-18.2, 5.8, 18.2, 5.8); fascia(18.2, -8.6, 18.2, 5.8); fascia(-18.2, -11.2, -18.2, -4.8);
  KB.glassRail(V(-18.2, MY, 5.8), V(18.2, MY, 5.8), 1.08);
  KB.glassRail(V(18.2, MY, -8.6), V(18.2, MY, 5.8), 1.08);
  KB.glassRail(V(-18.2, MY, -11.2), V(-18.2, MY, -4.8), 1.08);
  KB.bar('brass', V(-18.2, MY + 1.1, 5.8), V(18.2, MY + 1.1, 5.8), 0.055, 0.04);
  for (const [cx, cz] of [[-18.2, 5.8], [18.2, 5.8], [-9, 5.8], [9, 5.8], [18.2, -1], [18.2, -8.6], [-18.2, -4.8], [-18.2, -11]]) {
    KS.cyl('panelCream', 0.26, 0.3, MY - GY, cx, (GY + MY) / 2, cz, 18);
    KS.cyl('brass', 0.32, 0.32, 0.09, cx, GY + 0.5, cz, 18);
    KS.box('panelTrim', 0.72, 0.26, 0.72, cx, MY - 0.4, cz);
  }
  /* west stair ground -> mezzanine landing */
  F.stair({ x: -20.3, y: GY, z: 5.2 }, { x: -20.3, y: MY, z: -4.8 }, 2.2, { tread: 'darkTimber', steel: 'brass' });
  const stairSign = plaque(env, 'STAIRS · MEZZANINE', 2.6, 0.5, { bg: '#23262b', fg: '#ffc98a', glow: 0.9, weight: 600 });
  stairSign.position.set(-20.3, 2.7, 6.4); stairSign.userData.ghost = true; G.add(stairSign);
  const mezzSign = plaque(env, 'MEZZANINE · LIFT', 2.6, 0.5, { bg: '#23262b', fg: '#ffc98a', glow: 0.9, weight: 600 });
  mezzSign.position.set(19.6, MY + 2.85, -8.58); mezzSign.userData.ghost = true; G.add(mezzSign);
  const ballSign = plaque(env, 'DOLTONE HOUSE', 2.6, 0.55, { bg: '#23262b', fg: '#ffc98a', glow: 0.9, weight: 600 });
  ballSign.position.set(0, MY - 0.55, 5.62); ballSign.rotation.y = Math.PI; ballSign.userData.ghost = true; G.add(ballSign);

  /* ---- dance floor (centre) + stage back-centre with MC/DJ + screen ---- */
  for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++)
    KS.box((i + j) % 2 ? 'danceA' : 'danceB', 1.48, 0.035, 1.48, -3.75 + i * 1.5, 0.135, -6.9 + j * 1.5);
  KB.box('warmGlow', 9.2, 0.04, 0.09, 0, 0.15, 1.72); KB.box('warmGlow', 9.2, 0.04, 0.09, 0, 0.15, -7.72);
  KS.box('darkTimber', 13, 0.36, 3.1, 0, GY + 0.18, -9.95);
  KB.box('warmGlow', 13, 0.06, 0.07, 0, GY + 0.38, -8.42);
  for (const sx of [-5.6, 5.6]) for (let i = 0; i < 2; i++) KB.box('darkTimber', 1.4, 0.18, 0.5, sx, GY + 0.09 + i * 0.18, -8.15 + i * 0.28);
  KB.rbox('panelTrim', 4.2, 1.12, 0.9, 0, GY + 0.92, -10.3, 0.04);
  KB.box('warmGlow', 4.2, 0.07, 0.06, 0, GY + 0.62, -9.83);
  for (const dx of [-1.05, 1.05]) { KB.cyl('black', 0.36, 0.36, 0.08, dx, GY + 1.52, -10.3, 26); KB.cyl('silver', 0.09, 0.09, 0.1, dx, GY + 1.55, -10.3, 14); }
  KB.box('black', 0.95, 0.11, 0.62, 0, GY + 1.53, -10.3);
  KB.cyl('silver', 0.03, 0.03, 1.5, -2.9, GY + 1.1, -9.6, 10); KB.cyl('black', 0.09, 0.11, 0.3, -2.9, GY + 1.95, -9.6, 12);
  for (const sx of [-5.9, 5.9]) for (let i = 0; i < 2; i++) {
    KB.rbox('black', 0.95, 0.95, 0.8, sx, GY + 0.85 + i * 0.98, -10.6, 0.04);
    KB.cyl('silver', 0.3, 0.3, 0.07, sx, GY + 0.85 + i * 0.98, -10.18, 22);
  }
  const stageScreen = screen(env, 8.6, 2.9, (c, W, H) => {
    const gr = c.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#1d2025'); gr.addColorStop(1, '#33302a');
    c.fillStyle = gr; c.fillRect(0, 0, W, H); c.strokeStyle = '#c9a36a'; c.lineWidth = 5; c.strokeRect(18, 18, W - 36, H - 36);
    c.textAlign = 'center'; c.fillStyle = '#ffffff'; c.font = '400 ' + Math.round(H * 0.3) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif';
    c.fillText('DOLTONE HOUSE', W / 2, H * 0.46); c.fillStyle = '#c9a36a'; c.fillRect(W * 0.38, H * 0.56, W * 0.24, 6);
    c.font = '600 ' + Math.round(H * 0.115) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif'; c.fillStyle = '#f2ead8';
    c.fillText('JONES BAY WHARF · PYRMONT', W / 2, H * 0.78);
  }, { px: 1536, glow: 0.95, chrome: false });
  stageScreen.position.set(0, GY + 3.6, -11.35); stageScreen.userData.ghost = true; G.add(stageScreen);
  KB.box('black', 8.75, 3.05, 0.09, 0, GY + 3.6, -11.42);

  /* ---- banquet rounds: black cloth, ring-back chairs, full settings ---- */
  const chairAt = (x, y, z, face) => {
    const c = Math.cos(face), s = Math.sin(face);
    const at = (lx, lz) => [x + lx * c + lz * s, z - lx * s + lz * c];
    KB.cyl('chairBlack', 0.24, 0.24, 0.07, x, y + 0.47, z, 18);
    for (const [lx, lz] of [[-0.19, -0.19], [0.19, -0.19], [-0.19, 0.19], [0.19, 0.19]]) {
      const [px, pz] = at(lx, lz); KB.cyl('chairBlack', 0.018, 0.018, 0.46, px, y + 0.23, pz, 8); }
    for (const lx of [-0.19, 0.19]) { const [px, pz] = at(lx, -0.21); KB.cyl('chairBlack', 0.018, 0.018, 0.52, px, y + 0.72, pz, 8); }
    const ring = new THREE.TorusGeometry(0.21, 0.024, 6, 16);
    ring.rotateY(face); const [rx, rz] = at(0, -0.22); ring.translate(rx, y + 0.82, rz); KB.add('chairBlack', ring);
    const ring2 = new THREE.TorusGeometry(0.13, 0.016, 6, 12);
    ring2.rotateY(face); ring2.translate(rx, y + 0.82, rz); KB.add('chairBlack', ring2);
    seats.push([x, y, z, face, 0, 'chair']);
  };
  const banquet = (x, z, seed) => {
    KB.cyl('clothBlack', 1.08, 1.18, 0.74, x, GY + 0.37, z, 24);
    KB.cyl('clothBlack', 1.12, 1.12, 0.05, x, GY + 0.76, z, 24);
    KB.cyl('brass', 0.09, 0.13, 0.34, x, GY + 0.95, z, 14);
    for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2 + seed;
      const g = new THREE.IcosahedronGeometry(0.13, 1);
      g.translate(x + Math.cos(a) * 0.2, GY + 1.2 + (i % 2) * 0.09, z + Math.sin(a) * 0.2);
      KB.add(i % 3 === 2 ? 'flowerB' : 'flowerW', g); }
    const cg = new THREE.IcosahedronGeometry(0.17, 1); cg.translate(x, GY + 1.32, z); KB.add(seed % 2 ? 'flowerB' : 'flowerW', cg);
    KB.cyl('leafGreen', 0.24, 0.3, 0.1, x, GY + 1.08, z, 16);
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2 + seed * 0.4, ca = Math.cos(a), sa = Math.sin(a);
      chairAt(x + ca * 1.52, GY, z + sa * 1.52, Math.atan2(-ca, -sa));
      const px = x + ca * 0.82, pz = z + sa * 0.82;
      KB.cyl('cup', 0.14, 0.11, 0.025, px, GY + 0.8, pz, 12);
      KB.cyl('cup', 0.09, 0.07, 0.02, px, GY + 0.82, pz, 12);
      KB.cyl('glassClear', 0.035, 0.027, 0.13, px - sa * 0.17, GY + 0.85, pz + ca * 0.17, 10);
      KB.cyl('glassClear', 0.03, 0.024, 0.1, px - sa * 0.26, GY + 0.84, pz + ca * 0.26, 10);
      KB.box('silver', 0.025, 0.012, 0.19, px + sa * 0.19, GY + 0.8, pz - ca * 0.19);
      KB.box('silver', 0.025, 0.012, 0.19, px - sa * 0.2, GY + 0.8, pz + ca * 0.2);
      KB.box('paper', 0.16, 0.02, 0.16, x + ca * 0.55, GY + 0.8, z + sa * 0.55);
    }
    KB.cyl('silver', 0.07, 0.09, 0.2, x + 0.42, GY + 0.89, z - 0.3, 14);
    KB.cyl('warmGlow', 0.045, 0.055, 0.09, x - 0.45, GY + 0.84, z + 0.32, 12);
  };
  let seed = 1;
  for (const z of [-6.2, -1.7, 2.8]) for (const x of [-16.5, -8.5, 8.5, 16.5]) banquet(x, z, seed++);

  /* ---- bar east wall: counter, backlit shelves, stools ---- */
  KB.rbox('darkTimber', 0.95, 1.08, 6.4, 20.5, GY + 0.54, 0, 0.03);
  KB.box('stone', 1.15, 0.09, 6.7, 20.5, GY + 1.13, 0);
  KB.box('warmGlow', 0.06, 0.06, 6.4, 20.0, GY + 0.16, 0);
  KB.bar('brass', V(19.92, GY + 0.3, -3.1), V(19.92, GY + 0.3, 3.1), 0.032);
  for (let sh = 0; sh < 3; sh++) {
    const y = GY + 1.55 + sh * 0.55;
    KB.box('darkTimber', 0.34, 0.05, 6.2, 22.05, y, 0);
    KB.box('warmGlow', 0.05, 0.05, 6.2, 21.86, y - 0.05, 0);
    for (let i = 0; i < 15; i++) { const z = -2.9 + i * 0.42, h = 0.3 + ((i * 37 + sh * 13) % 10) / 55;
      KB.cyl(i % 4 === 0 ? 'leafGreen' : i % 3 ? 'warmGlow' : 'flowerB', 0.045, 0.055, h, 22.05, y + 0.03 + h / 2, z, 10);
      KB.cyl('dark', 0.016, 0.026, 0.09, 22.05, y + 0.06 + h, z, 8); }
  }
  KB.box('panelTrim', 0.1, 2.1, 6.5, 22.28, GY + 2.05, 0);
  for (let i = 0; i < 5; i++) F.stool(19.45, GY, -2.4 + i * 1.2, Math.PI / 2);
  for (let i = 0; i < 8; i++) KB.cyl('glassClear', 0.034, 0.027, 0.11, 20.35, GY + 1.24, -2.7 + i * 0.75, 10);
  const barSign = plaque(env, 'BAR', 1.1, 0.45, { bg: '#23262b', fg: '#ffc98a', glow: 0.9, weight: 700 });
  barSign.position.set(22.2, GY + 3.3, 0); barSign.rotation.y = -Math.PI / 2; barSign.userData.ghost = true; G.add(barSign);

  /* ---- mezzanine rail tables + chairs (front, east, west landing) ---- */
  const mezzTable = (x, z, s2) => {
    KB.cyl('clothWhite', 0.58, 0.66, 0.74, x, MY + 0.37, z, 24);
    KB.cyl('brass', 0.05, 0.08, 0.22, x, MY + 0.86, z, 12);
    const g = new THREE.IcosahedronGeometry(0.14, 1); g.translate(x, MY + 1.04, z); KB.add(s2 % 2 ? 'flowerW' : 'flowerB', g);
    for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + s2;
      chairAt(x + Math.cos(a) * 1.0, MY, z + Math.sin(a) * 1.0, Math.atan2(-Math.cos(a), -Math.sin(a)));
      KB.cyl('cup', 0.11, 0.09, 0.02, x + Math.cos(a) * 0.4, MY + 0.76, z + Math.sin(a) * 0.4, 14);
      KB.cyl('glassClear', 0.032, 0.025, 0.11, x + Math.cos(a) * 0.4 - Math.sin(a) * 0.14, MY + 0.81, z + Math.sin(a) * 0.4 + Math.cos(a) * 0.14, 10); }
  };
  let ms = 1;
  for (const x of [-16, -8, 0, 8, 16]) mezzTable(x, 7.25, ms++);
  for (const z of [-5.5, -1.5, 2.5]) mezzTable(20.3, z, ms++);
  for (const z of [-9.8, -6.8]) mezzTable(-20.3, z, ms++);

  /* ---- crystal chandeliers (ref) + moving-head spots + foyer pendants ---- */
  const chandelier = (x, z, w = 2.6, d = 1.5, cy = 5.6) => {
    KB.cyl('steelC', 0.02, 0.02, 7.85 - cy - 0.55, x, (7.85 + cy + 0.55) / 2, z, 8);
    for (let tier = 0; tier < 3; tier++) {
      const tw = w * (1 - tier * 0.22), td = d * (1 - tier * 0.22), ty = cy + 0.5 - tier * 0.34;
      KB.box('silver', tw, 0.06, td, x, ty + 0.22, z);
      const nx = Math.max(4, Math.round(tw / 0.32)), nz = Math.max(3, Math.round(td / 0.32));
      for (let i = 0; i <= nx; i++) for (const sz of [-1, 1])
        KB.cyl('crystalGlow', 0.028, 0.04, 0.3 + (i % 3) * 0.07, x - tw / 2 + i * tw / nx, ty, z + sz * td / 2, 6);
      for (let j = 1; j < nz; j++) for (const sx of [-1, 1])
        KB.cyl('crystalGlow', 0.028, 0.04, 0.3 + (j % 3) * 0.07, x + sx * tw / 2, ty, z - td / 2 + j * td / nz, 6);
    }
    KB.cyl('crystalGlow', 0.09, 0.16, 0.4, x, cy - 0.45, z, 12);
    L.pool(x, GY + 0.06, z, w * 3.4, d * 4.2);
  };
  chandelier(-12.5, -4); chandelier(12.5, -4); chandelier(-12.5, 1.2); chandelier(12.5, 1.2);
  chandelier(0, -3, 3.0, 1.7, 6.0); chandelier(0, 7.25, 2.2, 1.3, 6.1);
  for (const x of [-15, -5, 5, 15]) for (const z of [-7.5, 3.5]) {
    KB.cyl('steelC', 0.015, 0.015, 0.5, x, 7.6, z, 6);
    KB.cyl('black', 0.11, 0.14, 0.3, x, 7.25, z, 14);
    KB.cyl('crystalGlow', 0.09, 0.09, 0.04, x, 7.08, z, 14);
  }

  /* ---- foyer: host desk, lounge, story screen, exit ---- */
  KB.rbox('darkTimber', 1.7, 1.08, 0.65, 4.9, GY + 0.54, 8.0, 0.03);
  KB.box('stone', 1.85, 0.06, 0.78, 4.9, GY + 1.11, 8.0);
  F.sofa(-12.5, GY, 7.6, 3.4, Math.PI);
  F.chair(-9.6, GY, 7.4, Math.PI - 0.4); F.chair(-15.2, GY, 7.4, Math.PI + 0.4);
  F.low(-12.5, GY, 6.55, 1.5, 0.75);
  const story = screen(env, 4.6, 2.3, (c, W, H) => {
    c.fillStyle = '#faf5ea'; c.fillRect(0, 0, W, H);
    c.textAlign = 'left'; c.fillStyle = '#c9a36a'; c.beginPath(); c.arc(W * 0.07, H * 0.16, 9, 0, 7); c.fill();
    c.font = '700 ' + Math.round(H * 0.07) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif'; c.fillStyle = '#6f6252';
    c.fillText('DOLTONE HOUSE · JONES BAY WHARF, PYRMONT', W * 0.11, H * 0.19);
    c.fillStyle = '#191410'; c.font = '700 ' + Math.round(H * 0.19) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif';
    c.fillText('DOLTONE', W * 0.065, H * 0.44); c.fillText('HOUSE', W * 0.065, H * 0.65);
    c.fillStyle = '#c9a36a'; c.fillRect(W * 0.07, H * 0.74, W * 0.22, 7);
    c.font = '500 ' + Math.round(H * 0.075) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif'; c.fillStyle = '#6f6252';
    c.fillText('Stevie was a senior event manager at Doltone House', W * 0.07, H * 0.88);
  }, { px: 1536, glow: 0.65, chrome: false });
  story.position.set(-6.5, GY + 2.0, 8.52); story.rotation.y = Math.PI; story.userData.ghost = true; G.add(story);
  KB.box('black', 4.75, 2.45, 0.09, -6.5, GY + 2.0, 8.6);
  const exit = plaque(env, 'EXIT', 1.05, 0.42, { bg: '#0a0a0a', fg: '#22e07a', glow: 0.9, weight: 700 });
  exit.position.set(0, 3.85, 8.5); exit.rotation.y = Math.PI; exit.userData.ghost = true; G.add(exit);
  const lmIn = plaque(env, 'DOLTONE HOUSE', 3.4, 0.65, { bg: '#23262b', fg: '#ffc98a', glow: 0.9, weight: 400 });
  lmIn.position.set(6.8, GY + 2.6, 8.52); lmIn.rotation.y = Math.PI; lmIn.userData.ghost = true; G.add(lmIn);

  KS.done(G).forEach((m) => { m.castShadow = false; });
  settle(KB, G, /^(lamp|rug|rugL|shade|weave|crystalGlow|warmGlow|coveGlow|exitGlow|flowerW|flowerB|leafGreen)$/);
  seats.things = (seats.things || []).concat([
    ['stage', 0, GY, -7.6, 'the stage with the MC and DJ'],
    ['dancefloor', 0, GY, -3, 'the dance floor'],
    ['table', 6.2, GY, -1.7, 'the set banquet tables'],
    ['bar', 19.2, GY, 0, 'the bar'],
    ['lift', 19.6, GY, -7.4, 'the lift to the mezzanine gallery'],
    ['stairs', -20.3, GY, 6.2, 'the stairs to the mezzanine'],
    ['sign', 0, GY, -7.8, 'the Doltone House stage screen'],
    ['host', 4.9, GY, 7.1, 'the host desk']]).slice(0, 40);

  /* day: daylight pools from the water glass; night: warm gala up */
  const dayMat = new THREE.MeshBasicMaterial({ color: 0xfff2d8, transparent: true, opacity: 0.14, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  own.push(dayMat);
  for (const x of [-14, 0, 14]) { const pool = new THREE.Mesh(new THREE.PlaneGeometry(7, 6), dayMat);
    pool.rotation.x = -Math.PI / 2; pool.rotation.z = 0.2; pool.position.set(x, GY + 0.05, -7.6); pool.renderOrder = 2; pool.userData.ghost = true; G.add(pool); }
  return room(G, seats, own, L, { tick(dt) {
    const night = (window.MCW && MCW.day && MCW.day.night != null) ? MCW.day.night : 1;
    dayMat.opacity = 0.16 * (1 - night);
    M.crystalGlow.emissiveIntensity = 0.55 + 0.75 * night;
    M.warmGlow.emissiveIntensity = 0.5 + 0.65 * night;
    M.coveGlow.emissiveIntensity = 0.4 + 0.5 * night;
    bay.material.emissiveIntensity = 0.98 - 0.38 * night;
  } });
}
