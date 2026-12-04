// M6 (C10) Part B: history is per project and per room.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as store from '../docs/app/project-store.js?v=C10';
import { applyFinish } from '../docs/app/finishes.js?v=C10';

const mk = () => { const p = store.create({ name: 'Flat', rooms: ['living', 'bedroom'] }).project; for (const r of ['living', 'bedroom']) store.setRoomSize(p.id, r, { w: '5', l: '4', h: '2.6' }); return p; };

test('living_and_bedroom_have_separate_histories', () => {
  const p = mk();
  store.updateScene(p.id, 'living', (s) => applyFinish(s, 'oak'));
  assert.equal(store.canUndo(p.id, 'living'), true);
  assert.equal(store.canUndo(p.id, 'bedroom'), false);
  store.updateScene(p.id, 'bedroom', (s) => applyFinish(s, 'sage'));
  store.undo(p.id, 'bedroom');
  assert.equal('finishes' in store.getScene(p.id, 'bedroom'), false);
  assert.deepEqual(store.getScene(p.id, 'living').finishes, { floor: 'oak' }, 'the other room is untouched');
  assert.equal(store.canRedo(p.id, 'living'), false);
  assert.equal(store.canRedo(p.id, 'bedroom'), true);
  store.remove(p.id);
});

test('two_projects_do_not_share_history', () => {
  const a = mk(); const b = mk();
  store.updateScene(a.id, 'living', (s) => applyFinish(s, 'oak'));
  assert.equal(store.canUndo(b.id, 'living'), false);
  assert.equal(store.undo(b.id, 'living').ok, false);
  assert.deepEqual(store.getScene(a.id, 'living').finishes, { floor: 'oak' });
  store.remove(a.id); store.remove(b.id);
});

test('removing_a_project_drops_its_history', () => {
  const p = mk();
  store.updateScene(p.id, 'living', (s) => applyFinish(s, 'oak'));
  store.remove(p.id);
  assert.equal(store.canUndo(p.id, 'living'), false);
});
