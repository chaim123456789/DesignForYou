// M16 Walkthrough: the Build 3D picture at ANY angle and tilt, without a library. Pure: no page, no canvas, no storage.
// iso.js turns the room in quarter turns only. This file turns it by any angle (in degrees, about the room centre) and can lean the camera (the tilt).
// It returns the same kind of model as build3d() in iso.js ({ viewBox, floor, walls, items }) so views.js draws both the same way.
// At angle 0 and tilt 0.5 it draws the same view as build3d(scene, size, 0). Boxes are drawn from their room corners, so the shapes of M12 stay exact.
import { footprint } from './scene.js?v=C20';
import { wallSolid } from './walls.js?v=C20';
import { parts as itemParts } from './shapes.js?v=C20';
import { UNIT, sortParts } from './iso.js?v=C20';

const COS = Math.sqrt(3) / 2;
const r2 = (n) => Math.round(n * 100) / 100;
const finite = (n) => typeof n === 'number' && Number.isFinite(n);

// The camera. tilt is the ground squash (0.5 is the normal view); a taller tilt looks down from higher, so heights shrink a little.
const view = (angle, tilt) => {
  const a = (finite(angle) ? angle : 0) * Math.PI / 180;
  const t = finite(tilt) && tilt > 0 && tilt < 1 ? tilt : 0.5;
  return { cos: Math.cos(a), sin: Math.sin(a), t, zk: 1.5 - t };
};

function makeCamera(size, angle, tilt) {
  const v = view(angle, tilt);
  const cx = size.w / 2; const cy = size.l / 2;
  const turn = (x, y) => ({ x: cx + (x - cx) * v.cos - (y - cy) * v.sin, y: cy + (x - cx) * v.sin + (y - cy) * v.cos });
  const project = (p, z) => [r2((p.x - p.y) * COS * UNIT), r2(((p.x + p.y) * v.t - z * v.zk) * UNIT)];
  // Where the viewer is, in room directions (the viewer looks from the turned corner with the largest x + y).
  const look = { x: v.cos + v.sin, y: v.cos - v.sin };
  return { turn, project, look, v };
}

// The four floor corners of a box (room directions), in the order (x0,y0) (x1,y0) (x1,y1) (x0,y1), with the outward normal of the side that follows each corner.
const SIDES = [{ nx: 0, ny: -1 }, { nx: 1, ny: 0 }, { nx: 0, ny: 1 }, { nx: -1, ny: 0 }];

// The two side faces the viewer sees: [right-hand one, left-hand one], each a list of 4 points.
function sideFaces(cam, corners, z0, z1) {
  const { cos, sin } = cam.v;
  const scored = SIDES.map((s, n) => {
    const nx = s.nx * cos - s.ny * sin; const ny = s.nx * sin + s.ny * cos; // the normal, turned
    return { n, nx, ny, score: nx + ny };
  });
  const face = (n) => {
    const a = corners[n]; const b = corners[(n + 1) % 4];
    return [cam.project(a, z0), cam.project(b, z0), cam.project(b, z1), cam.project(a, z1)];
  };
  const seen = [...scored].sort((p, q) => q.score - p.score || p.n - q.n).slice(0, 2).sort((p, q) => (q.nx - q.ny) - (p.nx - p.ny) || p.n - q.n);
  const back = [...scored].sort((p, q) => p.score - q.score || p.n - q.n).slice(0, 2).sort((p, q) => p.n - q.n);
  return { seen: seen.map((s) => face(s.n)), back: back.map((s) => s.n), face };
}

const flipBox = (b, sx, sy) => ({
  x0: sx > 0 ? b.x0 : -b.x1, x1: sx > 0 ? b.x1 : -b.x0,
  y0: sy > 0 ? b.y0 : -b.y1, y1: sy > 0 ? b.y1 : -b.y0,
  z0: b.z0, z1: b.z1,
});

// The picture of one room at an angle and a tilt. scene.items are boxes; size is { w, l, h }. `box` is an optional fixed { minX, minY, width, height } so the
// picture does not change size while the camera moves (see tourBox). Returns { viewBox, floor, walls, items }; every item has id, type, kind, depth, top, faces,
// shadow, parts (sorted back to front, each with name, depth, z, top, faces) and labelAt, as in iso.js.
export function build3dFree(scene, size, camera = {}, box = null) {
  const cam = makeCamera(size, camera.angle, camera.tilt);
  const W = size.w; const L = size.l; const H = size.h;
  const room = [{ x: 0, y: 0 }, { x: W, y: 0 }, { x: W, y: L }, { x: 0, y: L }].map((p) => cam.turn(p.x, p.y));
  const floor = room.map((p) => cam.project(p, 0));
  // The two walls farthest from the viewer are drawn; the two near ones would hide the room.
  const roomSides = sideFaces(cam, room, 0, H);
  const walls = roomSides.back.map((n) => roomSides.face(n));
  const sx = cam.look.x >= 0 ? 1 : -1; const sy = cam.look.y >= 0 ? 1 : -1;
  const solids = [...(scene && Array.isArray(scene.items) ? scene.items : []), ...(scene && Array.isArray(scene.walls) ? scene.walls.map((w) => wallSolid(w, size.h)) : [])];
  const corners = (x0, x1, y0, y1) => [{ x: x0, y: y0 }, { x: x1, y: y0 }, { x: x1, y: y1 }, { x: x0, y: y1 }].map((p) => cam.turn(p.x, p.y));
  const items = solids.map((item) => {
    const { fw, fd } = footprint(item);
    const x0 = item.x - fw / 2; const x1 = item.x + fw / 2; const y0 = item.y - fd / 2; const y1 = item.y + fd / 2;
    const h = item.h;
    const c = cam.turn(item.x, item.y);
    const own = corners(x0, x1, y0, y1);
    const sides = sideFaces(cam, own, 0, h);
    const drawn = item.kind === 'wall' ? [] : itemParts(item).map((p) => {
      const a0 = item.x + p.dx - p.w / 2; const a1 = item.x + p.dx + p.w / 2; const b0 = item.y + p.dy - p.d / 2; const b1 = item.y + p.dy + p.d / 2;
      const pc = cam.turn(item.x + p.dx, item.y + p.dy);
      const pcs = corners(a0, a1, b0, b1);
      const ps = sideFaces(cam, pcs, p.z, p.z + p.h);
      return {
        name: p.name,
        depth: r2(pc.x + pc.y),
        z: p.z,
        box: flipBox({ x0: a0, x1: a1, y0: b0, y1: b1, z0: p.z, z1: p.z + p.h }, sx, sy),
        top: pcs.map((q) => cam.project(q, p.z + p.h)),
        faces: ps.seen,
      };
    });
    const push = 0.15; // the soft shadow: the footprint pushed to the front and right of the screen
    return {
      id: item.id,
      type: item.type,
      kind: item.kind === 'wall' ? 'wall' : 'item',
      depth: r2(c.x + c.y),
      top: own.map((q) => cam.project(q, h)),
      faces: sides.seen,
      shadow: own.map((q) => cam.project({ x: q.x + push, y: q.y + push }, 0)),
      parts: sortParts(drawn).map(({ box: _box, ...rest }) => rest),
      labelAt: cam.project(c, h),
    };
  }).sort((a, b) => a.depth - b.depth || (a.id < b.id ? -1 : 1));
  const fit = box || boxOf([floor, ...walls, ...items.flatMap((i) => [i.top, ...i.faces, i.shadow, ...i.parts.flatMap((p) => [p.top, ...p.faces])])].flat());
  return { viewBox: `${r2(fit.minX)} ${r2(fit.minY)} ${r2(fit.width)} ${r2(fit.height)}`, floor, walls, items };
}

const PAD = 12;
function boxOf(points) {
  const xs = points.map((p) => p[0]); const ys = points.map((p) => p[1]);
  const minX = Math.min(...xs) - PAD; const minY = Math.min(...ys) - PAD;
  return { minX, minY, width: Math.max(...xs) + PAD - minX, height: Math.max(...ys) + PAD - minY };
}

// One fixed picture frame that holds the room at every angle and every tilt from tiltMin to tiltMax, so the room does not grow or shrink during the tour.
// It is worked out from the floor and the top of the tallest thing, turned in 5 degree steps.
export function tourBox(scene, size, tiltMin = 0.42, tiltMax = 0.58) {
  const tall = Math.max(size.h, ...(scene && Array.isArray(scene.items) ? scene.items.map((i) => (finite(i.h) ? i.h : 0)) : [0]));
  const points = [];
  for (const tilt of [tiltMin, 0.5, tiltMax]) {
    for (let a = 0; a < 360; a += 5) {
      const cam = makeCamera(size, a, tilt);
      for (const [x, y] of [[0, 0], [size.w, 0], [size.w, size.l], [0, size.l]]) {
        const p = cam.turn(x, y);
        points.push(cam.project(p, 0), cam.project(p, tall));
      }
    }
  }
  return boxOf(points);
}
