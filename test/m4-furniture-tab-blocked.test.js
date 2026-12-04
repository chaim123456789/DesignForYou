// M4 (C8): on a sample, and in a room that is "Waiting for size", every editing button is disabled and says why.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C19';
import { sampleScene } from '../docs/app/data.js?v=C19';

const EDIT = '[data-action="add-furniture"], [data-action="apply-finish"], [data-action="clear-finish"], [data-action="rate"]';
const tabs = ['inspiration', 'furniture', 'materials'];

test('on_a_sample_every_editing_button_is_disabled_and_nothing_changes', async () => {
  const before = JSON.stringify(sampleScene('apartment', 'living'));
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  app.click('[data-action="select-step"][data-id="materials"]');
  for (const tab of tabs) {
    app.click(`[data-action="materials-tab"][data-id="${tab}"]`);
    const buttons = app.$$(EDIT);
    assert.ok(buttons.length > 0, tab);
    for (const b of buttons) { assert.equal(b.disabled, true, `${tab}: ${b.outerHTML}`); app.fire(b, 'click'); }
    assert.equal(app.$('#materials-note').textContent, 'Sample project. Make my own copy to edit.');
  }
  assert.equal(JSON.stringify(sampleScene('apartment', 'living')), before);
  assert.equal(JSON.stringify(store.getScene('apartment', 'living')), before);
  assert.deepEqual(store.list(), []);
});

test('waiting_for_size_disables_every_editing_button_and_says_set_the_room_size_in_plan_first', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-action="select-step"][data-id="materials"]');
  for (const tab of tabs) {
    app.click(`[data-action="materials-tab"][data-id="${tab}"]`);
    for (const b of app.$$(EDIT)) { assert.equal(b.disabled, true, `${tab}: ${b.outerHTML}`); app.fire(b, 'click'); }
    assert.equal(app.$('#materials-note').textContent, 'Set the room size in Plan first');
  }
  assert.deepEqual(store.getScene(p.id, 'living').items, []);
  assert.equal('finishes' in store.getScene(p.id, 'living'), false);
  assert.deepEqual(store.getInspiration(p.id), {});
  store.remove(p.id);
});

test('once_the_size_is_saved_the_same_buttons_work', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.type('#size-w', '5'); app.type('#size-l', '4'); app.type('#size-h', '2.6');
  app.submit('#room-form');
  app.click('[data-action="select-step"][data-id="materials"]');
  assert.equal(app.$('#materials-note'), null);
  assert.equal(app.$('[data-action="rate"]').disabled, false);
  store.remove(p.id);
});
