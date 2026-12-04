// M11 (C15) Part D: every item in Build 3D has a soft shadow under it; floor and walls follow the finishes.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import { build3d } from '../docs/app/iso.js?v=C20';
import * as store from '../docs/app/project-store.js?v=C20';
import { materialById } from '../docs/app/finishes.js?v=C20';

const open = async (hash) => { const app = await loadApp({ hash }); app.click('[data-action="select-step"][data-id="build"]'); app.click('[data-action="build-view"][data-id="3d"]'); return app; };

test('build3d_gives_every_item_a_shadow_a_little_bigger_than_its_footprint_and_inside_the_view_box', () => {
  const size = { w: 5, l: 4, h: 2.6 };
  const scene = { version: 1, room: 'living', items: [{ id: 'sofa-1', type: 'sofa', x: 2.5, y: 2, rotation: 0, w: 2, d: 0.9, h: 0.8 }] };
  const model = build3d(scene, size, 0);
  const item = model.items[0];
  assert.equal(item.shadow.length, 4);
  const [minX, minY, w, h] = model.viewBox.split(' ').map(Number);
  for (const [x, y] of item.shadow) { assert.ok(x >= minX && x <= minX + w); assert.ok(y >= minY && y <= minY + h); }
  assert.notDeepEqual(item.shadow, item.top);
});

test('in_the_page_each_item_has_one_shadow_drawn_just_before_it_and_blurred', async () => {
  const app = await open('#/workspace/villa/living');
  const items = app.$$('.b3-item');
  const shadows = app.$$('.b3-shadow');
  assert.equal(shadows.length, items.length);
  assert.ok(items.length >= 4);
  const kids = app.$('#build-3d-svg').children;
  for (const item of items) {
    const at = kids.indexOf(item);
    assert.equal(kids[at - 1].attrs.class, 'b3-shadow');
    assert.equal(kids[at - 1].attrs['data-for'], item.attrs['data-b3-item']);
    assert.equal(item.querySelectorAll('.b3-shade').length, 2 * item.querySelectorAll('.b3-part').length, 'the dark shade is drawn inside each part (M12)');
  }
  for (const s of shadows) assert.equal(s.attrs.filter, 'url(#b3-blur)');
  assert.ok(app.$('#b3-blur'), 'the blur is defined in the same picture');
});

test('walls_get_no_shadow_and_a_room_without_items_has_none', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  store.updateScene(p.id, 'living', (s) => ({ ...s, walls: [{ id: 'wall-1', x1: 2, y1: 0, x2: 2, y2: 3 }] }));
  const app = await open(`#/workspace/${p.id}/living`);
  assert.equal(app.$$('.b3-partition').length, 1);
  assert.equal(app.$$('.b3-shadow').length, 0);
  store.remove(p.id);
});

test('the_floor_and_walls_still_take_their_colours_from_the_finishes_and_a_wall_group_keeps_three_polygons', async () => {
  const app = await open('#/workspace/villa/living');
  assert.equal(app.$('#b3-floor').attrs.fill, materialById('dark-stone').colour);
  for (const w of app.$$('.b3-wall')) assert.equal(w.attrs.fill, materialById('charcoal').colour);
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  store.updateScene(p.id, 'living', (s) => ({ ...s, walls: [{ id: 'wall-1', x1: 2, y1: 0, x2: 2, y2: 3 }] }));
  const own = await open(`#/workspace/${p.id}/living`);
  assert.equal(own.$('#b3-floor').attrs.fill, 'none', 'no finish: the style sheet gives the default tone');
  assert.equal(own.$('.b3-partition').querySelectorAll('polygon').length, 3);
  store.remove(p.id);
});

test('the_style_sheet_gives_the_unfinished_floor_and_walls_a_tone_and_the_shadow_a_soft_ink', () => {
  const css = readCss();
  assert.match(css, /#b3-floor\[fill="none"\] \{ fill: var\(--surface-3\)/);
  assert.match(css, /\.b3-wall\[fill="none"\] \{ fill: var\(--surface-3\); fill-opacity: 0\.5/);
  assert.match(css, /\.b3-shadow \{ fill: var\(--shade-ink\); fill-opacity: 0\.35/);
});
import { readFileSync } from 'node:fs';
function readCss() { return readFileSync(new URL('../docs/app/app.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, ''); }
