/* Arcade Bar & Club people: manager by the door, door host + red queue outside, island-bar
   staff, DJ, dancers on the dance floor, booth guests on all three levels (Ara models).
   Present day and night (always); lite posts drop on mobile. Tour aisle kept clear. */
import { hostScene } from './_host.js?v=13';

const GY = 0.14, MY = 3.74, UY = 7.34;
const MODELS = ['street-woman-24', 'street-man-33', 'office-staff-woman-28', 'office-staff-man-30'];
const crowd = [
  { model: 'office-staff-man-30', name: 'Marco', role: 'DJ', x: -9.6, y: GY + 0.36, z: -9.75, face: 0, loop: 'talk2', height: 1.78, reach: [-9.6, GY + 1.65, -9.2] },
  { model: 'cafe-worker-woman-26', name: 'Lena', role: 'Bar', x: 4, z: -4.2, face: -Math.PI / 2, loop: 'talk2', height: 1.68, reach: [3.1, GY + 1.3, -4.2] },
  { model: 'office-staff-man-45', name: 'Omar', role: 'Bar', x: 4, z: -0.6, face: Math.PI / 2, loop: 'talk', height: 1.76, carry: [0.32, 1.25, 0.1] },
  { model: 'cafe-worker-woman-26', name: 'Tara', role: 'Bar', x: 4, z: 3.2, face: -Math.PI / 2, loop: 'talk2', height: 1.66, reach: [3.1, GY + 1.3, 3.2], lite: true },
  { model: 'manager-woman', name: 'Nina', role: 'Door host', x: 2.9, z: 12.95, face: 0, loop: 'talk', height: 1.7 },
  { model: 'office-staff-woman-28', name: 'Priya', role: 'Host desk', x: 3.6, z: 10.35, face: Math.PI, loop: 'talk', height: 1.66 },
  { model: 'cafe-worker-woman-26', name: 'Sana', role: 'Server', x: 7.6, z: 2.2, face: -Math.PI / 2, loop: 'talk2', height: 1.67, carry: [0.3, 1.2, 0.15] },
  /* red queue outside, between the ropes */
  { model: 'street-woman-24', x: -4.45, z: 13.2, face: Math.PI, loop: 'talk', height: 1.66 },
  { model: 'street-man-33', x: -4.6, z: 14.5, face: Math.PI, loop: 'talk2', height: 1.78 },
  { model: 'office-staff-woman-28', x: -4.3, z: 15.8, face: Math.PI, loop: 'talk', height: 1.65, lite: true },
  { model: 'street-man-33', x: -4.55, z: 17.1, face: Math.PI, loop: 'talk', height: 1.74, lite: true },
  /* standing: bar front, mezzanine rail, upper bridge */
  { model: 'street-woman-24', x: 1.55, z: -2.6, face: Math.PI / 2, loop: 'talk2', height: 1.67 },
  { model: 'office-staff-man-30', x: 6.5, z: 0.8, face: -Math.PI / 2, loop: 'talk', height: 1.76, lite: true },
  { model: 'street-woman-24', x: -11.5, y: MY, z: 0.5, face: Math.PI / 2, loop: 'talk', height: 1.66 },
  { model: 'street-man-33', x: 11.5, y: MY, z: 5.2, face: -Math.PI / 2, loop: 'talk2', height: 1.77, lite: true },
  { model: 'office-staff-woman-28', x: 0.5, y: UY, z: 8.6, face: Math.PI, loop: 'talk', height: 1.67 },
];
/* dancers facing the DJ, beat bounce; clear of the tour aisle */
let di = 0;
for (const z of [-4.6, -3.2, -1.8, -0.4, 1.2, 2.8]) for (const x of [-10.2, -8.6, -7.0, -5.4, -3.8]) {
  if ((di * 5) % 7 === 3 || (x > -4.5 && z > 0)) { di++; continue; }
  crowd.push({ model: MODELS[di % 4], x: x + ((di * 37) % 10 - 5) / 24, z: z + ((di * 53) % 10 - 5) / 26,
    face: Math.PI + ((di * 29) % 10 - 5) / 14, loop: di % 3 ? 'talk2' : 'talk', bounce: true,
    height: 1.62 + (di % 5) * 0.035, lite: di % 2 === 1 });
  di++;
}
/* seated booth guests: ground / mezzanine / upper + bar stools */
const seated = [
  [13.95, GY, -4.4, -Math.PI / 2], [13.95, GY, 1.0, -Math.PI / 2], [13.95, GY, 2.8, -Math.PI / 2], [13.95, GY, 7, -Math.PI / 2],
  [-13.95, GY, 8.6, Math.PI / 2],
  [-13.95, MY, -3.4, Math.PI / 2], [-13.95, MY, 3.6, Math.PI / 2], [13.95, MY, -1.8, -Math.PI / 2], [13.95, MY, 2.0, -Math.PI / 2],
  [-6.8, MY, -9.95, 0], [2.3, MY, -9.95, 0],
  [-9.8, UY, -9.95, 0], [-1.7, UY, -9.95, 0], [4.8, UY, -9.95, 0],
  [-13.95, UY, 0.5, Math.PI / 2], [13.95, UY, 1.3, -Math.PI / 2],
  [-5.8, UY, 9.95, Math.PI], [3.8, UY, 9.95, Math.PI],
  [2.05, GY, -3.65, Math.PI / 2], [5.95, GY, -0.15, -Math.PI / 2], [2.05, GY, 3.35, Math.PI / 2]
];
seated.forEach(([x, y, z, face], i) => {
  crowd.push({ model: MODELS[(i + 1) % 4], x, y, z, face, seated: true, loop: i % 2 ? 'talk2' : 'talk',
    height: 1.64 + (i % 4) * 0.03, lite: i % 3 === 2 });
});

export default (ctx) => hostScene(ctx, { id: 'build', far: 9, ask: 4.5, fy: GY, always: true,
  room: [-14.6, 14.6, -10.6, 10.6],
  manager: { model: 'manager-m', name: 'Manager', post: [2.3, 8.6], door: [0, 11], height: 1.76 },
  stops: [
    { key: 't1', path: [[0.6, 5.2], [-1.2, 2.2], [-1.8, 1.2]], at: [-9.6, -9.3], lookY: 2.6 },
    { key: 't2', path: [[-0.4, -1.2], [0.7, -3.6]], at: [4, -1], lookY: 2.4 },
    { key: 't3', path: [[0.7, -7.7], [6, -7.8], [10.4, -6.4]], at: [12.9, -8.6], lookY: 2.2 }],
  desks: [], crowd });
