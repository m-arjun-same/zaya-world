/* ZAYA people: manager by the door, DJ Stevie at stage, bar staff, booth guests (Ara models). */
import { hostScene } from './_host.js?v=10';
export default (ctx) => hostScene(ctx, { id: 'studio', far: 11, ask: 4.5, fy: 0.02, room: [-14, 14, -11, 11],
  manager: { model: 'manager-m', name: 'Manager', post: [6.5, 9.2], door: [8, 11], height: 1.78 },
  stops: [
    { key: 't1', path: [[4, 5], [0, -3.5]], at: [0, -9], lookY: 2.6 },
    { key: 't2', path: [[-4, -1], [-9.5, -1]], at: [-13, -1], lookY: 1.8 },
    { key: 't3', path: [[2, 1], [8.8, 0]], at: [12, -1], lookY: 1.2 }],
  desks: [
    { model: 'office-staff-man-30', stand: true, chair: [0, -9.4], face: 0, top: 1.85, reach: 0.5, see: 8, height: 1.76 },
    { model: 'cafe-worker-woman-26', stand: true, chair: [-13.1, -4], face: Math.PI / 2, top: 1.2, reach: 0.5, see: 6, height: 1.68 },
    { model: 'office-staff-man-45', stand: true, chair: [-13.1, 2.5], face: Math.PI / 2, top: 1.2, reach: 0.5, see: 6, height: 1.74 },
    { model: 'street-woman-24', chair: [11.9, -2.8], face: -Math.PI / 2, top: 0.65, reach: 0.4, see: 5, height: 1.66 },
    { model: 'street-man-33', chair: [-8.9, 0.8], face: Math.PI / 2, top: 0.65, reach: 0.4, see: 5, height: 1.76 },
    { model: 'street-woman-24', chair: [-3.2, 9.3], face: Math.PI, top: 0.65, reach: 0.4, see: 5, height: 1.66 }] });
