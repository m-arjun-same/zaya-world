/* Le Montage people: manager in the foyer, door host + queue under the
   canopy, MC + DJ on stage, bar staff, servers, banquet guests seated at
   the set rounds, couples on the dance floor, mezzanine rail guests
   (Ara models). Present day and night (always); lite posts drop on
   mobile. Tour aisle door -> dance floor -> banquet/bar -> lift clear. */
import { hostScene } from './_host.js?v=16';

const GY = 0.14, MY = 3.74;
const MODELS = ['street-woman-24', 'street-man-33', 'office-staff-woman-28', 'office-staff-man-30'];
const crowd = [
  { model: 'office-staff-man-30', name: 'Andre', role: 'MC', x: -2.9, y: GY + 0.36, z: -9.35, face: 0, loop: 'talk2', height: 1.8 },
  { model: 'office-staff-woman-28', name: 'Mia', role: 'DJ', x: 0.4, y: GY + 0.36, z: -10.85, face: 0, loop: 'talk2', height: 1.68, reach: [0.4, GY + 1.65, -10.3] },
  { model: 'cafe-worker-woman-26', name: 'Sofia', role: 'Bar', x: 17.35, z: -1.6, face: -Math.PI / 2, loop: 'talk2', height: 1.68, reach: [16.6, GY + 1.3, -1.6] },
  { model: 'office-staff-man-45', name: 'Luca', role: 'Bar', x: 17.35, z: 1.4, face: -Math.PI / 2, loop: 'talk', height: 1.77, carry: [0.32, 1.25, 0.1] },
  { model: 'manager-woman', name: 'Elena', role: 'Door host', x: 3.4, z: 11.05, face: 0, loop: 'talk', height: 1.72 },
  { model: 'office-staff-woman-28', name: 'Rosa', role: 'Host desk', x: 4.9, z: 8.55, face: Math.PI, loop: 'talk', height: 1.66 },
  { model: 'cafe-worker-woman-26', name: 'Ana', role: 'Server', x: 5.3, z: 4.6, face: Math.PI / 2, loop: 'talk2', height: 1.67, carry: [0.3, 1.2, 0.15] },
  { model: 'cafe-worker-woman-26', name: 'Nina', role: 'Server', x: -5.3, z: -4.4, face: -Math.PI / 2, loop: 'talk', height: 1.65, carry: [0.3, 1.2, 0.15], lite: true },
  /* queue under the canopy, between the ropes */
  { model: 'street-woman-24', x: 10.7, z: 10.9, face: Math.PI, loop: 'talk', height: 1.67 },
  { model: 'street-man-33', x: 10.85, z: 12.1, face: Math.PI, loop: 'talk2', height: 1.79 },
  { model: 'office-staff-woman-28', x: 10.6, z: 13.3, face: Math.PI, loop: 'talk', height: 1.65, lite: true },
  { model: 'street-man-33', x: 10.8, z: 14.4, face: Math.PI, loop: 'talk2', height: 1.75, lite: true },
  /* standing: foyer lounge, bar front, mezzanine rail */
  { model: 'street-woman-24', x: -11.2, z: 6.4, face: 0.6, loop: 'talk2', height: 1.67 },
  { model: 'office-staff-man-30', x: 14.9, z: 3.6, face: Math.PI / 2, loop: 'talk', height: 1.77, lite: true },
  { model: 'street-woman-24', x: -3, y: MY, z: 6.35, face: Math.PI, loop: 'talk', height: 1.66 },
  { model: 'street-man-33', x: 9, y: MY, z: 6.35, face: Math.PI, loop: 'talk2', height: 1.78, lite: true },
  { model: 'office-staff-woman-28', x: 15.75, y: MY, z: -3.5, face: -Math.PI / 2, loop: 'talk', height: 1.67 }
];
/* couples on the dance floor, facing each other, gentle bounce */
let di = 0;
for (const [cx, cz] of [[-2.6, -5.6], [0.2, -4.6], [2.7, -5.9], [-1.4, -1.8], [1.8, -0.9], [-3.1, 0.4]]) {
  for (const s of [-1, 1]) {
    crowd.push({ model: MODELS[di % 4], x: cx + s * 0.34, z: cz + (di % 3 - 1) * 0.08,
      face: s < 0 ? Math.PI / 2 : -Math.PI / 2, loop: di % 2 ? 'talk2' : 'talk', bounce: true,
      height: 1.63 + (di % 5) * 0.035, lite: di % 2 === 1 });
    di++;
  }
}
/* banquet guests on real chairs (same ring maths as js/in/quote.js) */
const TABLES = [];
{ let seed = 1; for (const z of [-6.2, -1.7, 2.8]) for (const x of [-12.6, -7.6, 7.6, 12.6]) TABLES.push([x, z, seed++]); }
const seatedAt = (ti, ci, lite) => {
  const [x, z, seed] = TABLES[ti], a = ci / 8 * Math.PI * 2 + seed * 0.4;
  crowd.push({ model: MODELS[(ti + ci) % 4], x: x + Math.cos(a) * 1.52, y: GY, z: z + Math.sin(a) * 1.52,
    face: Math.atan2(-Math.cos(a), -Math.sin(a)), seated: true, loop: ci % 2 ? 'talk2' : 'talk',
    height: 1.64 + ((ti + ci) % 4) * 0.03, lite: !!lite });
};
[[0, 1], [0, 4], [1, 2], [2, 6], [3, 3], [4, 0], [5, 5], [6, 2], [7, 7], [8, 3], [9, 1], [10, 4], [11, 6], [6, 5, 1], [1, 7, 1], [10, 0, 1]]
  .forEach(([ti, ci, lite]) => seatedAt(ti, ci, lite));
/* mezzanine guests on real chairs (front / east / west tables) */
const MEZZ = [];
{ let ms = 1; for (const x of [-12, -6, 0, 6, 12]) MEZZ.push([x, 7.25, ms++]);
  for (const z of [-5.5, -1.5, 2.5]) MEZZ.push([16.8, z, ms++]);
  for (const z of [-9.8, -6.8]) MEZZ.push([-16.8, z, ms++]); }
[[0, 2], [1, 0], [2, 3], [3, 1], [4, 2], [5, 0], [6, 3], [8, 1], [9, 0, 1], [2, 1, 1]].forEach(([ti, ci, lite]) => {
  const [x, z, ms] = MEZZ[ti], a = ci / 4 * Math.PI * 2 + ms;
  crowd.push({ model: MODELS[(ti + ci + 1) % 4], x: x + Math.cos(a) * 1.0, y: MY, z: z + Math.sin(a) * 1.0,
    face: Math.atan2(-Math.cos(a), -Math.sin(a)), seated: true, loop: ci % 2 ? 'talk' : 'talk2',
    height: 1.64 + ((ti + ci) % 4) * 0.03, lite: !!lite });
});

export default (ctx) => hostScene(ctx, { id: 'quote', far: 9, ask: 4.5, fy: GY, always: true,
  room: [-18.4, 18.4, -11.4, 8.7],
  manager: { model: 'manager-woman', name: 'Manager', post: [2.3, 7.4], door: [0, 9], height: 1.74 },
  stops: [
    { key: 't1', path: [[0.8, 4.6], [0, 2.4]], at: [0, -9.8], lookY: 3.2 },
    { key: 't2', path: [[2.6, 0.6], [5.1, -0.6]], at: [12.6, -1.7], lookY: 1.6 },
    { key: 't3', path: [[5.2, -4.4], [5.4, -8.4], [10, -8.5], [14.6, -8.6]], at: [16.6, -9.9], lookY: 2.2 }],
  desks: [], crowd });
