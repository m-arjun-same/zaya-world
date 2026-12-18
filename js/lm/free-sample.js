/* Greenwood Hotel, 36 Blue St, North Sydney — Step 5/7 (Elite Events U18s).
   From refs 05-greenwood-full-front / -angle + sample 05-greenwood-building:
   sandstone heritage chapel hall, steep slate roofs + dormers, green copper
   spire, stone chimney, round gable windows, white picket fence, green
   umbrellas over courtyard tables, string lights. Courtyard event: raised
   stage + DJ screen west, dance floor centre, umbrella tables east,
   soft-drink/water bar kiosk (U18s — no alcohol promotion), queue + door
   host at the gate, North Sydney skyline backdrop. Single level + raised
   stage deck with steps; no lift (single-storey hall + courtyard in refs).
   Interior in js/in/free-sample.js. */
import * as THREE from 'three';
import { kit, plaque, letters, screen, tree, planter, bench, bollard, V } from '../kit.js?v=15';
import { swingDoors } from '../inkit.js?v=15';

const doors = [];
export const inside = { yMax: 16, tick(dt, who, onFoot) { for (const d of doors) d.tick(dt, who, onFoot); } };

export default async function ({ env, M: M0 }, G) {
  const sand = M0.brick.clone(); sand.color.set(0xd8b083);
  const sandD = M0.brick.clone(); sandD.color.set(0xb98f5e);
  const slate = M0.seam.clone(); slate.color.set(0x565d63);
  const std = (o) => new THREE.MeshStandardMaterial(o);
  const M = Object.assign({}, M0, {
    gwSand: sand, gwSandD: sandD, gwSlate: slate,
    gwCream: std({ color: 0xf2ead8, roughness: 0.85 }),
    gwCopper: std({ color: 0x5f9e7e, metalness: 0.35, roughness: 0.45 }),
    gwGreen: std({ color: 0x14532d, roughness: 0.6 }),
    gwUmb: std({ color: 0x7fae8e, roughness: 0.9, side: THREE.DoubleSide }),
    gwUmbW: std({ color: 0xeef2ea, roughness: 0.9, side: THREE.DoubleSide }),
    gwWarm: std({ color: 0x2a1c0d, emissive: 0xffb45e, emissiveIntensity: 1.05, roughness: 0.5 }),
    gwPink: std({ color: 0x2a0d1c, emissive: 0xec4899, emissiveIntensity: 0.95, roughness: 0.5 }),
    gwCyan: std({ color: 0x062a2a, emissive: 0x22d3ee, emissiveIntensity: 0.95, roughness: 0.5 }),
    gwTower: std({ color: 0x39424c, metalness: 0.6, roughness: 0.35, envMapIntensity: 1.1 }),
    gwTowerW: std({ color: 0x2a1c0d, emissive: 0xffc98a, emissiveIntensity: 0.75, roughness: 0.5 }),
    gwCactus: std({ color: 0x2f7d3a, roughness: 0.8 })
  });
  const K = kit(M), GY = 0.12;

  K.box('granite', 36, 0.24, 26, 0, 0, 0);
  K.box('paving', 36, 0.06, 2.6, 0, 0.13, 12.2);
  K.box('deck', 33.6, 0.08, 13.4, 0, 0.14, 4.7);
  for (let x = -16; x <= 16; x += 2) K.box('gwSandD', 0.06, 0.02, 13.2, x, 0.19, 4.7);
  K.box('black', 8.6, 0.05, 8.6, -4.6, 0.2, 4.4);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++)
    if ((i + j) % 2) K.box('gwCyan', 2.05, 0.02, 2.05, -7.8 + i * 2.15, 0.23, 1.2 + j * 2.15);
  K.box('gwPink', 3.2, 0.035, 3.4, 0, 0.19, 12.6);
  K.box('black', 2.8, 0.04, 3.0, 0, 0.2, 12.6);

  /* sandstone hall x -16..16, z -12.5..-2, eaves 4.3, ridge 9.6 */
  K.box('gwSand', 32.4, 4.3, 0.5, 0, 2.15, -12.5);
  for (const sx of [-16, 16]) K.box('gwSand', 0.5, 4.3, 10.5, sx, 2.15, -7.25);
  for (const sx of [-16, 16]) for (let z = -11; z <= -3.5; z += 2.5) {
    K.box('black', 0.14, 2.5, 1.3, sx + Math.sign(sx) * 0.26, 2.2, z);
    K.box('glassW', 0.08, 2.3, 1.1, sx + Math.sign(sx) * 0.3, 2.2, z);
  }
  for (let x = -14; x <= 14; x += 3.5) {
    K.box('black', 1.5, 2.7, 0.14, x, 2.3, -12.78);
    K.box('glassW', 1.3, 2.5, 0.08, x, 2.3, -12.82);
  }
  for (const x of [-15.2, -11.4, -7.6, -3.8, 3.8, 7.6, 11.4, 15.2])
    K.box('gwSand', 1.5, 4.3, 0.5, x, 2.15, -2);
  K.box('gwSand', 32.4, 0.85, 0.5, 0, 3.88, -2);
  K.box('gwSandD', 32.4, 0.55, 0.55, 0, 0.28, -2);
  for (const x of [-13.3, -9.5, -5.7, 5.7, 9.5, 13.3]) {
    K.box('black', 2.2, 2.9, 0.2, x, 2.05, -2.02);
    K.box('glassW', 1.95, 2.65, 0.1, x, 2.05, -1.95);
    K.box('black', 0.09, 2.65, 0.12, x, 2.05, -1.9);
    K.box('gwCream', 2.5, 0.18, 0.62, x, 3.6, -2);
    K.cyl('gwWarm', 0.08, 0.1, 0.15, x, 3.32, -1.6, 12);
  }
  doors.push(swingDoors(G, { x: 0, y: GY, z: -2, w: 3.4, h: 3.3, ry: 0, frame: M.black, glass: M.glassClear, pull: M.brass }));
  K.box('gwSandD', 4.4, 0.3, 0.7, 0, 3.62, -2);
  const gwSign = letters(env, 'GREENWOOD', 6.4, 0.85, new THREE.Color(1.45, 1.25, 0.9), 600);
  gwSign.position.set(0, 4.62, 1.8); gwSign.userData.ghost = true; G.add(gwSign);

  const slope = (cz, ang) => { const g = new THREE.BoxGeometry(33.4, 0.18, 8.1);
    g.rotateX(ang); g.translate(0, 6.95, cz); K.add('gwSlate', g); };
  slope(-4.42, 0.753); slope(-10.08, -0.753);
  K.box('gwSlate', 33.4, 0.22, 0.5, 0, 9.62, -7.25);
  for (const x of [-12.5, -8.5, -4.5, 4.5, 8.5, 12.5]) {
    K.box('gwCream', 1.15, 1.15, 0.9, x, 6.15, -3.55);
    K.box('black', 0.8, 0.85, 0.1, x, 6.1, -3.06);
    for (let i = 0; i < 3; i++) K.box('dark', 0.8, 0.07, 0.06, x, 5.88 + i * 0.24, -3.0);
    const g = new THREE.ConeGeometry(0.95, 0.75, 4); g.rotateY(Math.PI / 4); g.scale(1, 1, 0.8);
    g.translate(x, 7.05, -3.55); K.add('gwSlate', g);
  }
  for (const sx of [-16, 16]) {
    const s = new THREE.Shape(); s.moveTo(-5.4, 0); s.lineTo(5.4, 0); s.lineTo(0, 5.3); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.45, bevelEnabled: false });
    g.rotateY(Math.PI / 2); g.translate(sx + (sx > 0 ? 0.22 : -0.22), 4.3, -7.25); K.add('gwSand', g);
    const ring = new THREE.CylinderGeometry(0.95, 0.95, 0.16, 28); ring.rotateZ(Math.PI / 2);
    ring.translate(sx + Math.sign(sx) * 0.42, 6.6, -7.25); K.add('gwCream', ring);
    const disc = new THREE.CylinderGeometry(0.78, 0.78, 0.18, 28); disc.rotateZ(Math.PI / 2);
    disc.translate(sx + Math.sign(sx) * 0.44, 6.6, -7.25); K.add('glassW', disc);
    K.box('gwCream', 0.1, 1.5, 0.12, sx + Math.sign(sx) * 0.52, 6.6, -7.25);
    K.box('gwCream', 0.1, 0.12, 1.5, sx + Math.sign(sx) * 0.52, 6.6, -7.25);
    K.bar('gwCream', V(sx + Math.sign(sx) * 0.3, 4.35, -12.55), V(sx + Math.sign(sx) * 0.3, 9.55, -7.25), 0.16, 0.1);
    K.bar('gwCream', V(sx + Math.sign(sx) * 0.3, 4.35, -1.95), V(sx + Math.sign(sx) * 0.3, 9.55, -7.25), 0.16, 0.1);
  }
  for (const sgn of [-1, 1]) { const g = new THREE.BoxGeometry(3.9, 0.16, 4.6);
    g.rotateZ(sgn * 0.72); g.translate(sgn * 1.55, 5.75, -0.4); K.add('gwSlate', g); }
  { const s = new THREE.Shape(); s.moveTo(-3.1, 0); s.lineTo(3.1, 0); s.lineTo(0, 2.35); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.4, bevelEnabled: false });
    g.translate(0, 4.3, 1.35); K.add('gwSand', g); }
  K.box('gwSlate', 0.4, 0.2, 4.6, 0, 6.72, -0.4);
  for (const sx of [-2.9, 2.9]) K.cyl('gwCream', 0.09, 0.11, 4.2, sx, 2.2, 1.55, 12);
  K.cyl('gwSandD', 1.05, 1.25, 1.6, 5, 9.9, -7.25, 8);
  K.cyl('gwCopper', 0.85, 1.0, 2.2, 5, 11.7, -7.25, 8);
  { const g = new THREE.ConeGeometry(1.05, 3.6, 8); g.translate(5, 14.6, -7.25); K.add('gwCopper', g); }
  K.cyl('brass', 0.05, 0.05, 0.9, 5, 16.7, -7.25, 10);
  K.cyl('brass', 0.16, 0.16, 0.16, 5, 17.15, -7.25, 14);
  K.box('gwSandD', 1.3, 3.4, 1.3, -13, 10.2, -7.25);
  K.box('gwCream', 1.6, 0.3, 1.6, -13, 11.95, -7.25);
  K.cyl('gwSandD', 0.3, 0.36, 0.8, -13, 12.45, -7.25, 14);

  for (const [x, z, w, h] of [[-24, -19, 9, 26], [-13, -21, 8, 32], [-2, -20, 10, 23], [9, -21, 8, 30], [20, -19, 9, 25], [30, -21, 8, 20], [-33, -20, 8, 19]]) {
    K.box('gwTower', w, h, 7, x, h / 2, z);
    for (let y = 3; y < h - 1; y += 2.6) K.box('gwTowerW', w - 1.2, 0.5, 0.1, x, y, z + 3.55);
  }

  const pickets = (x0, z0, x1, z1) => {
    const len = Math.hypot(x1 - x0, z1 - z0), n = Math.floor(len / 0.24), ax = Math.abs(x1 - x0) > Math.abs(z1 - z0);
    for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t;
      K.box('gwCream', ax ? 0.13 : 0.05, 1.05, ax ? 0.05 : 0.13, x, 0.65, z);
      const tip = new THREE.ConeGeometry(0.09, 0.16, 4); tip.rotateY(Math.PI / 4);
      tip.translate(x, 1.25, z); K.add('gwCream', tip); }
    K.bar('gwCream', V(x0, 0.95, z0), V(x1, 0.95, z1), 0.07, 0.05);
    K.bar('gwCream', V(x0, 0.4, z0), V(x1, 0.4, z1), 0.07, 0.05);
  };
  pickets(-17, 11.5, -1.9, 11.5); pickets(1.9, 11.5, 17, 11.5);
  pickets(-17, -1.6, -17, 11.5); pickets(17, -1.6, 17, 11.5);
  for (const sx of [-1.9, 1.9, -17, 17]) { K.box('gwCream', 0.22, 1.5, 0.22, sx, 0.85, 11.5);
    K.cyl('gwCream', 0.14, 0.14, 0.14, sx, 1.66, 11.5, 14); }
  for (const sx of [-1.9, 1.9]) K.cyl('gwWarm', 0.09, 0.11, 0.16, sx, 1.85, 11.5, 12);
  const gateSign = plaque(env, 'GREENWOOD HOTEL', 4.6, 0.72, { bg: '#14532d', fg: '#ffffff', glow: 0.85, weight: 600 });
  gateSign.position.set(6.5, 1.55, 11.62); gateSign.userData.ghost = true; G.add(gateSign);
  const eliteSign = plaque(env, 'ELITE EVENTS U18s', 4.6, 0.72, { bg: '#1c0a14', fg: '#f9a8d4', glow: 0.95, weight: 700 });
  eliteSign.position.set(-6.5, 1.55, 11.62); eliteSign.userData.ghost = true; G.add(eliteSign);

  /* stage west */
  K.box('dark', 5.6, 0.9, 9.6, -13.6, 0.57, 4.4);
  K.box('deck', 5.8, 0.1, 9.8, -13.6, 1.05, 4.4);
  K.box('deck', 0.34, 0.22, 1.6, -10.6, 0.24, 8.6);
  K.box('deck', 0.34, 0.44, 1.6, -10.95, 0.35, 8.6);
  K.box('deck', 0.34, 0.66, 1.6, -11.3, 0.46, 8.6);
  K.rbox('black', 2.6, 1.12, 1.0, -14.2, 1.66, 4.4, 0.04);
  K.box('gwPink', 0.06, 0.09, 2.6, -13.52, 2.05, 4.4);
  K.box('gwCyan', 0.06, 0.06, 2.6, -13.52, 1.45, 4.4);
  K.box('dark', 0.7, 0.12, 1.9, -14.2, 2.28, 4.4);
  for (const dz of [-0.5, 0.5]) K.cyl('black', 0.3, 0.3, 0.05, -14.2, 2.36, 4.4 + dz, 24);
  for (const sz of [0.2, 8.6]) {
    K.box('black', 1.1, 2.6, 1.1, -15.9, 2.4, sz);
    for (const y of [1.7, 2.5, 3.25]) { const c = new THREE.CylinderGeometry(0.34, 0.2, 0.18, 20);
      c.rotateZ(Math.PI / 2); c.translate(-15.3, y, sz); K.add('dark', c); }
  }
  for (const sz of [-0.4, 9.2]) K.cyl('dark', 0.07, 0.07, 5.4, -16.2, 3.8, sz, 12);
  K.bar('dark', V(-16.2, 6.4, -0.4), V(-16.2, 6.4, 9.2), 0.09);
  for (let i = 0; i < 6; i++) K.cyl(i % 2 ? 'gwPink' : 'gwCyan', 0.13, 0.17, 0.3, -16.2, 6.15, 0.6 + i * 1.55, 14);
  K.box('black', 0.18, 3.7, 8.0, -16.5, 4.1, 4.4);
  const stageScreen = screen(env, 7.6, 3.4, (c, W, H) => {
    c.fillStyle = '#160818'; c.fillRect(0, 0, W, H);
    c.strokeStyle = '#ec4899'; c.lineWidth = 8; c.strokeRect(18, 18, W - 36, H - 36);
    c.textAlign = 'center'; c.fillStyle = '#ffffff';
    c.font = '700 ' + Math.round(H * 0.3) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif';
    c.fillText('ELITE EVENTS', W / 2, H * 0.44);
    c.fillStyle = '#f9a8d4'; c.fillText('U18s', W / 2, H * 0.76);
    c.fillStyle = '#22d3ee'; c.font = '600 ' + Math.round(H * 0.09) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif';
    c.fillText('GREENWOOD HOTEL · NORTH SYDNEY', W / 2, H * 0.92);
  }, { px: 1024, glow: 1.0, chrome: false });
  stageScreen.position.set(-16.35, 4.1, 4.4); stageScreen.rotation.y = Math.PI / 2;
  stageScreen.userData.ghost = true; G.add(stageScreen);

  const tableSet = (x, z, umb) => {
    K.cyl('steelW', 0.62, 0.62, 0.05, x, 0.92, z, 24);
    K.cyl('dark', 0.035, 0.035, 0.78, x, 0.55, z, 10);
    K.cyl('dark', 0.3, 0.34, 0.05, x, 0.2, z, 18);
    K.cyl('gwWarm', 0.055, 0.07, 0.07, x, 0.99, z, 12);
    for (const a of [0.4, 2.5, 4.4]) { const cx = x + Math.cos(a) * 0.95, cz = z + Math.sin(a) * 0.95;
      K.rbox('gwGreen', 0.46, 0.06, 0.44, cx, 0.62, cz, 0.02);
      K.rbox('gwGreen', 0.46, 0.55, 0.06, cx + Math.cos(a) * 0.22, 0.92, cz + Math.sin(a) * 0.22, 0.02);
      for (const dx of [-0.18, 0.18]) for (const dz of [-0.18, 0.18])
        K.cyl('dark', 0.02, 0.02, 0.45, cx + dx, 0.4, cz + dz, 8); }
    K.cyl('dark', 0.03, 0.03, 2.5, x, 1.65, z, 10);
    const g = new THREE.ConeGeometry(1.85, 0.55, 10, 1, true); g.translate(x, 2.85, z);
    K.add(umb === 2 ? 'gwUmbW' : 'gwUmb', g);
    K.cyl('dark', 0.03, 0.03, 0.3, x, 3.25, z, 8);
  };
  tableSet(3.6, 1.2, 1); tableSet(7.4, 1.2, 2); tableSet(11.2, 1.2, 1);
  tableSet(3.6, 5.2, 2); tableSet(7.4, 5.2, 1); tableSet(11.2, 5.2, 2);
  tableSet(5.4, 9.0, 1); tableSet(9.4, 9.0, 2); tableSet(13.4, 9.0, 1);
  tableSet(-4.6, 10.2, 2); tableSet(-9.6, 10.2, 1);

  /* soft-drink / water kiosk east */
  K.rbox('gwSand', 1.1, 1.08, 5.6, 15.2, 0.68, 3.2, 0.04);
  K.box('timber', 1.35, 0.08, 5.9, 15.2, 1.26, 3.2);
  K.box('gwGreen', 0.06, 0.1, 5.6, 14.62, 1.05, 3.2);
  K.box('gwSandD', 0.4, 3.4, 5.6, 16.55, 1.85, 3.2);
  for (const y of [1.9, 2.55]) { K.box('timber', 0.5, 0.06, 5.2, 16.25, y, 3.2);
    for (let i = 0; i < 12; i++) { const z = 0.85 + i * 0.43;
      K.cyl(['gwPink', 'gwCyan', 'gwWarm', 'gwCactus'][i % 4], 0.055, 0.065, 0.34, 16.25, y + 0.2, z, 10);
      K.cyl('steelW', 0.02, 0.035, 0.09, 16.25, y + 0.41, z, 8); } }
  for (let i = 0; i < 8; i++) K.cyl('glassClear', 0.035, 0.028, 0.12, 15.0, 1.36, 1.1 + i * 0.55, 10);
  const kioskSign = plaque(env, 'SOFT DRINKS · WATER', 3.6, 0.6, { bg: '#14532d', fg: '#ffffff', glow: 0.9, weight: 700 });
  kioskSign.position.set(16.3, 3.35, 3.2); kioskSign.rotation.y = -Math.PI / 2;
  kioskSign.userData.ghost = true; G.add(kioskSign);
  { const g = new THREE.BoxGeometry(2.6, 0.07, 6.2); g.rotateZ(0.14); g.translate(15.6, 3.85, 3.2); K.add('gwUmb', g); }
  for (const z of [0.6, 5.8]) K.cyl('dark', 0.05, 0.05, 3.7, 14.5, 2.0, z, 10);

  const polePts = [[-9.8, -0.8], [-0.5, -0.8], [8.5, -0.8], [-9.8, 10.6], [-0.5, 10.6], [8.5, 10.6], [15.8, 10.6], [-16, 10.6]];
  for (const [x, z] of polePts) { K.cyl('dark', 0.05, 0.06, 4.6, x, 2.45, z, 10);
    K.cyl('gwWarm', 0.09, 0.11, 0.16, x, 4.82, z, 12); }
  const string = (a, b) => { const A = V(a[0], 4.7, a[1]), B = V(b[0], 4.7, b[1]), n = 14;
    let prev = A;
    for (let i = 1; i <= n; i++) { const t = i / n, p = A.clone().lerp(B, t);
      p.y -= Math.sin(t * Math.PI) * 0.55; K.bar('black', prev, p, 0.018);
      if (i < n) K.cyl('gwWarm', 0.045, 0.055, 0.09, p.x, p.y - 0.09, p.z, 10); prev = p; } };
  string([-16, 10.6], [-0.5, -0.8]); string([-0.5, 10.6], [8.5, -0.8]);
  string([15.8, 10.6], [-0.5, -0.8]); string([-9.8, 10.6], [8.5, -0.8]);
  string([-9.8, -0.8], [-0.5, 10.6]); string([8.5, 10.6], [15.8, 10.6]);

  tree(K, -15.5, GY, -0.9, 7.5, 21); tree(K, 15.8, GY, -0.9, 7, 23);
  tree(K, -16.2, GY, 12.3, 6.5, 27); tree(K, 16.2, GY, 12.3, 6.5, 29);
  planter(K, -12.5, GY, 11.0, 5, 0.9, 0.7, 7, 'timber'); planter(K, 12.5, GY, 11.0, 5, 0.9, 0.7, 9, 'timber');
  K.box('timber', 1.5, 0.85, 1.5, 14.8, 0.6, 10.4);
  for (const [dx, dz, h] of [[0, 0, 2.6], [-0.4, 0.3, 1.9], [0.42, -0.25, 2.2], [0.3, 0.42, 1.5], [-0.35, -0.4, 1.7]])
    K.cyl('gwCactus', 0.13, 0.16, h, 14.8 + dx, 1.0 + h / 2, 10.4 + dz, 12);
  bench(K, -13, GY, 12.4, 2.4, 0); bench(K, 13, GY, 12.4, 2.4, 0);
  bollard(K, -2.6, GY, 13.4); bollard(K, 2.6, GY, 13.4);

  for (let i = 0; i < 4; i++) { const z = 12.6 + i * 2.0;
    for (const x of [-3.2, -5.6]) { K.cyl('brass', 0.17, 0.2, 0.05, x, 0.16, z, 16);
      K.cyl('brass', 0.04, 0.04, 0.95, x, 0.63, z, 12); K.cyl('brass', 0.06, 0.06, 0.08, x, 1.13, z, 12); }
    if (i < 3) for (const x of [-3.2, -5.6]) { K.bar('gwGreen', V(x, 1.07, z), V(x, 0.9, z + 1.0), 0.04);
      K.bar('gwGreen', V(x, 0.9, z + 1.0), V(x, 1.07, z + 2.0), 0.04); } }
  K.rbox('gwCream', 0.72, 1.16, 0.52, 3.0, 0.7, 12.3, 0.03);
  K.box('gwGreen', 0.8, 0.07, 0.6, 3.0, 1.31, 12.3);
  const hostSign = plaque(env, 'HOST', 0.8, 0.32, { bg: '#14532d', fg: '#ffffff', glow: 0.95, weight: 700 });
  hostSign.position.set(3.0, 1.62, 12.58); hostSign.userData.ghost = true; G.add(hostSign);
  const board = screen(env, 1.15, 1.5, (c, W, H) => {
    c.fillStyle = '#160818'; c.fillRect(0, 0, W, H);
    c.strokeStyle = '#ec4899'; c.lineWidth = 6; c.strokeRect(14, 14, W - 28, H - 28);
    c.textAlign = 'center'; c.fillStyle = '#ffffff';
    c.font = '700 ' + Math.round(H * 0.13) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif';
    c.fillText('ELITE', W / 2, H * 0.24); c.fillText('EVENTS', W / 2, H * 0.39);
    c.fillStyle = '#f9a8d4'; c.fillText('U18s', W / 2, H * 0.56);
    c.fillStyle = '#22d3ee'; c.fillRect(W * 0.3, H * 0.63, W * 0.4, 5);
    c.font = '600 ' + Math.round(H * 0.062) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif';
    c.fillStyle = '#f5d0e8'; c.fillText('GREENWOOD HOTEL', W / 2, H * 0.76);
    c.fillText('36 BLUE ST, NORTH SYDNEY', W / 2, H * 0.86);
  }, { px: 768, glow: 0.9, chrome: false });
  board.position.set(5.0, 1.05, 12.8); board.rotation.y = 0.28; board.userData.ghost = true; G.add(board);
  K.bar('black', V(4.65, 0.12, 12.95), V(4.85, 1.7, 12.82), 0.03);
  K.bar('black', V(5.35, 0.12, 12.65), V(5.15, 1.7, 12.78), 0.03);

  K.done(G);
  return { x: 0, y: 4.6, z: 8, seats: [] };
}
