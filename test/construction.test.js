import test from 'node:test';
import assert from 'node:assert/strict';
import { createFloor, createRoom, createFloorSurface, createStairs, updateRoom } from '../src/construction/index.js';

const base = () => createFloor(createFloor({ floors: [] }, 1), 0);
const room = (s, id) => s.floors.flatMap((f) => f.rooms).find((r) => r.id === id);

test('createFloor_adds_level', () => {
  const s = base();
  assert.deepEqual(s.floors.map((f) => f.level), [0, 1]);
  assert.equal(createFloor(s, 1).floors.length, 2);
});

test('createRoom_without_size_returns_waiting_for_size', () => {
  const r = room(createRoom(base(), 'floor-0', { id: 'living', type: 'living', x: 0, y: 0 }), 'living');
  assert.equal(r.status, 'waiting_for_size');
  assert.equal(r.walls.length, 0);
  assert.equal(r.surface, undefined);
});

test('createRoom_with_size_builds_four_walls', () => {
  const r = room(createRoom(base(), 'floor-0', { id: 'bed', type: 'bedroom', x: 1, y: 2, width: 4, length: 3 }), 'bed');
  assert.equal(r.status, 'built');
  assert.equal(r.walls.length, 4);
  assert.ok(r.walls.every((w) => w.height === 2.4));
  assert.equal(r.surface.length, 4);
});

test('createFloorSurface_undefined_without_size', () => {
  assert.equal(createFloorSurface({ x: 0, y: 0 }), undefined);
  assert.equal(createFloorSurface({ x: 0, y: 0, width: 0, length: 3 }), undefined);
  assert.equal(createFloorSurface({ x: 0, y: 0, width: 2, length: 3 }).length, 4);
});

test('createStairs_straight_links_floors', () => {
  const s = createStairs(base(), 'floor-0', 'floor-1', { kind: 'straight', x: 0, y: 0, width: 1, run: 3 });
  const st = s.floors[0].stairs[0];
  assert.equal(st.status, 'built');
  assert.equal(st.fromFloorId, 'floor-0');
  assert.equal(st.toFloorId, 'floor-1');
});

test('createStairs_circle_links_floors', () => {
  const s = createStairs(base(), 'floor-0', 'floor-1', { kind: 'circle', x: 0, y: 0, radius: 1.2 });
  const st = s.floors[0].stairs[0];
  assert.equal(st.status, 'built');
  assert.equal(st.toFloorId, 'floor-1');
});

test('createStairs_without_size_waiting_for_size', () => {
  for (const p of [{ kind: 'straight', x: 0, y: 0, width: 1 }, { kind: 'circle', x: 0, y: 0 }]) {
    const st = createStairs(base(), 'floor-0', 'floor-1', p).floors[0].stairs[0];
    assert.equal(st.status, 'waiting_for_size');
  }
});

test('updateRoom_adding_size_builds_room', () => {
  const s1 = createRoom(base(), 'floor-0', { id: 'living', type: 'living', x: 0, y: 0 });
  const s2 = updateRoom(s1, 'living', { width: 5, length: 4 });
  assert.equal(room(s2, 'living').status, 'built');
  assert.equal(room(s2, 'living').walls.length, 4);
  assert.equal(room(s1, 'living').walls.length, 0);
  assert.equal(s2.floors[0].rooms.length, 1);
});

test('same_input_same_output', () => {
  const run = () => updateRoom(createStairs(createRoom(base(), 'floor-0', { id: 'a', type: 'living', x: 0, y: 0, width: 3, length: 3 }), 'floor-0', 'floor-1', { kind: 'circle', x: 0, y: 0, radius: 1 }), 'a', { width: 4 });
  assert.equal(JSON.stringify(run()), JSON.stringify(run()));
});
