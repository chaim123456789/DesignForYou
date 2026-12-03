// C1: the step bar shows exactly Plan, Build, Materials (from docs/config/steps.json); one empty frame is visible at a time.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readDoc } from '../test-helpers/fake-page.js';
import { buildConfig, CONFIG } from '../docs/app/config.js?v=B4';
import { createState, dispatch } from '../docs/app/workspace-state.js?v=B4';
import { workspaceHtml } from '../docs/app/views.js?v=B4';

const stepLabels = (html) => [...html.matchAll(/class="step(?: current)?" data-action="select-step"[^>]*>([^<]*)</g)].map((m) => m[1]);
const frames = (html) => [...html.matchAll(/<div class="step-frame" data-step="([^"]*)"( hidden)?><h3>([^<]*)<\/h3><p class="step-note">([^<]*)<\/p><\/div>/g)]
  .map((m) => ({ id: m[1], hidden: Boolean(m[2]), name: m[3], note: m[4] }));
const withStorage = (fn) => {
  const had = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  const data = new Map();
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: { getItem: (k) => (data.has(k) ? data.get(k) : null), setItem: (k, v) => data.set(k, String(v)) } });
  try { return fn(); } finally { if (had) Object.defineProperty(globalThis, 'localStorage', had); else delete globalThis.localStorage; }
};

test('step_bar_shows_exactly_plan_build_materials_from_one_config_list', () => {
  assert.deepEqual(JSON.parse(readDoc('config/steps.json')), [{ id: 'plan', label: 'Plan' }, { id: 'build', label: 'Build' }, { id: 'materials', label: 'Materials' }]);
  assert.deepEqual(CONFIG.steps, [{ id: 'plan', label: 'Plan' }, { id: 'build', label: 'Build' }, { id: 'materials', label: 'Materials' }]);
  withStorage(() => assert.deepEqual(stepLabels(workspaceHtml(createState(CONFIG), CONFIG)), ['Plan', 'Build', 'Materials']));
  // A fourth entry in the file would show up without any change to the shell's code.
  const more = buildConfig([], [...JSON.parse(readDoc('config/steps.json')), { id: 'extra', label: 'Extra' }]);
  withStorage(() => {
    const html = workspaceHtml(createState(more), more);
    assert.deepEqual(stepLabels(html), ['Plan', 'Build', 'Materials', 'Extra']);
    assert.equal(frames(html).length, 4);
  });
});

test('only_one_step_frame_is_visible_at_a_time_and_each_is_empty', () => {
  withStorage(() => {
    const state = createState(CONFIG);
    for (const step of ['plan', 'build', 'materials', 'build']) {
      if (state.currentStep !== step) assert.equal(dispatch(state, { type: 'select-step', id: step }, CONFIG), true);
      const list = frames(workspaceHtml(state, CONFIG));
      assert.deepEqual(list.map((f) => f.name), ['Plan', 'Build', 'Materials']);
      const shown = list.filter((f) => !f.hidden);
      assert.equal(shown.length, 1);
      assert.equal(shown[0].id, step);
      for (const f of list) assert.equal(f.note, `${f.name}: placeholder, built later`);
    }
    // No page reload: the one-page shell is one workspace element.
    assert.equal((workspaceHtml(state, CONFIG).match(/id="workspace-wrap"/g) || []).length, 1);
  });
});

test('the_first_step_is_shown_at_the_start_and_there_are_no_old_step_labels', () => {
  withStorage(() => {
    const html = workspaceHtml(createState(CONFIG), CONFIG);
    assert.equal(frames(html).find((f) => !f.hidden).name, 'Plan');
    assert.doesNotMatch(html, /Step [1-5]/);
  });
});
