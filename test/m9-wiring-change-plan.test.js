// M9 (C13): the real app.js against the real app.html. Create, size, add things, Change plan by panel and by chat, undo, redo, build a wall at the new size.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C13';
import { parseHash } from '../docs/app/routes.js?v=C13';

const at = (x, y) => ({ clientX: 10 + x * 40, clientY: 10 + y * 40 });

test('full_flow', async () => {
  store.resetAll();
  const p = store.create({ name: 'Wired', rooms: ['living'] }).project;
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.type('#size-w', '5'); app.type('#size-l', '4'); app.type('#size-h', '2.6'); app.submit('#room-form');
  app.click('[data-sticker="sofa"]');
  app.click('[data-action="select-step"][data-id="build"]');
  app.click('#build-wall');
  app.fire(app.$('#build-2d #plan-rect'), 'click', at(2, 0));
  app.fire(app.$('#build-2d #plan-rect'), 'click', at(2, 3));
  app.click('[data-action="select-step"][data-id="plan"]');
  assert.equal(app.location.hash, `#/workspace/${p.id}/living`);
  assert.equal(parseHash(app.location.hash).name, 'workspace', 'the route is the same');

  app.type('#plan-w', '10'); app.type('#plan-l', '8'); app.type('#plan-h', '3');
  app.click('#plan-preview-btn');
  assert.equal(app.$('#plan-preview').textContent, '1 item will move, 1 wall will move');
  app.click('#plan-apply');
  assert.equal(app.$('#plan-label').textContent, '10 × 8 m');
  assert.equal(store.getScene(p.id, 'living').items[0].x, 5);

  app.click('[data-action="select-step"][data-id="build"]');
  assert.equal(app.$$('#wall-list li')[0].textContent, 'Wall 1: 4.0,0.0 to 4.0,6.0 Delete');
  assert.equal(app.$('#build-2d #plan-label').textContent, '10 × 8 m');
  app.click('[data-action="build-view"][data-id="3d"]');
  assert.equal(app.$$('.b3-partition').length, 1);
  app.click('[data-action="select-step"][data-id="plan"]');

  app.type('#chat-input', 'change plan to 5 x 4'); app.submit('#chat-form');
  assert.equal(app.$$('#chat-list li')[1].textContent, 'Chat 1 item will move, 1 wall will move. Plan changed.');
  assert.equal(app.$('#plan-label').textContent, '5 × 4 m');
  assert.deepEqual(store.getScene(p.id, 'living').walls[0], { id: 'wall-1', x1: 2, y1: 0, x2: 2, y2: 3 });

  app.click('#undo'); assert.equal(app.$('#plan-label').textContent, '10 × 8 m');
  app.click('#undo'); assert.equal(app.$('#plan-label').textContent, '5 × 4 m');
  assert.deepEqual(store.getScene(p.id, 'living').walls[0], { id: 'wall-1', x1: 2, y1: 0, x2: 2, y2: 3 });
  app.click('#redo'); assert.equal(app.$('#plan-label').textContent, '10 × 8 m');
  store.resetAll();
});

test('every_new_button_is_wired_and_none_changes_the_route', async () => {
  const p = store.create({ name: 'Wired', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  const hash = app.location.hash;
  app.type('#plan-w', '6');
  const e = app.click('#plan-preview-btn');
  assert.ok(e);
  assert.equal(app.$('#plan-preview').textContent, 'No items or walls will move');
  app.click('#plan-apply');
  assert.equal(app.location.hash, hash);
  assert.deepEqual(store.getRoomSize(p.id, 'living'), { w: 6, l: 4, h: 2.6 });
  store.remove(p.id);
});

test('the_panel_works_in_a_copy_of_a_sample_and_the_sample_itself_is_unchanged', async () => {
  const copy = store.copySample('apartment').project;
  const app = await loadApp({ hash: `#/workspace/${copy.id}/living` });
  app.type('#plan-w', '10'); app.type('#plan-l', '8');
  app.click('#plan-preview-btn');
  assert.match(app.$('#plan-preview').textContent, /items? will move/);
  app.click('#plan-apply');
  assert.deepEqual(store.getRoomSize(copy.id, 'living'), { w: 10, l: 8, h: 2.6 });
  assert.deepEqual(store.getRoomSize('apartment', 'living'), { w: 5, l: 4, h: 2.6 });
  assert.equal(store.getScene('apartment', 'living').items[0].x, 2.5);
  store.remove(copy.id);
});

test('room_switch_shows_that_rooms_own_numbers_and_forgets_the_other_preview', async () => {
  const p = store.create({ name: 'Wired', rooms: ['living', 'bedroom'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  store.setRoomSize(p.id, 'bedroom', { w: '3.5', l: '3', h: '2.5' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.type('#plan-w', '6'); app.click('#plan-preview-btn');
  app.go(`#/workspace/${p.id}/bedroom`);
  assert.deepEqual(app.$$('#change-plan-form input').map((i) => i.value), ['3.5', '3', '2.5']);
  assert.equal(app.$('#plan-preview').textContent, '');
  store.remove(p.id);
});
