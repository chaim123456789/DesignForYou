// M3 (C5): on a sample, items are drawn but cannot be added, moved or deleted. The stickers region says "Sample project. Make my own copy to edit."
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C15';
import { sampleScene } from '../docs/app/data.js?v=C15';

test('the_sample_items_are_drawn', async () => {
  for (const [id, room] of [['apartment', 'living'], ['apartment', 'bedroom'], ['villa', 'living'], ['villa', 'bedroom']]) {
    const app = await loadApp({ hash: `#/workspace/${id}/${room}` });
    const drawn = app.$$('.plan-item');
    assert.equal(drawn.length, sampleScene(id, room).items.length, `${id} ${room}`);
    assert.ok(drawn.every((g) => g.querySelector('text').textContent.length > 0 && g.querySelector('rect')), 'labelled rectangles');
  }
});

test('the_stickers_region_shows_the_sample_note_and_no_stickers', async () => {
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  assert.equal(app.$('#stickers-note').textContent, 'Sample project. Make my own copy to edit.');
  assert.equal(app.$$('[data-sticker]').length, 0);
  assert.equal(app.$('#sticker-list'), null);
});

test('sample_items_cannot_be_picked_selected_or_dragged', async () => {
  const app = await loadApp({ hash: '#/workspace/villa/living' });
  assert.equal(app.$$('[data-item]').length, 0, 'no handle on any item');
  assert.equal(app.$$('.plan-item').every((g) => !('tabindex' in g.attrs)), true);
  const g = app.$('.plan-item');
  const before = g.attrs.transform;
  app.fire(g, 'pointerdown', { clientX: 100, clientY: 100, pointerId: 1 });
  app.fire(g, 'pointermove', { clientX: 200, clientY: 200, pointerId: 1 });
  app.fire(g, 'pointerup', { clientX: 200, clientY: 200, pointerId: 1 });
  app.fire(g, 'click');
  assert.equal(app.$('.plan-item').attrs.transform, before);
  assert.equal(app.$('#item-controls'), null);
  for (const key of ['ArrowRight', 'r', 'Delete']) app.key(key);
  assert.deepEqual(app.$$('.plan-item').length, sampleScene('villa', 'living').items.length);
});

test('the_store_refuses_every_change_to_a_sample_scene', () => {
  for (const id of ['apartment', 'villa', 'sample-living']) {
    const r = store.updateScene(id, 'living', (s) => ({ ...s, items: [] }));
    assert.equal(r.ok, false, id);
    assert.equal(r.errors.project, 'Sample sizes are fixed. Make your own copy to edit.');
  }
  assert.deepEqual(store.list(), []);
});

test('reading_a_sample_scene_gives_a_copy_so_it_cannot_be_changed_by_accident', () => {
  const a = store.getScene('apartment', 'living');
  a.items.length = 0;
  a.items.push({ junk: true });
  assert.equal(store.getScene('apartment', 'living').items.length, sampleScene('apartment', 'living').items.length);
  assert.ok(store.getScene('apartment', 'living').items.every((i) => i.type));
});
