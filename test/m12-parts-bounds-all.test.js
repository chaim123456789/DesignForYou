// M12 (C16) Part B: every part of every catalogue item stays inside its footprint and its height, after all four rotations. Parts of one item never overlap.
import test from 'node:test';
import assert from 'node:assert/strict';
import { STICKERS, footprint, ROTATIONS } from '../docs/app/scene.js?v=C19';
import { parts } from '../docs/app/shapes.js?v=C19';

const EPS = 1e-6;
const item = (s, rotation) => ({ id: `${s.id}-1`, type: s.id, x: 3, y: 2.5, rotation, w: s.w, d: s.d, h: s.h });

test('there_are_thirteen_items_and_four_rotations_checked', () => {
  assert.equal(STICKERS.length, 13);
  assert.deepEqual(ROTATIONS, [0, 90, 180, 270]);
});

for (const s of STICKERS) {
  test(`${s.id}_stays_inside_its_footprint_and_height_in_all_four_rotations`, () => {
    for (const rotation of ROTATIONS) {
      const it = item(s, rotation);
      const { fw, fd } = footprint(it);
      const list = parts(it);
      assert.ok(list.length >= 1, `${s.id} ${rotation}`);
      for (const p of list) {
        const where = `${s.id} ${rotation} ${p.name}`;
        assert.ok(p.w > 0 && p.d > 0 && p.h > 0, `${where}: a real box`);
        assert.ok(p.dx - p.w / 2 >= -fw / 2 - EPS && p.dx + p.w / 2 <= fw / 2 + EPS, `${where}: inside the width`);
        assert.ok(p.dy - p.d / 2 >= -fd / 2 - EPS && p.dy + p.d / 2 <= fd / 2 + EPS, `${where}: inside the depth`);
        assert.ok(p.z >= -EPS && p.z + p.h <= s.h + EPS, `${where}: inside the height`);
      }
      assert.ok(Math.max(...list.map((p) => p.z + p.h)) >= s.h - EPS, `${s.id} ${rotation}: something reaches the full height`);
    }
  });

  test(`${s.id}_has_parts_that_do_not_overlap_each_other_so_the_drawing_order_is_safe`, () => {
    for (const rotation of ROTATIONS) {
      const list = parts(item(s, rotation));
      for (let a = 0; a < list.length; a += 1) for (let b = a + 1; b < list.length; b += 1) {
        const [p, q] = [list[a], list[b]];
        const ox = Math.min(p.dx + p.w / 2, q.dx + q.w / 2) - Math.max(p.dx - p.w / 2, q.dx - q.w / 2);
        const oy = Math.min(p.dy + p.d / 2, q.dy + q.d / 2) - Math.max(p.dy - p.d / 2, q.dy - q.d / 2);
        const oz = Math.min(p.z + p.h, q.z + q.h) - Math.max(p.z, q.z);
        assert.ok(!(ox > EPS && oy > EPS && oz > EPS), `${s.id} ${rotation}: ${p.name} overlaps ${q.name}`);
      }
    }
  });
}

test('turning_keeps_the_total_volume_of_the_parts', () => {
  for (const s of STICKERS) {
    const volume = (rotation) => parts(item(s, rotation)).reduce((n, p) => n + p.w * p.d * p.h, 0);
    for (const rotation of [90, 180, 270]) assert.ok(Math.abs(volume(rotation) - volume(0)) < 1e-4, `${s.id} ${rotation}`);
  }
});
