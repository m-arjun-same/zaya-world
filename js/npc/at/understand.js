/* ANA Double Bay people: manager by the door, door host + queue outside, bar staff, DJ,
   servers, seated diners on banquettes/tables, dancers at the DJ end (Ara models).
   Present day and night (always); lite posts drop on mobile. Aisle x -1..2.6 kept clear. */
import { hostScene } from './_host.js?v=14';

const MODELS = ['street-woman-24', 'street-man-33', 'office-staff-woman-28', 'office-staff-man-30'];
const crowd = [
  { model: 'office-staff-man-30', name: 'Marco', role: 'DJ', x: -9.9, y: 0.34, z: -10.05, face: 0, loop: 'talk2', height: 1.78, reach: [-9.9, 1.7, -9.4] },
  { model: 'cafe-worker-woman-26', name: 'Lena', role: 'Bar', x: 5.6, z: -10.05, face: 0, loop: 'talk2', height: 1.68, reach: [5.6, 1.35, -9.4] },
  { model: 'office-staff-man-45', name: 'Omar', role: 'Bar', x: 8.6, z: -10.05, face: 0, loop: 'talk', height: 1.76, carry: [0.32, 1.25, 0.1] },
  { model: 'cafe-worker-woman-26', name: 'Tara', role: 'Bar', x: 11.4, z: -10.05, face: 0, loop: 'talk2', height: 1.66, reach: [11.4, 1.3, -9.4], lite: true },
  { model: 'manager-woman', name: 'Nina', role: 'Host', x: 2.9, z: 12.9, face: 0, loop: 'talk', height: 1.7 },
  { model: 'office-staff-woman-28', name: 'Priya', role: 'Host desk', x: 3.6, z: 10.35, face: Math.PI, loop: 'talk', height: 1.66 },
  { model: 'cafe-worker-woman-26', name: 'Sana', role: 'Server', x: -4.2, z: 2.6, face: -Math.PI / 2, loop: 'talk2', height: 1.67, carry: [0.3, 1.2, 0.15] },
  { model: 'office-staff-man-30', name: 'Dev', role: 'Server', x: 9.8, z: 3.0, face: Math.PI / 2, loop: 'talk', height: 1.75, carry: [0.3, 1.2, 0.15], lite: true },
  /* queue outside, between the gold ropes */
  { model: 'street-woman-24', x: -4.35, z: 13.1, face: Math.PI, loop: 'talk', height: 1.66 },
  { model: 'street-man-33', x: -4.5, z: 14.3, face: Math.PI, loop: 'talk2', height: 1.78 },
  { model: 'office-staff-woman-28', x: -4.25, z: 15.5, face: Math.PI, loop: 'talk', height: 1.65, lite: true },
  { model: 'street-man-33', x: -4.55, z: 16.7, face: Math.PI, loop: 'talk', height: 1.74, lite: true },
  /* standing groups: bar front + event end */
  { model: 'street-woman-24', x: 6.2, z: -7.2, face: Math.PI, loop: 'talk2', height: 1.67 },
  { model: 'office-staff-man-30', x: 10.4, z: -7.3, face: Math.PI, loop: 'talk', height: 1.76, lite: true },
  { model: 'street-man-33', x: -12.6, z: -5.6, face: -2.6, loop: 'talk', height: 1.77 },
];
/* dancers facing the DJ, beat bounce; clear of the tour aisle */
let di = 0;
for (const z of [-6.4, -5.2, -4.0]) for (const x of [-12.2, -10.6, -9.0, -7.4]) {
  if ((di * 5) % 7 === 3) { di++; continue; }
  crowd.push({ model: MODELS[di % 4], x: x + ((di * 37) % 10 - 5) / 24, z: z + ((di * 53) % 10 - 5) / 26,
    face: Math.PI + ((di * 29) % 10 - 5) / 14, loop: di % 3 ? 'talk2' : 'talk', bounce: true,
    height: 1.62 + (di % 5) * 0.035, lite: di % 2 === 1 });
  di++;
}
/* seated diners: east/west banquettes, centre tables, round table, bar stools */
const seated = [
  [13.85, -1.2, -Math.PI / 2], [13.85, 2.2, -Math.PI / 2], [13.85, 4.6, -Math.PI / 2],
  [-13.85, 1.0, Math.PI / 2], [-13.85, 3.6, Math.PI / 2],
  [-7, 3.75, 0], [-5.4, 5.45, Math.PI], [-7, 1.65, Math.PI], [5.9, 3.95, 0], [7.7, 2.05, Math.PI],
  [11.75, 1.35, Math.PI / 2], [-11.75, 2.75, -Math.PI / 2],
  [5.95, -8.05, Math.PI], [9.05, -8.05, Math.PI]
];
seated.forEach(([x, z, face], i) => {
  crowd.push({ model: MODELS[(i + 1) % 4], x, z, face, seated: true, loop: i % 2 ? 'talk2' : 'talk',
    height: 1.64 + (i % 4) * 0.03, lite: i % 3 === 2 });
});

export default (ctx) => hostScene(ctx, { id: 'understand', far: 9, ask: 4.5, fy: 0.08, always: true,
  room: [-14.6, 14.6, -10.6, 10.6],
  manager: { model: 'manager-woman', name: 'Manager', post: [2.3, 8.4], door: [0, 11], height: 1.72 },
  stops: [
    { key: 't1', path: [[1.2, 5.2], [0.4, 1.6], [-2.6, 0.6]], at: [-10, 1.5], lookY: 2.2 },
    { key: 't2', path: [[0.2, -2.2], [2.6, -4.6], [5.6, -6.4]], at: [8.2, -9.8], lookY: 2.0 },
    { key: 't3', path: [[1.2, -5.4], [-2.2, -5.6], [-5.2, -5.4]], at: [-9.9, -9.6], lookY: 2.4 }],
  desks: [], crowd });
