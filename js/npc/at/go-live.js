/* New Brighton Hotel people: manager by the door, door host + queue outside,
   lobby host, bar staff (ground + Shark Bar), DJ + dancers on Level 3, booth
   guests on all levels, balcony guests (Ara models). Present day and night;
   lite posts drop on mobile. Manager tour aisle kept clear. */
import { hostScene } from './_host.js?v=16';

const GY = 0.14, Y1 = 3.74, Y2 = 7.34, Y3 = 10.94;
const MODELS = ['street-woman-24', 'street-man-33', 'office-staff-woman-28', 'office-staff-man-30'];
const crowd = [
  { model: 'office-staff-man-30', name: 'Jack', role: 'DJ', x: -15.5, y: Y3 + 0.36, z: -9.75, face: 0, loop: 'talk2', height: 1.78, reach: [-15.5, Y3 + 1.65, -9.2] },
  { model: 'cafe-worker-woman-26', name: 'Mia', role: 'Bar', x: 20.9, y: Y3, z: -2, face: -Math.PI / 2, loop: 'talk2', height: 1.68, reach: [20.1, Y3 + 1.3, -2] },
  { model: 'office-staff-man-45', name: 'Liam', role: 'Bar', x: 20.9, y: Y3, z: 3.5, face: -Math.PI / 2, loop: 'talk', height: 1.76, carry: [0.32, 1.25, 0.1] },
  { model: 'cafe-worker-woman-26', name: 'Ruby', role: 'Bar', x: 20.9, z: 0.5, face: -Math.PI / 2, loop: 'talk2', height: 1.66, reach: [20.1, GY + 1.3, 0.5] },
  { model: 'office-staff-man-45', name: 'Noah', role: 'Bar', x: 20.9, z: 4.2, face: -Math.PI / 2, loop: 'talk', height: 1.75, carry: [0.32, 1.25, 0.1], lite: true },
  { model: 'manager-woman', name: 'Ella', role: 'Door host', x: 3.1, z: 13.25, face: 0, loop: 'talk', height: 1.7 },
  { model: 'office-staff-woman-28', name: 'Grace', role: 'Host desk', x: 4.2, z: 10.3, face: Math.PI, loop: 'talk', height: 1.66 },
  { model: 'cafe-worker-woman-26', name: 'Chloe', role: 'Server', x: 12, y: Y3, z: 5.5, face: -Math.PI / 2, loop: 'talk2', height: 1.67, carry: [0.3, 1.2, 0.15], lite: true },
  /* queue outside, between the ropes */
  { model: 'street-woman-24', x: -4.65, z: 13.4, face: Math.PI, loop: 'talk', height: 1.66 },
  { model: 'street-man-33', x: -4.8, z: 14.7, face: Math.PI, loop: 'talk2', height: 1.78 },
  { model: 'office-staff-woman-28', x: -4.5, z: 16, face: Math.PI, loop: 'talk', height: 1.65, lite: true },
  { model: 'street-man-33', x: -4.75, z: 17.3, face: Math.PI, loop: 'talk2', height: 1.74, lite: true },
  /* standing: lobby, balcony rail, Shark Bar podium edge */
  { model: 'street-woman-24', x: 8.5, z: 3, face: Math.PI / 2, loop: 'talk2', height: 1.67, lite: true },
  { model: 'street-woman-24', x: -5, y: Y1, z: 12.55, face: 0, loop: 'talk', height: 1.66 },
  { model: 'office-staff-man-30', x: 6.2, y: Y1, z: 12.55, face: 0, loop: 'talk2', height: 1.77, lite: true },
  { model: 'street-woman-24', x: 7.6, y: Y3, z: 0.5, face: -Math.PI / 2, loop: 'talk2', height: 1.67 },
  { model: 'office-staff-man-30', x: 1.4, y: Y3, z: 0.5, face: Math.PI / 2, loop: 'talk', height: 1.76, lite: true },
];
/* dancers facing the DJ, beat bounce, on the Shark Bar dance floor */
let di = 0;
for (const z of [-3.8, -2.4, -1, 0.4, 1.8, 3.2]) for (const x of [-11.5, -9.9, -8.3, -6.7, -5.1, -3.5]) {
  if ((di * 5) % 7 === 3) { di++; continue; }
  crowd.push({ model: MODELS[di % 4], x: x + ((di * 37) % 10 - 5) / 24, y: Y3, z: z + ((di * 53) % 10 - 5) / 26,
    face: Math.PI + 0.35 + ((di * 29) % 10 - 5) / 14, loop: di % 3 ? 'talk2' : 'talk', bounce: true,
    height: 1.62 + (di % 5) * 0.035, lite: di % 2 === 1 });
  di++;
}
/* seated booth / table / balcony guests, all levels */
const seated = [
  [-12.8, GY, -9.95, 0], [-4.2, GY, -9.95, 0], [2.8, GY, -9.95, 0],
  [-11.2, Y1, -9.95, 0], [2.8, Y1, -9.95, 0], [9.8, Y1, -9.95, 0], [21, Y1, 3.8, -Math.PI / 2],
  [-5.8, Y2, -9.95, 0], [2.8, Y2, -9.95, 0],
  [-2.8, Y3, -9.95, 0], [5.8, Y3, -9.95, 0], [12.8, Y3, -9.95, 0],
  [-21, Y3, 2.8, Math.PI / 2], [-8.8, Y3, 9.95, Math.PI], [9.8, Y3, 9.95, Math.PI],
  [19.15, GY, 2.55, Math.PI / 2], [19.15, Y3, 0.55, Math.PI / 2], [19.15, Y3, 5.2, Math.PI / 2],
  [-10.85, Y1, 12.35, Math.PI / 2], [10.85, Y1, 12.35, -Math.PI / 2], [-15.85, Y1, 12.35, Math.PI / 2]
];
seated.forEach(([x, y, z, face], i) => {
  crowd.push({ model: MODELS[(i + 1) % 4], x, y, z, face, seated: true, loop: i % 2 ? 'talk2' : 'talk',
    height: 1.64 + (i % 4) * 0.03, lite: i % 3 === 2 });
});

export default (ctx) => hostScene(ctx, { id: 'go-live', far: 9, ask: 4.5, fy: GY, always: true,
  room: [-21.8, 21.8, -10.8, 10.8],
  manager: { model: 'manager-woman', name: 'Manager', post: [2.3, 8.6], door: [0, 11], height: 1.7 },
  stops: [
    { key: 't1', path: [[-6, 6], [-15, 3]], at: [-21.4, 1.5], lookY: 2.2 },
    { key: 't2', path: [[-6, -1], [8, -1], [16.5, 1]], at: [20.2, 1.5], lookY: 2.2 },
    { key: 't3', path: [[17, -3], [17.6, -5.6]], at: [19.3, -7.6], lookY: 2.2 }],
  desks: [], crowd });
