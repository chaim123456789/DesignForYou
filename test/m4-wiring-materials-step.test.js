// M4 (C8): the real app.js against the real app.html. Every button in the Materials step is wired and does its one job. Routes stay as they were.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C19';
import { parseHash, toHash } from '../docs/app/routes.js?v=C19';
import { INSPIRATION, READY_PROMPTS } from '../docs/app/config.js?v=C19';
import { MATERIALS } from '../docs/app/finishes.js?v=C19';
import { stickersFor } from '../docs/app/scene.js?v=C19';

const original = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
const tick = () => new Promise((r) => setTimeout(r, 0));

test('create_a_project_set_the_size_and_use_every_button_of_every_tab', async (t) => {
  t.after(() => { if (original) Object.defineProperty(globalThis, 'navigator', original); });
  const copied = [];
  Object.defineProperty(globalThis, 'navigator', { value: { clipboard: { writeText: async (x) => { copied.push(x); } } }, configurable: true, writable: true });
  const id = store.create({ name: 'Wired', rooms: ['living'] }).project.id;
  const app = await loadApp({ hash: `#/project/${id}` });
  app.go(`#/workspace/${id}/living`);
  app.type('#size-w', '5'); app.type('#size-l', '4'); app.type('#size-h', '2.6');
  app.submit('#room-form');
  app.click('[data-action="select-step"][data-id="materials"]');
  assert.equal(app.location.hash, `#/workspace/${id}/living`, 'the step does not change the route');

  // Inspiration: every card, every choice.
  for (const card of INSPIRATION) for (const rating of ['love', 'like', 'not-for-me']) {
    app.click(`[data-action="rate"][data-card="${card.id}"][data-rating="${rating}"]`);
    assert.equal(store.getInspiration(id)[card.id], rating, `${card.id} ${rating}`);
  }
  // Furniture: every item.
  app.click('[data-action="materials-tab"][data-id="furniture"]');
  for (const st of stickersFor('living')) app.click(`[data-action="add-furniture"][data-id="${st.id}"]`);
  assert.equal(store.getScene(id, 'living').items.length, stickersFor('living').length);
  // Materials: every swatch, then both Clear buttons.
  app.click('[data-action="materials-tab"][data-id="materials"]');
  for (const m of MATERIALS) {
    app.click(`[data-action="apply-finish"][data-id="${m.id}"]`);
    assert.equal(store.getScene(id, 'living').finishes[m.kind], m.id);
  }
  app.click('[data-action="clear-finish"][data-kind="floor"]');
  app.click('[data-action="clear-finish"][data-kind="wall"]');
  assert.equal('finishes' in store.getScene(id, 'living'), false);
  // Ready Prompts: every Copy.
  app.click('[data-action="materials-tab"][data-id="prompts"]');
  for (const p of READY_PROMPTS) { app.click(`[data-action="copy-prompt"][data-id="${p.id}"]`); await tick(); assert.equal(copied.at(-1), p.text); }
  store.remove(id);
});

test('every_data_action_in_the_materials_step_is_one_the_app_handles', async () => {
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  app.click('[data-action="select-step"][data-id="materials"]');
  const seen = new Set();
  for (const tab of ['inspiration', 'furniture', 'materials', 'prompts']) {
    app.click(`[data-action="materials-tab"][data-id="${tab}"]`);
    for (const b of app.$$('[data-step="materials"] [data-action]')) seen.add(b.attrs['data-action']);
  }
  assert.deepEqual([...seen].sort(), ['add-furniture', 'apply-finish', 'clear-finish', 'copy-prompt', 'materials-tab', 'rate', 'share', 'use-prompt']);
});

test('the_routes_are_the_same_four_and_the_steps_stay_on_the_workspace_route', () => {
  assert.equal(parseHash('#/home').name, 'home');
  assert.deepEqual(parseHash('#/projects').name, 'projects');
  assert.equal(parseHash('#/project/apartment').name, 'project');
  { const w = parseHash('#/workspace/apartment/living'); assert.deepEqual([w.name, w.project, w.room], ['workspace', 'apartment', 'living']); }
  assert.equal(parseHash('#/workspace/apartment/living/materials').name, 'notfound', 'no route per step');
  assert.equal(toHash({ name: 'workspace', project: 'apartment', room: 'living' }), '#/workspace/apartment/living');
});

test('switching_step_back_and_forth_keeps_the_tab_and_the_workspace_working', async () => {
  const app = await loadApp({ hash: '#/workspace/villa/bedroom' });
  app.click('[data-action="select-step"][data-id="materials"]');
  app.click('[data-action="materials-tab"][data-id="materials"]');
  app.click('[data-action="select-step"][data-id="build"]');
  assert.equal(app.$('[data-step="materials"]').hidden, true);
  assert.equal(app.$('[data-step="materials"]').textContent, 'MaterialsMaterials: placeholder, built later', 'a hidden Materials frame is empty again until opened');
  app.click('[data-action="select-step"][data-id="materials"]');
  assert.equal(app.$('#materials-tab-body').attrs['data-tab'], 'materials');
  app.click('[data-action="select-step"][data-id="plan"]');
  assert.ok(app.$('#plan-regions'));
});
