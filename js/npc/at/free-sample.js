/* Greenwood Hotel people: manager by the hall door, door host + queue at
   the picket gate, DJ + festival dancers in the courtyard, umbrella-table
   guests, soft-drink kiosk + hall bar staff, tall-table guests inside
   (Ara models). Present day and night; lite posts drop on mobile.
   Manager tour aisle door -> Elite screen -> bar -> courtyard stage clear. */
import { hostScene } from './_host.js?v=17';

const GY = 0.14;
const MODELS = ['street-woman-24', 'street-man-33', 'office-staff-woman-28', 'office-staff-man-30'];
const crowd = [
  { model: 'office-staff-man-30', name: 'Jack', role: 'DJ', x: -15.15, y: 1.1, z: 4.4, face: Math.PI / 2, loop: 'talk2', height: 1.78, reach: [-14.2, 2.45, 4.4] },
  { model: 'cafe-worker-woman-26', name: 'Mia', role: 'Soft drinks', x: 15.95, z: 2.0, face: -Math.PI / 2, loop: 'talk2', height: 1.68, reach: [15.2, 1.45, 2.0] },
  { model: 'office-staff-man-45', name: 'Liam', role: 'Soft drinks', x: 15.95, z: 4.4, face: -Math.PI / 2, loop: 'talk', height: 1.76, carry: [0.32, 1.25, 0.1], lite: true },
  { model: 'cafe-worker-woman-26', name: 'Ruby', role: 'Bar', x: 14.85, z: -6.0, face: -Math.PI / 2, loop: 'talk2', height: 1.66, reach: [13.9, GY + 1.35, -6.0] },
  { model: 'office-staff-man-45', name: 'Noah', role: 'Bar', x: 14.85, z: -8.6, face: -Math.PI / 2, loop: 'talk', height: 1.75, carry: [0.32, 1.25, 0.1], lite: true },
  { model: 'manager-woman', name: 'Ella', role: 'Door host', x: 3.0, z: 13.15, face: 0, loop: 'talk', height: 1.7 },
  { model: 'office-staff-woman-28', name: 'Grace', role: 'Host desk', x: 3.6, z: -4.15, face: 0, loop: 'talk', height: 1.66 },
  { model: 'cafe-worker-woman-26', name: 'Chloe', role: 'Server', x: 6.2, z: 7.2, face: -Math.PI / 2, loop: 'talk2', height: 1.67, carry: [0.3, 1.2, 0.15], lite: true },
  { model: 'street-woman-24', x: -4.4, z: 13.2, face: Math.PI, loop: 'talk', height: 1.66 },
  { model: 'street-man-33', x: -4.55, z: 14.6, face: Math.PI, loop: 'talk2', height: 1.78 },
  { model: 'office-staff-woman-28', x: -4.3, z: 16.0, face: Math.PI, loop: 'talk', height: 1.65, lite: true },
  { model: 'street-man-33', x: -4.5, z: 17.4, face: Math.PI, loop: 'talk2', height: 1.74, lite: true },
  { model: 'street-woman-24', x: 1.8, z: 7.6, face: -Math.PI / 2, loop: 'talk2', height: 1.67, lite: true },
  { model: 'office-staff-man-30', x: -8.5, z: -4.2, face: Math.PI, loop: 'talk', height: 1.76, lite: true }
];
/* festival dancers facing the stage, beat bounce, on the dance floor */
let di = 0;
for (const x of [-8.6, -7.0, -5.4, -3.8, -2.2]) for (const z of [1.4, 2.9, 4.4, 5.9, 7.4]) {
  if ((di * 5) % 7 === 3) { di++; continue; }
  crowd.push({ model: MODELS[di % 4], x: x + ((di * 37) % 10 - 5) / 24, y: 0.24, z: z + ((di * 53) % 10 - 5) / 26,
    face: -Math.PI / 2 + ((di * 29) % 10 - 5) / 14, loop: di % 3 ? 'talk2' : 'talk', bounce: true,
    height: 1.6 + (di % 5) * 0.035, lite: di % 2 === 1 });
  di++;
}
/* seated umbrella-table guests + hall tall-table / bar guests */
const seated = [
  [4.5, 0.18, 1.6, -2.2], [6.5, 0.18, 0.7, 0.9], [12.1, 0.18, 1.7, -2.4],
  [2.7, 0.18, 5.7, 2.2], [8.3, 0.18, 4.7, -0.9], [10.3, 0.18, 5.8, 2.4],
  [6.3, 0.18, 9.5, -2.2], [8.5, 0.18, 8.5, 0.9], [14.3, 0.18, 9.5, -2.4],
  [-3.7, 0.18, 10.7, -2.2], [-10.5, 0.18, 9.7, 0.9],
  [-12.35, GY, -3.35, Math.PI], [-6.5, GY, -5.05, 0], [-0.65, GY, -3.35, Math.PI],
  [3.5, GY, -11.05, 0], [9.35, GY, -9.35, Math.PI], [-2.35, GY, -11.05, 0],
  [12.7, GY, -7.25, Math.PI / 2], [12.7, GY, -9.95, Math.PI / 2]
];
seated.forEach(([x, y, z, face], i) => {
  crowd.push({ model: MODELS[(i + 1) % 4], x, y, z, face, seated: true, loop: i % 2 ? 'talk2' : 'talk',
    height: 1.62 + (i % 4) * 0.03, lite: i % 3 === 2 });
});

export default (ctx) => hostScene(ctx, { id: 'free-sample', far: 9, ask: 4.5, fy: GY, always: true,
  room: [-16.8, 16.8, -12.4, 11.4],
  manager: { model: 'manager-woman', name: 'Manager', post: [2.3, -3.6], door: [0, -2], height: 1.7 },
  stops: [
    { key: 't1', path: [[-2, -6.4], [-11, -6.4]], at: [-15.3, -7.25], lookY: 2.6 },
    { key: 't2', path: [[-4, -6.4], [6, -6.4], [11.2, -6.4]], at: [14.6, -7.25], lookY: 2.2 },
    { key: 't3', path: [[6, -6.4], [0, -6.4], [0, 0.5], [0, 4.4], [-1.6, 4.4]], at: [-14.2, 4.4], lookY: 3.2 }],
  desks: [], crowd });
