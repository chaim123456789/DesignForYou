// M4 (C8) Part C: the Furniture tab lists the catalogue items for the room. "Add to room" does exactly what clicking a sticker does.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C18';
import { stickersFor } from '../docs/app/scene.js?v=C18';

const mk = () => { const p = store.create({ name: 'Flat', rooms: ['living', 'bedroom'] }).project; for (const r of ['living', 'bedroom']) store.setRoomSize(p.id, r, { w: '5', l: '4', h: '2.6' }); return p; };

test('the_tab_lists_the_catalogue_items_of_the_room_each_with_add_to_room', async () => {
  const p = mk();
  for (const room of ['living', 'bedroom']) {
    const app = await loadApp({ hash: `#/workspace/${p.id}/${room}` });
    app.click('[data-action="select-step"][data-id="materials"]');
    app.click('[data-action="materials-tab"][data-id="furniture"]');
    const rows = app.$$('#furniture-list li');
    assert.deepEqual(rows.map((r) => r.attrs['data-furniture']), stickersFor(room).map((s) => s.id), room);
    for (const r of rows) assert.equal(r.querySelector('button').textContent, 'Add to room');
  }
  store.remove(p.id);
});

test('add_to_room_gives_the_same_scene_as_clicking_the_sticker_in_plan', async () => {
  const a = mk(); const b = mk();
  const plan = await loadApp({ hash: `#/workspace/${a.id}/living` });
  plan.click('[data-sticker="armchair"]');
  const mat = await loadApp({ hash: `#/workspace/${b.id}/living` });
  mat.click('[data-action="select-step"][data-id="materials"]');
  mat.click('[data-action="materials-tab"][data-id="furniture"]');
  mat.click('[data-action="add-furniture"][data-id="armchair"]');
  assert.deepEqual(store.getScene(b.id, 'living'), store.getScene(a.id, 'living'));
  assert.equal(store.getScene(b.id, 'living').items.length, 1);
  mat.click('[data-action="add-furniture"][data-id="armchair"]');
  assert.deepEqual(store.getScene(b.id, 'living').items.map((i) => i.id), ['armchair-1', 'armchair-2']);
  store.remove(a.id); store.remove(b.id);
});

test('the_preview_shows_the_item_and_the_other_steps_see_it', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-action="select-step"][data-id="materials"]');
  app.click('[data-action="materials-tab"][data-id="furniture"]');
  app.click('[data-action="add-furniture"][data-id="sofa"]');
  assert.equal(app.$$('[data-region="preview"] .plan-item').length, 1);
  assert.equal(app.$('[data-region="preview"] [data-item]'), null, 'still read-only');
  app.click('[data-action="select-step"][data-id="plan"]');
  assert.equal(app.$$('#plan2d-body [data-item]').length, 1);
  store.remove(p.id);
});
