/* ZAYA people: manager in the lobby, DJ Stevie, bar/cloak/ticket/host staff, servers, booth guests,
   packed dance-floor crowd and mezzanine guests (Ara models). Present day and night (always). */
import { hostScene } from './_host.js?v=17';

const MODELS = ['street-woman-24', 'street-man-33', 'office-staff-woman-28', 'office-staff-man-30'];
const crowd = [
  { model: 'office-staff-man-30', name: 'Stevie', role: 'DJ', x: 0, y: 0.57, z: -9.55, face: 0, loop: 'talk2', height: 1.78, reach: [0.7, 1.85, -8.7] },
  { model: 'cafe-worker-woman-26', name: 'Mia', role: 'Bar', x: -13.05, z: -6, face: Math.PI / 2, loop: 'talk2', height: 1.68, reach: [-12.3, 1.35, -6] },
  { model: 'office-staff-man-45', name: 'Leo', role: 'Bar', x: -13.05, z: -3, face: Math.PI / 2, loop: 'talk', height: 1.74, carry: [0.32, 1.25, 0.1] },
  { model: 'cafe-worker-woman-26', name: 'Ava', role: 'Bar', x: -13.05, z: 0, face: Math.PI / 2, loop: 'talk2', height: 1.66, reach: [-12.3, 1.3, 0.4] },
  { model: 'manager-woman', name: 'Sofia', role: 'Host', x: 6.7, z: 9.3, face: 0, loop: 'talk', height: 1.7 },
  { model: 'office-staff-woman-28', name: 'Ruby', role: 'Tickets', x: 8.6, z: 9.15, face: 0, loop: 'talk', height: 1.66, reach: [8.6, 1.15, 9.75] },
  { model: 'street-woman-24', name: 'Ella', role: 'Cloak', x: 12.55, z: 9.5, face: -Math.PI / 2, loop: 'talk', height: 1.66 },
  { model: 'office-staff-man-30', name: 'Noah', role: 'Bottle service', x: 9.7, z: -0.4, face: -Math.PI / 2, loop: 'talk2', height: 1.76, carry: [0.3, 1.2, 0.15] },
  { model: 'cafe-worker-woman-26', name: 'Isla', role: 'Bottle service', x: -6.4, z: 0.6, face: Math.PI / 2, loop: 'talk2', height: 1.67, carry: [0.3, 1.2, 0.15] },
  { model: 'street-man-33', x: 5.2, z: 6.2, face: Math.PI, loop: 'talk', height: 1.76 },
  { model: 'street-woman-24', x: -9.2, z: 6.9, face: Math.PI / 2, loop: 'talk', height: 1.66, lite: true }
];
/* packed dance floor, facing the DJ, beat bounce; a clear lane is left at x 6..7 for the tour/walk path */
let di = 0;
for (const z of [-5.0, -3.5, -2.0, -0.5, 1.0, 2.5, 4.0]) for (const x of [-4.0, -2.4, -0.8, 0.8, 2.4, 4.0]) {
  if ((di * 7) % 11 === 4) { di++; continue; }
  crowd.push({ model: MODELS[di % 4], x: x + ((di * 37) % 10 - 5) / 22, z: z + ((di * 53) % 10 - 5) / 24,
    face: Math.PI + ((di * 29) % 10 - 5) / 14, loop: di % 3 ? 'talk2' : 'talk', bounce: true,
    height: 1.62 + (di % 5) * 0.035, lite: di % 2 === 1 });
  di++;
}
/* booth guests, seated: east 1-5, west 6-9, south 10-12, stage sides 13-14 */
const boothGuests = [];
for (let i = 0; i < 5; i++) boothGuests.push([12.35, -7.2 + i * 3.2, -Math.PI / 2]);
for (let i = 0; i < 4; i++) boothGuests.push([-8.95, -6.2 + i * 3.4, Math.PI / 2]);
for (const x of [-6, -1, 4]) boothGuests.push([x, 9.35, Math.PI]);
boothGuests.push([-12.55, -9, Math.PI / 2], [12.55, -9, -Math.PI / 2]);
boothGuests.forEach(([x, z, face], i) => {
  crowd.push({ model: MODELS[(i + 1) % 4], x, z, face, seated: true, loop: 'talk', height: 1.64 + (i % 4) * 0.03, lite: i % 3 === 2 });
  if (i % 2 === 0) crowd.push({ model: MODELS[(i + 3) % 4], x: x + (Math.abs(Math.sin(face)) > 0.5 ? 0 : 0.85), z: z + (Math.abs(Math.sin(face)) > 0.5 ? 0.85 : 0),
    face, seated: true, loop: 'talk2', height: 1.66 + (i % 3) * 0.04, lite: true });
});
/* mezzanine lounge guests + rail watchers (deck y 2.69) */
for (const [x, z] of [[-4, 10.1], [0.5, 10.1], [5, 10.1], [9.5, 10.1]])
  crowd.push({ model: MODELS[Math.abs(Math.round(x + 9)) % 4], x, y: 2.69, z, face: Math.PI, seated: true, loop: 'talk', height: 1.68, lite: x > 4 });
for (const x of [-1, 3, 7, 11])
  crowd.push({ model: MODELS[Math.abs(x + 5) % 4], x, y: 2.69, z: 8.85, face: Math.PI, loop: 'talk2', bounce: true, height: 1.72, lite: x > 6 });

export default (ctx) => hostScene(ctx, { id: 'studio', far: 11, ask: 4.5, fy: 0.02, always: true, room: [-14, 14, -11, 11],
  manager: { model: 'manager-m', name: 'Manager', post: [6.2, 8.2], door: [8, 11], height: 1.78 },
  stops: [
    { key: 't1', path: [[5, 5.5], [6.2, 0], [5.6, -4.5]], at: [0, -9], lookY: 2.6 },
    { key: 't2', path: [[0, -1], [-5, -2], [-9.6, -2.6]], at: [-13, -3], lookY: 1.8 },
    { key: 't3', path: [[-2, 1], [3, 1], [7.6, 0.2]], at: [12, -0.4], lookY: 1.2 }],
  desks: [], crowd });
