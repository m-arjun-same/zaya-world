/* Greenwood Hotel interior — sandstone chapel hall from
   05-greenwood-wide-interior: sandstone walls, white vaulted trusses,
   chandeliers, long bar east with bottle shelves, tall tables + white
   chairs, arched back windows, indoor palm. Elite Events U18s screen west;
   soft-drink/water station wording at the bar (no alcohol promotion).
   Manager aisle door -> screen -> bar -> courtyard stage kept clear.
   Day: daylight through arched windows; night: warm/pink event glow. */
import * as THREE from 'three';
import { kit, screen, plaque, V } from '../kit.js?v=16';
import { roomMats, furniture, fittings, settle, room, cloth } from '../inkit.js?v=16';

const GY = 0.12;
export default async function ({ env, M: M0 }, host) {
  const G = new THREE.Group();
  const { M, own, mk } = roomMats(M0, ({ std, tint }) => ({
    gwWall: tint(M0.brick, 0xd8b083, 0.35),
    gwWallD: tint(M0.brick, 0xb98f5e, 0.3),
    gwCream: std({ color: 0xf2ead8, roughness: 0.85 }),
    gwWhite: std({ color: 0xf5f5f2, roughness: 0.55 }),
    gwGreen: std({ color: 0x14532d, roughness: 0.6 }),
    warmGlow: std({ color: 0x2a1c0d, emissive: 0xffb45e, emissiveIntensity: 0.95, roughness: 0.5 }),
    pinkGlow: std({ color: 0x2a0d1c, emissive: 0xec4899, emissiveIntensity: 0.9, roughness: 0.5 }),
    cyanGlow: std({ color: 0x062a2a, emissive: 0x22d3ee, emissiveIntensity: 0.9, roughness: 0.5 }),
    exitGlow: std({ color: 0x03140a, emissive: 0x22e07a, emissiveIntensity: 1.2, roughness: 0.4 }),
    darkTimber: tint(M0.timber, 0x4a3423, 0.35),
    marbleTop: tint(M0.granite, 0x9db8a8, 0.6, { roughness: 0.3, roughnessMap: null }),
    bottleG: std({ color: 0x1d6b3a, roughness: 0.25, envMapIntensity: 0.8 }),
    bottleA: std({ color: 0xb45309, roughness: 0.25, envMapIntensity: 0.8 }),
    bottleC: std({ color: 0xdfe6ea, roughness: 0.15, envMapIntensity: 1.0 })
  }));
  const KS = kit(M), KB = kit(M), seats = [];
  const F = furniture(KB, seats, { fabric: 'gwWhite', base: 'steel', wood: 'gwWhite', leg: 'steel', hide: 'gwWhite' });
  const L = fittings(env, KB, G, mk);

  /* shell lining: timber floor, sandstone walls, vaulted ceiling planes */
  KS.box('deck', 31.6, 0.1, 10.2, 0, 0.07, -7.25);
  KS.box('gwWall', 31.6, 4.3, 0.3, 0, 2.15, -12.2);
  KS.box('gwWall', 0.3, 4.3, 10.2, -15.7, 2.15, -7.25);
  KS.box('gwWall', 0.3, 4.3, 10.2, 15.7, 2.15, -7.25);
  KS.box('gwWall', 31.6, 0.8, 0.3, 0, 3.9, -2.3);
  for (const x of [-15.2, -11.4, -7.6, -3.8, 3.8, 7.6, 11.4, 15.2])
    KS.box('gwWall', 1.5, 4.3, 0.3, x, 2.15, -2.3);
  for (const [cz, ang] of [[-4.6, 0.753], [-9.9, -0.753]]) {
    const g = new THREE.BoxGeometry(31.8, 0.12, 7.6);
    g.rotateX(ang); g.translate(0, 6.8, cz); KS.add('gwCream', g);
  }
  /* arched back windows (daylight) + front window glow */
  for (let x = -14; x <= 14; x += 3.5) {
    KS.box('gwCream', 1.7, 3.0, 0.1, x, 2.3, -12.02);
    KS.box('glassW', 1.45, 2.75, 0.08, x, 2.3, -11.98);
    KS.box('gwCream', 0.08, 2.75, 0.06, x, 2.3, -11.93);
  }
  /* white vaulted trusses + tie beams */
  for (const x of [-13, -7.8, -2.6, 2.6, 7.8, 13]) {
    KB.bar('gwCream', V(x, 4.25, -2.4), V(x, 9.35, -7.25), 0.24, 0.16);
    KB.bar('gwCream', V(x, 4.25, -12.1), V(x, 9.35, -7.25), 0.24, 0.16);
    KB.bar('gwCream', V(x, 4.35, -2.4), V(x, 4.35, -12.1), 0.2, 0.14);
    KB.bar('gwCream', V(x, 4.35, -7.25), V(x, 9.2, -7.25), 0.16, 0.12);
    KB.bar('gwCream', V(x, 4.35, -4.8), V(x, 6.9, -6.2), 0.12, 0.1);
    KB.bar('gwCream', V(x, 4.35, -9.7), V(x, 6.9, -8.3), 0.12, 0.1);
  }
  KB.bar('gwCream', V(-15.6, 9.35, -7.25), V(15.6, 9.35, -7.25), 0.22, 0.16);
  /* chandeliers */
  for (const x of [-10.4, -5.2, 0, 5.2, 10.4]) {
    KB.cyl('steel', 0.02, 0.02, 2.2, x, 8.2, -7.25, 8);
    for (const [r, y] of [[0.85, 7.0], [0.55, 7.55]]) {
      const ring = new THREE.TorusGeometry(r, 0.035, 8, 32); ring.rotateX(Math.PI / 2);
      ring.translate(x, y, -7.25); KB.add('brass', ring);
      for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2;
        KB.cyl('warmGlow', 0.045, 0.055, 0.14, x + Math.cos(a) * r, y + 0.1, -7.25 + Math.sin(a) * r, 10); }
    }
    KB.cyl('warmGlow', 0.16, 0.2, 0.3, x, 6.75, -7.25, 14);
  }

  /* Elite Events U18s screen, west wall */
  KB.box('black', 0.18, 3.1, 6.4, -15.45, 2.6, -7.25);
  const elite = screen(env, 6.0, 2.8, (c, W, H) => {
    c.fillStyle = '#160818'; c.fillRect(0, 0, W, H);
    c.strokeStyle = '#ec4899'; c.lineWidth = 7; c.strokeRect(16, 16, W - 32, H - 32);
    c.textAlign = 'center'; c.fillStyle = '#ffffff';
    c.font = '700 ' + Math.round(H * 0.28) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif';
    c.fillText('ELITE EVENTS U18s', W / 2, H * 0.46);
    c.fillStyle = '#22d3ee'; c.fillRect(W * 0.35, H * 0.58, W * 0.3, 5);
    c.font = '600 ' + Math.round(H * 0.1) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif';
    c.fillStyle = '#f9a8d4'; c.fillText('GREENWOOD HOTEL · NORTH SYDNEY', W / 2, H * 0.78);
  }, { px: 1024, glow: 0.95, chrome: false });
  elite.position.set(-15.3, 2.6, -7.25); elite.rotation.y = Math.PI / 2;
  elite.userData.ghost = true; G.add(elite);
  KB.box('pinkGlow', 0.08, 0.09, 6.4, -15.35, 0.95, -7.25);

  /* long bar east: counter, marble top, bottle shelves, soft-drink sign */
  KB.rbox('gwWallD', 1.15, 1.08, 8.6, 13.9, GY + 0.54, -7.25, 0.04);
  KB.box('marbleTop', 1.45, 0.08, 8.9, 13.9, GY + 1.12, -7.25);
  KB.box('gwGreen', 0.06, 0.12, 8.6, 13.3, GY + 0.92, -7.25);
  KB.box('darkTimber', 0.35, 3.6, 8.6, 15.45, GY + 1.8, -7.25);
  for (const y of [1.75, 2.4, 3.05]) { KB.box('steel', 0.55, 0.05, 8.2, 15.15, GY + y, -7.25);
    KB.box('warmGlow', 0.05, 0.05, 8.2, 14.92, GY + y - 0.12, -7.25);
    for (let i = 0; i < 20; i++) { const z = -11.05 + i * 0.4;
      KB.cyl(['bottleG', 'bottleA', 'bottleC', 'pinkGlow', 'cyanGlow'][i % 5], 0.05, 0.06, 0.34, 15.15, GY + y + 0.2, z, 10);
      KB.cyl('bottleC', 0.018, 0.032, 0.1, 15.15, GY + y + 0.42, z, 8); } }
  for (let i = 0; i < 10; i++) KB.cyl('glassClear', 0.035, 0.028, 0.12, 13.65, GY + 1.22, -10.9 + i * 0.8, 10);
  for (let i = 0; i < 6; i++) F.stool(12.7, GY, -10.6 + i * 1.35, Math.PI / 2);
  const barSign = plaque(env, 'SOFT DRINKS · WATER STATION', 4.4, 0.62, { bg: '#14532d', fg: '#ffffff', glow: 0.9, weight: 700 });
  barSign.position.set(15.2, 3.85, -7.25); barSign.rotation.y = -Math.PI / 2;
  barSign.userData.ghost = true; G.add(barSign);
  const gwIn = plaque(env, 'GREENWOOD HOTEL', 4.4, 0.7, { bg: '#2a1c0d', fg: '#f2ead8', glow: 0.85, weight: 400 });
  gwIn.position.set(0, 3.95, -2.05); gwIn.rotation.y = Math.PI; gwIn.userData.ghost = true; G.add(gwIn);
  const exit = plaque(env, 'EXIT', 1.05, 0.42, { bg: '#0a0a0a', fg: '#22e07a', glow: 0.9, weight: 700 });
  exit.position.set(0, 3.45, -2.05); exit.rotation.y = Math.PI; exit.userData.ghost = true; G.add(exit);

  /* tall tables + white chairs (ref), centre aisle z -6.4 clear */
  const tall = (x, z) => {
    F.table(x, GY, z, 2.6, 0.95, 1.05);
    for (const dx of [-0.85, 0, 0.85]) { F.stool(x + dx, GY, z + 0.85, Math.PI); F.stool(x + dx, GY, z - 0.85, 0); }
    KB.cyl('warmGlow', 0.055, 0.07, 0.07, x, GY + 1.12, z, 12);
    for (let i = 0; i < 4; i++) KB.cyl('glassClear', 0.033, 0.027, 0.11, x - 0.9 + i * 0.6, GY + 1.11, z + (i % 2 ? 0.22 : -0.22), 10);
  };
  tall(-11.5, -4.2); tall(-6.5, -4.2); tall(-1.5, -4.2); tall(3.5, -4.2); tall(8.5, -4.2);
  tall(-11.5, -10.2); tall(-6.5, -10.2); tall(-1.5, -10.2); tall(3.5, -10.2); tall(8.5, -10.2);
  /* indoor palm + plants (sparse, against walls) */
  const palm = (x, z, h) => {
    KB.cyl('pot', 0.42, 0.34, 0.55, x, GY + 0.28, z, 18);
    for (let i = 0; i < 5; i++) KB.cyl('darkTimber', 0.09 - i * 0.01, 0.11 - i * 0.01, h / 5, x, GY + 0.55 + (h / 5) * (i + 0.5), z, 10);
    for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2;
      const g = new THREE.ConeGeometry(0.3, 2.4, 7); g.scale(1, 1, 0.16); g.translate(0, 1.2, 0);
      g.rotateZ(1.35 + (i % 3) * 0.2); g.rotateY(a); g.translate(x, GY + 0.55 + h, z); KB.add('plant2', g); }
  };
  palm(-14.6, -11.3, 3.2); palm(11.8, -11.4, 2.8);
  for (const [x, z] of [[-14.8, -3.2], [11.9, -3.2]]) {
    KB.cyl('pot', 0.3, 0.24, 0.45, x, GY + 0.22, z, 16);
    KB.cyl('plant', 0.34, 0.2, 0.8, x, GY + 0.85, z, 12);
  }
  /* host desk by the door */
  KB.rbox('gwCream', 1.5, 1.08, 0.6, 3.6, GY + 0.54, -3.4, 0.03);
  KB.box('darkTimber', 1.65, 0.06, 0.72, 3.6, GY + 1.11, -3.4);
  const hostSign = plaque(env, 'HOST', 0.8, 0.32, { bg: '#14532d', fg: '#ffffff', glow: 0.95, weight: 700 });
  hostSign.position.set(3.6, GY + 1.5, -3.05); hostSign.userData.ghost = true; G.add(hostSign);

  for (const [x, z] of [[-8, -7.25], [0, -7.25], [8, -7.25]]) L.pool(x, GY + 0.05, z, 10, 8);
  KS.done(G).forEach((m) => { m.castShadow = false; });
  settle(KB, G, /^(lamp|rug|rugL|shade|weave|warmGlow|pinkGlow|cyanGlow|exitGlow|plant|plant2)$/);
  seats.things = (seats.things || []).concat([
    ['screen', -14.2, GY, -7.25, 'the Elite Events U18s screen'],
    ['bar', 12.9, GY, -7.25, 'the soft-drink and water bar'],
    ['host', 3.6, GY, -2.6, 'the host desk'],
    ['table', -6.5, GY, -3.2, 'a tall table'],
    ['sign', 0, GY, -1.2, 'the Greenwood Hotel sign']]).slice(0, 40);

  const dayMat = new THREE.MeshBasicMaterial({ color: 0xfff2d8, transparent: true, opacity: 0.14, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  own.push(dayMat);
  for (const x of [-10, 0, 10]) {
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(7, 6), dayMat);
    pool.rotation.x = -Math.PI / 2; pool.rotation.z = 0.25; pool.position.set(x, GY + 0.05, -9.5);
    pool.renderOrder = 2; pool.userData.ghost = true; G.add(pool);
  }
  return room(G, seats, own, L, { tick(dt) {
    const night = (window.MCW && MCW.day && MCW.day.night != null) ? MCW.day.night : 1;
    dayMat.opacity = 0.16 * (1 - night);
    M.pinkGlow.emissiveIntensity = 0.45 + 0.75 * night;
    M.cyanGlow.emissiveIntensity = 0.45 + 0.75 * night;
    M.warmGlow.emissiveIntensity = 0.55 + 0.65 * night;
  } });
}
