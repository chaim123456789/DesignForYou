// M4 (C8) Part B: Make my own copy copies the finishes. The copy is editable and independent of the sample.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C15';
import { sampleScene } from '../docs/app/data.js?v=C15';

test('the_copy_has_the_same_finishes_in_every_room', () => {
  for (const [sample, want] of [['apartment', { floor: 'oak', wall: 'warm-white' }], ['villa', { floor: 'dark-stone', wall: 'charcoal' }]]) {
    const p = store.copySample(sample).project;
    for (const room of ['living', 'bedroom']) assert.deepEqual(store.getScene(p.id, room).finishes, want, `${sample} ${room}`);
    store.remove(p.id);
  }
});

test('changing_the_copy_leaves_the_sample_alone', () => {
  const p = store.copySample('villa').project;
  store.updateScene(p.id, 'living', (s) => ({ ...s, finishes: { floor: 'walnut' } }));
  assert.deepEqual(store.getScene(p.id, 'living').finishes, { floor: 'walnut' });
  assert.deepEqual(sampleScene('villa', 'living').finishes, { floor: 'dark-stone', wall: 'charcoal' });
  store.remove(p.id);
});

test('the_button_in_the_page_makes_a_copy_whose_materials_step_is_editable', async () => {
  const app = await loadApp({ hash: '#/projects' });
  app.click('[data-act="copy-sample"][data-id="apartment"]');
  const id = store.list()[0].id;
  app.go(`#/workspace/${id}/living`);
  app.click('[data-action="select-step"][data-id="materials"]');
  assert.match(app.$('[data-applied="floor"]').textContent, /Floor: Oak/);
  assert.equal(app.$('#materials-note'), null);
  app.click('[data-action="materials-tab"][data-id="materials"]');
  app.click('[data-action="apply-finish"][data-id="navy"]');
  assert.equal(store.getScene(id, 'living').finishes.wall, 'navy');
  store.remove(id);
});
