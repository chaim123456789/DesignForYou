// M9 (C13) Part A: scalePlan is a pure function. Item centres and wall end points move in proportion and snap to 0.1 m; item sizes do not change.
import test from 'node:test';
import assert from 'node:assert/strict';
import { scalePlan } from '../docs/app/plan-scale.js?v=C15';

const old = { w: 5, l: 4, h: 2.6 };
const item = (id, type, x, y, o = {}) => ({ id, type, x, y, rotation: 0, w: 1, d: 1, h: 1, ...o });
const scene = () => ({ version: 1, room: 'living', finishes: { floor: 'oak' }, items: [item('sofa-1', 'sofa', 2.5, 3, { w: 2, d: 0.9, h: 0.8 }), item('rug-1', 'rug', 2.5, 2, { w: 2, d: 1.4, h: 0.02 })], walls: [{ id: 'wall-1', x1: 2, y1: 0, x2: 2, y2: 3 }] });

test('centres_and_wall_ends_move_in_proportion_and_snap_to_the_grid', () => {
  const r = scalePlan(old, { w: 6, l: 4.5, h: 2.6 }, scene());
  assert.equal(r.ok, true);
  assert.deepEqual(r.scene.items.map((i) => [i.id, i.x, i.y]), [['sofa-1', 3, 3.4], ['rug-1', 3, 2.3]]);
  assert.deepEqual(r.scene.walls, [{ id: 'wall-1', x1: 2.4, y1: 0, x2: 2.4, y2: 3.4 }]);
});

test('item_sizes_rotation_ids_types_finishes_and_version_do_not_change', () => {
  const before = scene();
  const r = scalePlan(old, { w: 8, l: 6, h: 3 }, before);
  r.scene.items.forEach((i, n) => { for (const k of ['id', 'type', 'rotation', 'w', 'd', 'h']) assert.equal(i[k], before.items[n][k], k); });
  assert.deepEqual(r.scene.finishes, { floor: 'oak' });
  assert.equal(r.scene.version, 1);
  assert.equal(r.scene.room, 'living');
});

test('the_input_is_not_changed', () => {
  const s = scene();
  const copy = JSON.stringify(s);
  scalePlan(old, { w: 6, l: 5, h: 2.6 }, s);
  assert.equal(JSON.stringify(s), copy);
});

test('the_same_size_moves_nothing_and_doubling_doubles_the_distances', () => {
  const same = scalePlan(old, old, scene());
  assert.equal(same.ok, true);
  assert.deepEqual([same.movedItems, same.movedWalls], [0, 0]);
  assert.deepEqual(same.scene, scene());
  const twice = scalePlan({ w: 4, l: 4, h: 2.6 }, { w: 8, l: 8, h: 2.6 }, { version: 1, room: 'living', items: [item('a', 'sofa', 1, 1, { w: 1, d: 1 })] });
  assert.deepEqual([twice.scene.items[0].x, twice.scene.items[0].y], [2, 2]);
});

test('only_a_height_change_moves_nothing', () => {
  const r = scalePlan(old, { w: 5, l: 4, h: 3.2 }, scene());
  assert.equal(r.ok, true);
  assert.equal(r.text, 'No items or walls will move');
});

test('the_result_for_a_valid_plan_validates_as_a_scene_and_a_scene_with_no_walls_gets_none', () => {
  const r = scalePlan(old, { w: 6, l: 5, h: 2.6 }, { version: 1, room: 'living', items: [item('a', 'sofa', 2, 2, { w: 1, d: 1 })] });
  assert.equal('walls' in r.scene, false);
  assert.equal(r.ok, true);
});

test('what_does_not_fit_is_named_and_the_text_says_cannot_apply', () => {
  const r = scalePlan(old, { w: 1.5, l: 4, h: 2.6 }, scene());
  assert.equal(r.ok, false);
  assert.deepEqual(r.names, ['Sofa', 'Rug']);
  assert.equal(r.text, 'Cannot apply: Sofa, Rug do not fit');
});

test('two_items_of_the_same_kind_are_told_apart_by_id', () => {
  const s = { version: 1, room: 'living', items: [item('rug-1', 'rug', 2, 2, { w: 2, d: 1.4 }), item('rug-2', 'rug', 3, 2, { w: 2, d: 1.4 })] };
  assert.deepEqual(scalePlan(old, { w: 1.5, l: 4, h: 2.6 }, s).names, ['Rug (rug-1)', 'Rug (rug-2)']);
});

test('rotation_is_respected_when_checking_the_fit', () => {
  const s = { version: 1, room: 'living', items: [item('sofa-1', 'sofa', 2.5, 2, { w: 2, d: 0.9, rotation: 90 })] };
  assert.equal(scalePlan(old, { w: 5, l: 1.8, h: 2.6 }, s).ok, false, 'turned, it is 2 m deep');
  assert.equal(scalePlan(old, { w: 1.8, l: 4, h: 2.6 }, s).ok, true, 'turned, it is 0.9 m wide');
});
