// M3 (C6) the Build 3D view without a library: a pure projection function. No page, no canvas, no storage.
// The room is looked at from one corner (an isometric style view). The view turns in quarter turns (0 to 3). Everything is plain numbers;
// views.js turns the result into inline SVG. Boxes only: each item is its w, d, h as a box.
import { footprint } from './scene.js?v=C16';
import { wallSolid } from './walls.js?v=C16';
import { parts as itemParts } from './shapes.js?v=C16';

export const UNIT = 30; // drawing units per metre
const COS = Math.sqrt(3) / 2;
const r2 = (n) => Math.round(n * 100) / 100;

// M11 face shading (pure). How dark each face of a box is drawn, from 0 (none) to 1. The top is the lightest; the left and right sides are darker
// (the light comes from above and to the left, so the right side is the darkest). The page draws it as a dark overlay with this opacity.
export function faceShading() {
  return { top: 0, left: 0.22, right: 0.4 };
}
// The opacity of the faces of a wall (they are see-through): the top is the lightest, the sides are more solid.
export function wallShading() {
  return { top: 0.3, left: 0.45, right: 0.6 };
}

export const wrapQuarter = (q) => ((Math.round(q) % 4) + 4) % 4;

// A floor point turned by quarter turns. The room is size.w by size.l; after an odd turn it is size.l by size.w.
export function turnPoint(x, y, size, quarter) {
  switch (wrapQuarter(quarter)) {
    case 1: return { x: size.l - y, y: x };
    case 2: return { x: size.w - x, y: size.l - y };
    case 3: return { x: y, y: size.w - x };
    default: return { x, y };
  }
}

// One 3D point (view floor coordinates x, y and height z, in metres) to the drawing: x goes right and down, y goes left and down, z goes up.
export const iso = (x, y, z) => [r2((x - y) * COS * UNIT), r2(((x + y) / 2 - z) * UNIT)];

// Back to front for the parts of one item. A part is "behind" another when it ends before the other starts along x, along y or going up: the viewer is at the corner
// with the largest x + y and looks down, so such a part can be covered by the other and must be drawn first. Parts of one item never overlap, so this is enough.
// When neither is behind the other (or the answer goes round in a circle) the one with the smaller centre depth, then the lower one, goes first.
const EPS = 1e-9;
export const isBehind = (a, b) => a.box.x1 <= b.box.x0 + EPS || a.box.y1 <= b.box.y0 + EPS || a.box.z1 <= b.box.z0 + EPS;
export function sortParts(list) {
  const left = [...list].sort((a, b) => a.depth - b.depth || a.z - b.z || (a.name < b.name ? -1 : 1));
  const out = [];
  while (left.length) {
    // The first part that nothing still waiting has to be drawn before.
    let at = left.findIndex((e) => !left.some((r) => r !== e && isBehind(r, e) && !isBehind(e, r)));
    if (at < 0) at = 0;
    out.push(left.splice(at, 1)[0]);
  }
  return out;
}

// The picture of one room. scene.items are boxes; size is { w, l, h } (h is the room height, used for the two back walls).
// Returns { viewBox, floor, walls, items }. items are sorted back to front (farthest from the viewer first); each has:
//   id, type, depth, top (4 points), faces (the two side faces the viewer sees), labelAt (a point on the top) for the whole footprint, and
//   parts (M12): the boxes of its shape, back to front, each with name, depth, z, top and faces. A wall has no parts.
export function build3d(scene, size, quarter = 0) {
  const q = wrapQuarter(quarter);
  const W = q % 2 ? size.l : size.w;
  const L = q % 2 ? size.w : size.l;
  const H = size.h;
  const floor = [iso(0, 0, 0), iso(W, 0, 0), iso(W, L, 0), iso(0, L, 0)];
  // The viewer looks from the corner with the largest x + y, so the two walls on x = 0 and y = 0 are at the back.
  const walls = [
    [iso(0, 0, 0), iso(W, 0, 0), iso(W, 0, H), iso(0, 0, H)],
    [iso(0, 0, 0), iso(0, L, 0), iso(0, L, H), iso(0, 0, H)],
  ];
  // M8: partition walls are boxes too (thin, as high as the room), sorted back to front together with the items.
  const solids = [...(scene && Array.isArray(scene.items) ? scene.items : []), ...(scene && Array.isArray(scene.walls) ? scene.walls.map((w) => wallSolid(w, size.h)) : [])];
  const items = solids.map((item) => {
    const c = turnPoint(item.x, item.y, size, q);
    const { fw, fd } = footprint(item);
    const vw = q % 2 ? fd : fw;
    const vd = q % 2 ? fw : fd;
    const x0 = c.x - vw / 2; const x1 = c.x + vw / 2; const y0 = c.y - vd / 2; const y1 = c.y + vd / 2;
    const h = item.h;
    // M12: an item is drawn as the boxes of its shape (a sofa is a seat, a back and two arms). They are sorted back to front like everything else:
    // by depth of the part's centre, then lowest first. A wall is one box. Each part is turned with the view exactly as the whole footprint is.
    const drawn = item.kind === 'wall' ? [] : itemParts(item).map((p) => {
      const pc = turnPoint(item.x + p.dx, item.y + p.dy, size, q);
      const pw = q % 2 ? p.d : p.w;
      const pd = q % 2 ? p.w : p.d;
      const a0 = pc.x - pw / 2; const a1 = pc.x + pw / 2; const b0 = pc.y - pd / 2; const b1 = pc.y + pd / 2;
      const z0 = p.z; const z1 = p.z + p.h;
      return {
        name: p.name,
        depth: r2(pc.x + pc.y),
        z: z0,
        box: { x0: a0, x1: a1, y0: b0, y1: b1, z0, z1 },
        top: [iso(a0, b0, z1), iso(a1, b0, z1), iso(a1, b1, z1), iso(a0, b1, z1)],
        faces: [
          [iso(a1, b0, z0), iso(a1, b1, z0), iso(a1, b1, z1), iso(a1, b0, z1)],
          [iso(a0, b1, z0), iso(a1, b1, z0), iso(a1, b1, z1), iso(a0, b1, z1)],
        ],
      };
    });
    return {
      id: item.id,
      type: item.type,
      kind: item.kind === 'wall' ? 'wall' : 'item',
      depth: r2(c.x + c.y),
      top: [iso(x0, y0, h), iso(x1, y0, h), iso(x1, y1, h), iso(x0, y1, h)],
      faces: [
        [iso(x1, y0, 0), iso(x1, y1, 0), iso(x1, y1, h), iso(x1, y0, h)],
        [iso(x0, y1, 0), iso(x1, y1, 0), iso(x1, y1, h), iso(x0, y1, h)],
      ],
      // M11: a soft shadow on the floor, a little larger than the footprint and pushed to the front and right.
      shadow: [iso(x0 + 0.1, y0 + 0.1, 0), iso(x1 + 0.25, y0 + 0.1, 0), iso(x1 + 0.25, y1 + 0.25, 0), iso(x0 + 0.1, y1 + 0.25, 0)],
      parts: sortParts(drawn),
      labelAt: iso(c.x, c.y, h),
    };
  }).sort((a, b) => a.depth - b.depth || (a.id < b.id ? -1 : 1));
  const points = [...floor, ...walls.flat(), ...items.flatMap((i) => [...i.top, ...i.faces.flat(), ...i.shadow, ...i.parts.flatMap((p) => [...p.top, ...p.faces.flat()])])];
  const xs = points.map((p) => p[0]); const ys = points.map((p) => p[1]);
  const pad = 12;
  const minX = Math.min(...xs) - pad; const minY = Math.min(...ys) - pad;
  const width = Math.max(...xs) + pad - minX; const height = Math.max(...ys) + pad - minY;
  return { viewBox: `${r2(minX)} ${r2(minY)} ${r2(width)} ${r2(height)}`, floor, walls, items };
}
