// M3 (C5): clicking a sticker places it at the room centre (on the 0.1 m grid), selects it, and saves it. A room with no size has no stickers to click.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C12';

function project(size = { w: '5', l: '4', h: '2.6' }) {
  const p = store.create({ name: 'Flat', rooms: ['living', 'bedroom'] }).project;
  if (size) store.setRoomSize(p.id, 'living', size);
  return p;
}

test('a_click_places_the_item_at_the_room_centre', async () => {
  const p = project();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-sticker="sofa"]');
  const items = store.getScene(p.id, 'living').items;
  assert.equal(items.length, 1);
  assert.deepEqual({ type: items[0].type, x: items[0].x, y: items[0].y, rotation: items[0].rotation }, { type: 'sofa', x: 2.5, y: 2, rotation: 0 });
  assert.deepEqual([items[0].w, items[0].d, items[0].h], [2, 0.9, 0.8]);
  assert.equal(app.$$('.plan-item').length, 1);
  assert.equal(app.$('.plan-item').attrs['data-item'], items[0].id);
  assert.equal(app.$('#item-selected').textContent, 'Selected: Sofa');
  assert.equal(app.doc.activeElement.attrs['data-item'], items[0].id);
  store.remove(p.id);
});

test('the_centre_is_snapped_to_the_grid_and_kept_inside', async () => {
  const p = project({ w: '5.3', l: '3.15', h: '2.6' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-sticker="sofa"]');
  const it = store.getScene(p.id, 'living').items[0];
  assert.deepEqual([it.x, it.y], [2.7, 1.6]);
  store.remove(p.id);
});

test('two_clicks_make_two_items_with_different_ids_and_overlap_is_allowed', async () => {
  const p = project();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-sticker="sofa"]');
  app.click('[data-sticker="sofa"]');
  app.click('[data-sticker="armchair"]');
  const items = store.getScene(p.id, 'living').items;
  assert.deepEqual(items.map((i) => i.id), ['sofa-1', 'sofa-2', 'armchair-1']);
  assert.deepEqual([items[0].x, items[0].y], [items[1].x, items[1].y], 'same place: no collision logic');
  assert.equal(app.$$('.plan-item').length, 3);
  store.remove(p.id);
});

test('the_item_is_drawn_as_a_labelled_rectangle_in_proportion_with_rotation', async () => {
  const p = project();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-sticker="sofa"]');
  app.click('#item-rotate');
  const g = app.$('.plan-item');
  const rect = g.querySelector('rect');
  assert.deepEqual([Number(rect.attrs.width), Number(rect.attrs.height)], [80, 36], '2.0 by 0.9 m at 40 units per metre');
  assert.deepEqual([Number(rect.attrs.x), Number(rect.attrs.y)], [-40, -18], 'drawn around its own centre');
  assert.match(g.attrs.transform, /^translate\(110 90\) rotate\(90\)$/);
  assert.equal(g.querySelector('text').textContent, 'Sofa');
  store.remove(p.id);
});

test('a_room_with_no_size_shows_set_the_room_size_first_and_no_stickers', async () => {
  const p = project(null);
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.equal(app.$('#stickers-note').textContent, 'Set the room size first');
  assert.equal(app.$$('[data-sticker]').length, 0);
  assert.equal(app.$$('.plan-item').length, 0);
  store.remove(p.id);
});

test('after_saving_a_size_the_stickers_appear', async () => {
  const p = project(null);
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.type('#size-w', '5'); app.type('#size-l', '4'); app.type('#size-h', '2.6');
  app.submit('#room-form');
  assert.equal(app.$$('[data-sticker]').length, 7);
  assert.equal(app.$('#stickers-note'), null);
  store.remove(p.id);
});
