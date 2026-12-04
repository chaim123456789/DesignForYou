// M12 (C16) Part B: double bed = base + headboard + two pillows.
import test from 'node:test';
import assert from 'node:assert/strict';
import { parts } from '../docs/app/shapes.js?v=C18';

const bed = (rotation = 0) => ({ id: 'double-bed-1', type: 'double-bed', x: 2, y: 2, rotation, w: 1.6, d: 2.0, h: 0.9 });
const by = (list, name) => list.find((p) => p.name === name);

test('four_parts_a_base_a_headboard_and_two_pillows', () => {
  assert.deepEqual(parts(bed()).map((p) => p.name).sort(), ['base', 'headboard', 'pillow-left', 'pillow-right']);
});

test('the_headboard_is_at_the_head_end_thin_and_as_high_as_the_bed', () => {
  const p = parts(bed());
  const head = by(p, 'headboard');
  assert.ok(head.dy < 0);
  assert.equal(head.w, 1.6);
  assert.ok(head.d < 0.3);
  assert.equal(head.h, 0.9);
  assert.ok(by(p, 'base').h < head.h, 'the base is lower than the headboard');
});

test('the_pillows_lie_on_the_base_near_the_head_side_by_side', () => {
  const p = parts(bed());
  const [l, r] = [by(p, 'pillow-left'), by(p, 'pillow-right')];
  assert.equal(l.z, by(p, 'base').h, 'they start where the base ends');
  assert.ok(l.dx < 0 && r.dx > 0 && l.dx === -r.dx);
  assert.ok(l.dy < 0 && l.dy === r.dy, 'near the head');
  assert.ok(l.h > 0 && l.h < by(p, 'base').h);
});

test('turned_90_degrees_the_head_end_is_at_the_right_and_the_pillows_still_lie_on_the_base', () => {
  const p = parts(bed(90));
  assert.ok(by(p, 'headboard').dx > 0);
  assert.ok(by(p, 'headboard').w < 0.3);
  assert.equal(by(p, 'headboard').d, 1.6);
  assert.equal(by(p, 'pillow-left').z, by(p, 'base').h);
  assert.deepEqual([by(p, 'base').w, by(p, 'base').d].map((v) => Math.round(v * 100) / 100), [1.84, 1.6]);
});

test('the_whole_bed_covers_its_footprint_between_headboard_and_foot', () => {
  const p = parts(bed());
  const head = by(p, 'headboard'); const base = by(p, 'base');
  assert.ok(Math.abs((head.dy - head.d / 2) - (-1)) < 1e-9, 'the head end is at the back edge');
  assert.ok(Math.abs((base.dy + base.d / 2) - 1) < 1e-9, 'the foot is at the front edge');
});
