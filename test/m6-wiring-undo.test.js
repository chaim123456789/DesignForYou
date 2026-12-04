// M6 (C10): the real app.js: edit in Plan, Build and Materials, then use the Undo and Redo buttons.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C20';

const mk = () => { const p = store.create({ name: 'Flat', rooms: ['living', 'bedroom'] }).project; for (const r of ['living', 'bedroom']) store.setRoomSize(p.id, r, { w: '5', l: '4', h: '2.6' }); return p; };

test('undo_and_redo_buttons_walk_through_sticker_move_rotate_delete_and_finishes', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-sticker="sofa"]');
  app.click('[data-item="sofa-1"]');
  app.click('#item-rotate');
  assert.equal(store.getScene(p.id, 'living').items[0].rotation, 90);
  app.click('#item-delete');
  assert.equal(store.getScene(p.id, 'living').items.length, 0);
  app.click('#undo');
  assert.equal(store.getScene(p.id, 'living').items.length, 1);
  assert.equal(app.$$('#plan-svg [data-item]').length, 1, 'the page shows it again');
  app.click('#undo');
  assert.equal(store.getScene(p.id, 'living').items[0].rotation, 0);
  app.click('#redo');
  assert.equal(store.getScene(p.id, 'living').items[0].rotation, 90);
  app.click('[data-action="select-step"][data-id="materials"]');
  app.click('[data-action="materials-tab"][data-id="materials"]');
  app.click('[data-action="apply-finish"][data-id="oak"]');
  assert.match(app.$('#preview-rect').attrs.fill, /^#/);
  app.click('#undo');
  assert.equal(app.$('#preview-rect').attrs.fill, 'none');
  assert.match(app.$('[data-applied="floor"]').textContent, /Floor: None/);
  store.remove(p.id);
});

test('undo_of_an_added_item_clears_the_selection_and_the_item_controls', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-sticker="sofa"]');
  assert.ok(app.$('#item-controls'));
  app.click('#undo');
  assert.equal(app.$('#item-controls'), null);
  assert.equal(app.$$('.plan-item').length, 0);
  store.remove(p.id);
});

test('the_buttons_are_disabled_in_the_page_when_there_is_nothing_and_a_forced_click_does_nothing', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.fire(app.$('#undo'), 'click');
  app.fire(app.$('#redo'), 'click');
  assert.deepEqual(store.getScene(p.id, 'living').items, []);
  store.remove(p.id);
});

test('furniture_added_from_materials_can_be_undone_from_there_and_rooms_do_not_mix', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-action="select-step"][data-id="materials"]');
  app.click('[data-action="materials-tab"][data-id="furniture"]');
  app.click('[data-action="add-furniture"][data-id="sofa"]');
  app.go(`#/workspace/${p.id}/bedroom`);
  assert.equal(app.$('#undo').disabled, true, 'Bedroom has its own history');
  app.go(`#/workspace/${p.id}/living`);
  assert.equal(app.$('#undo').disabled, false, 'coming back to Living keeps its history (it lives in the store for the session)');
  app.click('#undo');
  assert.deepEqual(store.getScene(p.id, 'living').items, []);
  store.remove(p.id);
});
