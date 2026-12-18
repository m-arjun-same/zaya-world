/* ANA Double Bay interior — from 02-ana-wide-interior: white sculpted arch/niche walls with
   warm backlight, cognac leather banquettes, dark timber tables set with plates/glasses/brass
   lamps, black bentwood chairs, big rattan pendants, timber-slat bar with arched backlit bottle
   shelves, mosaic-base column, cactus niche, DJ/event end. Central aisle x -1..2.6 kept clear
   door -> dining -> bar -> DJ for the manager tour. Day: daylight through glass; night: warm. */
import * as THREE from 'three';
import { kit, materials, screen, plaque, V, rnd } from '../kit.js?v=15';
import { roomMats, furniture, fittings, settle, room, cloth, floorPlant } from '../inkit.js?v=15';

export default async function ({ env, M: M0 }, host) {
  const G = new THREE.Group();
  const { M, own, mk } = roomMats(M0, ({ std, tint }) => ({
    plaster: std({ color: 0xf4ede0, roughness: 0.92 }),
    plasterWarm: std({ color: 0xeaddc6, roughness: 0.92 }),
    nicheGlow: std({ color: 0x2a1c0d, emissive: 0xffc98a, emissiveIntensity: 0.75, roughness: 0.7 }),
    warmGlow: std({ color: 0x2a1c0d, emissive: 0xffb45e, emissiveIntensity: 0.95, roughness: 0.5 }),
    leather: std({ color: 0x8a5426, roughness: 0.58, envMapIntensity: 0.5 }),
    leatherD: std({ color: 0x6e3f1c, roughness: 0.62, envMapIntensity: 0.45 }),
    cushion: cloth(std({ color: 0xcbb491, roughness: 0.95 })),
    darkTimber: tint(M0.timber, 0x5a4230, 0.35),
    rattan: cloth(std({ color: 0xc9a876, roughness: 0.95, side: THREE.DoubleSide })),
    porcelain: std({ color: 0xf6f2ea, roughness: 0.3 }),
    exitGlow: std({ color: 0x03140a, emissive: 0x22e07a, emissiveIntensity: 1.2, roughness: 0.4 })
  }));
  const KS = kit(M), KB = kit(M), KG = kit(M), seats = [];
  const F = furniture(KB, seats, { fabric: 'leather', base: 'steel', wood: 'darkTimber', leg: 'steel', hide: 'leatherD' });
  const L = fittings(env, KB, G, mk);
  const Rr = rnd(5302);

  /* ---- shell: timber floor, patterned rug, white walls, ceiling, glass front ---- */
  KS.box('deck', 29.6, 0.16, 21.6, 0, -0.02, 0);
  KS.box('rug', 17, 0.03, 13, -3.5, 0.075, 0.5);
  KS.box('rugL', 16.2, 0.035, 12.2, -3.5, 0.078, 0.5);
  KS.box('plaster', 29.6, 4.5, 0.35, 0, 2.25, -10.75);                  /* back wall */
  KS.box('plaster', 0.35, 4.5, 21.6, -14.75, 2.25, 0);
  KS.box('plaster', 0.35, 4.5, 21.6, 14.75, 2.25, 0);
  KS.box('plasterWarm', 29.6, 0.28, 21.6, 0, 4.62, 0);                  /* ceiling */
  for (let x = -12; x <= 12; x += 6) KS.box('plaster', 0.4, 0.3, 21.2, x, 4.38, 0); /* ceiling beams */
  KS.box('plaster', 29.6, 0.5, 0.35, 0, 4.25, 10.75);                   /* front lintel */
  KS.box('plaster', 12.9, 0.55, 0.35, -8.35, 0.28, 10.75);              /* front sills */
  KS.box('plaster', 12.9, 0.55, 0.35, 8.35, 0.28, 10.75);
  for (let x = -14.4; x <= 14.4; x += 2.4) {
    if (x > -2.6 && x < 2.6) continue;                                  /* door opening */
    KS.box('black', 0.14, 3.6, 0.18, x, 2.32, 10.72);
    KS.box('glassClear', 2.26, 3.5, 0.05, x + 1.2 > 2.6 || x + 1.2 < -2.6 ? x + 1.2 : x - 1.2, 2.32, 10.72);
  }
  /* white columns with mosaic-tile bases (ref centre column) */
  for (const [x, z] of [[-3.2, -3.5], [3.4, 3.8], [-3.2, 6.5]]) {
    KS.cyl('plaster', 0.34, 0.36, 3.1, x, 2.95, z, 24);
    KS.cyl('tiles', 0.38, 0.4, 1.45, x, 0.73, z, 24);
    KS.cyl('brass', 0.4, 0.4, 0.07, x, 1.49, z, 24);
  }

  /* ---- sculpted arch niches: back wall (bar + dining) and side walls ---- */
  const archNiche = (x, z, ry, w = 2.2, h = 3.1) => {
    const s = new THREE.Shape();
    s.moveTo(-w / 2, 0); s.lineTo(-w / 2, h - w / 2); s.absarc(0, h - w / 2, w / 2, Math.PI, 0, true);
    s.lineTo(w / 2, 0); s.lineTo(w / 2 - 0.22, 0); s.lineTo(w / 2 - 0.22, h - w / 2);
    s.absarc(0, h - w / 2, w / 2 - 0.22, 0, Math.PI, false); s.lineTo(-w / 2 + 0.22, 0); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.24, bevelEnabled: false, curveSegments: 20 });
    KB.add('plaster', (() => { g.rotateY(ry); g.translate(x, 0.35, z); return g; })());
    const nx = Math.sin(ry), nz = Math.cos(ry);
    const panel = new THREE.Shape();
    panel.moveTo(-w / 2 + 0.22, 0); panel.lineTo(-w / 2 + 0.22, h - w / 2);
    panel.absarc(0, h - w / 2, w / 2 - 0.22, Math.PI, 0, true); panel.lineTo(w / 2 - 0.22, 0); panel.closePath();
    const pg = new THREE.ShapeGeometry(panel, 20);
    KB.add('nicheGlow', (() => { pg.rotateY(ry); pg.translate(x - nx * 0.02, 0.35, z - nz * 0.02); return pg; })());
  };
  for (const x of [-12.6, -5.2, 0.2]) archNiche(x, -10.5, 0);           /* back-left niches */
  for (const z of [-6, 0.5, 6.5]) archNiche(-14.5, z, Math.PI / 2);     /* west wall */
  for (const z of [-6.5, 6.8]) archNiche(14.5, z, -Math.PI / 2);        /* east wall */
  /* small lit bottle niches grid, back-left wall (ref) */
  for (let r = 0; r < 3; r++) for (let i = 0; i < 5; i++) {
    KB.box('nicheGlow', 0.3, 0.62, 0.06, -3.4 + i * 0.62, 1.7 + r * 0.85, -10.54);
    KB.cyl(i % 2 ? 'warmGlow' : 'plant2', 0.045, 0.055, 0.34, -3.4 + i * 0.62, 1.62 + r * 0.85, -10.46, 10);
  }
  /* cactus in east niche (ref) + sparse plants only */
  KB.cyl('pot', 0.24, 0.18, 0.4, 14.15, 0.55, -6.5, 16);
  KB.cyl('plant2', 0.11, 0.13, 1.15, 14.15, 1.3, -6.5, 12);
  KB.bar('plant2', V(14.15, 1.35, -6.5), V(13.82, 1.55, -6.5), 0.07);
  KB.bar('plant2', V(13.82, 1.5, -6.5), V(13.82, 1.95, -6.5), 0.06);
  floorPlant(KB, -13.9, 0.06, 9.6, 0.5, 0.85, 41);
  floorPlant(KB, 13.9, 0.06, 9.6, 0.5, 0.8, 43);

  /* ---- banquettes: cognac channel-tufted leather with cushions ---- */
  const banquette = (x, z, l, face) => {
    const c = Math.cos(face), s = Math.sin(face);
    const at = (lx, lz) => [x + lx * c + lz * s, z - lx * s + lz * c];
    const boxAt = (k, w, h, d, lx, y, lz, r) => {
      const [px, pz] = at(lx, lz), ax = Math.abs(s) > 0.5;
      if (r) KB.rbox(k, ax ? d : w, h, ax ? w : d, px, y, pz, r); else KB.box(k, ax ? d : w, h, ax ? w : d, px, y, pz);
    };
    boxAt('darkTimber', l, 0.14, 0.78, 0, 0.13, -0.05);                 /* plinth */
    boxAt('leather', l, 0.24, 0.72, 0, 0.36, 0, 0.06);                  /* seat */
    boxAt('leather', l, 0.85, 0.2, 0, 0.85, -0.34, 0.07);               /* back */
    const n = Math.max(2, Math.round(l / 0.55));
    for (let i = 0; i < n; i++) { const lx = -l / 2 + (i + 0.5) * (l / n);
      boxAt('leatherD', 0.045, 0.78, 0.05, lx, 0.85, -0.225);           /* channel seams */
      boxAt('leather', l / n - 0.05, 0.13, 0.6, lx, 0.5, 0.03, 0.05);   /* seat cushions */
      if (i % 2 === 0) boxAt('cushion', 0.42, 0.42, 0.13, lx, 0.82, -0.16, 0.06); /* scatter cushions */
      const [px, pz] = at(lx, 0.06); seats.push([px, 0.06, pz, face, 0.02, 'sofa']);
    }
    for (const sx of [-1, 1]) boxAt('leather', 0.18, 0.55, 0.78, sx * (l / 2 - 0.09), 0.62, -0.02, 0.06); /* arms */
  };
  banquette(13.85, 1.5, 7.5, -Math.PI / 2);                             /* east wall */
  banquette(-13.85, 2.5, 6.5, Math.PI / 2);                             /* west wall */
  banquette(-8.8, -6.9, 5.5, 0);                                        /* back-left, faces room */

  /* ---- set dining tables: dark timber, plates, glasses, brass lamp, chairs ---- */
  const setTable = (x, z, w, d, chairs) => {
    F.table(x, 0.06, z, w, d, 0.76);
    KB.box('darkTimber', w + 0.04, 0.035, d + 0.04, x, 0.835, z);
    const nx = Math.max(1, Math.round(w / 0.85)), nz = Math.max(1, Math.round(d / 0.85));
    for (let i = 0; i < nx; i++) for (const sz of [-1, 1]) {
      const px = x - w / 2 + (i + 0.5) * (w / nx), pz = z + sz * (d / 2 - 0.24);
      KB.cyl('porcelain', 0.14, 0.11, 0.025, px, 0.865, pz, 20);
      KB.box('cushion', 0.2, 0.015, 0.14, px, 0.885, pz);
      KB.cyl('glassClear', 0.035, 0.03, 0.1, px + 0.2, 0.9, pz - sz * 0.05, 12);
    }
    KB.cyl('brass', 0.055, 0.07, 0.03, x, 0.865, z, 14);
    KB.cyl('brass', 0.016, 0.016, 0.24, x, 0.99, z, 8);
    KB.cyl('warmGlow', 0.075, 0.09, 0.07, x, 1.14, z, 16);
    for (const [cx, cz, face] of chairs) F.seat(cx, 0.06, cz, face);
  };
  /* east banquette tables + chairs */
  for (const z of [-0.8, 1.8, 4.2]) setTable(12.55, z, 0.95, 1.7, [[11.75, z - 0.45, Math.PI / 2], [11.75, z + 0.45, Math.PI / 2]]);
  /* west banquette tables */
  for (const z of [0.6, 3.2]) setTable(-12.55, z, 0.95, 1.7, [[-11.75, z - 0.45, -Math.PI / 2], [-11.75, z + 0.45, -Math.PI / 2]]);
  /* centre dining (west of aisle) */
  setTable(-6.2, 4.6, 2.4, 1.1, [[-7, 3.75, 0], [-5.4, 3.75, 0], [-7, 5.45, Math.PI], [-5.4, 5.45, Math.PI]]);
  setTable(-6.2, 0.8, 2.4, 1.1, [[-7, -0.05, 0], [-5.4, -0.05, 0], [-7, 1.65, Math.PI], [-5.4, 1.65, Math.PI]]);
  setTable(6.8, 4.8, 2.6, 1.1, [[5.9, 3.95, 0], [7.7, 3.95, 0], [5.9, 5.65, Math.PI], [7.7, 5.65, Math.PI]]);
  setTable(6.8, 1.2, 2.6, 1.1, [[5.9, 0.35, 0], [7.7, 0.35, 0], [5.9, 2.05, Math.PI], [7.7, 2.05, Math.PI]]);
  /* round pedestal table (ref left) */
  KB.cyl('darkTimber', 1.05, 1.05, 0.06, -9.6, 0.8, 5.6, 36);
  KB.cyl('darkTimber', 0.16, 0.3, 0.72, -9.6, 0.42, 5.6, 20);
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 + 0.4;
    KB.cyl('porcelain', 0.14, 0.11, 0.025, -9.6 + Math.cos(a) * 0.68, 0.845, 5.6 + Math.sin(a) * 0.68, 18);
    KB.cyl('glassClear', 0.035, 0.03, 0.1, -9.6 + Math.cos(a) * 0.45, 0.88, 5.6 + Math.sin(a) * 0.45, 10);
    F.seat(-9.6 + Math.cos(a) * 1.45, 0.06, 5.6 + Math.sin(a) * 1.45, Math.atan2(-Math.cos(a), -Math.sin(a)));
  }
  KB.cyl('brass', 0.05, 0.065, 0.3, -9.6, 0.98, 5.6, 14); KB.cyl('warmGlow', 0.08, 0.095, 0.08, -9.6, 1.16, 5.6, 16);

  /* ---- bar (back right): timber-slat front, stone top, arched bottle shelves ---- */
  KB.rbox('darkTimber', 10.5, 1.08, 1.05, 8.2, 0.6, -9.35, 0.03);
  for (let x = 3.2; x <= 13.2; x += 0.34) KB.box(x % 0.68 < 0.34 ? 'timber' : 'darkTimber', 0.2, 0.92, 0.06, x, 0.58, -8.8);
  KB.box('stone', 11, 0.09, 1.35, 8.2, 1.18, -9.35);
  KB.box('warmGlow', 10.5, 0.06, 0.06, 8.2, 0.18, -8.78);
  KB.bar('brass', V(3.2, 0.3, -8.62), V(13.2, 0.3, -8.62), 0.032);
  for (let i = 0; i < 6; i++) F.stool(4.4 + i * 1.55, 0.06, -8.05, Math.PI);
  /* arched backlit shelf wall */
  archNiche(8.2, -10.52, 0, 9.6, 3.6);
  for (let sh = 0; sh < 3; sh++) {
    KB.box('plaster', 8.6 - sh * 0.9, 0.07, 0.34, 8.2, 1.62 + sh * 0.82, -10.32);
    KB.box('nicheGlow', 8.6 - sh * 0.9, 0.05, 0.05, 8.2, 1.56 + sh * 0.82, -10.14);
    const n = 20 - sh * 3;
    for (let i = 0; i < n; i++) {
      const x = 8.2 - (n - 1) * 0.21 + i * 0.42, h = 0.32 + ((i * 37 + sh * 13) % 10) / 48;
      KB.cyl(i % 4 === 0 ? 'plant2' : i % 3 ? 'warmGlow' : 'glassClear', 0.05, 0.06, h, x, 1.66 + sh * 0.82 + h / 2, -10.32, 10);
      KB.cyl('dark', 0.018, 0.028, 0.09, x, 1.7 + sh * 0.82 + h, -10.32, 8);
    }
  }
  for (let i = 0; i < 10; i++) KB.cyl('glassClear', 0.034, 0.027, 0.11, 4.2 + i * 0.75, 1.28, -9.05, 10);
  for (const x of [5.4, 8.2, 11]) { KB.cyl('steel', 0.055, 0.07, 0.24, x, 1.35, -9.55, 14); KB.cyl('steel', 0.035, 0.05, 0.1, x, 1.52, -9.55, 12); }
  KB.box('black', 0.55, 0.38, 0.05, 12.3, 1.45, -9.6);                  /* POS */
  KB.box('warmGlow', 0.47, 0.3, 0.02, 12.3, 1.45, -9.56);
  const barSign = plaque(env, 'BAR', 1.1, 0.45, { bg: '#0a0a0a', fg: '#ffb45e', glow: 0.85, weight: 700 });
  barSign.position.set(8.2, 4.05, -10.5); barSign.userData.ghost = true; G.add(barSign);

  /* ---- DJ / event end (back left): stage, booth, decks, speakers, screen ---- */
  KS.box('darkTimber', 7.6, 0.34, 2.9, -9.9, 0.17, -9.05);
  KS.box('warmGlow', 7.6, 0.06, 0.07, -9.9, 0.36, -7.62);
  KB.rbox('plaster', 3.6, 1.15, 0.85, -9.9, 0.92, -9.5, 0.04);
  KB.box('warmGlow', 3.6, 0.07, 0.06, -9.9, 0.55, -9.05);
  for (const dx of [-0.85, 0.85]) { KB.cyl('black', 0.34, 0.34, 0.08, -9.9 + dx, 1.54, -9.5, 26); KB.cyl('alu', 0.09, 0.09, 0.1, -9.9 + dx, 1.57, -9.5, 14); }
  KB.box('black', 0.85, 0.11, 0.6, -9.9, 1.55, -9.5);
  for (const sx of [-13.2, -6.6]) for (let i = 0; i < 2; i++) {
    KB.rbox('black', 0.95, 0.95, 0.8, sx, 0.85 + i * 0.98, -9.7, 0.04);
    KB.cyl('steel', 0.3, 0.3, 0.07, sx, 0.85 + i * 0.98, -9.28, 22);
  }
  const djScreen = screen(env, 5.6, 1.9, (c, W, H) => {
    const gr = c.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#17110b'); gr.addColorStop(1, '#2a1a0e');
    c.fillStyle = gr; c.fillRect(0, 0, W, H); c.strokeStyle = '#ffb45e'; c.lineWidth = 5; c.strokeRect(18, 18, W - 36, H - 36);
    c.textAlign = 'center'; c.fillStyle = '#ffffff'; c.font = '300 ' + Math.round(H * 0.34) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif';
    c.fillText('A N A', W / 2, H * 0.44); c.fillStyle = '#ffb45e'; c.fillRect(W * 0.36, H * 0.54, W * 0.28, 6);
    c.font = '600 ' + Math.round(H * 0.13) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif';
    c.fillText('THE LAST DANCE IN DOUBLE BAY', W / 2, H * 0.76);
  }, { px: 1536, glow: 0.95, chrome: false });
  djScreen.position.set(-9.9, 3.15, -10.52); djScreen.userData.ghost = true; G.add(djScreen);
  KB.box('black', 5.75, 2.05, 0.09, -9.9, 3.15, -10.58);

  /* ---- story screens (Sample D bright, ANA tone) ---- */
  const story = (title, sub, x, y, z, ry) => {
    const q = screen(env, 4.4, 2.2, (c, W, H) => {
      c.fillStyle = '#faf5ea'; c.fillRect(0, 0, W, H);
      c.textAlign = 'left'; c.fillStyle = '#e86a17'; c.beginPath(); c.arc(W * 0.07, H * 0.16, 9, 0, 7); c.fill();
      c.font = '700 ' + Math.round(H * 0.07) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif'; c.fillStyle = '#6f6252';
      c.fillText('ANA · 53 CROSS ST, DOUBLE BAY', W * 0.11, H * 0.19);
      c.fillStyle = '#191410'; c.font = '700 ' + Math.round(H * 0.19) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif';
      title.forEach((t, i) => c.fillText(t, W * 0.065, H * (0.44 + i * 0.21)));
      c.fillStyle = '#e86a17'; c.fillRect(W * 0.07, H * 0.83, W * 0.22, 7);
      c.font = '500 ' + Math.round(H * 0.075) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif'; c.fillStyle = '#6f6252';
      c.fillText(sub, W * 0.07, H * 0.93);
    }, { px: 1536, glow: 0.65, chrome: false });
    q.position.set(x, y, z); q.rotation.y = ry; q.userData.ghost = true; G.add(q);
    KB.box('black', Math.abs(Math.sin(ry)) > 0.5 ? 0.09 : 4.55, 2.35, Math.abs(Math.sin(ry)) > 0.5 ? 4.55 : 0.09, x, y, z);
  };
  story(['THE LAST', 'DANCE'], '16 months of sold-out Saturdays · until 3 Oct 2026', 14.5, 2.7, 1.5, -Math.PI / 2);
  story(['ZAYA’S OLD', 'HOME'], 'Where the Saturday story started', -14.5, 2.7, 2.5, Math.PI / 2);

  /* ---- rattan pendants (ref) + chandelier over bar + light pools ---- */
  const pendant = (x, z, r = 0.42, drop = 1.15) => {
    KB.cyl('steelC', 0.008, 0.008, drop, x, 4.48 - drop / 2, z, 6);
    const pts = [[0.16, 0.62], [r * 0.92, 0.55], [r, 0.28], [r * 0.97, 0.02], [r * 0.9, 0]].map(([a, b]) => new THREE.Vector2(a, b));
    const g = new THREE.LatheGeometry(pts, 26); g.translate(x, 4.48 - drop - 0.62, z); KB.add('rattan', g);
    KB.cyl('lamp', r * 0.72, r * 0.72, 0.015, x, 4.48 - drop - 0.6, z, 22);
    L.pool(x, 0.12, z, r * 7, r * 7);
  };
  for (const [x, z] of [[-6.2, 4.6], [-6.2, 0.8], [6.8, 4.8], [6.8, 1.2], [-9.6, 5.6], [0.8, 7.6]]) pendant(x, z);
  for (const x of [5.2, 8.2, 11.2]) pendant(x, -7.6, 0.36, 1.3);
  pendant(-9.9, -6.2, 0.5, 1.0);
  /* palm chandelier over bar right (ref) */
  KB.cyl('steelC', 0.01, 0.01, 0.8, 12.6, 4.1, -6.4, 6);
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2;
    KB.bar('brass', V(12.6, 3.72, -6.4), V(12.6 + Math.cos(a) * 0.85, 3.95, -6.4 + Math.sin(a) * 0.85), 0.022);
    KB.cyl('lamp', 0.05, 0.05, 0.05, 12.6 + Math.cos(a) * 0.85, 3.92, -6.4 + Math.sin(a) * 0.85, 10);
  }
  /* host desk inside door + exit sign */
  KB.rbox('stone', 1.5, 1.08, 0.6, 3.6, 0.6, 9.7, 0.03);
  KB.box('darkTimber', 1.65, 0.06, 0.72, 3.6, 1.17, 9.7);
  const exit = plaque(env, 'EXIT', 1.05, 0.42, { bg: '#0a0a0a', fg: '#22e07a', glow: 0.9, weight: 700 });
  exit.position.set(0, 3.85, 10.5); exit.rotation.y = Math.PI; exit.userData.ghost = true; G.add(exit);
  const anaIn = plaque(env, 'ANA', 2.2, 0.7, { bg: '#0a0a0a', fg: '#ffb45e', glow: 0.9, weight: 300 });
  anaIn.position.set(0.8, 3.6, 10.5); anaIn.rotation.y = Math.PI; anaIn.userData.ghost = true; G.add(anaIn);

  KS.done(G).forEach((m) => { m.castShadow = false; });
  KG.done(G).forEach((m) => { m.castShadow = false; m.userData.ghost = true; });
  settle(KB, G, /^(lamp|rug|rugL|shade|weave|rattan|nicheGlow|warmGlow|exitGlow)$/);
  seats.things = (seats.things || []).concat([
    ['bar', 8.2, 0, -7.4, 'the timber-slat bar with arched bottle shelves'],
    ['stage', -9.9, 0, -6.6, 'the DJ stage'],
    ['dining', -6.2, 0, 2.6, 'the dining tables'],
    ['banquette', 12.2, 0, 1.5, 'the leather banquettes'],
    ['sign', -9.9, 0, -7.2, 'the ANA last dance screen'],
    ['host', 3.6, 0, 8.8, 'the host desk']]).slice(0, 40);

  /* day: daylight pools through glass; night: warm event glow up */
  const dayMat = new THREE.MeshBasicMaterial({ color: 0xfff2d8, transparent: true, opacity: 0.15, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  own.push(dayMat);
  for (const x of [-9, -3, 3, 9]) { const pool = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 6), dayMat);
    pool.rotation.x = -Math.PI / 2; pool.rotation.z = 0.3; pool.position.set(x, 0.13, 7.6); pool.renderOrder = 2; pool.userData.ghost = true; G.add(pool); }
  return room(G, seats, own, L, { tick(dt) {
    const night = (window.MCW && MCW.day && MCW.day.night != null) ? MCW.day.night : 1;
    dayMat.opacity = 0.18 * (1 - night);
    M.warmGlow.emissiveIntensity = 0.55 + 0.6 * night;
    M.nicheGlow.emissiveIntensity = 0.45 + 0.5 * night;
  } });
}
