// M3 (C5): the sample items are drawn. M15: on a sample they can be added, picked, moved, rotated and deleted in memory; the store itself still refuses every change.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C20';
import { sampleScene } from '../docs/app/data.js?v=C20';
import { resetAllSamples } from '../docs/app/sample-session.js?v=C20';

test('the_sample_items_are_drawn', async () => {
  for (const [id, room] of [['apartment', 'living'], ['apartment', 'bedroom'], ['villa', 'living'], ['villa', 'bedroom']]) {
    const app = await loadApp({ hash: `#/workspace/${id}/${room}` });
    const drawn = app.$$('.plan-item');
    assert.equal(drawn.length, sampleScene(id, room).items.length, `${id} ${room}`);
    assert.ok(drawn.every((g) => g.querySelector('text').textContent.length > 0 && g.querySelector('rect')), 'labelled rectangles');
  }
});

test('the_stickers_region_lists_the_stickers_on_a_sample', async () => { // M15: was the_stickers_region_shows_the_sample_note_and_no_stickers
  resetAllSamples();
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  assert.equal(app.$('#stickers-note'), null);
  assert.ok(app.$$('[data-sticker]').length > 0);
  assert.ok(app.$('#sticker-list'));
});

test('sample_items_can_be_picked_rotated_and_deleted_in_memory', async () => { // M15: was sample_items_cannot_be_picked_selected_or_dragged
  resetAllSamples();
  const app = await loadApp({ hash: '#/workspace/villa/living' });
  const total = sampleScene('villa', 'living').items.length;
  assert.equal(app.$$('[data-item]').length, total, 'every item has a handle');
  app.click('[data-item]');
  assert.ok(app.$('#item-controls'), 'picking an item shows its controls');
  app.click('#item-rotate');
  app.click('#item-delete');
  assert.equal(app.$$('.plan-item').length, total - 1);
  assert.equal(store.getScene('villa', 'living').items.length, total, 'the original still has every item');
  assert.deepEqual(store.list(), []);
  resetAllSamples();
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
