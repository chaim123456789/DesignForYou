// Construction helpers: plain pure functions, no AI, no randomness, no dates. All sizes in metres.
// Every function returns new data and never changes its input.

export const WALL_HEIGHT = 2.4;

const positive = (n) => typeof n === 'number' && Number.isFinite(n) && n > 0;

export function createWall(id, from, to) {
  return { id, from: { x: from.x, y: from.y }, to: { x: to.x, y: to.y }, height: WALL_HEIGHT };
}

export function createFloorSurface(room) {
  if (!room || !positive(room.width) || !positive(room.length)) return undefined;
  const { x, y, width, length } = room;
  return [
    { x, y },
    { x: x + width, y },
    { x: x + width, y: y + length },
    { x, y: y + length },
  ];
}

export function createFloor(scene, level) {
  if (scene.floors.some((f) => f.level === level)) return scene;
  const floor = { id: `floor-${level}`, level, rooms: [], stairs: [] };
  return { ...scene, floors: [...scene.floors, floor].sort((a, b) => a.level - b.level) };
}

function withFloor(scene, floorId, change) {
  if (!scene.floors.some((f) => f.id === floorId)) throw new Error(`Unknown floor: ${floorId}`);
  return { ...scene, floors: scene.floors.map((f) => (f.id === floorId ? change(f) : f)) };
}

export function createRoom(scene, floorId, spec) {
  const { id, type, x, y, width, length } = spec;
  const room = { id, floorId, type, x, y, status: 'waiting_for_size', walls: [] };
  if (width !== undefined) room.width = width;
  if (length !== undefined) room.length = length;
  if (positive(width) && positive(length)) {
    room.status = 'built';
    const c = createFloorSurface(room);
    room.walls = c.map((p, i) => createWall(`${id}-wall-${i + 1}`, p, c[(i + 1) % 4]));
    room.surface = c;
  }
  return withFloor(scene, floorId, (f) => {
    const i = f.rooms.findIndex((r) => r.id === id);
    const rooms = i === -1 ? [...f.rooms, room] : f.rooms.map((r, j) => (j === i ? room : r));
    return { ...f, rooms };
  });
}

export function createStairs(scene, floorId, toFloorId, params) {
  const { kind, x, y, width, run, radius } = params;
  const id = params.id ?? `stairs-${floorId}-${toFloorId}`;
  const sized = kind === 'straight' ? positive(width) && positive(run) : kind === 'circle' ? positive(radius) : false;
  const stairs = { id, fromFloorId: floorId, toFloorId, kind, x, y, status: sized ? 'built' : 'waiting_for_size' };
  if (width !== undefined) stairs.width = width;
  if (run !== undefined) stairs.run = run;
  if (radius !== undefined) stairs.radius = radius;
  return withFloor(scene, floorId, (f) => {
    const i = f.stairs.findIndex((s) => s.id === id);
    const list = i === -1 ? [...f.stairs, stairs] : f.stairs.map((s, j) => (j === i ? stairs : s));
    return { ...f, stairs: list };
  });
}

export function updateRoom(scene, roomId, patch) {
  for (const floor of scene.floors) {
    const old = floor.rooms.find((r) => r.id === roomId);
    if (!old) continue;
    const { id, floorId, status, walls, surface, ...rest } = old;
    const { id: _i, floorId: _f, status: _s, walls: _w, surface: _u, ...clean } = patch;
    return createRoom(scene, floor.id, { id, ...rest, ...clean });
  }
  throw new Error(`Unknown room: ${roomId}`);
}
