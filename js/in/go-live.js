/* New Brighton Hotel interior — lobby (G), Balcony Bar (1), Function Level (2),
   Shark Bar Level 3 (Soho Manly) from 04-newbrighton-wide-interior: teal floor,
   round podium stage, hanging surfboards + string lights + disco balls, whitewashed
   booths, long bar, green hedge panels, timber blinds, Corso windows. Three stairs
   (west G-1, east 1-2, west 2-3) + working lift back-right (js/lm/go-live.js).
   Manager tour aisle door -> lobby screen -> ground bar -> lift kept clear.
   Day: daylight through Corso windows; night: teal/warm club glow. */
import * as THREE from 'three';
import { kit, screen, plaque, V } from '../kit.js?v=17';
import { roomMats, furniture, fittings, settle, room, cloth } from '../inkit.js?v=17';

const GY = 0.12, Y1 = 3.72, Y2 = 7.32, Y3 = 10.92;

export default async function ({ env, M: M0 }, host) {
  const G = new THREE.Group();
  const { M, own, mk } = roomMats(M0, ({ std, tint }) => ({
    nbWall: std({ color: 0xf1ead9, roughness: 0.92 }),
    nbWallD: std({ color: 0xdccfb4, roughness: 0.92 }),
    warmGlow: std({ color: 0x2a1c0d, emissive: 0xffb45e, emissiveIntensity: 0.95, roughness: 0.5 }),
    tealGlow: std({ color: 0x062a2a, emissive: 0x14b8a6, emissiveIntensity: 0.95, roughness: 0.5 }),
    orangeGlow: std({ color: 0x2a1503, emissive: 0xf97316, emissiveIntensity: 0.9, roughness: 0.5 }),
    leather: std({ color: 0x14532d, roughness: 0.58, envMapIntensity: 0.5 }),
    leatherD: std({ color: 0x0d3b21, roughness: 0.62, envMapIntensity: 0.45 }),
    cushion: cloth(std({ color: 0xe7dcc3, roughness: 0.95 })),
    darkTimber: tint(M0.timber, 0x4a3423, 0.35),
    washTimber: tint(M0.timber, 0xd8cfc0, 0.55),
    danceA: std({ color: 0x0e4f57, roughness: 0.3, envMapIntensity: 0.7 }),
    danceB: std({ color: 0x12808c, roughness: 0.3, envMapIntensity: 0.7 }),
    sharkFloor: std({ color: 0x175e6b, roughness: 0.34, envMapIntensity: 0.65 }),
    hedge: std({ color: 0x1d5c2e, roughness: 1 }),
    ceilDark: std({ color: 0x17181c, roughness: 0.9 }),
    mirrorBall: std({ color: 0xdfe6ea, metalness: 1, roughness: 0.14, envMapIntensity: 1.4 }),
    boardR: std({ color: 0xe23b2e, roughness: 0.4 }), boardG: std({ color: 0x22c55e, roughness: 0.4 }),
    boardO: std({ color: 0xf97316, roughness: 0.4 }), boardT: std({ color: 0x14b8a6, roughness: 0.4 }),
    exitGlow: std({ color: 0x03140a, emissive: 0x22e07a, emissiveIntensity: 1.2, roughness: 0.4 })
  }));
  const KS = kit(M), KB = kit(M), seats = [];
  const F = furniture(KB, seats, { fabric: 'leather', base: 'steel', wood: 'darkTimber', leg: 'steel', hide: 'leatherD' });
  const L = fittings(env, KB, G, mk);

  /* ---- shell + slabs with stair/lift holes ---- */
  KS.box('deck', 43.6, 0.16, 21.6, 0, 0.04, 0);
  const LIFT = [17.85, 20.75, -10.05, -7.15];
  const slabH = (y, holes, k = 'darkTimber') => {
    const xs = [-21.8, 21.8], zs = [-10.8, 10.8];
    for (const h of holes) { xs.push(h[0], h[1]); zs.push(h[2], h[3]); }
    xs.sort((a, b) => a - b); zs.sort((a, b) => a - b);
    for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < zs.length - 1; j++) {
      const cx = (xs[i] + xs[i + 1]) / 2, cz = (zs[j] + zs[j + 1]) / 2;
      if (holes.some((h) => cx > h[0] && cx < h[1] && cz > h[2] && cz < h[3])) continue;
      KS.box(k, xs[i + 1] - xs[i], 0.28, zs[j + 1] - zs[j], cx, y - 0.14, cz);
    }
  };
  const WEST = [-20.7, -17.9, -6.9, 6.7], EAST = [14.4, 17.2, -6.9, 6.7];
  slabH(Y1, [WEST, LIFT]); slabH(Y2, [EAST, LIFT]); slabH(Y3, [WEST, LIFT], 'sharkFloor');
  KS.box('ceilDark', 43.6, 0.3, 21.6, 0, 14.62, 0);
  for (let x = -18; x <= 18; x += 6) { KS.box('ceilDark', 0.4, 0.42, 21.2, x, 14.28, 0); KS.box('tealGlow', 0.07, 0.07, 20.6, x + 3 > 21 ? x - 3 : x + 3, 14.2, 0); }
  /* lining walls: white below, dark/hedge Shark Bar above */
  for (const [y0, h, k] of [[GY, 3.6, 'nbWall'], [Y1, 3.6, 'nbWall'], [Y2, 3.6, 'nbWall'], [Y3, 3.6, 'ceilDark']]) {
    KS.box(k, 43.6, h, 0.3, 0, y0 + h / 2, -10.65);
    KS.box(k, 0.3, h, 21.6, -21.65, y0 + h / 2, 0);
    KS.box(k, 0.3, h, 21.6, 21.65, y0 + h / 2, 0);
    /* front lining piers + header/sill so windows stay open to the Corso */
    KS.box(k, 43.6, 0.55, 0.3, 0, y0 + h - 0.28, 10.65);
    KS.box(k, 43.6, 0.35, 0.3, 0, y0 + 0.18, 10.65);
    for (const x of [-17.5, -12.5, -7.5, -2.5, 2.5, 7.5, 12.5, 17.5]) KS.box(k, 1.0, h, 0.3, x, y0 + h / 2, 10.65);
  }
  /* Shark Bar hedge panels + blinds inside front windows */
  for (const x of [-17.5, -7.5, 2.5, 12.5]) KB.box('hedge', 0.95, 3.1, 0.18, x, Y3 + 1.7, 10.42);
  for (const x of [-20, -15, -10, -5, 0, 5, 10, 15, 20])
    for (let i = 0; i < 4; i++) KB.box('timber', 3.3, 0.1, 0.04, x, Y3 + 3.05 - i * 0.2, 10.45);

  /* ---- stairs + hole rails + signs ---- */
  F.stair({ x: -19.3, y: GY, z: 6 }, { x: -19.3, y: Y1, z: -6.2 }, 1.9, { tread: 'darkTimber', steel: 'brass' });
  F.stair({ x: 15.8, y: Y1, z: -6.2 }, { x: 15.8, y: Y2, z: 6 }, 1.9, { tread: 'darkTimber', steel: 'brass' });
  F.stair({ x: -19.3, y: Y2, z: 6 }, { x: -19.3, y: Y3, z: -6.2 }, 1.9, { tread: 'darkTimber', steel: 'brass' });
  KB.rail(V(-17.9, Y1, -4.2), V(-17.9, Y1, 6.7), 1.05, 'brass');
  KB.rail(V(-20.7, Y1, 6.7), V(-17.9, Y1, 6.7), 1.05, 'brass');
  KB.rail(V(14.4, Y2, -6.9), V(14.4, Y2, 4), 1.05, 'brass');
  KB.rail(V(14.4, Y2, -6.9), V(17.2, Y2, -6.9), 1.05, 'brass');
  KB.rail(V(-17.9, Y3, -4.2), V(-17.9, Y3, 6.7), 1.05, 'brass');
  KB.rail(V(-20.7, Y3, 6.7), V(-17.9, Y3, 6.7), 1.05, 'brass');
  const signAt = (txt, x, y, z, ry = 0) => { const p = plaque(env, txt, 2.9, 0.52, { bg: '#062a2a', fg: '#5eead4', glow: 0.9, weight: 600 });
    p.position.set(x, y, z); p.rotation.y = ry; p.userData.ghost = true; G.add(p); };
  signAt('STAIRS · BALCONY BAR', -19.3, 2.7, 7.8);
  signAt('STAIRS · LEVEL 3 SHARK BAR', -19.3, Y2 + 2.7, 7.8);
  signAt('BALCONY BAR · LIFT', 19.3, Y1 + 2.85, -7.2);
  signAt('FUNCTION LEVEL · LIFT', 19.3, Y2 + 2.85, -7.2);
  signAt('LEVEL 3 · SHARK BAR · LIFT', 19.3, Y3 + 2.85, -7.2);

  /* ---- booths (green leather below, whitewashed Shark Bar) ---- */
  const booth = (x, y, z, l, face, wash = false) => {
    const c = Math.cos(face), s = Math.sin(face);
    const at = (lx, lz) => [x + lx * c + lz * s, z - lx * s + lz * c];
    const boxAt = (k, w, h, d, lx, yy, lz, r) => { const [px, pz] = at(lx, lz), ax = Math.abs(s) > 0.5;
      if (r) KB.rbox(k, ax ? d : w, h, ax ? w : d, px, yy, pz, r); else KB.box(k, ax ? d : w, h, ax ? w : d, px, yy, pz); };
    boxAt(wash ? 'washTimber' : 'darkTimber', l, 0.14, 0.8, 0, y + 0.07, -0.05);
    boxAt('leather', l, 0.24, 0.74, 0, y + 0.26, 0, 0.06);
    boxAt(wash ? 'washTimber' : 'leather', l, 0.95, 0.2, 0, y + 0.82, -0.36, 0.07);
    const n = Math.max(2, Math.round(l / 0.6));
    for (let i = 0; i < n; i++) { const lx = -l / 2 + (i + 0.5) * (l / n);
      boxAt('leatherD', 0.045, 0.85, 0.05, lx, y + 0.82, -0.24);
      boxAt('leather', l / n - 0.05, 0.13, 0.62, lx, y + 0.43, 0.03, 0.05);
      if (i % 2 === 0) boxAt('cushion', 0.42, 0.42, 0.13, lx, y + 0.78, -0.18, 0.06);
      const [px, pz] = at(lx, 0.06); seats.push([px, y, pz, face, 0.02, 'sofa']); }
    for (const sx of [-1, 1]) boxAt(wash ? 'washTimber' : 'leather', 0.18, 0.62, 0.82, sx * (l / 2 - 0.09), y + 0.58, -0.02, 0.06);
    const [tx, tz] = at(0, 1.05); F.table(tx, y, tz, Math.abs(s) > 0.5 ? 0.85 : l - 0.7, Math.abs(s) > 0.5 ? l - 0.7 : 0.85, 0.74);
    KB.cyl('warmGlow', 0.07, 0.085, 0.07, tx, y + 0.82, tz, 14);
    for (let i = 0; i < 6; i++) KB.cyl('glassClear', 0.034, 0.027, 0.11, tx + (i % 3 - 1) * 0.55, y + 0.8, tz + (i > 2 ? 0.22 : -0.22), 10);
  };
  /* ground lobby booths + tables (centre aisle clear) */
  booth(-12, GY, -9.95, 5, 0); booth(-5, GY, -9.95, 5, 0); booth(2, GY, -9.95, 5, 0);
  booth(-21, GY, 8.8, 4, Math.PI / 2);
  for (const [x, z] of [[-13, 3], [-13, 7.5], [-7, 6.5], [8, 7], [13, 8]]) {
    F.table(x, GY, z, 1.5, 0.95, 0.74);
    F.chair(x - 0.45, GY, z + 0.85, Math.PI); F.chair(x + 0.45, GY, z + 0.85, Math.PI);
    F.chair(x - 0.45, GY, z - 0.85, 0); F.chair(x + 0.45, GY, z - 0.85, 0);
    KB.cyl('warmGlow', 0.06, 0.075, 0.07, x, GY + 0.82, z, 12);
  }
  /* L1 balcony bar level */
  booth(-12, Y1, -9.95, 5, 0); booth(-5, Y1, -9.95, 5, 0); booth(2, Y1, -9.95, 5, 0); booth(9, Y1, -9.95, 5, 0);
  booth(21, Y1, 3, 5, -Math.PI / 2); booth(21, Y1, 8.5, 4, -Math.PI / 2);
  for (const [x, z] of [[-10, 2], [-4, 5], [4, 3], [10, 6], [-10, 8]]) {
    F.table(x, Y1, z, 1.5, 0.95, 0.74);
    F.chair(x - 0.45, Y1, z + 0.85, Math.PI); F.chair(x + 0.45, Y1, z - 0.85, 0);
    KB.cyl('warmGlow', 0.06, 0.075, 0.07, x, Y1 + 0.82, z, 12);
  }
  /* L2 function level */
  booth(-12, Y2, -9.95, 5, 0); booth(-5, Y2, -9.95, 5, 0); booth(2, Y2, -9.95, 5, 0);
  booth(-21, Y2, 8.8, 4, Math.PI / 2); booth(21, Y2, -2, 5, -Math.PI / 2);
  for (const [x, z] of [[-12, 0], [-6, 3], [0, 0], [6, 3], [-12, 6], [0, 6.5], [8, 8]]) {
    F.table(x, Y2, z, 1.8, 1.1, 0.74);
    F.chair(x - 0.55, Y2, z + 0.95, Math.PI); F.chair(x + 0.55, Y2, z + 0.95, Math.PI);
    F.chair(x - 0.55, Y2, z - 0.95, 0); F.chair(x + 0.55, Y2, z - 0.95, 0);
    KB.cyl('warmGlow', 0.06, 0.075, 0.07, x, Y2 + 0.82, z, 12);
  }

  /* ---- bars: ground east, L1 east-back, Shark Bar long east bar ---- */
  const bar = (x, y, z0, z1, face) => {   /* face -1: guests west of counter */
    const len = z1 - z0, cz = (z0 + z1) / 2;
    KB.rbox('darkTimber', 0.78, 1.08, len, x, y + 0.54, cz, 0.03);
    for (let z = z0 + 0.3; z < z1; z += 0.38) KB.box('timber', 0.06, 0.92, 0.22, x + face * 0.41, y + 0.52, z);
    KB.box('stone', 1.0, 0.09, len + 0.3, x, y + 1.13, cz);
    KB.box('tealGlow', 0.06, 0.06, len, x + face * 0.44, y + 0.16, cz);
    KB.bar('brass', V(x + face * 0.58, y + 0.3, z0 + 0.2), V(x + face * 0.58, y + 0.3, z1 - 0.2), 0.032);
    for (let z = z0 + 0.9; z < z1 - 0.4; z += 1.55) F.stool(x + face * 1.05, y, z, face < 0 ? Math.PI / 2 : -Math.PI / 2);
    /* back bar shelves + bottles on the wall behind */
    const bx = x - face * 1.15;
    for (let sh = 0; sh < 3; sh++) { const sy = y + 1.55 + sh * 0.52;
      KB.box('darkTimber', 0.34, 0.05, len - 0.6, bx, sy, cz);
      KB.box('warmGlow', 0.05, 0.05, len - 0.6, bx + face * 0.18, sy - 0.05, cz);
      for (let i = 0; i < Math.floor((len - 1) / 0.42); i++) { const z = z0 + 0.7 + i * 0.42, h = 0.3 + ((i * 37 + sh * 13) % 10) / 55;
        KB.cyl(i % 4 === 0 ? 'plant2' : i % 3 ? 'warmGlow' : 'tealGlow', 0.045, 0.055, h, bx, sy + 0.03 + h / 2, z, 10);
        KB.cyl('dark', 0.016, 0.026, 0.09, bx, sy + 0.06 + h, z, 8); } }
    for (let i = 0; i < Math.floor(len / 0.9); i++) KB.cyl('glassClear', 0.034, 0.027, 0.11, x + face * 0.25, y + 1.24, z0 + 0.6 + i * 0.9, 10);
  };
  bar(20.2, GY, -3, 6, -1);
  bar(20.2, Y1, -6.5, -1, -1);
  bar(20.2, Y3, -5, 7, -1);
  const barSign = plaque(env, 'BAR', 1.1, 0.45, { bg: '#062a2a', fg: '#5eead4', glow: 0.9, weight: 700 });
  barSign.position.set(19.1, GY + 2.9, 1.5); barSign.rotation.y = -Math.PI / 2; barSign.userData.ghost = true; G.add(barSign);

  /* ---- Shark Bar L3: dance floor, podium, DJ, booths, surfboards, lights ---- */
  for (let i = 0; i < 9; i++) for (let j = 0; j < 7; j++)
    KS.box((i + j) % 2 ? 'danceA' : 'danceB', 1.48, 0.035, 1.48, -12.5 + i * 1.5, Y3 + 0.02, -4.5 + j * 1.5);
  KB.box('tealGlow', 13.6, 0.04, 0.09, -6.5, Y3 + 0.04, 5.32);
  KB.cyl('washTimber', 2.25, 2.35, 0.26, 4.5, Y3 + 0.13, 0.5, 36);      /* round podium (ref) */
  KB.cyl('danceA', 2.18, 2.18, 0.05, 4.5, Y3 + 0.28, 0.5, 36);
  KB.cyl('tealGlow', 2.3, 2.3, 0.05, 4.5, Y3 + 0.05, 0.5, 36);
  booth(-2, Y3, -9.95, 5, 0, true); booth(5, Y3, -9.95, 5, 0, true); booth(12, Y3, -9.95, 5, 0, true);
  booth(-21, Y3, 2, 5, Math.PI / 2, true); booth(-21, Y3, 8, 4, Math.PI / 2, true);
  booth(-8, Y3, 9.95, 5, Math.PI, true); booth(9, Y3, 9.95, 5, Math.PI, true);
  for (const [x, z] of [[10, 3.5], [13.5, -1], [10, -4.5]]) {
    KB.cyl('darkTimber', 0.55, 0.55, 0.05, x, Y3 + 1.02, z, 26);
    KB.cyl('brass', 0.04, 0.04, 1.0, x, Y3 + 0.51, z, 10); KB.cyl('brass', 0.3, 0.34, 0.04, x, Y3 + 0.02, z, 20);
    KB.cyl('warmGlow', 0.06, 0.075, 0.06, x, Y3 + 1.09, z, 12);
  }
  /* DJ stage back-left + Soho Manly screen + speakers */
  KS.box('darkTimber', 9, 0.36, 3.2, -15.5, Y3 + 0.18, -8.9);
  KB.box('tealGlow', 9, 0.06, 0.07, -15.5, Y3 + 0.38, -7.32);
  KB.rbox('black', 4.2, 1.15, 0.85, -15.5, Y3 + 0.94, -9.3, 0.04);
  KB.box('orangeGlow', 4.2, 0.07, 0.06, -15.5, Y3 + 0.6, -8.85);
  for (const dx of [-1, 1]) { KB.cyl('black', 0.35, 0.35, 0.08, -15.5 + dx, Y3 + 1.56, -9.3, 26); KB.cyl('alu', 0.09, 0.09, 0.1, -15.5 + dx, Y3 + 1.59, -9.3, 14); }
  KB.box('black', 0.9, 0.11, 0.62, -15.5, Y3 + 1.57, -9.3);
  for (const sx of [-19.8, -11.2]) for (let i = 0; i < 2; i++) {
    KB.rbox('black', 0.95, 0.95, 0.8, sx, Y3 + 0.85 + i * 0.98, -9.6, 0.04);
    KB.cyl('steel', 0.3, 0.3, 0.07, sx, Y3 + 0.85 + i * 0.98, -9.18, 22);
  }
  const djScreen = screen(env, 7.2, 2.2, (c, W, H) => {
    const gr = c.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#04202b'); gr.addColorStop(1, '#0a4a52');
    c.fillStyle = gr; c.fillRect(0, 0, W, H); c.strokeStyle = '#14b8a6'; c.lineWidth = 5; c.strokeRect(18, 18, W - 36, H - 36);
    c.textAlign = 'center'; c.fillStyle = '#ffffff'; c.font = '300 ' + Math.round(H * 0.32) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif';
    c.fillText('SOHO MANLY', W / 2, H * 0.46); c.fillStyle = '#f97316'; c.fillRect(W * 0.38, H * 0.56, W * 0.24, 6);
    c.font = '600 ' + Math.round(H * 0.12) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif'; c.fillStyle = '#d7f5ef';
    c.fillText('PREMIUM DANCE EVENT · LEVEL 3 SHARK BAR', W / 2, H * 0.78);
  }, { px: 1536, glow: 0.95, chrome: false });
  djScreen.position.set(-15.5, Y3 + 3.05, -10.42); djScreen.userData.ghost = true; G.add(djScreen);
  KB.box('black', 7.35, 2.35, 0.09, -15.5, Y3 + 3.05, -10.5);
  const sharkSign = screen(env, 6.4, 1.9, (c, W, H) => {
    c.fillStyle = '#0e7c86'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#f59e0b'; for (const fx of [0.42, 0.52, 0.62]) { c.beginPath(); c.ellipse(W * fx, H * 0.5, W * 0.035, H * 0.42, 0, 0, 7); c.fill(); }
    c.textAlign = 'center'; c.fillStyle = '#10222a'; c.font = 'italic 700 ' + Math.round(H * 0.34) + 'px Georgia, serif';
    c.fillText('Shark Bar', W / 2, H * 0.52);
    c.font = '600 ' + Math.round(H * 0.11) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif'; c.fillStyle = '#e6fffb';
    c.fillText('LEVEL 3 · NEW BRIGHTON HOTEL · MANLY', W / 2, H * 0.84);
  }, { px: 1536, glow: 0.8, chrome: false });
  sharkSign.position.set(21.42, Y3 + 2.75, 1); sharkSign.rotation.y = -Math.PI / 2; sharkSign.userData.ghost = true; G.add(sharkSign);
  /* hanging surfboards, disco balls, string lights */
  const boardMats = ['boardR', 'boardG', 'boardO', 'boardT'];
  [[-10, -2, 0.5], [-6, 1.5, -0.4], [-2, -3, 0.9], [2, 3.5, -0.7], [7, -2.5, 0.3], [-13, 3, -0.9]].forEach(([x, z, r], i) => {
    const g = new THREE.SphereGeometry(0.55, 14, 10); g.scale(0.62, 2.1, 0.1); g.rotateZ(r); g.rotateY(i * 0.7);
    g.translate(x, Y3 + 2.85, z); KB.add(boardMats[i % 4], g);
    KB.cyl('dark', 0.012, 0.012, 0.75, x, Y3 + 3.9, z, 6);
  });
  for (const [x, z, r] of [[-6, 0, 0.45], [3, -3.5, 0.36], [8, 4, 0.32]]) {
    const g = new THREE.SphereGeometry(r, 20, 14); g.translate(x, Y3 + 2.95, z); KB.add('mirrorBall', g);
    KB.cyl('dark', 0.014, 0.014, 0.7, x, Y3 + 3.55, z, 6);
  }
  for (const z of [-5.5, -0.5, 4.5]) for (let i = 0; i <= 16; i++) {
    const x = -17 + i * 2.1, sag = Math.sin(i / 16 * Math.PI) * 0.45, y = Y3 + 3.35 - sag;
    KB.cyl('warmGlow', 0.035, 0.045, 0.09, x, y, z, 8);
    if (i < 16) { const x2 = -17 + (i + 1) * 2.1, y2 = Y3 + 3.35 - Math.sin((i + 1) / 16 * Math.PI) * 0.45;
      KB.bar('dark', V(x, y + 0.06, z), V(x2, y2 + 0.06, z), 0.012); }
  }

  /* ---- story screens (Sample D bright, teal tone) ---- */
  const story = (title, sub, x, y, z, ry) => {
    const q = screen(env, 4.6, 2.3, (c, W, H) => {
      c.fillStyle = '#f4f8f7'; c.fillRect(0, 0, W, H);
      c.textAlign = 'left'; c.fillStyle = '#0e7c86'; c.beginPath(); c.arc(W * 0.07, H * 0.16, 9, 0, 7); c.fill();
      c.font = '700 ' + Math.round(H * 0.07) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif'; c.fillStyle = '#5c6d6c';
      c.fillText('NEW BRIGHTON HOTEL · 71 THE CORSO, MANLY', W * 0.11, H * 0.19);
      c.fillStyle = '#101c1c'; c.font = '700 ' + Math.round(H * 0.19) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif';
      title.forEach((t, i) => c.fillText(t, W * 0.065, H * (0.44 + i * 0.21)));
      c.fillStyle = '#f26a1b'; c.fillRect(W * 0.07, H * 0.83, W * 0.22, 7);
      c.font = '500 ' + Math.round(H * 0.075) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif'; c.fillStyle = '#5c6d6c';
      c.fillText(sub, W * 0.07, H * 0.93);
    }, { px: 1536, glow: 0.65, chrome: false });
    q.position.set(x, y, z); q.rotation.y = ry; q.userData.ghost = true; G.add(q);
    KB.box('black', Math.abs(Math.sin(ry)) > 0.5 ? 0.09 : 4.75, 2.45, Math.abs(Math.sin(ry)) > 0.5 ? 4.75 : 0.09, x, y, z);
  };
  story(['SOHO', 'MANLY'], 'Premium dance event · Level 3 Shark Bar', -21.42, GY + 2.15, 1.5, Math.PI / 2);
  story(['1926', 'HERITAGE'], 'White heritage hotel on the Corso', 0, Y1 + 2.1, -10.42, 0);
  story(['LEVEL 3', 'SHARK BAR'], 'Dance floor, DJ and long bar', 14, Y2 + 2.1, -10.42, 0);

  /* pendants + pools, host desk, exit */
  for (const [x, y, z] of [[-8, GY, 2], [4, GY, 4], [12, GY, -2], [-6, Y1, 2], [6, Y1, 4], [-6, Y2, 2], [6, Y2, 4]])
    L.pendant(x, y + 3.45, z, 0.85, 0.3);
  for (const [x, y, z] of [[-8, GY, 2], [8, GY, 0], [-6, Y1, 2], [6, Y2, 2], [-6, Y3, 0], [6, Y3, 1]])
    L.pool(x, y + 0.05, z, 9, 9);
  KB.rbox('nbWallD', 1.7, 1.08, 0.65, 4.2, GY + 0.54, 9.6, 0.03);
  KB.box('darkTimber', 1.85, 0.06, 0.78, 4.2, GY + 1.11, 9.6);
  const exit = plaque(env, 'EXIT', 1.05, 0.42, { bg: '#0a0a0a', fg: '#22e07a', glow: 0.9, weight: 700 });
  exit.position.set(0, 3.3, 10.45); exit.rotation.y = Math.PI; exit.userData.ghost = true; G.add(exit);
  const nbIn = plaque(env, 'NEW BRIGHTON HOTEL', 4.2, 0.7, { bg: '#101c1c', fg: '#ffffff', glow: 0.9, weight: 300 });
  nbIn.position.set(-5.5, 3.25, 10.45); nbIn.rotation.y = Math.PI; nbIn.userData.ghost = true; G.add(nbIn);

  KS.done(G).forEach((m) => { m.castShadow = false; });
  settle(KB, G, /^(lamp|rug|rugL|shade|weave|warmGlow|tealGlow|orangeGlow|exitGlow|mirrorBall)$/);
  seats.things = (seats.things || []).concat([
    ['screen', -19.5, GY, 1.5, 'the Soho Manly screen'],
    ['bar', 18.6, GY, 1.5, 'the ground bar'],
    ['lift', 19.3, GY, -6, 'the lift to Level 3 Shark Bar'],
    ['stairs', -19.3, GY, 7.2, 'the stairs to the Balcony Bar'],
    ['host', 4.2, GY, 8.7, 'the host desk'],
    ['stage', -15.5, Y3, -6.8, 'the DJ stage in Shark Bar'],
    ['dancefloor', -6.5, Y3, 0, 'the Shark Bar dance floor'],
    ['bar', 18.6, Y3, 1, 'the long Shark Bar'],
    ['booth', 5, Y3, -8.6, 'the whitewashed booths'],
    ['sign', 19.8, Y3, 1, 'the Shark Bar sign']]).slice(0, 40);

  const dayMat = new THREE.MeshBasicMaterial({ color: 0xfff2d8, transparent: true, opacity: 0.14, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  own.push(dayMat);
  for (const [x, y] of [[-10, GY], [0, GY], [10, GY], [-8, Y3], [2, Y3], [12, Y3]]) {
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(6, 6.5), dayMat);
    pool.rotation.x = -Math.PI / 2; pool.rotation.z = 0.25; pool.position.set(x, y + 0.05, 7.2); pool.renderOrder = 2; pool.userData.ghost = true; G.add(pool);
  }
  return room(G, seats, own, L, { tick(dt) {
    const night = (window.MCW && MCW.day && MCW.day.night != null) ? MCW.day.night : 1;
    dayMat.opacity = 0.16 * (1 - night);
    M.tealGlow.emissiveIntensity = 0.5 + 0.8 * night;
    M.orangeGlow.emissiveIntensity = 0.45 + 0.75 * night;
    M.warmGlow.emissiveIntensity = 0.55 + 0.6 * night;
  } });
}
