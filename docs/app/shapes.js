// M12 furniture shapes. Each catalogue item has a shape id (docs/config/stickers.json); the shapes are lists of boxes in docs/config/furniture-shapes.json,
// written as fractions of the item's footprint and height: [u0, v0, u1, v1, z0, z1] with 0 to 1 across the width, the depth and the height.
// "Front" is the +y side (down on the plan), "back" is -y. An unknown shape id, or a shape that cannot be built, is a plain box. Every function here is pure.
import shapesRaw from '../config/furniture-shapes.json?v=C20' with { type: 'json' };
import { stickerById, ROTATIONS } from './scene.js?v=C20';

const frac = (v) => typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= 1;
const goodBox = (b) => Array.isArray(b) && b.length === 6 && b.every(frac) && b[0] < b[2] && b[1] < b[3] && b[4] < b[5];

export const BOX_SHAPE = [{ name: 'box', box: [0, 0, 1, 1, 0, 1] }];
// A shape that is not a list of good boxes is left out, so a typo in the file cannot stop the page.
export const SHAPES = new Map(Object.entries(shapesRaw && typeof shapesRaw === 'object' ? shapesRaw : {})
  .filter(([id, list]) => /^[a-z-]+$/.test(id) && Array.isArray(list) && list.length > 0 && list.every((p) => p && goodBox(p.box)))
  .map(([id, list]) => [id, list.map((p) => ({ name: typeof p.name === 'string' ? p.name : 'part', box: [...p.box], round: p.round === true, rounded: p.rounded === true }))]));
if (!SHAPES.has('box')) SHAPES.set('box', BOX_SHAPE.map((p) => ({ ...p, round: false, rounded: false })));

// The shape id of an item type, from the catalogue. Unknown types and unknown shape ids give "box".
export function shapeIdOf(type) {
  const sticker = stickerById(type);
  return sticker && typeof sticker.shape === 'string' && SHAPES.has(sticker.shape) ? sticker.shape : 'box';
}
export const shapeBoxes = (shapeId) => SHAPES.get(shapeId) || SHAPES.get('box');

const r6 = (v) => Math.round(v * 1e6) / 1e6;
const pos = (v) => typeof v === 'number' && Number.isFinite(v) && v > 0;

// The parts of an item as boxes, after its rotation. Each part is { name, dx, dy, w, d, z, h, round }:
//   dx, dy: where the part's centre is, from the item's centre, in room directions; w, d: its size in room directions (already turned);
//   z: its height above the floor; h: its own height. Every part is inside the item's footprint (turned) and below the item's height.
export function parts(item) {
  try {
    if (!item || !pos(item.w) || !pos(item.d) || !pos(item.h)) throw new Error('not an item');
    const turn = ROTATIONS.includes(item.rotation) ? item.rotation : 0;
    const swap = turn === 90 || turn === 270;
    return shapeBoxes(shapeIdOf(item.type)).map((p) => {
      const [u0, v0, u1, v1, z0, z1] = p.box;
      const lx = ((u0 + u1) / 2 - 0.5) * item.w;
      const ly = ((v0 + v1) / 2 - 0.5) * item.d;
      const lw = (u1 - u0) * item.w;
      const ld = (v1 - v0) * item.d;
      const [dx, dy] = turn === 90 ? [-ly, lx] : turn === 180 ? [-lx, -ly] : turn === 270 ? [ly, -lx] : [lx, ly];
      return { name: p.name, dx: r6(dx), dy: r6(dy), w: r6(swap ? ld : lw), d: r6(swap ? lw : ld), z: r6(z0 * item.h), h: r6((z1 - z0) * item.h), round: p.round };
    });
  } catch {
    // Part D: a shape that cannot be built is a plain box (when the item itself has a size), or no parts at all.
    if (item && pos(item.w) && pos(item.d) && pos(item.h)) {
      const swap = item.rotation === 90 || item.rotation === 270;
      return [{ name: 'box', dx: 0, dy: 0, w: swap ? item.d : item.w, d: swap ? item.w : item.d, z: 0, h: item.h, round: false }];
    }
    return [];
  }
}

// The 2D drawing of an item, in the item's own (not turned) coordinates in metres from its centre: a list of { x, y, w, d, round, rounded, level }.
// level 0 is a low part (a base, a leg, an arm), level 1 a high one (a back, a top, a shade). A plain box has no 2D parts: the labelled rectangle is the drawing.
export function outline2d(item) {
  const id = shapeIdOf(item.type);
  if (id === 'box') return [];
  return shapeBoxes(id).map((p) => {
    const [u0, v0, u1, v1, z0, z1] = p.box;
    return { x: r6((u0 - 0.5) * item.w), y: r6((v0 - 0.5) * item.d), w: r6((u1 - u0) * item.w), d: r6((v1 - v0) * item.d), round: p.round, rounded: p.rounded, level: z1 - z0 >= 0.8 || z0 >= 0.5 ? 1 : 0 };
  }).sort((a, b) => a.level - b.level);
}
