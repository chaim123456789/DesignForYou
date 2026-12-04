// M8 walls. A partition wall is { id, x1, y1, x2, y2 } in metres, kept in the optional scene field walls (scene version stays 1).
// Axis-aligned only (horizontal or vertical), on the 0.1 m grid, at least 0.5 m long, with both ends inside the room.
// Thickness is fixed at 0.1 m and the height is the room height (neither is stored). Every function here is pure (no page, no storage, no network).
export const WALL_THICKNESS = 0.1;
export const WALL_MIN = 0.5;
const EPS = 1e-6;

export const MESSAGES = {
  short: 'A wall must be at least 0.5 m long.',
  outside: 'A wall must be inside the room.',
  straight: 'A wall must be straight: horizontal or vertical.',
  number: 'Use numbers for the wall points.',
};

const num = (v) => typeof v === 'number' && Number.isFinite(v);
export const snap = (v) => Math.round(v * 10) / 10;
const onGrid = (v) => Math.abs(v * 10 - Math.round(v * 10)) < EPS;

// The end point moved onto the dominant axis: the wall goes along the direction the pointer moved most. Both points are snapped to the grid.
export function axisSnap(start, end) {
  const a = { x: snap(start.x), y: snap(start.y) };
  const b = { x: snap(end.x), y: snap(end.y) };
  return Math.abs(b.x - a.x) >= Math.abs(b.y - a.y) ? { x1: a.x, y1: a.y, x2: b.x, y2: a.y } : { x1: a.x, y1: a.y, x2: a.x, y2: b.y };
}

export const wallLength = (w) => Math.abs(w.x2 - w.x1) + Math.abs(w.y2 - w.y1);
const insideRoom = (w, size) => [w.x1, w.x2].every((x) => x >= -EPS && x <= size.w + EPS) && [w.y1, w.y2].every((y) => y >= -EPS && y <= size.l + EPS);

// Checks the shape of one wall against the room size { w, l, h }. Returns { ok, error } with the first problem in plain words.
export function checkWall(wall, size) {
  if (!wall || typeof wall !== 'object' || !['x1', 'y1', 'x2', 'y2'].every((k) => num(wall[k]))) return { ok: false, error: MESSAGES.number };
  if (!['x1', 'y1', 'x2', 'y2'].every((k) => onGrid(wall[k]))) return { ok: false, error: MESSAGES.straight };
  const horizontal = Math.abs(wall.y1 - wall.y2) < EPS;
  const vertical = Math.abs(wall.x1 - wall.x2) < EPS;
  if (!horizontal && !vertical) return { ok: false, error: MESSAGES.straight };
  if (wallLength(wall) < WALL_MIN - EPS) return { ok: false, error: MESSAGES.short };
  if (!size || !num(size.w) || !num(size.l) || !insideRoom(wall, size)) return { ok: false, error: MESSAGES.outside };
  return { ok: true, error: '' };
}

// A new wall from two clicked points: the end snaps to the dominant axis. Returns { ok, wall } or { ok: false, error }. The id is given later by addWall.
export function buildWall(start, end, size) {
  if (!start || !end || !num(start.x) || !num(start.y) || !num(end.x) || !num(end.y)) return { ok: false, error: MESSAGES.number };
  const wall = axisSnap(start, end);
  const check = checkWall(wall, size);
  return check.ok ? { ok: true, wall } : { ok: false, error: check.error };
}

const freshId = (walls) => { let n = walls.length + 1; while (walls.some((w) => w.id === `wall-${n}`)) n += 1; return `wall-${n}`; };
const copyWalls = (walls) => walls.map((w) => ({ ...w }));

// Changes for the store's updateScene. Each returns a new scene, or null when nothing changes.
export function addWall(scene, wall) {
  if (!scene || !wall) return null;
  const walls = Array.isArray(scene.walls) ? copyWalls(scene.walls) : [];
  walls.push({ id: freshId(walls), x1: wall.x1, y1: wall.y1, x2: wall.x2, y2: wall.y2 });
  return { ...scene, items: scene.items.map((i) => ({ ...i })), walls };
}
export function deleteWall(scene, id) {
  if (!scene || !Array.isArray(scene.walls) || !scene.walls.some((w) => w.id === id)) return null;
  const out = { ...scene, items: scene.items.map((i) => ({ ...i })), walls: copyWalls(scene.walls).filter((w) => w.id !== id) };
  if (!out.walls.length) delete out.walls;
  return out;
}

// Validates the walls field of a scene. Returns a list of messages (empty when fine). A room with no size cannot hold walls.
export function validateWalls(walls, size) {
  if (!Array.isArray(walls)) return ['walls must be a list.'];
  const errors = [];
  const seen = new Set();
  walls.forEach((w, n) => {
    const at = `walls[${n}]`;
    if (!w || typeof w !== 'object' || Array.isArray(w)) { errors.push(`${at} is not an object.`); return; }
    if (typeof w.id !== 'string' || !w.id) errors.push(`${at}: id must be text.`);
    else if (seen.has(w.id)) errors.push(`${at}: id ${w.id} is used twice.`);
    else seen.add(w.id);
    const extra = Object.keys(w).filter((k) => !['id', 'x1', 'y1', 'x2', 'y2'].includes(k));
    if (extra.length) errors.push(`${at}: ${extra.join(', ')} does not belong in a wall.`);
    const check = checkWall(w, size);
    if (!check.ok) errors.push(`${at}: ${check.error}`);
  });
  return errors;
}

// "Wall 1: 2.0,0.0 to 2.0,3.0" (n is the place in the list, from 0).
export const wallLabel = (wall, n) => `Wall ${n + 1}: ${wall.x1.toFixed(1)},${wall.y1.toFixed(1)} to ${wall.x2.toFixed(1)},${wall.y2.toFixed(1)}`;

// After a room size change: the first wall that would fall outside the new size, as { wall, n }, or null.
export function firstWallOutside(walls, size) {
  const list = Array.isArray(walls) ? walls : [];
  for (let n = 0; n < list.length; n += 1) if (!insideRoom(list[n], size)) return { wall: list[n], n };
  return null;
}

// A wall as a box for the 3D view: centre, footprint and height. The height is the room height.
export function wallSolid(wall, roomHeight) {
  const horizontal = Math.abs(wall.y1 - wall.y2) < EPS;
  const cx = (wall.x1 + wall.x2) / 2;
  const cy = (wall.y1 + wall.y2) / 2;
  return { id: wall.id, type: 'wall', kind: 'wall', x: cx, y: cy, rotation: 0, w: horizontal ? Math.abs(wall.x2 - wall.x1) : WALL_THICKNESS, d: horizontal ? WALL_THICKNESS : Math.abs(wall.y2 - wall.y1), h: roomHeight };
}
