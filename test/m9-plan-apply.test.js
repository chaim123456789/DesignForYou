// M9 (C13) Part B: Apply saves the new size and the scaled scene together, as one history entry.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C14';
import { addItem } from '../docs/app/scene.js?v=C14';
import { addWall } from '../docs/app/walls.js?v=C14';

const SIZE = { w: 5, l: 4, h: 2.6 };
const mk = () => {
  const p = store.create({ name: 'Flat', rooms: ['living', 'bedroom'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  store.updateScene(p.id, 'living', (s) => addWall(addItem(addItem(s, 'sofa', 2.5, 3, SIZE), 'rug', 2.5, 2, SIZE), { x1: 2, y1: 0, x2: 2, y2: 3 }));
  return p;
};
const set = (app, w, l, h) => { app.type('#plan-w', w); app.type('#plan-l', l); app.type('#plan-h', h); };

test('apply_saves_the_size_and_the_scaled_layout_together', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  set(app, '6', '4.5', '2.8');
  app.click('#plan-preview-btn');
  app.click('#plan-apply');
  assert.deepEqual(store.getRoomSize(p.id, 'living'), { w: 6, l: 4.5, h: 2.8 });
  const scene = store.getScene(p.id, 'living');
  assert.deepEqual(scene.items.map((i) => [i.id, i.x, i.y, i.w, i.d]), [['sofa-1', 3, 3.4, 2, 0.9], ['rug-1', 3, 2.3, 2, 1.4]]);
  assert.deepEqual(scene.walls, [{ id: 'wall-1', x1: 2.4, y1: 0, x2: 2.4, y2: 3.4 }]);
  assert.equal(app.$('#plan-preview').textContent, 'Plan changed: 2 items will move, 1 wall will move');
  assert.equal(app.$('#plan-apply').disabled, true, 'it is applied; a new preview is needed');
  assert.equal(app.$('#size-w').value, '6', 'the room form shows the new size');
  assert.equal(app.$('#plan-label').textContent, '6 × 4.5 m');
  assert.equal(app.$('#size-status').textContent, 'Size saved');
  store.remove(p.id);
});

test('the_plan_drawing_and_the_other_room_follow_and_the_other_room_is_not_touched', async () => {
  const p = mk();
  store.setRoomSize(p.id, 'bedroom', { w: '4', l: '4', h: '2.6' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  set(app, '10', '8', '2.6');
  app.click('#plan-preview-btn'); app.click('#plan-apply');
  assert.equal(app.$$('#plan2d-body .plan-item').length, 2);
  assert.equal(app.$('#plan-rect').attrs.width, '400');
  assert.deepEqual(store.getRoomSize(p.id, 'bedroom'), { w: 4, l: 4, h: 2.6 });
  assert.deepEqual(store.getScene(p.id, 'bedroom').items, []);
  store.remove(p.id);
});

test('apply_without_a_fresh_valid_preview_does_nothing_even_when_forced', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  const before = JSON.stringify(store.get(p.id));
  set(app, '6', '4.5', '2.6');
  app.fire(app.$('#plan-apply'), 'click');
  assert.equal(JSON.stringify(store.get(p.id)), before);
  store.remove(p.id);
});

test('the_save_is_written_to_the_browser_store_and_survives_a_reload', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  set(app, '6', '4.5', '2.6');
  app.click('#plan-preview-btn'); app.click('#plan-apply');
  const again = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.equal(again.$('#plan-label').textContent, '6 × 4.5 m');
  assert.equal(again.$$('#plan2d-body .plan-item').length, 2);
  store.remove(p.id);
});

test('finishes_and_the_selection_survive_and_save_size_still_works_and_is_still_outside_history', async () => {
  const p = mk();
  store.updateScene(p.id, 'living', (s) => ({ ...s, finishes: { floor: 'oak' } }));
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  set(app, '6', '4.5', '2.6');
  app.click('#plan-preview-btn'); app.click('#plan-apply');
  assert.deepEqual(store.getScene(p.id, 'living').finishes, { floor: 'oak' });
  app.type('#size-w', '7'); app.type('#size-l', '5'); app.type('#size-h', '2.6');
  app.submit('#room-form');
  assert.deepEqual(store.getRoomSize(p.id, 'living'), { w: 7, l: 5, h: 2.6 });
  assert.equal(app.$('#undo').disabled, true, 'Save size drops the history of the room');
  store.remove(p.id);
});
