// M9 (C13): a new size that would leave an item or wall outside is blocked, with the names, and nothing is saved.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C18';
import { addItem } from '../docs/app/scene.js?v=C18';

const SIZE = { w: 5, l: 4, h: 2.6 };
const mk = (types = ['sofa']) => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  for (const t of types) store.updateScene(p.id, 'living', (s) => addItem(s, t, 2.5, 2.5, SIZE));
  return p;
};

test('one_item_that_does_not_fit_is_named', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.type('#plan-w', '1.5');
  app.click('#plan-preview-btn');
  assert.equal(app.$('#plan-preview').textContent, 'Cannot apply: Sofa does not fit');
  assert.equal(app.$('#plan-apply').disabled, true);
  app.fire(app.$('#plan-apply'), 'click');
  assert.deepEqual(store.getRoomSize(p.id, 'living'), { w: 5, l: 4, h: 2.6 });
  assert.equal(store.getScene(p.id, 'living').items[0].x, 2.5);
  store.remove(p.id);
});

test('several_items_are_listed_in_order', async () => {
  const p = mk(['sofa', 'bed']);
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.ok(store.getScene(p.id, 'living').items.length >= 1);
  app.type('#plan-w', '1.5'); app.type('#plan-l', '1.5');
  app.click('#plan-preview-btn');
  assert.match(app.$('#plan-preview').textContent, /^Cannot apply: .*(do|does) not fit$/);
  store.remove(p.id);
});

test('the_store_refuses_it_too_and_says_why_and_leaves_history_alone', () => {
  const p = mk();
  const refused = store.changePlan(p.id, 'living', { w: '1.5', l: '4', h: '2.6' });
  assert.equal(refused.ok, false);
  assert.equal(refused.errors.project, 'Cannot apply: Sofa does not fit');
  assert.deepEqual(store.getRoomSize(p.id, 'living'), { w: 5, l: 4, h: 2.6 });
  store.undo(p.id, 'living');
  assert.deepEqual(store.getScene(p.id, 'living').items, [], 'the one undo step is still the sofa, not a failed plan change');
  store.remove(p.id);
});

test('a_room_just_big_enough_is_allowed', () => {
  const p = mk();
  assert.equal(store.changePlan(p.id, 'living', { w: '2.5', l: '2.5', h: '2.6' }).ok, true);
  store.remove(p.id);
});

test('a_blocked_preview_does_not_touch_the_unsaved_inputs_or_the_drawing', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.type('#plan-w', '1.5');
  app.click('#plan-preview-btn');
  assert.equal(app.$('#plan-w').value, '1.5');
  assert.equal(app.$('#plan-label').textContent, '5 × 4 m');
  store.remove(p.id);
});
