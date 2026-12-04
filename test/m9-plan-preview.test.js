// M9 (C13) Part B: the Change plan panel under the room form. Preview shows a plain-text summary and changes nothing.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C13';
import { addItem } from '../docs/app/scene.js?v=C13';
import { addWall } from '../docs/app/walls.js?v=C13';

const SIZE = { w: 5, l: 4, h: 2.6 };
const mk = () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  store.updateScene(p.id, 'living', (s) => addWall(addItem(addItem(s, 'sofa', 2.5, 3, SIZE), 'rug', 2.5, 2, SIZE), { x1: 2, y1: 0, x2: 2, y2: 3 }));
  return p;
};
const set = (app, w, l, h) => { app.type('#plan-w', w); app.type('#plan-l', l); app.type('#plan-h', h); };

test('the_panel_is_under_the_room_form_with_three_inputs_and_two_buttons_and_starts_with_the_current_size', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  const body = app.$('#properties-body');
  assert.ok(body.children.findIndex((c) => c.attrs.id === 'room-form') < body.children.findIndex((c) => c.attrs.id === 'change-plan-form'));
  assert.deepEqual(app.$$('#change-plan-form input').map((i) => [i.attrs.id, i.value]), [['plan-w', '5'], ['plan-l', '4'], ['plan-h', '2.6']]);
  assert.deepEqual(app.$$('#change-plan-form button').map((b) => b.textContent), ['Preview', 'Apply']);
  assert.equal(app.$('#plan-apply').disabled, true, 'Apply needs a valid preview first');
  assert.equal(app.$('#plan-preview').textContent, '');
  store.remove(p.id);
});

test('preview_says_how_many_items_and_walls_will_move_and_saves_nothing', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  const before = JSON.stringify(store.get(p.id));
  set(app, '6', '4.5', '2.6');
  app.click('#plan-preview-btn');
  assert.equal(app.$('#plan-preview').textContent, '2 items will move, 1 wall will move');
  assert.equal(app.$('#plan-apply').disabled, false);
  assert.equal(JSON.stringify(store.get(p.id)), before);
  assert.equal(app.$('#undo').disabled, false, 'the earlier history is untouched');
  store.remove(p.id);
});

test('an_invalid_preview_says_cannot_apply_and_keeps_apply_off', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  set(app, '1.5', '4', '2.6');
  app.click('#plan-preview-btn');
  assert.equal(app.$('#plan-preview').textContent, 'Cannot apply: Sofa, Rug do not fit');
  assert.equal(app.$('#plan-apply').disabled, true);
  store.remove(p.id);
});

test('changing_a_number_after_a_preview_turns_apply_off_until_the_next_preview', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  set(app, '6', '4.5', '2.6');
  app.click('#plan-preview-btn');
  assert.equal(app.$('#plan-apply').disabled, false);
  app.type('#plan-w', '7');
  assert.equal(app.$('#plan-apply').disabled, true);
  assert.equal(app.$('#plan-preview').textContent, '', 'the old summary is cleared');
  app.click('#plan-preview-btn');
  assert.equal(app.$('#plan-apply').disabled, false);
  store.remove(p.id);
});

test('the_same_size_says_nothing_will_move_and_a_room_without_items_too', async () => {
  const p = store.create({ name: 'Empty', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  set(app, '8', '6', '3');
  app.click('#plan-preview-btn');
  assert.equal(app.$('#plan-preview').textContent, 'No items or walls will move');
  store.remove(p.id);
});

test('preview_works_when_the_side_panel_is_collapsed_and_opened_again', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  set(app, '6', '4.5', '2.6');
  app.click('#plan-preview-btn');
  app.click('[data-action="toggle-panel"][data-id="right"]');
  app.click('[data-action="toggle-panel"][data-id="right"]');
  assert.equal(app.$('#plan-preview').textContent, '2 items will move, 1 wall will move');
  assert.equal(app.$('#plan-w').value, '6');
  store.remove(p.id);
});
