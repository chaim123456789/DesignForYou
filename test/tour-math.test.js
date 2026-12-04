// M16 (C20): the pure tour maths. Angle runs 0 to 360 smoothly and comes back to the start; tilt stays inside the limits from build-view.json.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { tourAngle, tourTilt, tourDone, cleanTilt, cleanStills, nextStill } from '../docs/app/tour.js?v=C20';
import { build3dFree, tourBox } from '../docs/app/iso-free.js?v=C20';
import { build3d } from '../docs/app/iso.js?v=C20';
import { sampleScene } from '../docs/app/data.js?v=C20';

const file = JSON.parse(readFileSync(new URL('../docs/config/build-view.json', import.meta.url), 'utf8'));
const D = file.tour.durationMs;
const LIM = file.tour.tilt;

test('the_default_duration_is_12_seconds_and_lives_in_build_view_json', () => {
  assert.equal(D, 12000);
  assert.deepEqual(LIM, { min: 0.42, base: 0.5, max: 0.58 });
});

test('the_angle_stays_in_0_to_360_never_goes_back_and_ends_where_it_started', () => {
  let last = -1;
  for (let t = 0; t <= D; t += 100) {
    const a = tourAngle(t, D);
    assert.ok(a >= 0 && a <= 360, `t=${t}`);
    assert.ok(a >= last, `grows at t=${t}`);
    last = a;
  }
  assert.equal(tourAngle(0, D), 0);
  assert.equal(tourAngle(D, D) % 360, 0);
  assert.equal(tourAngle(D * 5, D), 360);
  assert.equal(tourAngle(-50, D), 0);
  assert.equal(tourAngle(NaN, D), 0);
  assert.equal(tourAngle(D / 2, D), 180);
});

test('the_angle_is_smooth_it_eases_in_and_out_with_no_jumps', () => {
  const step = 10;
  let biggest = 0;
  for (let t = 0; t < D; t += step) biggest = Math.max(biggest, tourAngle(t + step, D) - tourAngle(t, D));
  assert.ok(biggest < 0.9, `largest step ${biggest} degrees per 10 ms`);
  assert.ok(tourAngle(100, D) < 0.01 * 360 / 10, 'slow at the start');
  assert.ok(360 - tourAngle(D - 100, D) < 0.01 * 360 / 10, 'slow at the end');
  assert.ok(tourAngle(D / 2 + 10, D) - tourAngle(D / 2, D) > tourAngle(110, D) - tourAngle(100, D), 'faster in the middle');
});

test('a_bad_duration_uses_the_default_of_12_seconds', () => {
  assert.equal(tourAngle(6000, 0), 180);
  assert.equal(tourAngle(6000, -3), 180);
  assert.equal(tourAngle(6000, undefined), 180);
  assert.equal(tourDone(11999, 12000), false);
  assert.equal(tourDone(12000, 12000), true);
});

test('the_tilt_stays_inside_the_limits_and_starts_and_ends_at_the_base', () => {
  let low = Infinity; let high = -Infinity;
  for (let t = 0; t <= D; t += 50) {
    const v = tourTilt(t, D, LIM);
    assert.ok(v >= LIM.min && v <= LIM.max, `t=${t} tilt ${v}`);
    low = Math.min(low, v); high = Math.max(high, v);
  }
  assert.equal(tourTilt(0, D, LIM), LIM.base);
  assert.equal(tourTilt(D, D, LIM), LIM.base);
  assert.equal(tourTilt(D * 3, D, LIM), LIM.base);
  assert.ok(high > LIM.base && low < LIM.base, 'it does lean');
  assert.ok(high - low < 0.2, 'gently');
});

test('bad_limits_fall_back_to_the_defaults_and_stills_are_four_inside_the_limits', () => {
  assert.deepEqual(cleanTilt({ min: 0.9, base: 0.5, max: 0.1 }), { min: 0.42, base: 0.5, max: 0.58 });
  assert.deepEqual(cleanTilt(null), { min: 0.42, base: 0.5, max: 0.58 });
  const stills = cleanStills(file.tour.stillViews, LIM);
  assert.equal(stills.length, 4);
  for (const s of stills) assert.ok(s.tilt >= LIM.min && s.tilt <= LIM.max && s.angle >= 0 && s.angle < 360);
  assert.equal(cleanStills([], LIM).length, 4);
  assert.deepEqual([0, 1, 2, 3].map((n) => nextStill(n)), [1, 2, 3, 0]);
});

test('the_free_renderer_at_a_quarter_turn_draws_the_same_room_as_iso_js', () => {
  const scene = sampleScene('apartment', 'living');
  const size = { w: 5, l: 4, h: 2.6 };
  const sig = (m) => m.items.map((i) => `${i.id}:${i.parts.map((p) => p.name).join('/')}`).join();
  for (let q = 0; q < 4; q += 1) {
    const a = build3d(scene, size, q);
    const b = build3dFree(scene, size, { angle: q * 90, tilt: 0.5 });
    assert.equal(sig(b), sig(a), `quarter ${q}`);
    // iso.js starts the turned room at 0; this file turns it about its centre, so from quarter 1 on the picture is the same but moved, and its corners start elsewhere.
    // Compare the corner sets, not the place or the order.
    const key = (poly, dx, dy) => poly.map(([x, y]) => `${Math.round((x - dx) * 10) / 10},${Math.round((y - dy) * 10) / 10}`).sort().join(' ');
    const left = (m) => Math.min(...m.floor.map((p) => p[0])); const top = (m) => Math.min(...m.floor.map((p) => p[1]));
    assert.equal(key(b.floor, left(b), top(b)), key(a.floor, left(a), top(a)));
    assert.deepEqual(b.items.map((i) => key(i.top, left(b), top(b))), a.items.map((i) => key(i.top, left(a), top(a))));
  }
});

test('one_fixed_frame_holds_the_room_at_every_angle_and_tilt', () => {
  const scene = sampleScene('villa', 'living');
  const size = { w: 7.5, l: 5.5, h: 3.0 };
  const box = tourBox(scene, size, LIM.min, LIM.max);
  for (let a = 0; a < 360; a += 7) {
    for (const tilt of [LIM.min, LIM.base, LIM.max]) {
      const m = build3dFree(scene, size, { angle: a, tilt }, box);
      for (const p of [...m.floor, ...m.walls.flat(), ...m.items.flatMap((i) => i.top)]) {
        assert.ok(p[0] >= box.minX && p[0] <= box.minX + box.width && p[1] >= box.minY && p[1] <= box.minY + box.height, `angle ${a}`);
      }
    }
  }
});
