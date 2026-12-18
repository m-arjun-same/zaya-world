/* New Brighton Hotel, 71 The Corso, Manly — Step 4/7. Exterior from refs
   04-newbrighton-full-front / -angle + sample 04-newbrighton-building: white 1926
   heritage facade, central pediment with 1926 roundel, balcony level with rails
   and tables under a glass canopy, egyptian capitals, ground shopfronts with
   brick bases, dark NBH sign band, palms on the Corso, queue + door host.
   Working lift (js/lift.js) in its shaft back-right serving G/1/2/3 — Level 3
   is the old Shark Bar (Soho Manly). Interior in js/in/go-live.js. */
import * as THREE from 'three';
import { kit, plaque, letters, screen, planter, bench, bollard, V } from '../kit.js?v=17';
import { swingDoors } from '../inkit.js?v=17';
import { makeLift } from '../lift.js?v=17';

const doors = [];
export const inside = { yMax: 17, tick(dt, who, onFoot) { for (const d of doors) d.tick(dt, who, onFoot); } };
export const LEVELS = [0.12, 3.72, 7.32, 10.92];   /* ground / balcony / function / Shark Bar L3 */

export default async function ({ env, M: M0 }, G) {
  const white = M0.limestone.clone(); white.color.set(0xf3ecdd);
  const whiteD = M0.limestone.clone(); whiteD.color.set(0xe2d7c2);
  const brickB = M0.brick.clone(); brickB.color.set(0xb06a42);
  const warm = new THREE.MeshStandardMaterial({ color: 0x2a1c0d, emissive: 0xffb45e, emissiveIntensity: 1.0, roughness: 0.5 });
  const teal = new THREE.MeshStandardMaterial({ color: 0x062a2a, emissive: 0x14b8a6, emissiveIntensity: 0.85, roughness: 0.5 });
  const palmLeaf = new THREE.MeshStandardMaterial({ color: 0x2e6b34, roughness: 0.95, side: THREE.DoubleSide });
  const palmTrunk = new THREE.MeshStandardMaterial({ color: 0x8a7358, roughness: 1 });
  const M = Object.assign({}, M0, { nbWhite: white, nbWhiteD: whiteD, nbBrick: brickB, nbWarm: warm, nbTeal: teal, palmLeaf, palmTrunk });
  const K = kit(M);

  K.box('granite', 52, 0.24, 30, 0, 0.0, 0);
  K.box('paving', 50, 0.06, 4.4, 0, 0.13, 13.2);
  for (let x = -24; x <= 24; x += 4) K.box('nbWhiteD', 0.08, 0.02, 4.2, x, 0.17, 13.2);
  K.box('nbTeal', 3.4, 0.035, 4.6, 0, 0.165, 13.6);
  K.box('black', 2.9, 0.04, 4.2, 0, 0.18, 13.6);
  planter(K, -13.5, 0.12, 12.4, 6, 1.1, 0.65, 7, 'dark');
  planter(K, 13.5, 0.12, 12.4, 6, 1.1, 0.65, 9, 'dark');
  const palm = (x, z, h, lean) => {
    for (let i = 0; i < 6; i++) { const y = 0.12 + (h / 6) * (i + 0.5), px = x + lean * (i / 6) * (i / 6) * 1.6;
      K.cyl('palmTrunk', 0.17 - i * 0.012, 0.19 - i * 0.012, h / 6 + 0.06, px, y, z, 12); }
    const tx = x + lean * 1.6, ty = 0.12 + h;
    K.cyl('palmTrunk', 0.3, 0.2, 0.42, tx, ty, z, 12);
    for (let i = 0; i < 11; i++) { const a = i / 11 * Math.PI * 2, tilt = 1.55 + (i % 3) * 0.22;
      const g = new THREE.ConeGeometry(0.34, 3.6, 7); g.scale(1, 1, 0.16); g.translate(0, 1.8, 0);
      g.rotateZ(tilt); g.rotateY(a); g.translate(tx, ty + 0.18, z); K.add('palmLeaf', g); }
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + 0.4;
      const g = new THREE.ConeGeometry(0.26, 2.5, 7); g.scale(1, 1, 0.16); g.translate(0, 1.25, 0);
      g.rotateZ(0.85); g.rotateY(a); g.translate(tx, ty + 0.3, z); K.add('palmLeaf', g); }
  };
  palm(-18, 14.4, 10.5, 0.5); palm(-9, 14.6, 11.5, -0.4); palm(9, 14.6, 11, 0.45); palm(18, 14.4, 10.5, -0.5);
  bench(K, -15, 0.12, 15.2, 2.4, 0); bench(K, 15, 0.12, 15.2, 2.4, 0);
  bollard(K, -2.6, 0.12, 15.9); bollard(K, 2.6, 0.12, 15.9);

  for (const sx of [-22, 22]) K.box('nbWhite', 0.5, 14.6, 22.4, sx, 7.3, 0);
  K.box('nbWhite', 44.5, 14.6, 0.5, 0, 7.3, -11.1);
  K.box('nbWhiteD', 45, 0.5, 23, 0, 14.75, 0);
  K.box('dark', 43, 0.3, 21, 0, 15.1, -0.4);
  for (const sx of [-22.28, 22.28]) for (let z = -8; z <= 8; z += 4) for (const y of [1.9, 5.5, 9.1, 12.7]) {
    K.box('black', 0.14, 2.3, 1.9, sx, y, z); K.box('glassW', 0.08, 2.05, 1.65, sx + Math.sign(sx) * 0.05, y, z);
    K.box('nbWhiteD', 0.3, 0.16, 2.2, sx, y - 1.24, z);
  }
  for (let x = -18; x <= 18; x += 4.5) for (const y of [5.5, 9.1, 12.7]) {
    K.box('black', 1.9, 2.3, 0.14, x, y, -11.38); K.box('glassW', 1.65, 2.05, 0.08, x, y, -11.43);
  }

  const bays = [-20, -15, -10, -5, 0, 5, 10, 15, 20];
  for (const x of [-22.2, -17.5, -12.5, -7.5, -2.5, 2.5, 7.5, 12.5, 17.5, 22.2])
    K.box('nbWhite', 1.1, 3.6, 0.55, x, 1.8, 11.05);
  K.box('nbWhite', 44.5, 0.45, 0.55, 0, 3.5, 11.05);
  for (const x of bays) { if (x === 0) continue;
    K.box('nbBrick', 4.3, 0.95, 0.4, x, 0.6, 11.1);
    K.box('black', 4.3, 2.0, 0.24, x, 2.12, 11.02);
    K.box('glassW', 4.05, 1.8, 0.1, x, 2.12, 11.12);
    K.box('black', 4.05, 0.1, 0.14, x, 2.95, 11.14);
    for (const dx of [-1.35, 0, 1.35]) K.box('black', 0.09, 1.8, 0.14, x + dx, 2.12, 11.14);
    K.cyl('nbWarm', 0.09, 0.11, 0.16, x, 3.32, 11.45, 12);
  }
  const door = swingDoors(G, { x: 0, y: 0.12, z: 11.05, w: 3.4, h: 3.25, ry: 0, frame: M.black, glass: M.glassClear, pull: M.brass });
  doors.push(door);
  K.box('black', 4.0, 0.35, 0.3, 0, 3.45, 11.05);

  /* balcony level */
  K.box('nbWhiteD', 44.6, 0.32, 2.6, 0, 3.56, 12.2);
  K.box('black', 44.6, 0.62, 0.18, 0, 3.18, 13.52);
  K.box('nbWarm', 44.6, 0.05, 0.1, 0, 2.84, 13.5);
  const band = letters(env, 'NBH    NEW BRIGHTON HOTEL    NBH    NEW BRIGHTON HOTEL    NBH', 34, 0.5, new THREE.Color(1.5, 1.45, 1.35), 600);
  band.position.set(0, 3.18, 13.63); band.userData.ghost = true; G.add(band);
  K.rail(V(-22.1, LEVELS[1], 13.35), V(22.1, LEVELS[1], 13.35), 1.05, 'dark');
  K.rail(V(-22.1, LEVELS[1], 11.1), V(-22.1, LEVELS[1], 13.35), 1.05, 'dark');
  K.rail(V(22.1, LEVELS[1], 11.1), V(22.1, LEVELS[1], 13.35), 1.05, 'dark');
  for (const x of [-17.5, -12.5, -7.5, -2.5, 2.5, 7.5, 12.5, 17.5]) K.box('nbWhite', 1.0, 3.6, 0.55, x, 5.5, 11.05);
  K.box('nbWhite', 44.5, 0.5, 0.55, 0, 7.12, 11.05);
  for (const x of bays) {
    if (x !== 0) { K.box('black', 3.6, 2.9, 0.24, x, 5.3, 11.02); K.box('glassW', 3.35, 2.7, 0.1, x, 5.3, 11.12);
      K.box('black', 0.09, 2.7, 0.14, x, 5.3, 11.14); K.box('black', 3.35, 0.09, 0.14, x, 6.2, 11.14); }
    else { K.box('black', 0.14, 2.9, 0.3, -1.8, 5.3, 11.05); K.box('black', 0.14, 2.9, 0.3, 1.8, 5.3, 11.05);
      K.box('black', 3.75, 0.16, 0.3, 0, 6.8, 11.05); }
    K.cyl('nbWarm', 0.09, 0.11, 0.16, x, 6.92, 11.45, 12);
    if (x !== 0) {
      K.cyl('stone', 0.5, 0.5, 0.05, x, LEVELS[1] + 0.74, 12.35, 22);
      K.cyl('dark', 0.04, 0.04, 0.72, x, LEVELS[1] + 0.37, 12.35, 10);
      for (const dx of [-0.85, 0.85]) { K.rbox('timber', 0.46, 0.06, 0.44, x + dx, LEVELS[1] + 0.46, 12.35, 0.02);
        K.rbox('timber', 0.46, 0.55, 0.06, x + dx + Math.sign(dx) * 0.22, LEVELS[1] + 0.76, 12.35, 0.02); }
      K.cyl('nbWarm', 0.06, 0.075, 0.07, x, LEVELS[1] + 0.81, 12.35, 12);
    }
  }
  { const g = new THREE.BoxGeometry(44.4, 0.06, 2.7); g.rotateX(0.16); g.translate(0, 7.32, 12.25); K.add('glassClear', g); }
  for (let x = -22; x <= 22; x += 2.75) K.bar('dark', V(x, 7.52, 11.05), V(x, 7.1, 13.55), 0.07, 0.05);
  K.bar('dark', V(-22.2, 7.1, 13.55), V(22.2, 7.1, 13.55), 0.09, 0.06);

  /* Level 2 */
  for (const x of [-17.5, -12.5, -7.5, -2.5, 2.5, 7.5, 12.5, 17.5]) {
    K.box('nbWhite', 1.0, 3.6, 0.55, x, 9.1, 11.05);
    K.cyl('nbWhiteD', 0.52, 0.2, 0.62, x, 10.35, 11.35, 16);
    K.cyl('nbWhiteD', 0.16, 0.16, 0.5, x, 9.82, 11.35, 12);
  }
  K.box('nbWhite', 44.5, 0.55, 0.55, 0, 10.72, 11.05);
  K.box('nbWhite', 44.5, 0.4, 0.55, 0, 7.55, 11.05);
  for (const x of bays) {
    K.box('black', 2.6, 2.1, 0.24, x, 9.15, 11.02); K.box('glassW', 2.35, 1.9, 0.1, x, 9.15, 11.12);
    K.box('black', 0.09, 1.9, 0.14, x, 9.15, 11.14); K.box('nbWhiteD', 3.0, 0.18, 0.7, x, 8.0, 11.1);
  }

  /* Level 3 front + pediment */
  for (const x of [-17.5, -12.5, -7.5, -2.5, 2.5, 7.5, 12.5, 17.5]) K.box('nbWhite', 1.0, 3.6, 0.55, x, 12.7, 11.05);
  K.box('nbWhite', 44.5, 0.6, 0.6, 0, 14.55, 11.05);
  K.box('nbWhiteD', 44.9, 0.28, 0.85, 0, 14.95, 11.05);
  for (const x of bays) {
    K.box('black', 3.7, 2.95, 0.24, x, 12.62, 11.02);
    K.box('glassClear', 3.45, 2.75, 0.08, x, 12.62, 11.12);
    for (const dx of [-1.15, 0, 1.15]) K.box('black', 0.09, 2.75, 0.14, x + dx, 12.62, 11.14);
    K.box('black', 3.45, 0.09, 0.14, x, 12.62, 11.14);
    for (let i = 0; i < 5; i++) K.box('timber', 3.45, 0.09, 0.05, x, 13.85 - i * 0.17, 11.16);
    K.box('nbTeal', 3.45, 0.06, 0.08, x, 11.22, 11.14);
  }
  { const s = new THREE.Shape(); s.moveTo(-8.5, 0); s.lineTo(8.5, 0); s.lineTo(0, 1.95); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.65, bevelEnabled: false }); g.translate(0, 15.05, 10.72); K.add('nbWhite', g); }
  { const disc = new THREE.CylinderGeometry(0.78, 0.78, 0.18, 32); disc.rotateX(Math.PI / 2); disc.translate(0, 15.78, 11.42); K.add('black', disc); }
  const yr = letters(env, '1926', 1.25, 0.62, new THREE.Color(1.6, 1.35, 0.95), 600);
  yr.position.set(0, 15.78, 11.54); yr.userData.ghost = true; G.add(yr);
  for (const x of [-14, 14]) { K.box('nbWhite', 1.4, 1.1, 0.7, x, 15.35, 11.0); K.cyl('nbWarm', 0.1, 0.12, 0.18, x, 15.0, 11.45, 12); }

  /* lift shaft back-right + working lift G/1/2/3 */
  K.box('nbWhiteD', 2.7, 14.4, 0.35, 19.3, 7.2, -9.85);
  K.box('nbWhiteD', 0.35, 14.4, 2.5, 18.02, 7.2, -8.6);
  K.box('nbWhiteD', 0.35, 14.4, 2.5, 20.58, 7.2, -8.6);
  for (const y of LEVELS) {
    K.box('nbWhiteD', 0.75, 3.6, 0.3, 18.42, y + 1.8, -7.42);
    K.box('nbWhiteD', 0.75, 3.6, 0.3, 20.18, y + 1.8, -7.42);
    K.box('nbWhiteD', 1.1, 1.28, 0.3, 19.3, y + 2.96, -7.42);
  }
  K.box('nbWhiteD', 2.9, 0.35, 2.8, 19.3, 14.55, -8.6);
  const lift = makeLift(G, { name: 'go-live', x: 19.3, z: -8.6, ry: 0, w: 1.9, d: 1.9, dw: 1.1,
    floors: [{ y: LEVELS[0], label: 'G', name: 'Lobby' },
             { y: LEVELS[1], label: '1', name: 'Balcony Bar' },
             { y: LEVELS[2], label: '2', name: 'Function Level' },
             { y: LEVELS[3], label: '3', name: 'Level 3 · Shark Bar' }] });
  const liftSign = plaque(env, 'LIFT · LEVEL 3 SHARK BAR', 2.6, 0.5, { bg: '#062a2a', fg: '#5eead4', glow: 0.95, weight: 700 });
  liftSign.position.set(19.3, 2.85, -7.2); liftSign.userData.ghost = true; G.add(liftSign);

  /* queue + host + board */
  for (let i = 0; i < 4; i++) { const z = 12.4 + i * 2.2;
    for (const x of [-3.4, -5.9]) { K.cyl('brass', 0.17, 0.2, 0.05, x, 0.15, z, 16); K.cyl('brass', 0.04, 0.04, 0.95, x, 0.62, z, 12); K.cyl('brass', 0.06, 0.06, 0.08, x, 1.12, z, 12); }
    if (i < 3) for (const x of [-3.4, -5.9]) { K.bar('nbTeal', V(x, 1.06, z), V(x, 0.88, z + 1.1), 0.04); K.bar('nbTeal', V(x, 0.88, z + 1.1), V(x, 1.06, z + 2.2), 0.04); }
  }
  K.rbox('nbWhiteD', 0.72, 1.16, 0.52, 3.1, 0.7, 12.2, 0.03);
  K.box('black', 0.56, 0.06, 0.4, 3.1, 1.31, 12.2);
  const hostSign = plaque(env, 'HOST', 0.8, 0.32, { bg: '#062a2a', fg: '#5eead4', glow: 0.95, weight: 700 });
  hostSign.position.set(3.1, 1.62, 12.48); hostSign.userData.ghost = true; G.add(hostSign);
  const board = screen(env, 1.15, 1.5, (c, W, H) => {
    c.fillStyle = '#062a2a'; c.fillRect(0, 0, W, H); c.strokeStyle = '#14b8a6'; c.lineWidth = 6; c.strokeRect(14, 14, W - 28, H - 28);
    c.textAlign = 'center'; c.fillStyle = '#ffffff'; c.font = '300 ' + Math.round(H * 0.15) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif';
    c.fillText('SOHO', W / 2, H * 0.26); c.fillText('MANLY', W / 2, H * 0.42);
    c.fillStyle = '#14b8a6'; c.fillRect(W * 0.3, H * 0.5, W * 0.4, 5);
    c.font = '600 ' + Math.round(H * 0.07) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif'; c.fillStyle = '#d7f5ef';
    c.fillText('LEVEL 3 · SHARK BAR', W / 2, H * 0.66); c.fillText('71 THE CORSO, MANLY', W / 2, H * 0.77);
    c.fillStyle = '#5eead4'; c.fillText('PREMIUM DANCE EVENT', W / 2, H * 0.9);
  }, { px: 768, glow: 0.85, chrome: false });
  board.position.set(5.1, 1.05, 12.9); board.rotation.y = 0.28; board.userData.ghost = true; G.add(board);
  K.bar('black', V(4.75, 0.12, 13.05), V(4.95, 1.7, 12.92), 0.03); K.bar('black', V(5.45, 0.12, 12.75), V(5.25, 1.7, 12.88), 0.03);

  K.done(G);
  return { x: 0, y: 4.6, z: 9, seats: [], lift };
}
