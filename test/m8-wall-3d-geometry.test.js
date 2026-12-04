// M8 (C12) Part C: walls are thin extruded boxes in the 3D view, sorted back to front with the items.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C19';
import { build3d, UNIT } from '../docs/app/iso.js?v=C19';
import { wallSolid, addWall } from '../docs/app/walls.js?v=C19';

const size = { w: 5, l: 4, h: 2.6 };
const scene = { version: 1, room: 'living', items: [{ id: 'sofa-1', type: 'sofa', x: 1, y: 1, rotation: 0, w: 2, d: 0.9, h: 0.8 }], walls: [{ id: 'wall-1', x1: 2, y1: 0, x2: 2, y2: 3 }, { id: 'wall-2', x1: 1, y1: 3.5, x2: 4, y2: 3.5 }] };

test('wallSolid_is_a_thin_box_as_high_as_the_room', () => {
  assert.deepEqual(wallSolid({ id: 'a', x1: 2, y1: 0, x2: 2, y2: 3 }, 2.6), { id: 'a', type: 'wall', kind: 'wall', x: 2, y: 1.5, rotation: 0, w: 0.1, d: 3, h: 2.6 });
  assert.deepEqual(wallSolid({ id: 'b', x1: 1, y1: 3.5, x2: 4, y2: 3.5 }, 3), { id: 'b', type: 'wall', kind: 'wall', x: 2.5, y: 3.5, rotation: 0, w: 3, d: 0.1, h: 3 });
});

test('build3d_returns_walls_next_to_items_each_with_a_top_and_two_faces_and_the_room_height', () => {
  const model = build3d(scene, size, 0);
  const walls = model.items.filter((i) => i.kind === 'wall');
  assert.deepEqual(walls.map((w) => w.id).sort(), ['wall-1', 'wall-2']);
  assert.equal(model.items.filter((i) => i.kind === 'item').length, 1);
  for (const w of walls) { assert.equal(w.top.length, 4); assert.equal(w.faces.length, 2); }
  const w1 = walls.find((w) => w.id === 'wall-1');
  const rise = w1.faces[0][0][1] - w1.faces[0][3][1];
  assert.equal(Math.round(rise / UNIT * 100) / 100, 2.6, 'its height is the room height');
});

test('the_order_is_back_to_front_across_items_and_walls_together', () => {
  const model = build3d(scene, size, 0);
  const depths = model.items.map((i) => i.depth);
  assert.deepEqual(depths, [...depths].sort((a, b) => a - b));
  assert.equal(model.items.at(-1).id, 'wall-2', 'the wall at the front is drawn last');
  const turned = build3d(scene, size, 2);
  const d2 = turned.items.map((i) => i.depth);
  assert.deepEqual(d2, [...d2].sort((a, b) => a - b));
  assert.notEqual(turned.items.at(-1).id, 'wall-2');
});

test('the_picture_still_fits_in_its_view_box_with_walls_and_a_scene_without_walls_is_unchanged', () => {
  const model = build3d(scene, size, 0);
  const [minX, minY, w, h] = model.viewBox.split(' ').map(Number);
  for (const i of model.items) for (const [x, y] of [...i.top, ...i.faces.flat()]) { assert.ok(x >= minX && x <= minX + w); assert.ok(y >= minY && y <= minY + h); }
  const plain = build3d({ ...scene, walls: undefined }, size, 0);
  assert.equal(plain.items.every((i) => i.kind === 'item'), true);
});

test('in_the_page_each_wall_is_a_group_of_three_polygons_with_no_label', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  store.updateScene(p.id, 'living', (s) => addWall(s, { x1: 2, y1: 0, x2: 2, y2: 3 }));
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-action="select-step"][data-id="build"]');
  app.click('[data-action="build-view"][data-id="3d"]');
  const g = app.$$('#build-3d-svg .b3-partition');
  assert.equal(g.length, 1);
  assert.equal(g[0].attrs['data-b3-item'], 'wall-1');
  assert.equal(g[0].querySelectorAll('polygon').length, 3);
  assert.equal(g[0].querySelectorAll('text').length, 0);
  app.click('[data-action="rotate-view"][data-id="right"]');
  assert.equal(app.$$('#build-3d-svg .b3-partition').length, 1);
  store.remove(p.id);
});
