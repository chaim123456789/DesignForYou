// M3 Part 0: Save size in the real app.js writes to the store and the status text changes. Errors show inline and nothing is written.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C19';
import { resetAllSamples } from '../docs/app/sample-session.js?v=C19';

const fill = (app, w, l, h) => { app.type('#size-w', w); app.type('#size-l', l); app.type('#size-h', h); };

test('a_valid_save_writes_to_the_store_and_the_status_changes', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.equal(app.$('#size-status').textContent, 'Waiting for size');
  assert.equal(app.$('#plan-waiting').textContent, 'Waiting for size');
  fill(app, '5', '4', '2.6');
  const event = app.submit('#room-form');
  assert.equal(event.defaultPrevented, true);
  assert.deepEqual(store.getRoomSize(p.id, 'living'), { w: 5, l: 4, h: 2.6 });
  assert.equal(app.$('#size-status').textContent, 'Size saved');
  assert.equal(app.$('#plan-waiting'), null);
  assert.ok(app.$('#plan-svg'));
  assert.equal(app.$('#plan-label').textContent, '5 × 4 m');
  assert.equal(app.doc.activeElement.id, 'size-status');
  assert.deepEqual(JSON.parse(app.storage.getItem('dfy.projects.v1'))[0].roomSizes.living, { w: 5, l: 4, h: 2.6 });
  store.remove(p.id);
});

test('an_invalid_save_shows_inline_errors_writes_nothing_and_keeps_the_typed_values', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  fill(app, '25', '4.123', '3');
  app.submit('#room-form');
  assert.equal(store.getRoomSize(p.id, 'living'), null);
  assert.equal(app.$('#size-status').textContent, 'Waiting for size');
  assert.match(app.$('#err-w').textContent, /1\.5 to 20/);
  assert.match(app.$('#err-l').textContent, /at most 2 decimals/);
  assert.equal(app.$('#err-h').textContent, '');
  assert.equal(app.$('#size-w').value, '25');
  assert.equal(app.doc.activeElement.id, 'size-w');
  store.remove(p.id);
});

test('typed_values_survive_another_redraw_such_as_a_panel_collapse', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  fill(app, '6', '3', '');
  app.click('[data-action="toggle-panel"][data-id="left"]');
  assert.equal(app.$('#stickers-body').hidden, true);
  assert.equal(app.$('#size-w').value, '6');
  assert.equal(app.$('#size-l').value, '3');
  store.remove(p.id);
});

test('a_second_valid_save_replaces_the_first_and_a_reload_keeps_it', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  fill(app, '5', '4', '2.6'); app.submit('#room-form');
  fill(app, '6.5', '3', '2.7'); app.submit('#room-form');
  assert.equal(app.$('#plan-label').textContent, '6.5 × 3 m');
  const again = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.equal(again.$('#size-status').textContent, 'Size saved');
  assert.equal(again.$('#size-w').value, '6.5');
  store.remove(p.id);
});

test('on_a_sample_the_form_is_enabled_and_save_changes_the_in_memory_copy_only', async () => { // M15: was on_a_sample_the_form_is_disabled_and_save_does_nothing
  resetAllSamples();
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  assert.equal(app.$('#size-w').disabled, false);
  assert.equal(app.$('#size-save').disabled, false);
  fill(app, '6', '4.5', '2.6'); app.submit('#room-form');
  assert.equal(app.$('#plan-label').textContent, '6 × 4.5 m');
  assert.deepEqual(store.getRoomSize('apartment', 'living'), { w: 5, l: 4, h: 2.6 }, 'the original size is untouched');
  assert.deepEqual(store.list(), []);
  assert.deepEqual(JSON.parse(app.storage.getItem('dfy.projects.v1') || '[]'), [], 'nothing was written to storage');
  resetAllSamples();
});
