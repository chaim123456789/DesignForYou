// M6 (C10) Part B: on a sample Undo and Redo are always disabled.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C12';
import { sampleScene } from '../docs/app/data.js?v=C12';

test('the_store_never_offers_history_for_a_sample', () => {
  for (const id of ['apartment', 'villa', 'sample-living']) {
    assert.equal(store.canUndo(id, 'living'), false);
    assert.equal(store.canRedo(id, 'living'), false);
    assert.equal(store.undo(id, 'living').ok, false);
    assert.equal(store.redo(id, 'living').ok, false);
  }
});

test('both_buttons_are_disabled_on_every_sample_room_and_the_shortcut_does_nothing', async () => {
  const before = JSON.stringify(sampleScene('villa', 'living'));
  for (const hash of ['#/workspace/apartment/living', '#/workspace/villa/bedroom', '#/workspace/sample-living/living']) {
    const app = await loadApp({ hash });
    assert.equal(app.$('#undo').disabled, true, hash);
    assert.equal(app.$('#redo').disabled, true, hash);
    app.fire(app.$('#undo'), 'click');
    app.key('z', { ctrlKey: true }); app.key('z', { ctrlKey: true, shiftKey: true });
  }
  assert.equal(JSON.stringify(sampleScene('villa', 'living')), before);
});

test('a_fresh_copy_of_a_sample_starts_with_no_history_but_can_then_be_undone', async () => {
  const p = store.copySample('villa').project;
  assert.equal(store.canUndo(p.id, 'living'), false);
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.equal(app.$('#undo').disabled, true);
  app.click('[data-sticker="armchair"]');
  assert.equal(app.$('#undo').disabled, false);
  store.remove(p.id);
});
