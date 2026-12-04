// M7 (C11) Part D: the eight badges are a strip under the top bar on the workspace route.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C13';

const LABELS = ['Coordinator', 'Construction lead', 'Services lead', 'Interior lead', 'Reviewer', 'Structure', 'Lighting', 'Budget'];

test('eight_buttons_in_order_inside_one_list', async () => {
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  assert.equal(app.$$('#agent-badges li').length, 8);
  assert.deepEqual(app.$$('#agent-badges button').map((b) => b.textContent), LABELS);
  for (const b of app.$$('#agent-badges button')) { assert.equal(b.attrs.type, 'button'); assert.equal(b.attrs['data-state'], 'idle'); assert.equal(b.disabled, false); }
});

test('the_strip_sits_directly_under_the_top_bar_and_above_the_steps', async () => {
  const app = await loadApp({ hash: '#/workspace/villa/bedroom' });
  const ids = app.$('[data-box="steps"]').children.map((c) => c.attrs.id || c.attrs.class || c.tagName);
  assert.deepEqual(ids, ['h2', 'topbar', 'agent-badges', 'badge-note', 'steps']);
  assert.equal(app.$$('#agent-badges').length, 1);
});

test('it_is_there_on_every_step_for_samples_and_for_your_own_projects', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  for (const hash of ['#/workspace/apartment/living', `#/workspace/${p.id}/living`]) {
    const app = await loadApp({ hash });
    for (const step of ['build', 'materials', 'plan']) {
      app.click(`[data-action="select-step"][data-id="${step}"]`);
      assert.equal(app.$$('#agent-badges button').length, 8, `${hash} ${step}`);
    }
  }
  store.remove(p.id);
});

test('the_strip_is_only_on_the_workspace_route', async () => {
  const app = await loadApp({ hash: '#/home' });
  for (const hash of ['#/home', '#/projects', '#/profile', '#/settings', '#/project/apartment']) { app.go(hash); assert.equal(app.$('#agent-badges'), null, hash); }
  app.go('#/workspace/apartment/living');
  assert.ok(app.$('#agent-badges'));
});

test('the_note_line_is_empty_at_the_start_and_the_list_has_a_label', async () => {
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  assert.equal(app.$('#badge-note').textContent, '');
  assert.equal(app.$('#badge-note').attrs.role, 'status');
  assert.equal(app.$('#agent-badges').attrs['aria-label'], 'Agent badges');
});
