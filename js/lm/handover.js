/* Doltone House, Jones Bay Wharf, Pirrama Rd Pyrmont — Step 7/7.
   Exterior from refs 07-doltone-full-front / -angle + sample
   07-doltone-building: very long heritage wharf building, pale pitched
   corrugated roof with ridge vents, cream weatherboard + tall glass bays,
   lattice clerestory band under the eaves, steel balcony with rail,
   DOLTONE HOUSE sign on the balcony fascia, steel entry truss, wharf deck
   on piles over the water edge, queue + door host. Working lift
   (js/lift.js) in its shaft back-right, ground / mezzanine gallery;
   hall interior in js/in/handover.js. */
import * as THREE from 'three';
import { kit, plaque, letters, screen, planter, bench, bollard, V } from '../kit.js?v=17';
import { swingDoors } from '../inkit.js?v=17';
import { makeLift } from '../lift.js?v=17';

const doors = [];
export const inside = { yMax: 12, tick(dt, who, onFoot) { for (const d of doors) d.tick(dt, who, onFoot); } };
export const LEVELS = [0.12, 3.72];   /* ground hall / mezzanine gallery floor tops */

export default async function ({ env, M: M0 }, G) {
  const std = (o) => new THREE.MeshStandardMaterial(o);
  const board = M0.white.clone(); board.color.set(0xe9e2d2);
  const boardD = M0.white.clone(); boardD.color.set(0xd8cfba);
  const roofM = M0.seam.clone(); roofM.color.set(0xb9bec2);
  const M = Object.assign({}, M0, {
    dhBoard: board, dhBoardD: boardD, dhRoof: roofM,
    dhSteel: std({ color: 0x4a5058, metalness: 0.75, roughness: 0.42 }),
    dhSteelD: std({ color: 0x2c3036, metalness: 0.7, roughness: 0.48 }),
    dhWarm: std({ color: 0x2a1c0d, emissive: 0xffb45e, emissiveIntensity: 1.05, roughness: 0.5 }),
    dhWarmS: std({ color: 0x2a1c0d, emissive: 0xffc98a, emissiveIntensity: 0.55, roughness: 0.6 }),
    dhPile: std({ color: 0x4c4238, roughness: 0.95 }),
    dhRope: std({ color: 0x1c1c20, roughness: 0.8 }),
    dhLeaf: std({ color: 0x2f5230, roughness: 0.92 })
  });
  const K = kit(M), GY = 0.12;

  /* wharf deck: timber boards to the water edge, bridge at the entry */
  K.box('granite', 52, 0.24, 30, 0, 0.0, 0);
  K.box('deck', 51, 0.1, 5.6, 0, 0.1, 11.7);
  for (let x = -24; x <= 24; x += 2) K.box('dhPile', 0.07, 0.02, 5.5, x, 0.16, 11.7);
  K.box('dhRope', 3.2, 0.035, 5.4, 0, 0.165, 11.8);
  K.box('water', 52, 0.08, 1.5, 0, 0.0, 15.2);
  K.box('dhPile', 52, 0.5, 0.35, 0, -0.1, 14.55);
  for (let x = -24.5; x <= 24.5; x += 3.05) {
    K.cyl('dhPile', 0.21, 0.24, 1.7, x, -0.62, 14.75, 12);
    K.cyl('dhSteelD', 0.25, 0.25, 0.14, x, 0.02, 14.75, 12);
    K.bar('dhPile', V(x, -0.75, 14.75), V(x + 1.5, 0.05, 14.55), 0.09);
  }
  for (const [x0, x1] of [[-25, -3.2], [3.2, 25]]) {
    K.glassRail(V(x0, GY, 14.35), V(x1, GY, 14.35), 1.02);
    for (let x = x0; x <= x1; x += 3.6) K.cyl('dhSteelD', 0.045, 0.045, 1.05, x, GY + 0.52, 14.35, 10);
  }
  for (const x of [-18, -9, 9, 18]) { K.cyl('dhWarmS', 0.05, 0.07, 0.4, x, 0.32, 13.9, 10); bollard(K, x + 2.2, GY, 14.0); }
  bench(K, -14.5, GY, 12.9, 2.4, 0); bench(K, 14.5, GY, 12.9, 2.4, 0);

  /* long wharf shed: side + back walls, gable ends under the pitch */
  for (const sx of [-23, 23]) K.box('dhBoard', 0.5, 7.6, 21.5, sx, 3.8, -1.5);
  K.box('dhBoard', 46.5, 7.6, 0.5, 0, 3.8, -12.1);
  for (const sx of [-23.28, 23.28]) for (let z = -9; z <= 6; z += 3.75) for (const y of [2.0, 5.7]) {
    K.box('black', 0.14, 3.0, 3.3, sx, y, z); K.box('glassW', 0.08, 2.8, 3.1, sx + Math.sign(sx) * 0.05, y, z);
    K.box('dhSteelD', 0.1, 2.8, 0.09, sx + Math.sign(sx) * 0.08, y, z);
  }
  for (let x = -20; x <= 20; x += 5) for (const y of [2.0, 5.7]) {
    K.box('black', 4.2, 3.0, 0.14, x, y, -12.38); K.box('glassW', 4.0, 2.8, 0.08, x, y, -12.43);
  }
  for (const sx of [-23.27, 23.27]) for (let y = 0.7; y < 7.5; y += 0.62)
    K.box('dhBoardD', 0.05, 0.07, 21.4, sx, y, -1.5);
  const gable = (sx) => {
    const s = new THREE.Shape(); s.moveTo(-10.75, 0); s.lineTo(10.75, 0); s.lineTo(0, 2.65); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.45, bevelEnabled: false });
    g.rotateY(Math.PI / 2); g.translate(sx + (sx > 0 ? 0.22 : -0.22), 7.6, -1.5); K.add('dhBoard', g);
    K.box('black', 0.12, 1.1, 2.6, sx + Math.sign(sx) * 0.3, 8.35, -1.5);
    K.box('glassW', 0.07, 0.95, 2.4, sx + Math.sign(sx) * 0.35, 8.35, -1.5);
  };
  gable(-23); gable(23);

  /* pitched corrugated roof, ridge along the wharf, ridge vents (ref) */
  const slope = (cz, ang) => { const g = new THREE.BoxGeometry(47.6, 0.16, 11.3);
    g.rotateX(ang); g.translate(0, 8.95, cz); K.add('dhRoof', g); };
  slope(3.85, 0.242); slope(-6.85, -0.242);
  K.box('dhSteel', 47.6, 0.2, 0.55, 0, 10.32, -1.5);
  for (let x = -22; x <= 22; x += 2.2) {
    K.bar('dhSteel', V(x, 7.72, 9.35), V(x, 10.28, -1.5), 0.035, 0.02);
    K.bar('dhSteel', V(x, 10.28, -1.5), V(x, 7.72, -12.35), 0.035, 0.02);
  }
  for (const x of [-16, -5.5, 5.5, 16]) {
    K.box('dhSteel', 4.6, 0.55, 1.15, x, 10.55, -1.5);
    K.box('dhRoof', 4.9, 0.14, 1.45, x, 10.9, -1.5);
    for (let i = -2; i <= 2; i++) K.box('dhSteelD', 0.08, 0.42, 1.18, x + i * 0.95, 10.55, -1.5);
  }
  K.box('dhSteelD', 47, 0.32, 0.4, 0, 7.62, 9.35);
  K.box('dhSteelD', 47, 0.32, 0.4, 0, 7.62, -12.35);

  /* front facade (z=9): steel columns, tall glass bays, lattice band */
  K.box('dhBoard', 46.5, 0.7, 0.55, 0, 7.25, 9.05);
  K.box('dhSteelD', 46.5, 0.4, 0.6, 0, 3.82, 9.1);
  K.box('dhWarmS', 46.5, 0.07, 0.12, 0, 3.58, 9.42);
  for (let x = -22.5; x <= 22.5; x += 5) K.box('dhSteel', 0.34, 7.6, 0.5, x, 3.8, 9.12);
  for (const x of [-20, -15, -10, -5, 5, 10, 15, 20]) for (const y of [1.9, 5.55]) {
    K.box('black', 4.4, 3.25, 0.16, x, y, 9.02);
    K.box(y < 4 ? 'glassW' : 'glassDark', 4.18, 3.05, 0.1, x, y, 9.1);
    for (const dx of [-1.4, 0, 1.4]) K.box('dhSteelD', 0.09, 3.05, 0.12, x + dx, y, 9.16);
    K.box('dhSteelD', 4.18, 0.09, 0.12, x, y + 0.55, 9.16);
    K.box('dhBoardD', 4.4, 0.18, 0.3, x, y - 1.7, 9.12);
  }
  K.box('dhBoardD', 46.5, 0.85, 0.2, 0, 6.95, 9.18);
  for (let x = -22.8; x <= 22.8; x += 0.57) K.box('dhSteelD', 0.07, 0.8, 0.08, x, 6.95, 9.3);
  for (const y of [6.62, 6.95, 7.28]) K.box('dhSteelD', 46.5, 0.07, 0.08, 0, y, 9.3);
  K.box('dhSteelD', 5.4, 3.7, 0.4, 0, 1.85, 8.95);
  for (const sx of [-2.05, 2.05]) { K.box('black', 1.15, 3.2, 0.18, sx, 1.72, 9.12); K.box('glassClear', 0.98, 3.0, 0.08, sx, 1.72, 9.2); }
  const door = swingDoors(G, { x: 0, y: GY, z: 9.05, w: 2.9, h: 3.2, ry: 0, frame: M.black, glass: M.glassClear, pull: M.brass });
  doors.push(door);
  K.box('dhWarm', 5.4, 0.08, 0.12, 0, 3.72, 9.2);
  K.box('black', 4.4, 2.5, 0.16, 0, 5.55, 9.02); K.box('glassW', 4.18, 2.3, 0.1, 0, 5.55, 9.1);
  for (const dx of [-1.4, 0, 1.4]) K.box('dhSteelD', 0.09, 2.3, 0.12, dx, 5.55, 9.16);

  /* steel balcony the length of the front + DOLTONE HOUSE fascia sign */
  K.box('dhSteelD', 46.5, 0.24, 1.7, 0, 3.95, 9.95);
  K.box('deck', 46.5, 0.07, 1.6, 0, 4.1, 9.95);
  K.glassRail(V(-23, 4.14, 10.72), V(23, 4.14, 10.72), 1.02);
  for (let x = -22.5; x <= 22.5; x += 2.5) K.cyl('dhSteelD', 0.04, 0.04, 1.05, x, 4.66, 10.72, 8);
  K.bar('dhSteelD', V(-23, 5.2, 10.72), V(23, 5.2, 10.72), 0.055, 0.035);
  for (let x = -20; x <= 20; x += 5) {
    K.bar('dhSteel', V(x, 3.85, 10.7), V(x, 0.2, 9.35), 0.09);
    K.bar('dhSteel', V(x, 3.85, 9.3), V(x + 2.5, 1.9, 10.55), 0.05);
  }
  K.box('dhSteelD', 13.5, 1.05, 0.22, 0, 4.62, 10.86);
  const sign = letters(env, 'DOLTONE HOUSE', 12.6, 0.82, new THREE.Color(1.9, 1.85, 1.7), 600);
  sign.position.set(0, 4.62, 11.0); sign.userData.ghost = true; G.add(sign);
  const sub = letters(env, 'JONES BAY WHARF · PYRMONT', 7.6, 0.42, new THREE.Color(1.5, 1.25, 0.9), 600);
  sub.position.set(0, 3.32, 9.45); sub.userData.ghost = true; G.add(sub);

  /* entry steel truss canopy (ref centre) */
  for (const sx of [-3.6, 3.6]) {
    K.cyl('dhSteel', 0.11, 0.13, 4.3, sx, 2.27, 12.6, 14);
    K.bar('dhSteel', V(sx, 4.35, 12.6), V(sx, 3.9, 9.3), 0.09);
    K.bar('dhSteel', V(sx, 0.2, 12.6), V(sx, 3.9, 9.3), 0.06);
    K.bar('dhSteel', V(sx, 2.2, 12.6), V(sx, 3.95, 10.9), 0.05);
  }
  K.box('glassDark', 8.2, 0.08, 3.7, 0, 4.42, 11.0);
  for (const x of [-4, -2, 0, 2, 4]) K.box('dhSteelD', 0.14, 0.18, 3.7, x, 4.36, 11.0);
  K.box('dhWarm', 8.2, 0.06, 0.08, 0, 4.28, 12.82);

  planter(K, -8.5, GY, 12.6, 4.6, 1.0, 0.62, 7, 'dark'); planter(K, 8.5, GY, 12.6, 4.6, 1.0, 0.62, 9, 'dark');
  for (const x of [-19, 19]) {
    K.cyl('dhSteelD', 0.62, 0.5, 0.7, x, 0.47, 12.4, 18);
    K.cyl('dhPile', 0.07, 0.1, 1.9, x, 1.7, 12.4, 10);
    const g = new THREE.IcosahedronGeometry(1.15, 2); g.scale(1, 0.85, 1); g.translate(x, 3.35, 12.4); K.add('dhLeaf', g);
  }

  /* lift shaft (back-right) + the working lift, ground / mezzanine */
  K.box('dhBoard', 2.7, 7.5, 0.35, 19.6, 3.75, -11.15);
  K.box('dhBoard', 0.35, 7.5, 2.5, 18.32, 3.75, -9.95);
  K.box('dhBoard', 0.35, 7.5, 2.5, 20.88, 3.75, -9.95);
  for (const y of LEVELS) {
    K.box('dhBoard', 0.72, 3.6, 0.3, 18.62, y + 1.8, -8.78);
    K.box('dhBoard', 0.72, 3.6, 0.3, 20.58, y + 1.8, -8.78);
    K.box('dhBoard', 1.24, 1.28, 0.3, 19.6, y + 2.96, -8.78);
  }
  K.box('dhSteelD', 2.9, 0.35, 2.8, 19.6, 7.62, -9.95);
  const lift = makeLift(G, { name: 'handover', x: 19.6, z: -9.9, ry: 0, w: 1.9, d: 1.9, dw: 1.1,
    floors: [{ y: LEVELS[0], label: 'G', name: 'Ground · hall' },
             { y: LEVELS[1], label: 'M', name: 'Mezzanine gallery' }] });
  const liftSign = plaque(env, 'LIFT', 0.95, 0.4, { bg: '#23262b', fg: '#ffc98a', glow: 0.9, weight: 700 });
  liftSign.position.set(19.6, 2.85, -8.58); liftSign.userData.ghost = true; G.add(liftSign);

  /* queue right of the entry + host podium + welcome board */
  for (let i = 0; i < 4; i++) { const z = 10.2 + i * 1.35;
    for (const x of [5.6, 7.9]) { K.cyl('brass', 0.17, 0.2, 0.05, x, 0.17, z, 16); K.cyl('brass', 0.04, 0.04, 0.95, x, 0.64, z, 12); K.cyl('brass', 0.06, 0.06, 0.08, x, 1.14, z, 12); }
    if (i < 3) for (const x of [5.6, 7.9]) { K.bar('dhRope', V(x, 1.08, z), V(x, 0.92, z + 0.68), 0.04); K.bar('dhRope', V(x, 0.92, z + 0.68), V(x, 1.08, z + 1.35), 0.04); }
  }
  K.rbox('dhSteelD', 0.72, 1.16, 0.52, 3.1, 0.72, 10.3, 0.03);
  K.box('black', 0.56, 0.06, 0.4, 3.1, 1.33, 10.3);
  const hostSign = plaque(env, 'HOST', 0.8, 0.32, { bg: '#23262b', fg: '#ffc98a', glow: 0.9, weight: 700 });
  hostSign.position.set(3.1, 1.64, 10.6); hostSign.userData.ghost = true; G.add(hostSign);
  const boardS = screen(env, 1.2, 1.55, (c, W, H) => {
    c.fillStyle = '#1d2025'; c.fillRect(0, 0, W, H); c.strokeStyle = '#c9a36a'; c.lineWidth = 5; c.strokeRect(14, 14, W - 28, H - 28);
    c.textAlign = 'center'; c.fillStyle = '#ffffff'; c.font = '600 ' + Math.round(H * 0.1) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif';
    c.fillText('DOLTONE', W / 2, H * 0.28); c.fillText('HOUSE', W / 2, H * 0.42);
    c.fillStyle = '#c9a36a'; c.fillRect(W * 0.32, H * 0.5, W * 0.36, 5);
    c.font = '600 ' + Math.round(H * 0.058) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif'; c.fillStyle = '#f2ead8';
    c.fillText('JONES BAY WHARF', W / 2, H * 0.64); c.fillText('PIRRAMA RD, PYRMONT', W / 2, H * 0.74);
    c.fillStyle = '#ffc98a'; c.fillText('WELCOME', W / 2, H * 0.88);
  }, { px: 768, glow: 0.8, chrome: false });
  boardS.position.set(-4.4, 1.05, 10.8); boardS.rotation.y = -0.28; boardS.userData.ghost = true; G.add(boardS);
  K.bar('black', V(-4.75, 0.12, 10.95), V(-4.55, 1.7, 10.82), 0.03); K.bar('black', V(-4.05, 0.12, 10.65), V(-4.25, 1.7, 10.78), 0.03);

  K.done(G);
  return { x: 0, y: 4.6, z: 6, seats: [], lift };
}
