/* New Brighton Hotel plot interior: open pavilion, host stands here. */
import * as THREE from 'three';
import { kit, materials } from '../kit.js?v=11';
import { roomMats, settle, room } from '../inkit.js?v=11';
export default async function ({ env, M: M0 }, host) {
  const G = new THREE.Group(); const { M, own } = roomMats(M0);
  const K = kit(M);
  K.rbox('stone', 6, 1.05, 0.9, 0, 0.55, -3.5, 0.04);
  K.box('dark', 6.4, 0.1, 1.15, 0, 1.12, -3.5);
  settle(K, G);
  const seats = []; seats.things = [['counter', 0, 0, -2.2, 'the New Brighton Hotel plot counter']];
  return room(G, seats, own, null, {});
}
