/* ZAYA Sydney — 36 Bayswater Rd, Potts Point. Exterior from full-view reference + plan samples 01/02:
   cream 4-storey corner building, balconies with black rails/shutters, black glass ground floor,
   awning, giant marble ZAYA sign, arched green canopy entrance, planters, queue. Interior in
   interior-studio.js (palm ceiling, DJ, long bar, exactly 14 booths). Internal id stays 'studio'. */
import * as THREE from 'three';
import { SITE } from './city.js?v=10';
import { places } from './places.js?v=10';
import { kit, materials, plaque, letters, screen, tree, planter, bench, bollard, V } from './kit.js?v=10';
import { swingDoors } from './inkit.js?v=10';

export const ROOM = { x0: -14, x1: 14, z0: -11, z1: 11, h: 5.2 };
const doors = [];

export async function buildStudio(env, manager, mats) {
  const g = new THREE.Group(); g.position.set(SITE.STUDIO.x, 0, SITE.STUDIO.z);
  const B = new THREE.Group(); B.position.y = 0.15; g.add(B);
  const M0 = materials(env);
  const cream = env.pbr('stone_tile_wall', 2.8); cream.color.set(0xf3ead9);
  const marble = env.pbr('marble_01', 3); marble.color.set(0xffffff);
  const neon = new THREE.MeshStandardMaterial({ color: 0x140a04, emissive: 0xff6a1a, emissiveIntensity: 1.1, roughness: 0.4 });
  const greenGlow = new THREE.MeshStandardMaterial({ color: 0x04140a, emissive: 0x18e06a, emissiveIntensity: 0.9, roughness: 0.4 });
  const warm = new THREE.MeshStandardMaterial({ color: 0x2a1c0d, emissive: 0xffb45e, emissiveIntensity: 0.85, roughness: 0.5 });
  const M = Object.assign({}, M0, { cream, marble, neon, greenGlow, warm });
  const K = kit(M);

  /* plinth + forecourt steps */
  K.box('granite', 34, 0.3, 30, 0, 0.0, 1);
  for (let i = 0; i < 3; i++) K.box('granite', 7, 0.14, 0.9, 8, 0.07 + i * 0.13, 14.6 - i * 0.8);

  /* main cream block: ground + 3 upper floors, parapet */
  K.box('cream', 30, 15.6, 24, 0, 7.8, 0);
  K.box('cream', 30.7, 0.55, 24.7, 0, 15.85, 0);            /* cornice */
  K.box('cream', 29, 1.1, 23, 0, 16.6, -0.4);               /* parapet cap */
  K.box('dark', 30.4, 0.35, 24.4, 0, 4.35, 0);              /* string course over ground floor */
  K.box('cream', 1.2, 2.6, 1.2, 13.8, 17.6, -9);            /* chimney stack, sample silhouette */
  for (const fx of [-14.6, -7.5, 0, 7.5, 14.6]) K.box('cream', 0.55, 11, 0.35, fx, 10, 12.05); /* pilasters */

  /* upper windows + balconies (floors 2,3) and top floor Juliet rails */
  const winX = [-11, -6.2, -1.4, 3.4, 8.2, 12.4];
  for (const fy of [6.1, 9.7]) {
    K.box('dark', 27, 0.28, 1.7, 0.4, fy - 1.55, 12.8);     /* balcony slab */
    K.rail(V(-13, fy - 1.4, 13.6), V(13.8, fy - 1.4, 13.6), 1.05, 'dark');
    for (const x of winX) {
      K.box('dark', 1.9, 2.9, 0.18, x, fy, 12.08);          /* frame */
      K.box('glassW', 1.6, 2.6, 0.1, x, fy, 12.14);         /* warm lit glass */
      K.box('dark', 0.08, 2.6, 0.12, x, fy, 12.18);
      K.box('dark', 0.55, 2.9, 0.1, x - 1.25, fy, 12.06);   /* shutters */
      K.box('dark', 0.55, 2.9, 0.1, x + 1.25, fy, 12.06);
      K.box('cream', 2.1, 0.16, 0.35, x, fy - 1.52, 12.15); /* sill */
    }
  }
  for (const x of [-9, -3, 3, 9]) {
    K.box('dark', 1.8, 2.7, 0.18, x, 13.6, 12.08);
    K.box('glassW', 1.5, 2.4, 0.1, x, 13.6, 12.14);
    K.rail(V(x - 0.95, 12.25, 12.55), V(x + 0.95, 12.25, 12.55), 0.95, 'dark');
  }
  /* side windows (east corner face) */
  for (const fy of [6.1, 9.7, 13.6]) for (const z of [-7, -1, 5]) {
    K.box('dark', 0.18, 2.6, 1.7, 15.05, fy, z);
    K.box('glassW', 0.1, 2.3, 1.4, 15.12, fy, z);
  }

  /* ground floor: black glass frontage with mullions, entrance opening at x 6.4..9.6 */
  K.box('dark', 30.4, 0.5, 24.4, 0, 4.05, 0);
  for (let x = -14.4; x <= 14.4; x += 2.4) {
    if (x > 5.6 && x < 10.4) continue;
    K.box('glassDark', 2.15, 3.5, 0.14, x, 1.95, 12.05);
    K.box('dark', 0.14, 3.6, 0.2, x + 1.2, 1.95, 12.08);
  }
  K.box('dark', 30, 0.35, 0.25, 0, 3.85, 12.1);
  K.box('dark', 30, 0.3, 0.25, 0, 0.18, 12.1);
  /* side glass */
  for (let z = -10; z <= 10; z += 2.5) K.box('glassDark', 0.14, 3.5, 2.25, 15.05, 1.95, z);

  /* awning over glass + giant marble ZAYA sign */
  K.box('dark', 24, 0.14, 2.6, -3, 4.55, 13.1);
  K.box('warm', 24, 0.06, 0.12, -3, 4.32, 14.25);
  K.box('marble', 13.5, 2.0, 0.35, -3.5, 5.65, 12.35);
  const sign = screen(env, 12.6, 1.7, (c, W, H) => {
    const gr = c.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#fdfbf6'); gr.addColorStop(0.5, '#efe9dc'); gr.addColorStop(1, '#f8f4ea');
    c.fillStyle = gr; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(120,115,105,0.35)'; c.lineWidth = 3;
    for (let i = 0; i < 14; i++) { c.beginPath(); let x = Math.random() * W, y = 0; c.moveTo(x, y); while (y < H) { x += (Math.random() - 0.5) * 160; y += H / 6; c.lineTo(x, y); } c.stroke(); }
    c.fillStyle = '#14161a'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = '300 ' + Math.round(H * 0.72) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif';
    c.fillText('Z A Y A', W / 2, H / 2 + 4);
    c.fillStyle = '#ff6a1a'; c.fillRect(W * 0.32, H * 0.88, W * 0.36, 6);
  }, { px: 2048, glow: 0.55, chrome: false });
  sign.position.set(-3.5, 5.65, 12.56); sign.userData.ghost = true; B.add(sign);
  const blade = plaque(env, 'ZAYA', 2.6, 0.85, { bg: '#0a0a0a', fg: '#ffffff', glow: 0.8, weight: 300 });
  blade.position.set(15.6, 5.2, 10); blade.rotation.y = Math.PI / 2; blade.userData.ghost = true; B.add(blade);
  const sub = letters(env, 'SYDNEY\u2019S No.1 SATURDAY', 9, 0.55, new THREE.Color(1.5, 1.45, 1.35), 500);
  sub.position.set(-3.5, 4.35, 12.62); sub.userData.ghost = true; B.add(sub);

  /* arched green canopy entrance (east, sample) */
  K.box('dark', 4.6, 4.3, 0.3, 8, 2.15, 11.9);
  const archShape = new THREE.Shape();
  archShape.moveTo(-2.3, 0); archShape.lineTo(-2.3, 2.2); archShape.absarc(0, 2.2, 2.3, Math.PI, 0, true); archShape.lineTo(2.3, 0); archShape.lineTo(1.85, 0);
  archShape.lineTo(1.85, 2.2); archShape.absarc(0, 2.2, 1.85, 0, Math.PI, false); archShape.lineTo(-1.85, 0); archShape.closePath();
  const archGeo = new THREE.ExtrudeGeometry(archShape, { depth: 2.4, bevelEnabled: false, curveSegments: 24 });
  const arch = new THREE.Mesh(archGeo, new THREE.MeshStandardMaterial({ color: 0x0d3b26, roughness: 0.55, metalness: 0.25, emissive: 0x0a5c34, emissiveIntensity: 0.25 }));
  arch.position.set(8, 0.15, 12.0); arch.castShadow = true; B.add(arch);
  K.box('warm', 3.4, 0.1, 2.2, 8, 4.35, 13.1);
  const door = swingDoors(B, { x: 8, y: 0.15, z: 12.0, w: 3.2, h: 3.4, ry: 0, frame: M.dark, glass: M.glassClear, pull: M.brass });
  doors.push(door);
  const welcome = plaque(env, 'WELCOME TO ZAYA', 3.4, 0.6, { bg: '#0a0a0a', fg: '#ffb45e', glow: 0.9, weight: 600 });
  welcome.position.set(8, 4.85, 14.5); welcome.userData.ghost = true; B.add(welcome);

  /* planters with greenery + uplights along glass, queue ropes */
  for (let x = -13; x <= 3; x += 4) { planter(K, x, 0.15, 14.2, 3.6, 0.9, 0.75, 40 + x, 'dark'); K.box('greenGlow', 3.4, 0.07, 0.07, x, 0.95, 14.68); }
  planter(K, 12.8, 0.15, 14.2, 3.4, 0.9, 0.75, 77, 'dark');
  for (let i = 0; i < 5; i++) { const z = 15.5 + i * 2.6; K.cyl('brass', 0.045, 0.045, 0.95, 11.6, 0.62, z, 12); K.cyl('brass', 0.045, 0.045, 0.95, 14.6, 0.62, z, 12); }
  for (let i = 0; i < 4; i++) { const z0 = 15.5 + i * 2.6; K.bar('dark', V(11.6, 1.02, z0), V(11.6, 0.86, z0 + 1.3), 0.035); K.bar('dark', V(11.6, 0.86, z0 + 1.3), V(11.6, 1.02, z0 + 2.6), 0.035); }
  K.box('dark', 0.7, 1.15, 0.5, 10.2, 0.72, 14.8);            /* host podium */
  const menu = plaque(env, 'SAT 10PM\u20133AM', 1.7, 0.5, { bg: '#ffffff', fg: '#14161a', glow: 0.35, weight: 700 });
  menu.position.set(5.2, 1.5, 14.9); menu.rotation.y = 0.25; menu.userData.ghost = true; B.add(menu);

  /* street trees + benches framing (sample) */
  tree(K, -19, 0.15, 17, 9, 11); tree(K, 20, 0.15, 18, 10, 23); tree(K, -20, 0.15, 2, 8, 31);
  bench(K, -17, 0.15, 15.5, 2.2, 0); bollard(K, 5.4, 0.15, 16.5); bollard(K, 10.6, 0.15, 16.5);
  K.done(B);

  const doorAt = { x: SITE.STUDIO.x + 8, z: SITE.STUDIO.z + 14 };
  let inner = false;
  places.add({ id: 'studio', name: 'ZAYA', box: { x0: SITE.STUDIO.x - 24, x1: SITE.STUDIO.x + 24, z0: SITE.STUDIO.z - 18, z1: SITE.STUDIO.z + 30 }, roots: [g], yMax: 18,
    inner: { host: B, load: () => import('./interior-studio.js?v=' + (window.MC && MC.V || 6)).then((m) => m.buildInterior(env, manager, { ROOM })) },
    onInner(on) { inner = on; },
    tick(dt, who, onFoot) { for (const d of doors) d.tick(dt, who, onFoot); } });
  let k = 0;
  function wake(on, dt) { k += ((on ? 1 : 0) - k) * Math.min(1, dt * 2.2); neon.emissiveIntensity = 1.1 + 0.7 * k; }
  return { group: g, wake, door, doorAt, floor: 0.15, get ready() { return inner; }, screenCenter: V(SITE.STUDIO.x - 3.5, 5.8, SITE.STUDIO.z + 12.6), height: 17.2 };
}
