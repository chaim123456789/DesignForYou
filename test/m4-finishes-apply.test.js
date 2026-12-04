// M4 (C8) Parts B and C: applying a finish. A swatch applies by its kind, through updateScene.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C19';
import { applyFinish } from '../docs/app/finishes.js?v=C19';
import { emptyScene } from '../docs/app/scene.js?v=C19';

const mk = () => { const p = store.create({ name: 'Flat', rooms: ['living', 'bedroom'] }).project; store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' }); return p; };
const open = async (p, room = 'living') => { const app = await loadApp({ hash: `#/workspace/${p.id}/${room}` }); app.click('[data-action="select-step"][data-id="materials"]'); app.click('[data-action="materials-tab"][data-id="materials"]'); return app; };

test('applyFinish_is_pure_and_sets_the_slot_of_the_material_kind', () => {
  const base = emptyScene('living');
  const a = applyFinish(base, 'oak');
  assert.deepEqual(a.finishes, { floor: 'oak' });
  assert.equal('finishes' in base, false, 'the input is not changed');
  assert.deepEqual(applyFinish(a, 'navy').finishes, { floor: 'oak', wall: 'navy' });
  assert.deepEqual(applyFinish(a, 'walnut').finishes, { floor: 'walnut' }, 'a second floor replaces the first');
  assert.equal(applyFinish(a, 'oak'), null, 'the same finish again is no change');
  assert.equal(applyFinish(a, 'unknown'), null);
});

test('clicking_a_floor_swatch_sets_the_floor_and_a_wall_swatch_sets_the_wall', async () => {
  const p = mk();
  const app = await open(p);
  app.click('[data-action="apply-finish"][data-id="walnut"]');
  assert.deepEqual(store.getScene(p.id, 'living').finishes, { floor: 'walnut' });
  app.click('[data-action="apply-finish"][data-id="terracotta"]');
  assert.deepEqual(store.getScene(p.id, 'living').finishes, { floor: 'walnut', wall: 'terracotta' });
  assert.match(app.$('[data-applied="floor"]').textContent, /Floor: Walnut/);
  assert.match(app.$('[data-applied="wall"]').textContent, /Walls: Terracotta/);
  assert.equal(app.$('[data-id="walnut"]').attrs['aria-pressed'], 'true');
  store.remove(p.id);
});

test('swatches_are_grouped_floors_and_walls_and_the_choice_is_saved_in_the_browser', async () => {
  const p = mk();
  const app = await open(p);
  assert.equal(app.$$('[data-group="floor"] .swatch').length, 6);
  assert.equal(app.$$('[data-group="wall"] .swatch').length, 7);
  assert.equal(app.$('[data-group="floor"] h5').textContent, 'Floors');
  assert.equal(app.$('[data-group="wall"] h5').textContent, 'Walls');
  app.click('[data-action="apply-finish"][data-id="sage"]');
  assert.match(app.storage.getItem('dfy.projects.v1'), /"wall":"sage"/);
  store.remove(p.id);
});

test('applying_a_finish_keeps_the_items', async () => {
  const p = mk();
  store.updateScene(p.id, 'living', (s) => ({ ...s, items: [{ id: 'sofa-1', type: 'sofa', x: 2.5, y: 2, rotation: 0, w: 2, d: 0.9, h: 0.8 }] }));
  const app = await open(p);
  app.click('[data-action="apply-finish"][data-id="oak"]');
  assert.equal(store.getScene(p.id, 'living').items.length, 1);
  store.remove(p.id);
});

test('the_change_goes_through_updateScene_so_the_hook_sees_it', () => {
  const seen = [];
  const d = {};
  const st = store.createStore({ getItem: (k) => d[k] ?? null, setItem: (k, v) => { d[k] = v; } }, { onSceneChange: (e) => seen.push(e) });
  const p = st.create({ name: 'A', rooms: ['living'] }).project;
  st.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  st.updateScene(p.id, 'living', (s) => applyFinish(s, 'sand'));
  assert.equal(seen.length, 1);
  assert.deepEqual(seen[0].after.finishes, { wall: 'sand' });
  assert.equal('finishes' in seen[0].before, false);
});
