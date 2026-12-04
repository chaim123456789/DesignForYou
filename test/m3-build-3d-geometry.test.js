// M3 (C6): the 3D view is drawn without a library from a pure projection. Item count, back-to-front order, and rotation changing the projection.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { build3d, wrapQuarter, turnPoint, iso } from '../docs/app/iso.js?v=C18';
import { sampleScene } from '../docs/app/data.js?v=C18';
import { loadApp } from './helpers/stub-dom.js';

const SIZE = { w: 7.5, l: 5.5, h: 3 };
const scene = sampleScene('villa', 'living');

test('one_box_per_item_plus_a_floor_and_two_back_walls', () => {
  const m = build3d(scene, SIZE, 0);
  assert.equal(m.items.length, scene.items.length);
  assert.equal(m.floor.length, 4);
  assert.equal(m.walls.length, 2);
  for (const i of m.items) { assert.equal(i.top.length, 4); assert.equal(i.faces.length, 2); assert.ok(i.faces.every((f) => f.length === 4)); }
  assert.deepEqual(m.items.map((i) => i.id).sort(), scene.items.map((i) => i.id).sort());
});

test('items_are_sorted_back_to_front', () => {
  for (const q of [0, 1, 2, 3]) {
    const m = build3d(scene, SIZE, q);
    const depths = m.items.map((i) => i.depth);
    assert.deepEqual(depths, [...depths].sort((a, b) => a - b), `turn ${q}`);
    // The depth is x + y in view space, so the item nearest the viewer corner is last.
    const turned = scene.items.map((i) => ({ id: i.id, d: turnPoint(i.x, i.y, SIZE, q) })).map((i) => ({ id: i.id, depth: Math.round((i.d.x + i.d.y) * 100) / 100 }));
    assert.equal(m.items[m.items.length - 1].depth, Math.max(...turned.map((t) => t.depth)));
    assert.equal(m.items[0].depth, Math.min(...turned.map((t) => t.depth)));
  }
});

test('a_box_is_extruded_upwards_by_its_height', () => {
  const one = { version: 1, room: 'living', items: [{ id: 'a', type: 'sofa', x: 3, y: 3, rotation: 0, w: 2, d: 1, h: 0.8 }] };
  const m = build3d(one, SIZE, 0);
  const [top] = [m.items[0].top];
  const base = m.items[0].faces[1]; // the front face: bottom edge first two points, top edge last two
  assert.ok(Math.abs((base[0][1] - base[3][1]) - 0.8 * 30) < 0.02, 'one metre is 30 units, so 0.8 m is 24 units');
  assert.deepEqual(top[3], base[3], 'the top face starts where the front face ends');
});

test('turning_the_view_changes_every_projected_point', () => {
  const a = JSON.stringify(build3d(scene, SIZE, 0).items.map((i) => [i.id, i.top]));
  const seen = new Set([a]);
  for (const q of [1, 2, 3]) seen.add(JSON.stringify(build3d(scene, SIZE, q).items.map((i) => [i.id, i.top])));
  assert.equal(seen.size, 4, 'four turns, four different pictures');
  assert.equal(JSON.stringify(build3d(scene, SIZE, 4).items.map((i) => [i.id, i.top])), a, 'four quarter turns come back to the start');
  assert.equal(JSON.stringify(build3d(scene, SIZE, -1)), JSON.stringify(build3d(scene, SIZE, 3)));
});

test('an_items_own_rotation_changes_its_box', () => {
  const at = (rotation) => ({ version: 1, room: 'living', items: [{ id: 'a', type: 'sofa', x: 3, y: 3, rotation, w: 2, d: 1, h: 0.8 }] });
  const flat = build3d(at(0), SIZE, 0).items[0].top;
  const turned = build3d(at(90), SIZE, 0).items[0].top;
  assert.notDeepEqual(flat, turned);
  assert.deepEqual(build3d(at(180), SIZE, 0).items[0].top, flat, 'a half turn of a box looks the same');
  // The same box seen with the view turned 90 equals the item turned 90 seen from the front, apart from where it sits.
  const widthOf = (top) => Math.abs(top[1][0] - top[0][0]);
  assert.ok(Math.abs(widthOf(flat) - 2 * 0.866 * 30) < 0.02);
  assert.ok(Math.abs(widthOf(turned) - 1 * 0.866 * 30) < 0.02);
});

test('the_two_back_walls_stand_at_the_far_corner_and_the_view_box_holds_everything', () => {
  for (const q of [0, 1, 2, 3]) {
    const m = build3d(scene, SIZE, q);
    const [minX, minY, w, h] = m.viewBox.split(' ').map(Number);
    const all = [...m.floor, ...m.walls.flat(), ...m.items.flatMap((i) => [...i.top, ...i.faces.flat()])];
    for (const [x, y] of all) assert.ok(x >= minX && x <= minX + w && y >= minY && y <= minY + h, `turn ${q}`);
    const corner = iso(0, 0, 0);
    assert.ok(m.walls.every((wall) => wall.some((p) => p[0] === corner[0] && p[1] === corner[1])), 'both walls meet at the back corner');
  }
  assert.equal(wrapQuarter(5), 1);
  assert.deepEqual(turnPoint(1, 2, SIZE, 1), { x: 5.5 - 2, y: 1 });
});

test('the_svg_in_the_page_has_one_group_per_item_in_back_to_front_order_and_two_walls', async () => {
  const app = await loadApp({ hash: '#/workspace/villa/living' });
  app.click('[data-action="select-step"][data-id="build"]');
  app.click('[data-action="build-view"][data-id="3d"]');
  const groups = app.$$('.b3-item');
  assert.equal(groups.length, scene.items.length);
  const depths = groups.map((g) => Number(g.attrs['data-depth']));
  assert.deepEqual(depths, [...depths].sort((a, b) => a - b));
  assert.equal(app.$$('.b3-wall').length, 2);
  assert.ok(app.$('#b3-floor'));
  // M12: an item is drawn as the parts of its shape; every part has two side faces and a top (and its shade)
  assert.ok(groups.every((g) => g.querySelectorAll('.b3-part').length >= 1 && g.querySelectorAll('.b3-part').every((part) => part.querySelectorAll('.b3-face').length === 3)), 'two side faces and a top, for every part');
});

test('no_library_and_no_canvas', () => {
  const files = ['iso.js', 'views.js', 'app.js'].map((f) => readFileSync(new URL(`../docs/app/${f}`, import.meta.url), 'utf8').replace(/\/\/.*$/gm, ''));
  for (const src of files) assert.doesNotMatch(src, /three|THREE|<canvas|getContext|WebGL|babylon|d3\b/i);
  assert.match(files[0], /export function build3d/);
});
