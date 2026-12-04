// M9 Change plan. A pure function that scales a whole layout to a new room size. No page, no storage, no network.
// Every item centre and every wall end point moves in proportion (x by new width / old width, y by new length / old length) and is snapped to 0.1 m.
// Item sizes do not change. Walls stay horizontal or vertical. The result is valid only if every item and wall fits in the new room; otherwise the names of what does not fit are returned.
import { stickerById, fitsIn, validateScene } from './scene.js?v=C15';
import { checkWall, snap } from './walls.js?v=C15';

const same = (a, b) => Math.abs(a - b) < 1e-9;
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

// scalePlan(oldSize, newSize, scene) -> { ok, scene, movedItems, movedWalls, names, text }
//   ok: every item and wall fits in the new room.   scene: the scaled scene (also returned when not ok, for inspection).
//   names: what does not fit, like ["Sofa", "Wall 1"].   text: the plain-text summary for the Plan step and the chat.
export function scalePlan(oldSize, newSize, scene) {
  const fx = newSize.w / oldSize.w;
  const fy = newSize.l / oldSize.l;
  const items = (scene.items || []).map((i) => ({ ...i, x: snap(i.x * fx), y: snap(i.y * fy) }));
  const walls = Array.isArray(scene.walls) ? scene.walls.map((w) => ({ ...w, x1: snap(w.x1 * fx), y1: snap(w.y1 * fy), x2: snap(w.x2 * fx), y2: snap(w.y2 * fy) })) : null;
  const next = { ...scene, items };
  if (walls) next.walls = walls;
  const label = (i) => (stickerById(i.type) || { label: i.type }).label;
  const labels = items.map(label);
  const names = [];
  items.forEach((item, n) => { if (!fitsIn(item, newSize)) names.push(labels.filter((l) => l === labels[n]).length > 1 ? `${labels[n]} (${item.id})` : labels[n]); });
  (walls || []).forEach((w, n) => { if (!checkWall(w, newSize).ok) names.push(`Wall ${n + 1}`); });
  const movedItems = items.filter((item, n) => !same(item.x, scene.items[n].x) || !same(item.y, scene.items[n].y)).length;
  const movedWalls = (walls || []).filter((w, n) => ['x1', 'y1', 'x2', 'y2'].some((k) => !same(w[k], scene.walls[n][k]))).length;
  let ok = names.length === 0;
  if (ok && !validateScene(next, newSize).ok) { ok = false; names.push('the layout'); }
  const text = ok
    ? ([movedItems ? `${plural(movedItems, 'item', 'items')} will move` : '', movedWalls ? `${plural(movedWalls, 'wall', 'walls')} will move` : ''].filter(Boolean).join(', ') || 'No items or walls will move')
    : `Cannot apply: ${names.join(', ')} ${names.length === 1 ? 'does' : 'do'} not fit`;
  return { ok, scene: next, movedItems, movedWalls, names, text };
}

