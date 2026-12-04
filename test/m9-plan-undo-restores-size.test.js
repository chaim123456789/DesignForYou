// M9 (C13) Part B: Undo restores the old size and the old scene together; Redo brings the new ones back together.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C13';
import { addItem } from '../docs/app/scene.js?v=C13';

const SIZE = { w: 5, l: 4, h: 2.6 };
const mk = () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  store.updateScene(p.id, 'living', (s) => addItem(s, 'sofa', 2.5, 3, SIZE));
  return p;
};

test('undo_gives_back_the_old_size_and_the_old_positions_in_one_step', () => {
  const p = mk();
  const scenePart = JSON.stringify(store.getScene(p.id, 'living'));
  store.changePlan(p.id, 'living', { w: '6', l: '5', h: '3' });
  assert.deepEqual(store.getRoomSize(p.id, 'living'), { w: 6, l: 5, h: 3 });
  const undone = store.undo(p.id, 'living');
  assert.equal(undone.ok, true);
  assert.deepEqual(undone.size, { w: 5, l: 4, h: 2.6 });
  assert.deepEqual(store.getRoomSize(p.id, 'living'), { w: 5, l: 4, h: 2.6 });
  assert.equal(JSON.stringify(store.getScene(p.id, 'living')), scenePart);
  store.remove(p.id);
});

test('redo_puts_the_new_size_and_the_scaled_scene_back_together', () => {
  const p = mk();
  store.changePlan(p.id, 'living', { w: '6', l: '5', h: '3' });
  const scaled = JSON.stringify(store.getScene(p.id, 'living'));
  store.undo(p.id, 'living');
  assert.equal(store.canRedo(p.id, 'living'), true);
  const redone = store.redo(p.id, 'living');
  assert.deepEqual(redone.size, { w: 6, l: 5, h: 3 });
  assert.deepEqual(store.getRoomSize(p.id, 'living'), { w: 6, l: 5, h: 3 });
  assert.equal(JSON.stringify(store.getScene(p.id, 'living')), scaled);
  store.remove(p.id);
});

test('it_is_one_entry_not_two_and_a_normal_undo_before_it_still_works', () => {
  const p = mk();
  store.changePlan(p.id, 'living', { w: '6', l: '5', h: '3' });
  store.undo(p.id, 'living');
  assert.deepEqual(store.getScene(p.id, 'living').items.length, 1, 'one undo took back size and layout; the sofa is still there');
  store.undo(p.id, 'living');
  assert.deepEqual(store.getScene(p.id, 'living').items, [], 'the next undo is the sofa');
  assert.equal(store.canUndo(p.id, 'living'), false);
  assert.deepEqual(store.getRoomSize(p.id, 'living'), { w: 5, l: 4, h: 2.6 });
  store.remove(p.id);
});

test('changes_after_a_plan_change_undo_one_by_one_with_the_new_size_kept', () => {
  const p = mk();
  store.changePlan(p.id, 'living', { w: '6', l: '5', h: '3' });
  store.updateScene(p.id, 'living', (s) => addItem(s, 'rug', 3, 2.5, { w: 6, l: 5, h: 3 }));
  store.undo(p.id, 'living');
  assert.deepEqual(store.getRoomSize(p.id, 'living'), { w: 6, l: 5, h: 3 }, 'a normal step does not touch the size');
  assert.equal(store.getScene(p.id, 'living').items.length, 1);
  store.undo(p.id, 'living');
  assert.deepEqual(store.getRoomSize(p.id, 'living'), { w: 5, l: 4, h: 2.6 });
  store.remove(p.id);
});

test('the_undo_button_and_ctrl_z_and_the_form_in_the_page_follow_the_restored_size', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.type('#plan-w', '6'); app.type('#plan-l', '5'); app.type('#plan-h', '3');
  app.click('#plan-preview-btn'); app.click('#plan-apply');
  assert.equal(app.$('#plan-label').textContent, '6 × 5 m');
  app.click('#undo');
  assert.equal(app.$('#plan-label').textContent, '5 × 4 m');
  assert.equal(app.$('#size-w').value, '5');
  assert.equal(app.$('#plan-w').value, '5', 'the Change plan boxes show the restored size');
  assert.equal(app.$('#plan-preview').textContent, '');
  app.key('z', { ctrlKey: true, shiftKey: true });
  assert.equal(app.$('#plan-label').textContent, '6 × 5 m');
  assert.equal(app.$('#size-h').value, '3');
  store.remove(p.id);
});
