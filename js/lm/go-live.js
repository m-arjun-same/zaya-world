/* New Brighton Hotel — marked plot only (Phase 1, plan one by one). No fake building. */
import { kit, plaque, letters, tree, planter, bench, V } from '../kit.js?v=13';
export const inside = { yMax: 9 };
export default async function ({ env, M }, G) {
  const K = kit(M);
  K.box('granite', 30, 0.24, 24, 0, 0.02, 0);
  K.box('dark', 26, 0.1, 0.5, 0, 0.2, 11.5);
  for (const x of [-11, 11]) K.cyl('dark', 0.16, 0.2, 5.6, x, 2.8, -4, 14);
  K.box('dark', 24, 0.35, 7, 0, 5.7, -4);
  K.box('greenGlow' in M ? 'greenGlow' : 'lit', 24, 0.09, 0.12, 0, 5.45, -0.55);
  planter(K, -8, 0.14, 9.5, 5, 1, 0.7, 7, 'dark'); planter(K, 8, 0.14, 9.5, 5, 1, 0.7, 9, 'dark');
  tree(K, -14, 0.14, 6, 7.5, 13); tree(K, 14, 0.14, 6, 8, 17);
  bench(K, -6, 0.14, 5, 2.2, 0); bench(K, 6, 0.14, 5, 2.2, 0);
  K.done(G);
  const sign = plaque(env, 'NEW BRIGHTON HOTEL', 11, 1.7, { bg: '#0a0a0a', fg: '#ffffff', glow: 0.75, weight: 300 });
  sign.position.set(0, 4.35, -0.45); sign.userData.ghost = true; G.add(sign);
  const sub = letters(env, 'MARKED PLOT \u00b7 BUILDING IN ITS PHASE', 10, 0.55, 0xffb45e, 600);
  sub.position.set(0, 3.25, -0.4); sub.userData.ghost = true; G.add(sub);
  return { x: 0, y: 4.4, z: -2, seats: [] };
}
