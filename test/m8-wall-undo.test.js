// M8 (C12) Part A: wall changes go through updateScene, so the M6 Undo and Redo cover them.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C12';
import { addWall, deleteWall } from '../docs/app/walls.js?v=C12';

const mk = () => { const p = store.create({ name: 'Flat', rooms: ['living'] }).project; store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' }); return p; };

test('undo_removes_a_wall_redo_brings_it_back_and_delete_can_be_undone', () => {
  const p = mk();
  store.updateScene(p.id, 'living', (s) => addWall(s, { x1: 2, y1: 0, x2: 2, y2: 3 }));
  store.updateScene(p.id, 'living', (s) => addWall(s, { x1: 0, y1: 1, x2: 2, y2: 1 }));
  store.updateScene(p.id, 'living', (s) => deleteWall(s, 'wall-1'));
  assert.deepEqual(store.getScene(p.id, 'living').walls.map((w) => w.id), ['wall-2']);
  store.undo(p.id, 'living');
  assert.deepEqual(store.getScene(p.id, 'living').walls.map((w) => w.id), ['wall-1', 'wall-2']);
  store.undo(p.id, 'living');
  assert.deepEqual(store.getScene(p.id, 'living').walls.map((w) => w.id), ['wall-1']);
  store.undo(p.id, 'living');
  assert.equal('walls' in store.getScene(p.id, 'living'), false);
  assert.equal(store.canUndo(p.id, 'living'), false);
  store.redo(p.id, 'living'); store.redo(p.id, 'living');
  assert.deepEqual(store.getScene(p.id, 'living').walls.map((w) => w.id), ['wall-1', 'wall-2']);
  store.remove(p.id);
});

test('the_undo_button_and_ctrl_z_remove_a_wall_built_in_the_page', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-action="select-step"][data-id="build"]');
  app.click('#build-wall');
  app.fire(app.$('#build-2d #plan-rect'), 'click', { clientX: 90, clientY: 10 });
  app.fire(app.$('#build-2d #plan-rect'), 'click', { clientX: 90, clientY: 130 });
  assert.equal(app.$$('#wall-list li').length, 1);
  app.click('#undo');
  assert.equal(app.$$('#wall-list li').length, 0);
  assert.equal(app.$$('#build-2d .plan-wall').length, 0);
  assert.equal(app.$('#redo').disabled, false);
  app.key('z', { ctrlKey: true, shiftKey: true });
  assert.equal(app.$$('#wall-list li').length, 1);
  app.key('z', { ctrlKey: true });
  assert.equal(app.$$('#wall-list li').length, 0);
  store.remove(p.id);
});

test('a_wall_built_by_chat_is_one_undo_step_and_items_and_walls_undo_in_order', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-sticker="sofa"]');
  app.type('#chat-input', 'build wall from 2,0 to 2,3'); app.submit('#chat-form');
  assert.equal(store.getScene(p.id, 'living').walls.length, 1);
  app.click('#undo');
  assert.equal('walls' in store.getScene(p.id, 'living'), false);
  assert.equal(store.getScene(p.id, 'living').items.length, 1);
  app.click('#undo');
  assert.equal(store.getScene(p.id, 'living').items.length, 0);
  store.remove(p.id);
});

test('undo_of_a_wall_does_not_break_after_the_room_size_changed_because_the_history_is_dropped', () => {
  const p = mk();
  store.updateScene(p.id, 'living', (s) => addWall(s, { x1: 2, y1: 0, x2: 2, y2: 3 }));
  store.setRoomSize(p.id, 'living', { w: '6', l: '5', h: '2.6' });
  assert.equal(store.canUndo(p.id, 'living'), false);
  assert.equal(store.getScene(p.id, 'living').walls.length, 1);
  store.remove(p.id);
});
