/* Arcade Bar & Club interior — from 03-arcade-wide-interior: tall arched heritage hall,
   huge cylindrical pendants, long island bar with backlit bottle gantry, mezzanine gallery,
   upper club level, red accents. Levels: ground 0.12 / mezzanine 3.72 / upper 7.32, joined
   by two stairs and the working lift in its shaft back-right (js/lm/build.js). Tour aisle
   door -> dance floor -> island bar -> lift lobby kept clear. Day: daylight through the
   lattice glass; night: warm pendants + red club glow. */
import * as THREE from 'three';
import { kit, screen, plaque, V } from '../kit.js?v=16';
import { roomMats, furniture, fittings, settle, room, cloth } from '../inkit.js?v=16';

const GY = 0.12, MY = 3.72, UY = 7.32;

export default async function ({ env, M: M0 }, host) {
  const G = new THREE.Group();
  const { M, own, mk } = roomMats(M0, ({ std, tint }) => ({
    hallStone: std({ color: 0xc9a87e, roughness: 0.9 }),
    hallStoneD: std({ color: 0xa37f58, roughness: 0.92 }),
    pendantGlow: std({ color: 0x2a1c0d, emissive: 0xffd9a0, emissiveIntensity: 1.0, roughness: 0.6 }),
    warmGlow: std({ color: 0x2a1c0d, emissive: 0xffb45e, emissiveIntensity: 0.95, roughness: 0.5 }),
    redGlow: std({ color: 0x2a0505, emissive: 0xe01e28, emissiveIntensity: 1.1, roughness: 0.5 }),
    nicheGlow: std({ color: 0x2a0d08, emissive: 0xff9a50, emissiveIntensity: 0.7, roughness: 0.7 }),
    leather: std({ color: 0x5e1f24, roughness: 0.58, envMapIntensity: 0.5 }),
    leatherD: std({ color: 0x451418, roughness: 0.62, envMapIntensity: 0.45 }),
    cushion: cloth(std({ color: 0xb08d68, roughness: 0.95 })),
    darkTimber: tint(M0.timber, 0x4a3423, 0.35),
    danceA: std({ color: 0x1c1a20, roughness: 0.32, envMapIntensity: 0.7 }),
    danceB: std({ color: 0x3a1420, roughness: 0.32, envMapIntensity: 0.7 }),
    exitGlow: std({ color: 0x03140a, emissive: 0x22e07a, emissiveIntensity: 1.2, roughness: 0.4 })
  }));
  const KS = kit(M), KB = kit(M), seats = [];
  const F = furniture(KB, seats, { fabric: 'leather', base: 'steel', wood: 'darkTimber', leg: 'steel', hide: 'leatherD' });
  const L = fittings(env, KB, G, mk);

  /* ---- shell: dark timber floor, stone lining walls, ceiling ---- */
  KS.box('deck', 29.6, 0.16, 21.6, 0, 0.04, 0);
  KS.box('hallStone', 29.6, 10.9, 0.3, 0, 5.45, -10.7);
  KS.box('hallStone', 0.3, 10.9, 21.6, -14.7, 5.45, 0);
  KS.box('hallStone', 0.3, 10.9, 21.6, 14.7, 5.45, 0);
  KS.box('hallStoneD', 29.6, 0.3, 21.6, 0, 11.0, 0);
  for (let x = -12; x <= 12; x += 6) { KS.box('hallStoneD', 0.45, 0.4, 21.2, x, 10.68, 0); KS.box('redGlow', 0.07, 0.07, 20.6, x + 3 > 14 ? x - 3 : x + 3, 10.6, 0); }
  /* front lining: piers + lintel, door gap centre, glass either side */
  KS.box('hallStone', 29.6, 0.6, 0.3, 0, 3.62, 10.7);
  for (const sx of [-8.6, 8.6]) KS.box('hallStone', 12.4, 3.35, 0.3, sx, 1.8, 10.7);
  KS.box('hallStone', 29.6, 1.0, 0.3, 0, 10.35, 10.7);
  /* dance floor checker (west/centre) with red edge glow */
  for (let i = 0; i < 6; i++) for (let j = 0; j < 8; j++)
    KS.box((i + j) % 2 ? 'danceA' : 'danceB', 1.48, 0.035, 1.48, -10.25 + i * 1.5, 0.135, -5.25 + j * 1.5);
  KB.box('redGlow', 9.1, 0.04, 0.09, -6.5, 0.15, 6.82); KB.box('redGlow', 0.09, 0.04, 12.1, -11.82, 0.15, 0.75);
  /* columns carrying the galleries */
  for (const sx of [-10.8, 10.8]) for (const z of [-6.4, -0.5, 5.5]) {
    KS.cyl('hallStone', 0.34, 0.38, MY - GY, sx, (GY + MY) / 2, z, 20);
    KS.cyl('brass', 0.4, 0.4, 0.09, sx, GY + 0.55, z, 20);
    KS.box('hallStoneD', 0.9, 0.3, 0.9, sx, MY - 0.32, z);
  }
  for (const sx of [-9.8, 9.8]) for (const z of [-4.5, 1.5, 7.6]) {
    KS.cyl('hallStone', 0.3, 0.34, UY - MY, sx, (MY + UY) / 2, z, 18);
    KS.box('hallStoneD', 0.8, 0.28, 0.8, sx, UY - 0.3, z);
  }

  /* ---- mezzanine + upper slabs (lift shaft hole back-right kept open) ---- */
  const slab = (x0, x1, z0, z1, y) => KS.box('darkTimber', x1 - x0, 0.28, z1 - z0, (x0 + x1) / 2, y - 0.14, (z0 + z1) / 2);
  const backSlab = (z1, y) => { slab(-14.6, 11.7, -10.6, z1, y); slab(14.25, 14.6, -10.6, z1, y); slab(11.7, 14.6, -8.15, z1, y); };
  backSlab(-6.4, MY);                                                     /* mezzanine back */
  slab(-14.6, -10.8, -6.4, 7, MY); slab(10.8, 14.6, -6.4, 7, MY);         /* mezzanine sides */
  backSlab(-4.5, UY);                                                     /* upper back */
  slab(-14.6, -9.8, -4.5, 8, UY); slab(9.8, 14.6, -4.5, 8, UY);           /* upper sides */
  slab(-9.8, 9.8, 7.6, 10.6, UY);                                         /* upper front bridge */
  /* slab edge fascias with red strip */
  const fascia = (x0, z0, x1, z1, y) => { KB.bar('hallStoneD', V(x0, y - 0.16, z0), V(x1, y - 0.16, z1), 0.3, 0.34);
    KB.bar('redGlow', V(x0, y - 0.3, z0), V(x1, y - 0.3, z1), 0.05); };
  fascia(-10.8, -6.4, -10.8, 7, MY); fascia(10.8, -6.4, 10.8, 7, MY); fascia(-10.8, -6.4, 10.8, -6.4, MY);
  fascia(-9.8, -4.5, -9.8, 7.6, UY); fascia(9.8, -4.5, 9.8, 7.6, UY); fascia(-9.8, -4.5, 9.8, -4.5, UY);
  fascia(-9.8, 7.6, 9.8, 7.6, UY);
  /* gallery rails (gaps where the stairs arrive) */
  KB.rail(V(-10.8, MY, -6.4), V(-10.8, MY, 7), 1.05, 'brass');
  KB.rail(V(10.8, MY, -6.4), V(10.8, MY, 7), 1.05, 'brass');
  KB.rail(V(-8.9, MY, -6.4), V(10.8, MY, -6.4), 1.05, 'brass');
  KB.rail(V(-9.8, UY, -4.5), V(-9.8, UY, 7.6), 1.05, 'brass');
  KB.rail(V(9.8, UY, -4.5), V(9.8, UY, 7.6), 1.05, 'brass');
  KB.rail(V(-9.8, UY, -4.5), V(9.8, UY, -4.5), 1.05, 'brass');
  KB.rail(V(-9.8, UY, 7.6), V(8.1, UY, 7.6), 1.05, 'brass');

  /* ---- stairs: west ground->mezzanine, east mezzanine->upper ---- */
  F.stair({ x: -9.9, y: GY, z: 5.6 }, { x: -9.9, y: MY, z: -6.4 }, 1.7, { tread: 'darkTimber', steel: 'brass' });
  F.stair({ x: 9.0, y: MY, z: -6.3 }, { x: 9.0, y: UY, z: 7.5 }, 1.7, { tread: 'darkTimber', steel: 'brass' });
  const stairSign = plaque(env, 'STAIRS · MEZZANINE', 2.6, 0.5, { bg: '#12060a', fg: '#ff5a5a', glow: 0.9, weight: 600 });
  stairSign.position.set(-9.9, 2.6, 7.6); stairSign.userData.ghost = true; G.add(stairSign);
  for (const [txt, y] of [['MEZZANINE', MY], ['UPPER CLUB', UY]]) {
    const p = plaque(env, txt + ' · LIFT', 2.7, 0.52, { bg: '#12060a', fg: '#ff5a5a', glow: 0.9, weight: 600 });
    p.position.set(12.9, y + 2.85, -8.08); p.userData.ghost = true; G.add(p);
  }

  /* ---- arched niches with warm backlight on side + back walls ---- */
  const archNiche = (x, y, z, ry, w = 2.1, h = 3.0) => {
    const s = new THREE.Shape();
    s.moveTo(-w / 2, 0); s.lineTo(-w / 2, h - w / 2); s.absarc(0, h - w / 2, w / 2, Math.PI, 0, true);
    s.lineTo(w / 2, 0); s.lineTo(w / 2 - 0.2, 0); s.lineTo(w / 2 - 0.2, h - w / 2);
    s.absarc(0, h - w / 2, w / 2 - 0.2, 0, Math.PI, false); s.lineTo(-w / 2 + 0.2, 0); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.22, bevelEnabled: false, curveSegments: 18 });
    g.rotateY(ry); g.translate(x, y, z); KB.add('hallStoneD', g);
    const panel = new THREE.Shape();
    panel.moveTo(-w / 2 + 0.2, 0); panel.lineTo(-w / 2 + 0.2, h - w / 2);
    panel.absarc(0, h - w / 2, w / 2 - 0.2, Math.PI, 0, true); panel.lineTo(w / 2 - 0.2, 0); panel.closePath();
    const pg = new THREE.ShapeGeometry(panel, 18);
    pg.rotateY(ry); pg.translate(x - Math.sin(ry) * 0.02, y, z - Math.cos(ry) * 0.02); KB.add('nicheGlow', pg);
  };
  for (const z of [-3, 2.5, 8]) archNiche(-14.5, GY + 0.25, z, Math.PI / 2);
  for (const z of [-3, 2.5, 8]) archNiche(14.5, GY + 0.25, z, -Math.PI / 2);
  for (const x of [-12.5, -5, 2.5]) archNiche(x, MY + 0.2, -10.5, 0, 2.4, 3.2);
  for (const x of [-12.5, -5, 2.5, 8]) archNiche(x, UY + 0.2, -10.5, 0, 2.4, 3.1);

  /* ---- booths (deep red leather) + tables, all three levels ---- */
  const booth = (x, y, z, l, face) => {
    const c = Math.cos(face), s = Math.sin(face);
    const at = (lx, lz) => [x + lx * c + lz * s, z - lx * s + lz * c];
    const boxAt = (k, w, h, d, lx, yy, lz, r) => { const [px, pz] = at(lx, lz), ax = Math.abs(s) > 0.5;
      if (r) KB.rbox(k, ax ? d : w, h, ax ? w : d, px, yy, pz, r); else KB.box(k, ax ? d : w, h, ax ? w : d, px, yy, pz); };
    boxAt('darkTimber', l, 0.14, 0.8, 0, y + 0.07, -0.05);
    boxAt('leather', l, 0.24, 0.74, 0, y + 0.26, 0, 0.06);
    boxAt('leather', l, 0.95, 0.2, 0, y + 0.82, -0.36, 0.07);
    const n = Math.max(2, Math.round(l / 0.6));
    for (let i = 0; i < n; i++) { const lx = -l / 2 + (i + 0.5) * (l / n);
      boxAt('leatherD', 0.045, 0.85, 0.05, lx, y + 0.82, -0.24);
      boxAt('leather', l / n - 0.05, 0.13, 0.62, lx, y + 0.43, 0.03, 0.05);
      if (i % 2 === 0) boxAt('cushion', 0.42, 0.42, 0.13, lx, y + 0.78, -0.18, 0.06);
      const [px, pz] = at(lx, 0.06); seats.push([px, y, pz, face, 0.02, 'sofa']); }
    for (const sx of [-1, 1]) boxAt('leather', 0.18, 0.62, 0.82, sx * (l / 2 - 0.09), y + 0.58, -0.02, 0.06);
    const [tx, tz] = at(0, 1.05); F.table(tx, y, tz, Math.abs(s) > 0.5 ? 0.85 : l - 0.7, Math.abs(s) > 0.5 ? l - 0.7 : 0.85, 0.74);
    KB.cyl('warmGlow', 0.07, 0.085, 0.07, tx, y + 0.82, tz, 14);
    for (let i = 0; i < 6; i++) KB.cyl('glassClear', 0.034, 0.027, 0.11, tx + (i % 3 - 1) * 0.55, y + 0.8, tz + (i > 2 ? 0.22 : -0.22), 10);
  };
  booth(13.95, GY, -3.5, 4.6, -Math.PI / 2); booth(13.95, GY, 1.8, 4.6, -Math.PI / 2); booth(13.95, GY, 7, 3.6, -Math.PI / 2);
  booth(-13.95, GY, 8.6, 3.8, Math.PI / 2);
  booth(-13.95, MY, -2.5, 4.6, Math.PI / 2); booth(-13.95, MY, 2.8, 4.6, Math.PI / 2);
  booth(13.95, MY, -2.5, 4.6, -Math.PI / 2); booth(13.95, MY, 2.8, 4.6, -Math.PI / 2);
  booth(-6, MY, -9.95, 5, 0); booth(1.5, MY, -9.95, 5, 0);
  booth(-9, UY, -9.95, 5, 0); booth(-2.5, UY, -9.95, 5, 0); booth(4, UY, -9.95, 5, 0);
  booth(-13.95, UY, 0.5, 5, Math.PI / 2); booth(13.95, UY, 0.5, 5, -Math.PI / 2);
  booth(-5, UY, 9.95, 5, Math.PI); booth(3, UY, 9.95, 5, Math.PI);
  /* standing tables ground east walkway + mezzanine */
  for (const [x, y, z] of [[8.2, GY, 4.5], [8.2, GY, -1.5], [-12.6, MY, 6], [12.6, MY, 6], [-12.4, UY, 6.5], [12.4, UY, 6.5]]) {
    KB.cyl('darkTimber', 0.55, 0.55, 0.05, x, y + 1.02, z, 26);
    KB.cyl('brass', 0.04, 0.04, 1.0, x, y + 0.51, z, 10); KB.cyl('brass', 0.3, 0.34, 0.04, x, y + 0.02, z, 20);
    KB.cyl('warmGlow', 0.06, 0.075, 0.06, x, y + 1.09, z, 12);
  }

  /* ---- long island bar (centre): counters both sides, backlit bottle gantry ---- */
  for (const cx of [2.9, 5.1]) {
    KB.rbox('darkTimber', 0.72, 1.08, 12, cx, GY + 0.54, -1, 0.03);
    for (let z = -6.7; z <= 4.7; z += 0.38) KB.box('timber', 0.06, 0.92, 0.22, cx + (cx < 4 ? -0.38 : 0.38), GY + 0.52, z);
    KB.box('stone', 0.95, 0.09, 12.4, cx, GY + 1.13, -1);
    KB.box('redGlow', 0.06, 0.06, 12, cx + (cx < 4 ? -0.42 : 0.42), GY + 0.16, -1);
    KB.bar('brass', V(cx + (cx < 4 ? -0.55 : 0.55), GY + 0.3, -6.8), V(cx + (cx < 4 ? -0.55 : 0.55), GY + 0.3, 4.8), 0.032);
  }
  for (const z of [-6.9, 4.9]) { KB.rbox('darkTimber', 2.9, 1.08, 0.72, 4, GY + 0.54, z, 0.03); KB.box('stone', 3.1, 0.09, 0.95, 4, GY + 1.13, z); }
  for (let i = 0; i < 7; i++) { F.stool(2.05, GY, -5.4 + i * 1.75, Math.PI / 2); F.stool(5.95, GY, -5.4 + i * 1.75, -Math.PI / 2); }
  /* gantry: posts, three backlit bottle shelves each side, hanging glass rack */
  for (const z of [-6.4, -1, 4.4]) for (const dx of [-0.55, 0.55]) KB.cyl('brass', 0.035, 0.035, 1.85, 4 + dx, GY + 2.05, z, 10);
  for (let sh = 0; sh < 3; sh++) {
    const y = GY + 1.62 + sh * 0.52;
    KB.box('darkTimber', 1.35, 0.05, 11.4, 4, y, -1);
    KB.box('warmGlow', 0.05, 0.05, 11.4, 3.34, y - 0.05, -1); KB.box('warmGlow', 0.05, 0.05, 11.4, 4.66, y - 0.05, -1);
    for (let i = 0; i < 26; i++) { const z = -6.3 + i * 0.42, h = 0.3 + ((i * 37 + sh * 13) % 10) / 55;
      for (const dx of [-0.34, 0.34]) { KB.cyl(i % 4 === 0 ? 'plant2' : i % 3 ? 'warmGlow' : 'redGlow', 0.045, 0.055, h, 4 + dx, y + 0.03 + h / 2, z, 10);
        KB.cyl('dark', 0.016, 0.026, 0.09, 4 + dx, y + 0.06 + h, z, 8); } }
  }
  KB.box('darkTimber', 1.5, 0.07, 11.6, 4, GY + 3.28, -1);
  KB.box('warmGlow', 1.3, 0.04, 11.4, 4, GY + 3.22, -1);
  for (let i = 0; i < 14; i++) for (const cx of [2.9, 5.1]) KB.cyl('glassClear', 0.034, 0.027, 0.11, cx, GY + 1.24, -6 + i * 0.8, 10);
  for (const z of [-4.5, -1, 2.5]) { KB.cyl('steel', 0.055, 0.07, 0.24, 4, GY + 1.3, z, 14); KB.box('black', 0.5, 0.36, 0.05, 4.45, GY + 1.42, z + 1.2); KB.box('warmGlow', 0.42, 0.28, 0.02, 4.45, GY + 1.42, z + 1.24); }
  const barSign = plaque(env, 'BAR', 1.1, 0.45, { bg: '#12060a', fg: '#ff5a5a', glow: 0.9, weight: 700 });
  barSign.position.set(4, GY + 3.62, 5.05); barSign.userData.ghost = true; G.add(barSign);

  /* ---- DJ stage back-left + Club Santanna screen + speakers ---- */
  KS.box('darkTimber', 8.4, 0.36, 3.2, -9.6, GY + 0.18, -8.9);
  KB.box('redGlow', 8.4, 0.06, 0.07, -9.6, GY + 0.38, -7.32);
  KB.rbox('black', 3.8, 1.15, 0.85, -9.6, GY + 0.94, -9.3, 0.04);
  KB.box('redGlow', 3.8, 0.07, 0.06, -9.6, GY + 0.6, -8.85);
  for (const dx of [-0.9, 0.9]) { KB.cyl('black', 0.35, 0.35, 0.08, -9.6 + dx, GY + 1.56, -9.3, 26); KB.cyl('alu', 0.09, 0.09, 0.1, -9.6 + dx, GY + 1.59, -9.3, 14); }
  KB.box('black', 0.9, 0.11, 0.62, -9.6, GY + 1.57, -9.3);
  for (const sx of [-13.4, -5.8]) for (let i = 0; i < 2; i++) {
    KB.rbox('black', 0.95, 0.95, 0.8, sx, GY + 0.85 + i * 0.98, -9.6, 0.04);
    KB.cyl('steel', 0.3, 0.3, 0.07, sx, GY + 0.85 + i * 0.98, -9.18, 22);
  }
  const djScreen = screen(env, 6.4, 2.1, (c, W, H) => {
    const gr = c.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#1a0508'); gr.addColorStop(1, '#3a0a12');
    c.fillStyle = gr; c.fillRect(0, 0, W, H); c.strokeStyle = '#e01e28'; c.lineWidth = 5; c.strokeRect(18, 18, W - 36, H - 36);
    c.textAlign = 'center'; c.fillStyle = '#ffffff'; c.font = '300 ' + Math.round(H * 0.3) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif';
    c.fillText('CLUB SANTANNA', W / 2, H * 0.44); c.fillStyle = '#e01e28'; c.fillRect(W * 0.36, H * 0.54, W * 0.28, 6);
    c.font = '600 ' + Math.round(H * 0.12) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif'; c.fillStyle = '#f0e2d4';
    c.fillText('EUROPEAN CLUB NIGHT · ARCADE BAR & CLUB', W / 2, H * 0.76);
  }, { px: 1536, glow: 0.95, chrome: false });
  djScreen.position.set(-9.6, GY + 3.1, -10.5); djScreen.userData.ghost = true; G.add(djScreen);
  KB.box('black', 6.55, 2.25, 0.09, -9.6, GY + 3.1, -10.56);

  /* ---- story screens (Sample D bright, Arcade red) ---- */
  const story = (title, sub, x, y, z, ry) => {
    const q = screen(env, 4.4, 2.2, (c, W, H) => {
      c.fillStyle = '#faf5ea'; c.fillRect(0, 0, W, H);
      c.textAlign = 'left'; c.fillStyle = '#c22430'; c.beginPath(); c.arc(W * 0.07, H * 0.16, 9, 0, 7); c.fill();
      c.font = '700 ' + Math.round(H * 0.07) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif'; c.fillStyle = '#6f6252';
      c.fillText('ARCADE · 16 O’CONNELL ST, SYDNEY', W * 0.11, H * 0.19);
      c.fillStyle = '#191410'; c.font = '700 ' + Math.round(H * 0.19) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif';
      title.forEach((t, i) => c.fillText(t, W * 0.065, H * (0.44 + i * 0.21)));
      c.fillStyle = '#c22430'; c.fillRect(W * 0.07, H * 0.83, W * 0.22, 7);
      c.font = '500 ' + Math.round(H * 0.075) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif'; c.fillStyle = '#6f6252';
      c.fillText(sub, W * 0.07, H * 0.93);
    }, { px: 1536, glow: 0.65, chrome: false });
    q.position.set(x, y, z); q.rotation.y = ry; q.userData.ghost = true; G.add(q);
    KB.box('black', Math.abs(Math.sin(ry)) > 0.5 ? 0.09 : 4.55, 2.35, Math.abs(Math.sin(ry)) > 0.5 ? 4.55 : 0.09, x, y, z);
  };
  story(['CLUB', 'SANTANNA'], 'Stevie’s European club night', 14.5, GY + 2.7, 4.6, -Math.PI / 2);
  story(['THREE', 'LEVELS'], 'Ground, mezzanine and upper club · lift and stairs', -14.5, UY + 1.9, 3.5, Math.PI / 2);

  /* ---- huge cylindrical pendants (ref) + light pools ---- */
  const pendant = (x, z, r = 0.52, cy = 7.9) => {
    KB.cyl('steelC', 0.014, 0.014, 10.85 - cy - 0.95, x, (10.85 + cy + 0.95) / 2, z, 6);
    KB.cyl('pendantGlow', r, r, 1.9, x, cy, z, 26);
    for (const dy of [-0.95, -0.32, 0.32, 0.95]) KB.cyl('black', r + 0.03, r + 0.03, 0.07, x, cy + dy, z, 26);
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2;
      KB.bar('black', V(x + Math.cos(a) * r, cy - 0.95, z + Math.sin(a) * r), V(x + Math.cos(a) * r, cy + 0.95, z + Math.sin(a) * r), 0.035); }
    KB.cyl('brass', 0.16, 0.3, 0.34, x, cy + 1.12, z, 18);
    L.pool(x, GY + 0.06, z, r * 9, r * 9);
  };
  pendant(-6.5, -3); pendant(-6.5, 2.8); pendant(-0.8, -6.2, 0.46, 8.3);
  pendant(4, -4.2, 0.46, 8.1); pendant(4, 0.4, 0.46, 8.1); pendant(4, 4.6, 0.46, 8.1);
  pendant(-1, 7.2, 0.46, 8.4); pendant(8.6, 8.6, 0.42, 8.6);
  /* host desk inside door + exit + inside sign */
  KB.rbox('hallStoneD', 1.5, 1.08, 0.6, 3.6, GY + 0.54, 9.7, 0.03);
  KB.box('darkTimber', 1.65, 0.06, 0.72, 3.6, GY + 1.11, 9.7);
  const exit = plaque(env, 'EXIT', 1.05, 0.42, { bg: '#0a0a0a', fg: '#22e07a', glow: 0.9, weight: 700 });
  exit.position.set(0, 3.85, 10.5); exit.rotation.y = Math.PI; exit.userData.ghost = true; G.add(exit);
  const arcIn = plaque(env, 'ARCADE', 2.4, 0.7, { bg: '#12060a', fg: '#ff5a5a', glow: 0.95, weight: 300 });
  arcIn.position.set(-3.4, 3.85, 10.5); arcIn.rotation.y = Math.PI; arcIn.userData.ghost = true; G.add(arcIn);

  KS.done(G).forEach((m) => { m.castShadow = false; });
  settle(KB, G, /^(lamp|rug|rugL|shade|weave|pendantGlow|warmGlow|redGlow|nicheGlow|exitGlow)$/);
  seats.things = (seats.things || []).concat([
    ['bar', 1.4, GY, -1, 'the long island bar with backlit bottles'],
    ['stage', -9.6, GY, -6.9, 'the DJ stage'],
    ['dancefloor', -6.5, GY, 0.75, 'the dance floor'],
    ['booth', 12.4, GY, 1.8, 'the red leather booths'],
    ['lift', 12.9, GY, -7.2, 'the lift to the mezzanine and upper club'],
    ['stairs', -9.9, GY, 6.6, 'the stairs to the mezzanine'],
    ['sign', -9.6, GY, -7.1, 'the Club Santanna screen'],
    ['host', 3.6, GY, 8.9, 'the host desk']]).slice(0, 40);

  /* day: daylight pools through lattice glass; night: red club glow up */
  const dayMat = new THREE.MeshBasicMaterial({ color: 0xfff2d8, transparent: true, opacity: 0.14, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  own.push(dayMat);
  for (const x of [-7, 0, 7]) { const pool = new THREE.Mesh(new THREE.PlaneGeometry(5, 6.5), dayMat);
    pool.rotation.x = -Math.PI / 2; pool.rotation.z = 0.25; pool.position.set(x, GY + 0.05, 7.4); pool.renderOrder = 2; pool.userData.ghost = true; G.add(pool); }
  return room(G, seats, own, L, { tick(dt) {
    const night = (window.MCW && MCW.day && MCW.day.night != null) ? MCW.day.night : 1;
    dayMat.opacity = 0.16 * (1 - night);
    M.redGlow.emissiveIntensity = 0.55 + 0.85 * night;
    M.pendantGlow.emissiveIntensity = 0.6 + 0.55 * night;
    M.warmGlow.emissiveIntensity = 0.55 + 0.6 * night;
    M.nicheGlow.emissiveIntensity = 0.4 + 0.45 * night;
  } });
}
