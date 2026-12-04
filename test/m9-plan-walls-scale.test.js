// M9 (C13): walls scale with the layout, stay straight, and one that gets too short or leaves the room blocks the change by name.
import test from 'node:test';
import assert from 'node:assert/strict';
import { scalePlan } from '../docs/app/plan-scale.js?v=C16';
import { checkWall } from '../docs/app/walls.js?v=C16';
import * as store from '../docs/app/project-store.js?v=C16';
import { addWall } from '../docs/app/walls.js?v=C16';

const old = { w: 5, l: 4, h: 2.6 };
const base = (walls) => ({ version: 1, room: 'living', items: [], walls });

test('horizontal_and_vertical_walls_stay_horizontal_and_vertical_for_any_new_size', () => {
  const walls = [{ id: 'wall-1', x1: 1, y1: 1.5, x2: 4, y2: 1.5 }, { id: 'wall-2', x1: 2.5, y1: 0.5, x2: 2.5, y2: 3.5 }];
  for (const size of [{ w: 6, l: 4.5, h: 2.6 }, { w: 3.3, l: 7.1, h: 2.6 }, { w: 12, l: 2, h: 2.6 }, { w: 1.7, l: 1.9, h: 2.6 }]) {
    const r = scalePlan(old, size, base(walls));
    for (const w of r.scene.walls) assert.ok(w.x1 === w.x2 || w.y1 === w.y2, JSON.stringify(w));
    assert.equal(r.ok, r.scene.walls.every((w) => checkWall(w, size).ok));
  }
});

test('the_end_points_scale_and_are_on_the_grid', () => {
  const r = scalePlan(old, { w: 7.3, l: 5.9, h: 2.6 }, base([{ id: 'wall-1', x1: 1, y1: 1.5, x2: 4, y2: 1.5 }]));
  const w = r.scene.walls[0];
  for (const k of ['x1', 'y1', 'x2', 'y2']) assert.ok(Math.abs(w[k] * 10 - Math.round(w[k] * 10)) < 1e-9, k);
  assert.deepEqual([w.x1, w.x2], [1.5, 5.8]);
  assert.equal(w.y1, w.y2);
  assert.equal(r.movedWalls, 1);
});

test('a_wall_that_would_become_shorter_than_half_a_metre_blocks_the_change', () => {
  const r = scalePlan(old, { w: 1.5, l: 4, h: 2.6 }, base([{ id: 'wall-1', x1: 1, y1: 1, x2: 2, y2: 1 }]));
  assert.equal(r.ok, false);
  assert.equal(r.text, 'Cannot apply: Wall 1 does not fit');
});

test('walls_are_counted_in_the_preview_text_and_a_single_wall_is_singular', () => {
  const one = scalePlan(old, { w: 6, l: 4, h: 2.6 }, base([{ id: 'wall-1', x1: 2, y1: 0, x2: 2, y2: 3 }]));
  assert.equal(one.text, '1 wall will move');
  const two = scalePlan(old, { w: 6, l: 4, h: 2.6 }, base([{ id: 'wall-1', x1: 2, y1: 0, x2: 2, y2: 3 }, { id: 'wall-2', x1: 0, y1: 1, x2: 2, y2: 1 }]));
  assert.equal(two.text, '2 walls will move');
});

test('applied_through_the_store_the_saved_walls_validate_and_the_old_ones_return_on_undo', () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  store.updateScene(p.id, 'living', (s) => addWall(s, { x1: 2, y1: 0, x2: 2, y2: 3 }));
  assert.equal(store.changePlan(p.id, 'living', { w: '6', l: '4.5', h: '2.6' }).ok, true);
  assert.deepEqual(store.getScene(p.id, 'living').walls, [{ id: 'wall-1', x1: 2.4, y1: 0, x2: 2.4, y2: 3.4 }]);
  store.undo(p.id, 'living');
  assert.deepEqual(store.getScene(p.id, 'living').walls, [{ id: 'wall-1', x1: 2, y1: 0, x2: 2, y2: 3 }]);
  store.remove(p.id);
});
