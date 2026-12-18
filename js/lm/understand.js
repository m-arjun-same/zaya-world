/* ANA Double Bay, 53 Cross St — ZAYA's old home (Step 2/7). Exterior from full-view refs
   02-ana-full-front / 02-ana-angle + sample 02-ana-building: stone upper floors with dark
   glass bands behind stone piers, black-framed glass ground pavilion, stone ANA sign wall
   with water feature, gold queue stanchions, rug runner, planters. Interior: js/in/understand.js. */
import * as THREE from 'three';
import { kit, plaque, letters, screen, tree, planter, bench, bollard, V } from '../kit.js?v=14';
import { swingDoors } from '../inkit.js?v=14';

const doors = [];
export const inside = { yMax: 13, tick(dt, who, onFoot) { for (const d of doors) d.tick(dt, who, onFoot); } };

export default async function ({ env, M: M0 }, G) {
  const stone = M0.limestone.clone(); stone.color.set(0xd8c9ae);
  const stoneDark = M0.basalt.clone(); stoneDark.color.set(0x9a8d76);
  const marble = M0.stone.clone(); marble.color.set(0xe8e0d0);
  const warm = new THREE.MeshStandardMaterial({ color: 0x2a1c0d, emissive: 0xffb45e, emissiveIntensity: 0.95, roughness: 0.5 });
  const warmSoft = new THREE.MeshStandardMaterial({ color: 0x241a10, emissive: 0xffc98a, emissiveIntensity: 0.55, roughness: 0.6 });
  const M = Object.assign({}, M0, { anaStone: stone, anaStoneD: stoneDark, anaMarble: marble, anaWarm: warm, anaWarmS: warmSoft });
  const K = kit(M);

  /* forecourt: stone paving, rug runner to the door, planter beds */
  K.box('granite', 36, 0.24, 26, 0, 0.0, 0);
  K.box('paving', 34, 0.06, 3.4, 0, 0.13, 12.2);
  for (let x = -16; x <= 16; x += 4) K.box('anaStoneD', 0.08, 0.02, 3.2, x, 0.17, 12.2);
  K.box('corten', 3.4, 0.035, 4.6, 0, 0.17, 13.2);                       /* rug runner */
  K.box('anaWarmS', 3.0, 0.04, 4.2, 0, 0.175, 13.2);
  K.box('corten', 2.6, 0.045, 3.8, 0, 0.18, 13.2);
  planter(K, -10.5, 0.12, 12.6, 7, 1.1, 0.65, 7, 'dark');
  planter(K, -16.2, 0.12, 6, 1.2, 9, 0.7, 9, 'dark'); planter(K, 16.2, 0.12, 6, 1.2, 9, 0.7, 11, 'dark');
  for (const x of [-13.5, -7.5]) K.box('anaWarm', 5.6, 0.06, 0.06, x, 0.82, 13.18);

  /* ---- ground pavilion: black frame, full glass frontage, door centre ---- */
  K.box('black', 30.6, 0.42, 22.6, 0, 4.55, 0);                          /* pavilion roof slab */
  K.box('anaWarm', 30.6, 0.07, 0.1, 0, 4.3, 11.32);                      /* warm strip under roof edge */
  K.box('black', 30.6, 0.3, 0.3, 0, 0.15, 11.1);                         /* threshold plinth */
  for (let x = -15; x <= 15.01; x += 3) {
    K.box('black', 0.18, 4.4, 0.22, x, 2.2, 11.05);                      /* front mullions */
    if (x < 14 && !(x > -3.4 && x < 1)) {                                /* panes, door gap x -1.7..1.7 */
      K.box('glassW', 2.78, 4.05, 0.08, x + 1.5, 2.22, 11.02);
      K.box('black', 2.82, 0.1, 0.14, x + 1.5, 3.62, 11.06);             /* transom rail */
    }
  }
  for (const sx of [-15.05, 15.05]) for (let z = -9; z <= 9; z += 3) {
    K.box('black', 0.22, 4.4, 0.18, sx, 2.2, z);
    if (z < 9) K.box('glassW', 0.08, 4.05, 2.78, sx, 2.22, z + 1.5);
  }
  K.box('anaStone', 30.4, 4.5, 0.4, 0, 2.25, -11.1);                     /* rear stone wall */
  /* warm pendants seen through the glass */
  for (let i = 0; i < 9; i++) { const x = -13.2 + i * 3.3; if (Math.abs(x) < 2.4) continue;
    K.cyl('black', 0.012, 0.012, 0.7, x, 4.0, 10.2, 6);
    K.cyl('anaWarmS', 0.3, 0.38, 0.55, x, 3.45, 10.2, 18); }
  for (const x of [-12.5, -6, 6, 12.5]) planter(K, x, 0.12, 10.35, 2.6, 0.8, 0.55, 20 + x, 'dark');

  /* real double doors, brass pulls (pull is a material, never a flag) */
  const door = swingDoors(G, { x: 0, y: 0.12, z: 11.05, w: 3.2, h: 3.5, ry: 0, frame: M.black, glass: M.glassClear, pull: M.brass });
  doors.push(door);
  K.box('black', 3.7, 0.85, 0.24, 0, 3.95, 11.08);                       /* lintel over door */
  const welcome = plaque(env, 'ANA · DOUBLE BAY', 3.6, 0.58, { bg: '#0a0a0a', fg: '#ffb45e', glow: 0.9, weight: 600 });
  welcome.position.set(0, 3.95, 11.24); welcome.userData.ghost = true; G.add(welcome);

  /* ---- upper stone building: two set-back floors, dark glass bands, stone piers ---- */
  K.box('anaStone', 28.5, 3.9, 17.5, 0, 6.7, -2.4);                      /* first upper floor block */
  K.box('anaStoneD', 29.1, 0.4, 18.1, 0, 4.95, -2.4);                    /* stone sill band over pavilion */
  for (let x = -13.5; x <= 13.5; x += 4.5) {
    K.box('glassDark', 3.7, 2.9, 0.14, x, 6.85, 6.42);                   /* dark glass band */
    K.box('anaWarmS', 3.7, 0.06, 0.06, x, 5.55, 6.52);                   /* uplight wash line */
  }
  for (let x = -15.75; x <= 15.76; x += 4.5) K.box('anaStone', 0.85, 3.9, 0.5, x * 0.9, 6.7, 6.45); /* piers */
  K.box('anaStoneD', 29.1, 0.45, 18.1, 0, 8.85, -2.4);                   /* cornice */
  K.box('anaStone', 26, 2.7, 15, 0, 10.35, -3.6);                        /* top floor, set back */
  for (let x = -10.5; x <= 10.5; x += 4.2) {
    K.box('black', 2.6, 1.9, 0.16, x, 10.4, 3.98);
    K.box('glassW', 2.3, 1.65, 0.1, x, 10.4, 4.05);
    K.box('anaStoneD', 2.9, 0.16, 0.4, x, 9.38, 4.05);
  }
  K.box('anaStoneD', 26.8, 0.5, 15.8, 0, 11.9, -3.6);                    /* parapet */
  K.box('dark', 24, 0.3, 13, 0, 12.25, -3.8);                            /* roof */
  K.box('anaStone', 1.1, 1.8, 1.1, -10.5, 12.9, -8);                     /* chimney stack */
  for (const sx of [-14.35, 14.35]) for (let z = -8; z <= 4; z += 4) {   /* side windows */
    K.box('black', 0.16, 2.4, 2.2, sx, 6.9, z); K.box('glassW', 0.1, 2.1, 1.9, sx + Math.sign(sx) * 0.06, 6.9, z);
  }
  /* terrace on pavilion roof: rail, planters, warm edge (ref balcony) */
  K.rail(V(-14.8, 4.78, 10.9), V(14.8, 4.78, 10.9), 1.0, 'black');
  for (const x of [-11, -5.5, 5.5, 11]) planter(K, x, 4.76, 9.6, 3.6, 1.0, 0.6, 50 + x, 'dark');
  for (const x of [-8, 0, 8]) { K.cyl('black', 0.05, 0.05, 0.5, x, 5.0, 10.6, 10); K.box('anaWarm', 0.16, 0.1, 0.16, x, 5.3, 10.6); }

  /* ---- stone ANA sign wall + water feature (front right, sample) ---- */
  K.rbox('anaMarble', 8.6, 1.55, 0.55, 9.8, 0.9, 12.55, 0.04);
  K.box('anaStoneD', 8.9, 0.16, 0.8, 9.8, 1.74, 12.55);
  K.box('anaWarm', 3.6, 0.07, 0.07, 11.6, 0.62, 12.86);
  const anaSign = letters(env, 'A N A', 3.4, 0.85, new THREE.Color(1.6, 1.5, 1.35), 300);
  anaSign.position.set(11.6, 1.12, 12.88); anaSign.userData.ghost = true; G.add(anaSign);
  K.box('anaMarble', 7.6, 0.42, 1.5, 9.8, 0.21, 13.75);                  /* basin */
  K.box('water', 7.0, 0.06, 1.05, 9.8, 0.44, 13.75);
  K.box('glassClear', 1.7, 0.95, 0.05, 7.6, 0.95, 12.9);                 /* falling water sheet */
  K.box('anaWarm', 1.8, 0.06, 0.08, 7.6, 1.46, 12.9);
  planter(K, 15.6, 0.12, 12.8, 1.4, 2.6, 0.6, 31, 'dark');

  /* queue: gold stanchions + dark ropes left of door, host podium, menu board */
  for (let i = 0; i < 4; i++) { const z = 12.2 + i * 2.4;
    for (const x of [-3.1, -5.6]) { K.cyl('brass', 0.17, 0.2, 0.05, x, 0.15, z, 16); K.cyl('brass', 0.04, 0.04, 0.95, x, 0.62, z, 12); K.cyl('brass', 0.06, 0.06, 0.08, x, 1.12, z, 12); }
    if (i < 3) for (const x of [-3.1, -5.6]) { K.bar('black', V(x, 1.06, z), V(x, 0.88, z + 1.2), 0.032); K.bar('black', V(x, 0.88, z + 1.2), V(x, 1.06, z + 2.4), 0.032); }
  }
  K.rbox('anaMarble', 0.72, 1.16, 0.52, 2.9, 0.7, 11.9, 0.03);           /* host podium */
  K.box('black', 0.56, 0.06, 0.4, 2.9, 1.31, 11.9);
  const hostSign = plaque(env, 'HOST', 0.8, 0.32, { bg: '#0a0a0a', fg: '#ffb45e', glow: 0.85, weight: 700 });
  hostSign.position.set(2.9, 1.62, 12.18); hostSign.userData.ghost = true; G.add(hostSign);
  const board = screen(env, 1.15, 1.5, (c, W, H) => {
    c.fillStyle = '#17191d'; c.fillRect(0, 0, W, H); c.strokeStyle = '#b8975a'; c.lineWidth = 6; c.strokeRect(14, 14, W - 28, H - 28);
    c.textAlign = 'center'; c.fillStyle = '#ffffff'; c.font = '300 ' + Math.round(H * 0.2) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif';
    c.fillText('ANA', W / 2, H * 0.3); c.fillStyle = '#ffb45e'; c.fillRect(W * 0.3, H * 0.38, W * 0.4, 5);
    c.font = '600 ' + Math.round(H * 0.075) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif'; c.fillStyle = '#e8e0d0';
    c.fillText('53 CROSS ST', W / 2, H * 0.55); c.fillText('DOUBLE BAY', W / 2, H * 0.66);
    c.fillStyle = '#ffb45e'; c.fillText('THE LAST DANCE', W / 2, H * 0.82);
  }, { px: 768, glow: 0.7, chrome: false });
  board.position.set(4.6, 1.05, 12.6); board.rotation.y = 0.28; board.userData.ghost = true; G.add(board);
  K.bar('black', V(4.25, 0.12, 12.75), V(4.45, 1.7, 12.62), 0.03); K.bar('black', V(4.95, 0.12, 12.45), V(4.75, 1.7, 12.58), 0.03);

  tree(K, -17.5, 0.12, 11, 8.5, 13); tree(K, 17.5, 0.12, 11, 9, 17);
  bench(K, -12.5, 0.12, 14.6, 2.4, 0); bollard(K, -2.4, 0.12, 15.6); bollard(K, 2.4, 0.12, 15.6);
  K.done(G);
  return { x: 0, y: 3.2, z: 9, seats: [] };
}
