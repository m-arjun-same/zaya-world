/* Greenwood Hotel: marked plot host (Phase 1). Building comes in its phase. */
import { hostScene } from './_host.js?v=14';
export default (ctx) => hostScene(ctx, { id: 'free-sample', far: 9, ask: 4, fy: 0.02, room: [-12, 12, -10, 12],
  manager: { model: 'manager-woman', name: 'Manager', post: [0, 1.5], door: [0, 11], height: 1.74 },
  stops: [{ key: 't1', path: [[0, 0]], at: [0, -6], lookY: 2.2 }], desks: [] });
