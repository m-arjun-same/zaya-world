/* Le Montage, 38 Frazer St, Lilyfield — Step 6/7. Exterior from refs
   06-lemontage-full-front / -angle + sample 06-lemontage-building: long dark
   charcoal glass venue front, lit LE MONTAGE roof sign, stone monument sign
   (NAVARRA VENUES), clipped hedges, palms and topiary, glass entry canopy
   (porte-cochere), patterned screen panel by the door, queue + door host.
   Working lift (js/lift.js) in its shaft back-right, ground / mezzanine;
   ballroom interior in js/in/quote.js. */
import * as THREE from 'three';
import { kit, plaque, letters, screen, tree, planter, bench, bollard, V } from '../kit.js?v=16';
import { swingDoors } from '../inkit.js?v=16';
import { makeLift } from '../lift.js?v=16';

const doors = [];
export const inside = { yMax: 11, tick(dt, who, onFoot) { for (const d of doors) d.tick(dt, who, onFoot); } };
export const LEVELS = [0.12, 3.72];   /* ground ballroom / mezzanine gallery floor tops */

export default async function ({ env, M: M0 }, G) {
  const std = (o) => new THREE.MeshStandardMaterial(o);
  const char = M0.dark.clone(); char.color.set(0x2e3238);
  const charD = M0.dark.clone(); charD.color.set(0x1d2025);
  const signStone = M0.granite.clone(); signStone.color.set(0x8d8a84);
  const M = Object.assign({}, M0, {
    lmChar: char, lmCharD: charD, lmStone: signStone,
    lmWarm: std({ color: 0x2a1c0d, emissive: 0xffb45e, emissiveIntensity: 1.05, roughness: 0.5 }),
    lmWarmS: std({ color: 0x2a1c0d, emissive: 0xffc98a, emissiveIntensity: 0.55, roughness: 0.6 }),
    lmHedge: std({ color: 0x2c4a26, roughness: 0.95 }),
    lmTopiary: std({ color: 0x33582c, roughness: 0.9 }),
    lmPalm: std({ color: 0x3d6b34, roughness: 0.9, side: THREE.DoubleSide }),
    lmTrunk: std({ color: 0x7a6a58, roughness: 0.95 }),
    lmCream: std({ color: 0xf2ead8, roughness: 0.85, side: THREE.DoubleSide }),
    lmRope: std({ color: 0x1c1c20, roughness: 0.8 })
  });
  const K = kit(M), GY = 0.12;

  K.box('granite', 44, 0.24, 30, 0, 0.0, 0);
  K.box('paving', 42, 0.06, 6.2, 0, 0.13, 12.1);
  for (let x = -20; x <= 20; x += 4) K.box('lmCharD', 0.08, 0.02, 6.0, x, 0.17, 12.1);
  K.box('lmRope', 3.0, 0.035, 5.6, 0, 0.175, 11.9);
  K.box('lmWarmS', 3.2, 0.03, 0.1, 0, 0.17, 14.55);

  for (const sx of [-19, 19]) K.box('lmChar', 0.5, 8.0, 21.5, sx, 4.0, -1.5);
  K.box('lmChar', 38.5, 8.0, 0.5, 0, 4.0, -12.1);
  K.box('lmCharD', 39, 0.5, 22.4, 0, 8.2, -1.5);
  K.box('dark', 37, 0.28, 20.4, 0, 8.55, -1.7);
  for (const sx of [-19.28, 19.28]) for (let z = -9; z <= 6; z += 3.75) for (const y of [2.0, 5.7]) {
    K.box('black', 0.14, 3.0, 3.3, sx, y, z); K.box('glassW', 0.08, 2.8, 3.1, sx + Math.sign(sx) * 0.05, y, z);
  }
  for (let x = -16.5; x <= 16.5; x += 4.7) for (const y of [2.0, 5.7]) {
    K.box('black', 4.2, 3.0, 0.14, x, y, -12.38); K.box('glassW', 4.0, 2.8, 0.08, x, y, -12.43);
  }

  /* front facade (z=9): charcoal piers, two glass levels */
  K.box('lmChar', 38.5, 0.85, 0.55, 0, 7.6, 9.05);
  K.box('lmChar', 38.5, 0.55, 0.55, 0, 3.95, 9.05);
  K.box('lmWarmS', 38.5, 0.07, 0.12, 0, 3.62, 9.36);
  for (const x of [-18.6, -12.4, -6.2, 6.2, 12.4, 18.6]) K.box('lmChar', 0.85, 8.0, 0.6, x, 4.0, 9.05);
  K.box('lmChar', 12.4, 3.3, 0.55, 0, 5.85, 9.05);
  for (const sx of [-3.4, 3.4]) { K.box('black', 4.6, 1.9, 0.16, sx, 5.85, 9.36); K.box('glassW', 4.35, 1.7, 0.1, sx, 5.85, 9.42); }
  K.box('black', 0.7, 0.7, 0.16, 0, 5.85, 9.36); K.box('glassW', 0.5, 0.5, 0.1, 0, 5.85, 9.42);
  for (const sx of [-15.5, -9.3, 9.3, 15.5]) for (const y of [1.95, 5.85]) {
    K.box('black', 5.4, 3.15, 0.16, sx, y, 9.02);
    K.box(y < 4 ? 'glassW' : 'glassDark', 5.15, 2.95, 0.1, sx, y, 9.1);
    for (const dx of [-1.72, 0, 1.72]) K.box('lmCharD', 0.09, 2.95, 0.12, sx + dx, y, 9.16);
    K.box('lmCharD', 5.15, 0.09, 0.12, sx, y + 0.5, 9.16);
  }
  K.box('lmCharD', 7.6, 3.7, 0.4, 0, 1.85, 8.95);
  for (const sx of [-2.75, 2.75]) { K.box('black', 1.9, 3.2, 0.18, sx, 1.72, 9.12); K.box('glassClear', 1.7, 3.0, 0.08, sx, 1.72, 9.2); }
  const door = swingDoors(G, { x: 0, y: GY, z: 9.05, w: 3.4, h: 3.2, ry: 0, frame: M.black, glass: M.glassClear, pull: M.brass });
  doors.push(door);
  K.box('lmWarm', 7.6, 0.08, 0.12, 0, 3.78, 9.2);
  const doorSign = letters(env, 'LE MONTAGE', 4.6, 0.55, new THREE.Color(1.6, 1.3, 0.95), 400);
  doorSign.position.set(0, 3.35, 9.32); doorSign.userData.ghost = true; G.add(doorSign);

  K.box('lmCharD', 13.5, 1.7, 0.35, 0, 9.25, 8.6);
  K.box('lmCharD', 0.3, 1.0, 0.3, -5.5, 8.6, 8.6); K.box('lmCharD', 0.3, 1.0, 0.3, 5.5, 8.6, 8.6);
  const roof = letters(env, 'LE MONTAGE', 12.6, 1.35, new THREE.Color(1.9, 1.6, 1.25), 500);
  roof.position.set(0, 9.25, 8.82); roof.userData.ghost = true; G.add(roof);

  /* glass entry canopy (porte-cochere) */
  K.box('glassDark', 16.4, 0.09, 4.6, 0, 4.35, 11.3);
  for (const x of [-8, -4, 0, 4, 8]) K.box('lmCharD', 0.16, 0.2, 4.6, x, 4.28, 11.3);
  K.box('lmCharD', 16.4, 0.22, 0.18, 0, 4.28, 13.55);
  K.box('lmWarm', 16.4, 0.06, 0.08, 0, 4.12, 13.55);
  for (const x of [-7.9, 7.9]) { K.cyl('lmCharD', 0.09, 0.11, 4.2, x, 2.22, 13.4, 14); K.cyl('brass', 0.16, 0.19, 0.08, x, 0.16, 13.4, 14); }

  /* patterned screen panel right of the door (ref) */
  K.box('lmCharD', 2.6, 3.5, 0.14, 5.3, 1.87, 9.28);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 8; j++)
    K.bar('brass', V(4.25 + i * 0.42, 0.35 + j * 0.42, 9.38), V(4.46 + i * 0.42, 0.56 + j * 0.42, 9.38), 0.022);
  const panel = plaque(env, 'LE MONTAGE · NAVARRA VENUES', 2.3, 0.72, { bg: '#23262b', fg: '#f2ead8', glow: 0.7, weight: 600, size: 0.34 });
  panel.position.set(5.3, 2.15, 9.44); panel.userData.ghost = true; G.add(panel);

  /* stone monument sign + fountain strips, hedges either side */
  K.rbox('lmStone', 10.5, 1.55, 0.7, 0, 0.95, 13.9, 0.03);
  K.box('lmStone', 12.5, 0.42, 1.7, 0, 0.21, 13.9);
  for (const sx of [-6.9, 6.9]) { K.box('lmStone', 1.6, 0.42, 1.7, sx, 0.21, 13.9); K.box('water', 1.3, 0.06, 1.4, sx, 0.45, 13.9);
    K.cyl('lmWarmS', 0.09, 0.16, 0.3, sx, 0.62, 13.9, 12); }
  const mon = letters(env, 'LE MONTAGE', 8.6, 0.85, new THREE.Color(1.9, 1.45, 0.9), 500);
  mon.position.set(0, 1.18, 14.28); mon.userData.ghost = true; G.add(mon);
  const monSub = letters(env, 'NAVARRA VENUES', 5.4, 0.42, new THREE.Color(1.7, 1.3, 0.85), 600);
  monSub.position.set(0, 0.55, 14.28); monSub.userData.ghost = true; G.add(monSub);
  for (const sx of [-3.2, 3.2]) { K.rbox('lmStone', 0.55, 0.85, 0.55, sx, 0.55, 14.95, 0.03); K.box('lmWarm', 0.4, 0.09, 0.4, sx, 1.0, 14.95); }
  K.box('paving', 5.6, 0.14, 0.9, 0, 0.07, 14.95);
  const hedge = (x, z, w, d) => { K.rbox('lmHedge', w, 0.72, d, x, 0.48, z, 0.16); K.box('lmCharD', w, 0.16, d + 0.12, x, 0.08, z); };
  hedge(-12.5, 14.7, 15, 1.0); hedge(12.5, 14.7, 15, 1.0);
  hedge(-18.5, 11.5, 1.0, 5.5); hedge(18.5, 11.5, 1.0, 5.5);
  hedge(-11, 10.1, 6, 0.9); hedge(14.5, 10.1, 5, 0.9);
  for (let x = -18; x <= 18; x += 4.5) if (Math.abs(x) > 5) K.cyl('lmWarmS', 0.05, 0.07, 0.34, x, 0.3, 14.05, 10);

  const palm = (x, z, h, lean) => {
    let px = x, py = GY; const pz = z;
    for (let i = 0; i < 5; i++) { const nx = px + lean * 0.14, ny = py + h / 5;
      K.bar('lmTrunk', V(px, py, pz), V(nx, ny, pz), 0.13 - i * 0.012); px = nx; py = ny; }
    for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2 + x;
      K.bar('lmPalm', V(px, py, pz), V(px + Math.cos(a) * 1.5, py + 0.55, pz + Math.sin(a) * 1.5), 0.05, 0.16);
      K.bar('lmPalm', V(px + Math.cos(a) * 1.5, py + 0.55, pz + Math.sin(a) * 1.5), V(px + Math.cos(a) * 2.5, py - 0.25, pz + Math.sin(a) * 2.5), 0.035, 0.12); }
    K.cyl('lmTrunk', 0.16, 0.2, 0.3, px, py - 0.12, pz, 12);
  };
  palm(-16.5, 13.2, 8.5, -1); palm(-13.8, 12.4, 7.2, 1); palm(16.8, 13.4, 8.8, 1); palm(20.2, 10.5, 7.6, -1);
  const topiary = (x, z, r, h) => { K.cyl('lmStone', r * 0.62, r * 0.48, 0.55, x, 0.4, z, 16);
    K.cyl('lmTrunk', 0.05, 0.07, h, x, 0.65 + h / 2, z, 10);
    const g = new THREE.IcosahedronGeometry(r, 2); g.scale(1, 0.88, 1); g.translate(x, 0.7 + h + r * 0.8, z); K.add('lmTopiary', g); };
  topiary(-9.6, 11.8, 1.05, 1.15); topiary(-12.2, 11.6, 0.9, 1.3); topiary(11.8, 11.4, 1.0, 1.2); topiary(19.6, 13.6, 1.15, 1.0);
  planter(K, -20.3, GY, 4, 1.4, 12, 0.65, 7, 'dark'); planter(K, 20.3, GY, 4, 1.4, 12, 0.65, 9, 'dark');
  tree(K, -20.5, GY, -8, 8.5, 13); tree(K, 20.5, GY, -8, 9, 17);
  bench(K, -14.5, GY, 13.6, 2.4, 0); bench(K, 14.5, GY, 13.6, 2.4, 0);
  bollard(K, -6.2, GY, 14.9); bollard(K, 6.2, GY, 14.9);

  /* terrace umbrellas right (angle ref) */
  for (const [ux, uz] of [[15.2, 12.6], [18.6, 12.2]]) {
    K.cyl('lmCharD', 0.045, 0.045, 2.5, ux, 1.37, uz, 10);
    const cone = new THREE.ConeGeometry(1.85, 0.55, 16, 1, true); cone.translate(ux, 2.75, uz); K.add('lmCream', cone);
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2;
      K.bar('lmCharD', V(ux, 3.0, uz), V(ux + Math.cos(a) * 1.85, 2.5, uz + Math.sin(a) * 1.85), 0.035, 0.1); }
    K.cyl('lmStone', 0.62, 0.62, 0.06, ux, 0.82, uz, 22); K.cyl('lmCharD', 0.05, 0.05, 0.7, ux, 0.47, uz, 10);
    for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + 0.4, cx = ux + Math.cos(a) * 1.05, cz = uz + Math.sin(a) * 1.05;
      K.rbox('lmCharD', 0.44, 0.06, 0.44, cx, 0.57, cz, 0.02); K.box('lmCharD', 0.44, 0.5, 0.06, cx + Math.cos(a) * 0.22, 0.85, cz + Math.sin(a) * 0.22); }
  }

  /* lift shaft (back-right) + the working lift, ground / mezzanine */
  K.box('lmChar', 2.7, 7.5, 0.35, 16.6, 3.75, -11.15);
  K.box('lmChar', 0.35, 7.5, 2.5, 15.32, 3.75, -9.95);
  K.box('lmChar', 0.35, 7.5, 2.5, 17.88, 3.75, -9.95);
  for (const y of LEVELS) {
    K.box('lmChar', 0.72, 3.6, 0.3, 15.62, y + 1.8, -8.78);
    K.box('lmChar', 0.72, 3.6, 0.3, 17.58, y + 1.8, -8.78);
    K.box('lmChar', 1.24, 1.28, 0.3, 16.6, y + 2.96, -8.78);
  }
  K.box('lmCharD', 2.9, 0.35, 2.8, 16.6, 7.62, -9.95);
  const lift = makeLift(G, { name: 'quote', x: 16.6, z: -9.9, ry: 0, w: 1.9, d: 1.9, dw: 1.1,
    floors: [{ y: LEVELS[0], label: 'G', name: 'Ground · ballroom' },
             { y: LEVELS[1], label: 'M', name: 'Mezzanine gallery' }] });
  const liftSign = plaque(env, 'LIFT', 0.95, 0.4, { bg: '#23262b', fg: '#ffc98a', glow: 0.9, weight: 700 });
  liftSign.position.set(16.6, 2.85, -8.58); liftSign.userData.ghost = true; G.add(liftSign);

  /* queue right of the canopy + host podium + board */
  for (let i = 0; i < 4; i++) { const z = 10.3 + i * 1.55;
    for (const x of [9.6, 11.9]) { K.cyl('brass', 0.17, 0.2, 0.05, x, 0.15, z, 16); K.cyl('brass', 0.04, 0.04, 0.95, x, 0.62, z, 12); K.cyl('brass', 0.06, 0.06, 0.08, x, 1.12, z, 12); }
    if (i < 3) for (const x of [9.6, 11.9]) { K.bar('lmRope', V(x, 1.06, z), V(x, 0.9, z + 0.78), 0.04); K.bar('lmRope', V(x, 0.9, z + 0.78), V(x, 1.06, z + 1.55), 0.04); }
  }
  K.rbox('lmStone', 0.72, 1.16, 0.52, 3.4, 0.7, 10.4, 0.03);
  K.box('black', 0.56, 0.06, 0.4, 3.4, 1.31, 10.4);
  const hostSign = plaque(env, 'HOST', 0.8, 0.32, { bg: '#23262b', fg: '#ffc98a', glow: 0.9, weight: 700 });
  hostSign.position.set(3.4, 1.62, 10.7); hostSign.userData.ghost = true; G.add(hostSign);
  const board = screen(env, 1.2, 1.55, (c, W, H) => {
    c.fillStyle = '#1d2025'; c.fillRect(0, 0, W, H); c.strokeStyle = '#c9a36a'; c.lineWidth = 5; c.strokeRect(14, 14, W - 28, H - 28);
    c.textAlign = 'center'; c.fillStyle = '#ffffff'; c.font = '400 ' + Math.round(H * 0.11) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif';
    c.fillText('LE MONTAGE', W / 2, H * 0.3); c.fillStyle = '#c9a36a'; c.fillRect(W * 0.32, H * 0.38, W * 0.36, 5);
    c.font = '600 ' + Math.round(H * 0.062) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif'; c.fillStyle = '#f2ead8';
    c.fillText('NAVARRA VENUES', W / 2, H * 0.54); c.fillText('38 FRAZER ST, LILYFIELD', W / 2, H * 0.65);
    c.fillStyle = '#ffc98a'; c.fillText('WELCOME', W / 2, H * 0.82);
  }, { px: 768, glow: 0.8, chrome: false });
  board.position.set(-4.6, 1.05, 10.9); board.rotation.y = -0.28; board.userData.ghost = true; G.add(board);
  K.bar('black', V(-4.95, 0.12, 11.05), V(-4.75, 1.7, 10.92), 0.03); K.bar('black', V(-4.25, 0.12, 10.75), V(-4.45, 1.7, 10.88), 0.03);

  K.done(G);
  return { x: 0, y: 4.4, z: 6, seats: [], lift };
}
