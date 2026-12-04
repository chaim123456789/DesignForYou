// M8 (C12): both points snap to 0.1 m and the end point snaps to the dominant axis.
import test from 'node:test';
import assert from 'node:assert/strict';
import { axisSnap, buildWall, snap } from '../docs/app/walls.js?v=C17';

const size = { w: 5, l: 4, h: 2.6 };

test('the_end_goes_onto_the_axis_the_pointer_moved_most', () => {
  assert.deepEqual(axisSnap({ x: 1, y: 1 }, { x: 3, y: 1.4 }), { x1: 1, y1: 1, x2: 3, y2: 1 });
  assert.deepEqual(axisSnap({ x: 1, y: 1 }, { x: 1.4, y: 3 }), { x1: 1, y1: 1, x2: 1, y2: 3 });
  assert.deepEqual(axisSnap({ x: 3, y: 3 }, { x: 1, y: 2.5 }), { x1: 3, y1: 3, x2: 1, y2: 3 }, 'to the left');
  assert.deepEqual(axisSnap({ x: 3, y: 3 }, { x: 2.8, y: 1 }), { x1: 3, y1: 3, x2: 3, y2: 1 }, 'upwards');
});

test('an_exact_diagonal_goes_horizontal', () => {
  assert.deepEqual(axisSnap({ x: 1, y: 1 }, { x: 3, y: 3 }), { x1: 1, y1: 1, x2: 3, y2: 1 });
});

test('points_are_snapped_to_the_grid_first', () => {
  assert.equal(snap(2.04), 2);
  assert.equal(snap(2.06), 2.1);
  assert.deepEqual(axisSnap({ x: 1.04, y: 0.96 }, { x: 3.02, y: 1.2 }), { x1: 1, y1: 1, x2: 3, y2: 1 });
  const made = buildWall({ x: 1.04, y: 0.96 }, { x: 3.26, y: 1.2 }, size);
  assert.deepEqual(made, { ok: true, wall: { x1: 1, y1: 1, x2: 3.3, y2: 1 } });
});

test('a_built_wall_is_always_horizontal_or_vertical', () => {
  for (let i = 0; i < 40; i += 1) {
    const a = { x: (i * 7) % 50 / 10, y: (i * 3) % 40 / 10 };
    const b = { x: (i * 11) % 50 / 10, y: (i * 13) % 40 / 10 };
    const w = axisSnap(a, b);
    assert.ok(w.x1 === w.x2 || w.y1 === w.y2, JSON.stringify(w));
  }
});

test('buildWall_does_not_change_its_inputs_and_rejects_bad_points', () => {
  const a = { x: 1, y: 1 }; const b = { x: 3, y: 1 };
  buildWall(a, b, size);
  assert.deepEqual(a, { x: 1, y: 1 });
  assert.equal(buildWall(null, b, size).ok, false);
  assert.equal(buildWall({ x: 'a', y: 1 }, b, size).ok, false);
});
