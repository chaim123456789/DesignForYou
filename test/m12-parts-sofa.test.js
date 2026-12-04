// M12 (C16) Part B: sofa = seat + back + two arms, built from the item's footprint and height, and turned with the item.
import test from 'node:test';
import assert from 'node:assert/strict';
import { parts } from '../docs/app/shapes.js?v=C16';

const sofa = (rotation = 0) => ({ id: 'sofa-1', type: 'sofa', x: 2, y: 2, rotation, w: 2, d: 0.9, h: 0.8 });
const by = (list, name) => list.find((p) => p.name === name);

test('four_parts_a_back_a_seat_and_two_arms', () => {
  assert.deepEqual(parts(sofa()).map((p) => p.name).sort(), ['arm-left', 'arm-right', 'back', 'seat']);
});

test('at_rotation_0_the_back_is_along_the_back_edge_and_the_arms_are_at_the_two_ends', () => {
  const p = parts(sofa());
  const back = by(p, 'back');
  assert.equal(back.w, 2);
  assert.ok(back.dy < 0, 'the back is on the far (-y) side');
  assert.equal(back.h, 0.8, 'the back is as high as the sofa');
  const [l, r] = [by(p, 'arm-left'), by(p, 'arm-right')];
  assert.ok(l.dx < 0 && r.dx > 0);
  assert.equal(l.dx, -r.dx, 'the arms are mirror images');
  assert.ok(l.h < back.h && l.h > by(p, 'seat').h, 'the arms are higher than the seat and lower than the back');
});

test('the_seat_sits_between_the_arms_and_in_front_of_the_back_without_overlap', () => {
  const p = parts(sofa());
  const seat = by(p, 'seat');
  assert.ok(seat.dx - seat.w / 2 >= by(p, 'arm-left').dx + by(p, 'arm-left').w / 2 - 1e-9);
  assert.ok(seat.dx + seat.w / 2 <= by(p, 'arm-right').dx - by(p, 'arm-right').w / 2 + 1e-9);
  assert.ok(seat.dy - seat.d / 2 >= by(p, 'back').dy + by(p, 'back').d / 2 - 1e-9);
  assert.equal(seat.z, 0);
});

test('turned_90_degrees_the_back_moves_to_the_right_side_and_the_sizes_swap', () => {
  const p = parts(sofa(90));
  const back = by(p, 'back');
  assert.ok(back.dx > 0 && Math.abs(back.dy) < 1e-9, 'the back is on the +x side');
  assert.deepEqual([back.w, back.d], [0.27, 2]);
  assert.ok(by(p, 'arm-left').dy < 0 && by(p, 'arm-right').dy > 0 || by(p, 'arm-left').dy > 0 && by(p, 'arm-right').dy < 0);
});

test('180_and_270_put_the_back_on_the_front_and_the_left', () => {
  assert.ok(by(parts(sofa(180)), 'back').dy > 0);
  assert.ok(by(parts(sofa(270)), 'back').dx < 0);
});

test('the_armchair_is_the_same_kind_of_shape_with_thicker_arms', () => {
  const chair = parts({ type: 'armchair', x: 1, y: 1, rotation: 0, w: 0.9, d: 0.9, h: 0.8 });
  assert.deepEqual(chair.map((p) => p.name).sort(), ['arm-left', 'arm-right', 'back', 'seat']);
  assert.ok(by(chair, 'arm-left').w > by(parts(sofa()), 'arm-left').w / 2);
});

test('parts_is_pure_and_returns_new_objects_each_time', () => {
  const item = sofa();
  const before = JSON.stringify(item);
  const a = parts(item);
  a[0].w = 99;
  assert.equal(JSON.stringify(item), before);
  assert.notEqual(parts(item)[0].w, 99);
});
