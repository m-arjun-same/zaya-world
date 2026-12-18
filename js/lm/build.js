/* Arcade Bar & Club, 16 O'Connell St — Step 3/7. Exterior from refs 03-arcade-full-front /
   03-arcade-angle + sample 03-arcade-building: brown heritage stone front, giant central arch
   with deco diamond-lattice glazing, stone columns, ARCADE on the glass, red-lit queue and
   door host. The working lift (js/lift.js) stands in its shaft back-right, serving ground /
   mezzanine / upper club; interior in js/in/build.js. */
import * as THREE from 'three';
import { kit, plaque, letters, screen, tree, planter, bench, bollard, V } from '../kit.js?v=16';
import { swingDoors } from '../inkit.js?v=16';
import { makeLift } from '../lift.js?v=16';

const doors = [];
export const inside = { yMax: 13, tick(dt, who, onFoot) { for (const d of doors) d.tick(dt, who, onFoot); } };
export const LEVELS = [0.12, 3.72, 7.32];   /* ground / mezzanine / upper club floor tops */

export default async function ({ env, M: M0 }, G) {
  const stone = M0.limestone.clone(); stone.color.set(0x9a7a5c);
  const stoneD = M0.basalt.clone(); stoneD.color.set(0x74563e);
  const stoneL = M0.limestone.clone(); stoneL.color.set(0xb08d68);
  const red = new THREE.MeshStandardMaterial({ color: 0x2a0505, emissive: 0xe01e28, emissiveIntensity: 1.15, roughness: 0.5 });
  const redSoft = new THREE.MeshStandardMaterial({ color: 0x2a0a0a, emissive: 0xc22430, emissiveIntensity: 0.55, roughness: 0.6 });
  const warm = new THREE.MeshStandardMaterial({ color: 0x2a1c0d, emissive: 0xffb45e, emissiveIntensity: 0.95, roughness: 0.5 });
  const M = Object.assign({}, M0, { arcStone: stone, arcStoneD: stoneD, arcStoneL: stoneL, arcRed: red, arcRedS: redSoft, arcWarm: warm });
  const K = kit(M);

  K.box('granite', 36, 0.24, 26, 0, 0.0, 0);
  K.box('paving', 34, 0.06, 3.6, 0, 0.13, 12.4);
  for (let x = -16; x <= 16; x += 4) K.box('arcStoneD', 0.08, 0.02, 3.4, x, 0.17, 12.4);
  K.box('arcRedS', 3.2, 0.035, 5.2, 0, 0.175, 13.4);                      /* red carpet */
  K.box('black', 2.7, 0.04, 4.8, 0, 0.18, 13.4);
  planter(K, -10.5, 0.12, 12.6, 7, 1.1, 0.65, 7, 'dark');
  planter(K, 10.5, 0.12, 12.6, 7, 1.1, 0.65, 9, 'dark');
  planter(K, -16.2, 0.12, 6, 1.2, 9, 0.7, 11, 'dark'); planter(K, 16.2, 0.12, 6, 1.2, 9, 0.7, 13, 'dark');

  /* shell: side + rear stone walls, roof, parapet */
  for (const sx of [-15, 15]) K.box('arcStone', 0.5, 11.4, 22.4, sx, 5.7, 0);
  K.box('arcStone', 30.5, 11.4, 0.5, 0, 5.7, -11.1);
  K.box('arcStoneD', 31, 0.55, 23, 0, 11.55, 0);
  K.box('dark', 29, 0.3, 21, 0, 11.95, -0.4);
  K.box('arcStoneD', 30.6, 0.35, 0.4, 0, 10.95, 11.15);
  for (const sx of [-15.28, 15.28]) for (let z = -8; z <= 8; z += 4) for (const y of [2.6, 6.2, 9.4]) {
    K.box('black', 0.14, 2.2, 1.9, sx, y, z); K.box('glassW', 0.08, 1.95, 1.65, sx + Math.sign(sx) * 0.05, y, z);
    K.box('arcStoneD', 0.3, 0.16, 2.2, sx, y - 1.18, z);
  }
  for (let x = -12; x <= 12; x += 4) for (const y of [6.2, 9.4]) {
    K.box('black', 1.9, 2.2, 0.14, x, y, -11.38); K.box('glassW', 1.65, 1.95, 0.08, x, y, -11.43);
  }

  /* front facade (z=11): stone piers, giant arch, deco lattice glass */
  K.box('arcStone', 30.5, 1.1, 0.55, 0, 10.9, 11.05);
  for (const x of [-13.6, -8.2, 8.2, 13.6]) K.box('arcStone', 3.4, 10.4, 0.55, x, 5.2, 11.05);
  K.box('arcStone', 7.2, 3.1, 0.55, -11, 9.0, 11.05); K.box('arcStone', 7.2, 3.1, 0.55, 11, 9.0, 11.05);
  K.box('arcStone', 10.4, 1.5, 0.55, 0, 10.05, 11.05);
  const archShape = (r0, r1) => { const s = new THREE.Shape();
    s.absarc(0, 0, r1, 0, Math.PI, false); s.absarc(0, 0, r0, Math.PI, 0, true); s.closePath(); return s; };
  const ring = new THREE.ExtrudeGeometry(archShape(4.55, 5.35), { depth: 0.7, bevelEnabled: false, curveSegments: 36 });
  ring.translate(0, 5.55, 10.75); K.add('arcStoneL', ring);
  const ring2 = new THREE.ExtrudeGeometry(archShape(4.32, 4.55), { depth: 0.78, bevelEnabled: false, curveSegments: 36 });
  ring2.translate(0, 5.55, 10.72); K.add('arcRedS', ring2);               /* red-lit arch reveal */
  for (const sx of [-4.95, 4.95]) K.box('arcStone', 0.8, 5.6, 0.55, sx, 2.8, 11.05);
  K.box('glassW', 8.7, 6.3, 0.1, 0, 6.75, 10.95);
  for (let i = -4; i <= 4; i++) {
    K.bar('black', V(i * 1.1 - 2.6, 3.65, 11.06), V(i * 1.1 + 2.6, 9.85, 11.06), 0.045);
    K.bar('black', V(i * 1.1 + 2.6, 3.65, 11.06), V(i * 1.1 - 2.6, 9.85, 11.06), 0.045);
  }
  K.box('arcRed', 8.8, 0.09, 0.12, 0, 3.58, 11.08);
  K.box('arcStoneD', 9.6, 0.35, 0.8, 0, 3.42, 11.1);
  for (const sx of [-11, 11]) for (const y of [2.5, 6.1]) {
    K.box('arcRedS', 4.5, 3.1, 0.2, sx, y, 10.98);
    K.box('glassW', 4.2, 2.85, 0.12, sx, y, 11.04);
    for (let i = -2; i <= 2; i++) {
      K.bar('black', V(sx + i * 0.95 - 1.2, y - 1.4, 11.13), V(sx + i * 0.95 + 1.2, y + 1.4, 11.13), 0.04);
      K.bar('black', V(sx + i * 0.95 + 1.2, y - 1.4, 11.13), V(sx + i * 0.95 - 1.2, y + 1.4, 11.13), 0.04);
    }
    K.box('arcStoneD', 4.8, 0.22, 0.7, sx, y - 1.62, 11.1);
  }
  for (const x of [-6.6, 6.6, -13.6, 13.6]) {
    K.cyl('arcStoneL', 0.42, 0.48, 9.6, x, 5.15, 11.55, 20);
    K.box('arcStoneD', 1.15, 0.5, 1.15, x, 0.35, 11.55);
    K.box('arcStoneD', 1.1, 0.42, 1.1, x, 10.1, 11.55);
    K.cyl('arcRedS', 0.5, 0.5, 0.1, x, 1.05, 11.55, 20);
  }
  for (const sx of [-3.55, 3.55]) {
    K.box('black', 3.3, 3.3, 0.24, sx, 1.75, 11.02);
    K.box('glassClear', 3.0, 3.0, 0.08, sx, 1.75, 11.1);
    K.box('black', 3.05, 0.12, 0.14, sx, 2.9, 11.12);
  }
  const door = swingDoors(G, { x: 0, y: 0.12, z: 11.05, w: 3.2, h: 3.3, ry: 0, frame: M.black, glass: M.glassClear, pull: M.brass });
  doors.push(door);
  K.box('black', 3.8, 0.5, 0.3, 0, 3.55, 11.05);
  const sign = letters(env, 'A R C A D E', 6.4, 1.05, new THREE.Color(1.7, 1.55, 1.4), 300);
  sign.position.set(0, 3.02, 11.32); sign.userData.ghost = true; G.add(sign);
  const sub = plaque(env, 'BAR & CLUB · 16 O’CONNELL ST', 4.6, 0.52, { bg: '#12060a', fg: '#ff5a5a', glow: 0.95, weight: 600 });
  sub.position.set(0, 3.55, 11.26); sub.userData.ghost = true; G.add(sub);
  const frieze = letters(env, 'ARCADE BAR & CLUB', 9, 0.72, new THREE.Color(1.35, 1.15, 0.95), 400);
  frieze.position.set(0, 10.9, 11.42); frieze.userData.ghost = true; G.add(frieze);

  /* lift shaft (back-right) + the working lift, 3 levels */
  K.box('arcStoneD', 2.5, 10.7, 0.35, 12.9, 5.35, -10.55);
  K.box('arcStoneD', 0.35, 10.7, 2.3, 11.72, 5.35, -9.4);
  K.box('arcStoneD', 0.35, 10.7, 2.3, 14.08, 5.35, -9.4);
  for (const y of LEVELS) {
    K.box('arcStoneD', 0.62, 3.6, 0.3, 11.99, y + 1.8, -8.28);
    K.box('arcStoneD', 0.62, 3.6, 0.3, 13.81, y + 1.8, -8.28);
    K.box('arcStoneD', 1.24, 1.28, 0.3, 12.9, y + 2.96, -8.28);
  }
  K.box('arcStoneD', 2.7, 0.35, 2.6, 12.9, 10.85, -9.4);
  const lift = makeLift(G, { name: 'build', x: 12.9, z: -9.35, ry: 0, w: 1.9, d: 1.9, dw: 1.1,
    floors: [{ y: LEVELS[0], label: 'G', name: 'Ground · bar & dance floor' },
             { y: LEVELS[1], label: 'M', name: 'Mezzanine' },
             { y: LEVELS[2], label: '1', name: 'Upper club' }] });
  const liftSign = plaque(env, 'LIFT', 0.95, 0.4, { bg: '#12060a', fg: '#ff5a5a', glow: 0.95, weight: 700 });
  liftSign.position.set(12.9, 2.85, -8.08); liftSign.userData.ghost = true; G.add(liftSign);

  /* red queue: stanchions + red ropes left of door, host podium, board */
  for (let i = 0; i < 4; i++) { const z = 12.2 + i * 2.3;
    for (const x of [-3.2, -5.7]) { K.cyl('brass', 0.17, 0.2, 0.05, x, 0.15, z, 16); K.cyl('brass', 0.04, 0.04, 0.95, x, 0.62, z, 12); K.cyl('brass', 0.06, 0.06, 0.08, x, 1.12, z, 12); }
    if (i < 3) for (const x of [-3.2, -5.7]) { K.bar('arcRedS', V(x, 1.06, z), V(x, 0.88, z + 1.15), 0.04); K.bar('arcRedS', V(x, 0.88, z + 1.15), V(x, 1.06, z + 2.3), 0.04); }
  }
  K.box('arcRed', 2.6, 0.05, 0.08, -4.45, 0.2, 11.7);
  K.rbox('arcStoneL', 0.72, 1.16, 0.52, 2.9, 0.7, 11.9, 0.03);
  K.box('black', 0.56, 0.06, 0.4, 2.9, 1.31, 11.9);
  const hostSign = plaque(env, 'HOST', 0.8, 0.32, { bg: '#12060a', fg: '#ff5a5a', glow: 0.95, weight: 700 });
  hostSign.position.set(2.9, 1.62, 12.18); hostSign.userData.ghost = true; G.add(hostSign);
  const board = screen(env, 1.15, 1.5, (c, W, H) => {
    c.fillStyle = '#160a0c'; c.fillRect(0, 0, W, H); c.strokeStyle = '#c22430'; c.lineWidth = 6; c.strokeRect(14, 14, W - 28, H - 28);
    c.textAlign = 'center'; c.fillStyle = '#ffffff'; c.font = '300 ' + Math.round(H * 0.16) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif';
    c.fillText('ARCADE', W / 2, H * 0.28); c.fillStyle = '#ff5a5a'; c.fillRect(W * 0.3, H * 0.35, W * 0.4, 5);
    c.font = '600 ' + Math.round(H * 0.072) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif'; c.fillStyle = '#f0e2d4';
    c.fillText('BAR & CLUB', W / 2, H * 0.52); c.fillText('16 O’CONNELL ST', W / 2, H * 0.63);
    c.fillStyle = '#ff5a5a'; c.fillText('CLUB SANTANNA', W / 2, H * 0.8);
  }, { px: 768, glow: 0.8, chrome: false });
  board.position.set(4.7, 1.05, 12.6); board.rotation.y = 0.28; board.userData.ghost = true; G.add(board);
  K.bar('black', V(4.35, 0.12, 12.75), V(4.55, 1.7, 12.62), 0.03); K.bar('black', V(5.05, 0.12, 12.45), V(4.85, 1.7, 12.58), 0.03);

  tree(K, -17.5, 0.12, 11, 8.5, 13); tree(K, 17.5, 0.12, 11, 9, 17);
  bench(K, 12.5, 0.12, 14.6, 2.4, 0); bollard(K, -2.4, 0.12, 15.8); bollard(K, 2.4, 0.12, 15.8);
  K.done(G);
  return { x: 0, y: 4.6, z: 9, seats: [], lift };
}
