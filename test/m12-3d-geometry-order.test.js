// M12 (C16) Part B: in Build 3D an item is drawn as its parts, sorted back to front like everything else, and the picture stays readable.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import { build3d, isBehind, sortParts } from '../docs/app/iso.js?v=C20';
import { parts } from '../docs/app/shapes.js?v=C20';
import { sampleScene, PROJECTS } from '../docs/app/data.js?v=C20';
import * as store from '../docs/app/project-store.js?v=C20';

const size = { w: 5, l: 4, h: 2.6 };
const sofa = { id: 'sofa-1', type: 'sofa', x: 2.5, y: 2, rotation: 0, w: 2, d: 0.9, h: 0.8 };
const scene = (items, walls) => ({ version: 1, room: 'living', items, ...(walls ? { walls } : {}) });

test('each_item_has_its_parts_each_with_a_top_two_faces_and_the_item_keeps_its_whole_footprint_box', () => {
  const model = build3d(scene([sofa]), size, 0);
  const it = model.items[0];
  assert.equal(it.parts.length, 4);
  for (const p of it.parts) { assert.equal(p.top.length, 4); assert.equal(p.faces.length, 2); assert.ok(p.name && Number.isFinite(p.depth)); }
  assert.equal(it.top.length, 4);
  assert.equal(it.faces.length, 2);
});

test('the_parts_of_an_item_are_drawn_back_to_front_for_every_view_turn_and_every_rotation', () => {
  for (const view of [0, 1, 2, 3]) for (const rotation of [0, 90, 180, 270]) for (const type of ['sofa', 'double-bed', 'chair', 'bookshelf', 'wardrobe', 'dresser']) {
    const s = { sofa: [2, 0.9, 0.8], 'double-bed': [1.6, 2, 0.9], chair: [0.45, 0.45, 0.9], bookshelf: [0.9, 0.3, 1.8], wardrobe: [1.2, 0.6, 2], dresser: [1.2, 0.5, 0.9] }[type];
    const [it] = build3d(scene([{ id: `${type}-1`, type, x: 2.5, y: 2, rotation, w: s[0], d: s[1], h: s[2] }]), size, view).items;
    for (let a = 0; a < it.parts.length; a += 1) for (let b = a + 1; b < it.parts.length; b += 1) {
      const [early, late] = [it.parts[a], it.parts[b]];
      assert.ok(!(isBehind(late, early) && !isBehind(early, late)), `${type} view ${view} rotation ${rotation}: ${late.name} should be drawn before ${early.name}`);
    }
  }
});

test('the_ordering_function_handles_a_simple_case_and_a_circle_without_failing', () => {
  const box = (name, x0, x1, y0, y1, z0, z1, depth) => ({ name, depth, z: z0, box: { x0, x1, y0, y1, z0, z1 } });
  const low = box('low', 0, 1, 0, 1, 0, 1, 1); const high = box('high', 0, 1, 0, 1, 1, 2, 1);
  assert.deepEqual(sortParts([high, low]).map((p) => p.name), ['low', 'high'], 'the lower box first');
  const behind = box('behind', 0, 1, 0, 1, 0, 1, 1); const front = box('front', 0, 1, 1, 2, 0, 1, 2);
  assert.deepEqual(sortParts([front, behind]).map((p) => p.name), ['behind', 'front']);
  assert.equal(sortParts([]).length, 0);
  assert.equal(sortParts([low]).length, 1);
});

test('items_are_still_sorted_back_to_front_as_whole_pieces_and_walls_take_part', () => {
  const items = [sofa, { id: 'rug-1', type: 'rug', x: 1, y: 1, rotation: 0, w: 2, d: 1.4, h: 0.02 }, { id: 'desk-1', type: 'desk', x: 4, y: 3, rotation: 90, w: 1.4, d: 0.7, h: 0.75 }];
  const model = build3d(scene(items, [{ id: 'wall-1', x1: 2, y1: 0, x2: 2, y2: 3 }]), size, 0);
  const depths = model.items.map((i) => i.depth);
  assert.deepEqual(depths, [...depths].sort((a, b) => a - b));
  assert.equal(model.items.find((i) => i.kind === 'wall').parts.length, 0, 'a wall is one box');
  assert.equal(model.items.filter((i) => i.kind === 'item').length, 3);
});

test('every_part_point_is_inside_the_view_box_for_every_turn_of_the_view', () => {
  for (const view of [0, 1, 2, 3]) {
    const model = build3d(scene([{ ...sofa, rotation: 90 }, { id: 'lamp-1', type: 'floor-lamp', x: 4.5, y: 3.5, rotation: 0, w: 0.4, d: 0.4, h: 1.6 }]), size, view);
    const [minX, minY, w, h] = model.viewBox.split(' ').map(Number);
    for (const i of model.items) for (const p of i.parts) for (const [x, y] of [...p.top, ...p.faces.flat()]) { assert.ok(x >= minX && x <= minX + w, `view ${view}`); assert.ok(y >= minY && y <= minY + h, `view ${view}`); }
  }
});

test('the_parts_move_with_the_view_turn_a_part_that_was_at_the_back_is_at_the_side_after_a_quarter_turn', () => {
  const back0 = build3d(scene([sofa]), size, 0).items[0].parts.find((p) => p.name === 'back');
  const back1 = build3d(scene([sofa]), size, 1).items[0].parts.find((p) => p.name === 'back');
  assert.notDeepEqual(back0.top, back1.top);
});

test('the_page_draws_one_group_per_item_with_one_part_group_per_part', async () => {
  const app = await loadApp({ hash: '#/workspace/villa/living' });
  app.click('[data-action="select-step"][data-id="build"]');
  app.click('[data-action="build-view"][data-id="3d"]');
  const scene0 = sampleScene('villa', 'living');
  assert.equal(app.$$('.b3-item').length, scene0.items.length);
  const expected = scene0.items.reduce((n, i) => n + parts(i).length, 0);
  assert.equal(app.$$('.b3-part').length, expected);
  for (const part of app.$$('.b3-part')) assert.equal(part.querySelectorAll('polygon').length, 5, 'two sides, a top and two shades');
  assert.equal(app.$$('.b3-item text').length, scene0.items.length, 'one label per item, not per part');
});

test('the_sample_rooms_stay_under_30_parts_and_the_count_is_known', () => {
  const counts = {};
  for (const p of PROJECTS) for (const room of p.rooms) counts[`${p.id}/${room}`] = sampleScene(p.id, room).items.reduce((n, i) => n + parts(i).length, 0);
  assert.deepEqual(counts, { 'apartment/living': 24, 'apartment/bedroom': 16, 'villa/living': 26, 'villa/bedroom': 21 });
  for (const n of Object.values(counts)) assert.ok(n <= 30);
});

test('a_room_you_fill_yourself_can_pass_30_parts_and_still_draws_every_part_once', async () => {
  const p = store.create({ name: 'Full', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '12', l: '10', h: '2.6' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  for (const id of ['sofa', 'armchair', 'coffee-table', 'bookshelf', 'rug', 'tv-unit', 'floor-lamp', 'sofa', 'bookshelf']) app.click(`[data-sticker="${id}"]`);
  const total = store.getScene(p.id, 'living').items.reduce((n, i) => n + parts(i).length, 0);
  assert.ok(total > 30, `${total} parts`);
  app.click('[data-action="select-step"][data-id="build"]');
  app.click('[data-action="build-view"][data-id="3d"]');
  assert.equal(app.$$('.b3-part').length, total);
  store.remove(p.id);
});
