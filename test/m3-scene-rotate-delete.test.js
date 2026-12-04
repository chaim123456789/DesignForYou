// M3 (C5): a selected item has Rotate 90° and Delete in the properties region; keyboard: arrows move 0.1 m (Shift 0.5 m), R rotates, Delete removes.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C20';

async function setup(w = '5', l = '4') {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w, l, h: '2.6' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-sticker="sofa"]');
  return { p, app, item: () => store.getScene(p.id, 'living').items[0] };
}

test('the_controls_sit_in_the_properties_region_below_the_room_form', async () => {
  const { p, app } = await setup();
  const props = app.$('[data-region="properties"]');
  assert.ok(props.querySelector('#item-controls'));
  assert.ok(props.innerHTML.indexOf('id="room-form"') < props.innerHTML.indexOf('id="item-controls"'));
  assert.equal(app.$('#item-rotate').textContent, 'Rotate 90°');
  assert.equal(app.$('#item-delete').textContent, 'Delete');
  assert.equal(app.$('[data-region="stickers"] #item-controls'), null);
  store.remove(p.id);
});

test('nothing_selected_shows_no_controls', async () => {
  const { p, app } = await setup();
  app.click('#plan-svg');
  assert.equal(app.$('#item-controls'), null);
  store.remove(p.id);
});

test('the_rotate_button_turns_90_degrees_four_times_back_to_0', async () => {
  const { p, app, item } = await setup();
  const seen = [];
  for (let n = 0; n < 4; n += 1) { app.click('#item-rotate'); seen.push(item().rotation); }
  assert.deepEqual(seen, [90, 180, 270, 0]);
  store.remove(p.id);
});

test('rotating_next_to_a_wall_pulls_the_item_back_inside', async () => {
  const { p, app, item } = await setup('5', '2');
  app.key('ArrowDown', { shiftKey: true });
  app.key('ArrowDown', { shiftKey: true });
  app.key('ArrowDown', { shiftKey: true });
  assert.equal(item().y, 1.5, 'at the lowest spot (room is 2 m deep: 2 - 0.45 is 1.55, on the grid 1.5)');
  app.click('#item-rotate'); // now 0.9 wide and 2.0 deep: exactly fills the depth
  assert.deepEqual([item().rotation, item().y], [90, 1]);
  store.remove(p.id);
});

test('the_delete_button_removes_the_item_and_the_controls', async () => {
  const { p, app } = await setup();
  app.click('#item-delete');
  assert.deepEqual(store.getScene(p.id, 'living').items, []);
  assert.equal(app.$$('.plan-item').length, 0);
  assert.equal(app.$('#item-controls'), null);
  store.remove(p.id);
});

test('arrow_keys_move_0_1_m_and_shift_arrows_move_0_5_m', async () => {
  const { p, app, item } = await setup();
  assert.deepEqual([item().x, item().y], [2.5, 2]);
  const pressed = app.key('ArrowRight');
  assert.equal(pressed.defaultPrevented, true);
  assert.deepEqual([item().x, item().y], [2.6, 2]);
  app.key('ArrowLeft'); app.key('ArrowLeft');
  app.key('ArrowUp');
  assert.deepEqual([item().x, item().y], [2.4, 1.9]);
  app.key('ArrowDown', { shiftKey: true });
  app.key('ArrowRight', { shiftKey: true });
  assert.deepEqual([item().x, item().y], [2.9, 2.4]);
  app.key('ArrowLeft', { shiftKey: true }); app.key('ArrowLeft', { shiftKey: true });
  assert.equal(item().x, 1.9);
  store.remove(p.id);
});

test('arrow_keys_stop_at_the_walls', async () => {
  const { p, app, item } = await setup();
  for (let n = 0; n < 40; n += 1) { app.key('ArrowLeft', { shiftKey: true }); app.key('ArrowUp', { shiftKey: true }); }
  assert.deepEqual([item().x, item().y], [1, 0.5]);
  store.remove(p.id);
});

test('R_rotates_and_Delete_removes', async () => {
  const { p, app, item } = await setup();
  app.key('r');
  assert.equal(item().rotation, 90);
  app.key('R');
  assert.equal(item().rotation, 180);
  app.key('Delete');
  assert.equal(store.getScene(p.id, 'living').items.length, 0);
  app.key('Delete');
  store.remove(p.id);
});

test('keys_do_nothing_with_no_selection_or_while_typing_in_a_box', async () => {
  const { p, app, item } = await setup();
  app.fire(app.$('#size-w'), 'keydown', { key: 'Delete' });
  app.fire(app.$('#size-w'), 'keydown', { key: 'r' });
  assert.deepEqual([item().rotation, store.getScene(p.id, 'living').items.length], [0, 1]);
  app.click('#plan-svg');
  app.key('ArrowRight'); app.key('r'); app.key('Delete');
  assert.deepEqual([item().x, item().rotation, store.getScene(p.id, 'living').items.length], [2.5, 0, 1]);
  store.remove(p.id);
});

test('keys_do_nothing_outside_the_plan_step', async () => {
  const { p, app, item } = await setup();
  app.click('[data-action="select-step"][data-id="build"]');
  app.key('ArrowRight'); app.key('r');
  assert.deepEqual([item().x, item().rotation], [2.5, 0]);
  store.remove(p.id);
});
