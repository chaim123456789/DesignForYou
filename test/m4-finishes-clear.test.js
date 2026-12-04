// M4 (C8): Clear on Applied finishes, for floor and walls separately.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C19';
import { applyFinish, clearFinish } from '../docs/app/finishes.js?v=C19';
import { emptyScene } from '../docs/app/scene.js?v=C19';

const mk = () => { const p = store.create({ name: 'Flat', rooms: ['living'] }).project; store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' }); return p; };

test('clearFinish_removes_one_slot_and_drops_the_field_when_both_are_empty', () => {
  const both = applyFinish(applyFinish(emptyScene('living'), 'oak'), 'navy');
  assert.deepEqual(clearFinish(both, 'floor').finishes, { wall: 'navy' });
  assert.equal('finishes' in clearFinish(clearFinish(both, 'floor'), 'wall'), false);
  assert.equal(clearFinish(emptyScene('living'), 'floor'), null);
  assert.equal(clearFinish(both, 'ceiling'), null);
});

test('each_clear_button_clears_its_own_slot_only', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-action="select-step"][data-id="materials"]');
  app.click('[data-action="materials-tab"][data-id="materials"]');
  app.click('[data-action="apply-finish"][data-id="oak"]');
  app.click('[data-action="apply-finish"][data-id="charcoal"]');
  app.click('[data-action="clear-finish"][data-kind="wall"]');
  assert.deepEqual(store.getScene(p.id, 'living').finishes, { floor: 'oak' });
  assert.match(app.$('[data-applied="wall"]').textContent, /Walls: None/);
  app.click('[data-action="clear-finish"][data-kind="floor"]');
  assert.equal('finishes' in store.getScene(p.id, 'living'), false);
  assert.match(app.$('[data-applied="floor"]').textContent, /Floor: None/);
  store.remove(p.id);
});

test('clear_is_disabled_when_nothing_is_applied', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-action="select-step"][data-id="materials"]');
  assert.equal(app.$('[data-action="clear-finish"][data-kind="floor"]').disabled, true);
  assert.equal(app.$('[data-action="clear-finish"][data-kind="wall"]').disabled, true);
  store.remove(p.id);
});
