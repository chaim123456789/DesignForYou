// M7 (C11) Part C: each Ready Prompt gets "Use in chat" beside Copy. It opens the dock and fills the input without sending.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C18';
import { READY_PROMPTS } from '../docs/app/config.js?v=C18';

const open = async (hash = '#/workspace/apartment/living') => { const app = await loadApp({ hash }); app.click('[data-action="select-step"][data-id="materials"]'); app.click('[data-action="materials-tab"][data-id="prompts"]'); return app; };

test('every_prompt_has_copy_then_use_in_chat', async () => {
  const app = await open();
  for (const p of READY_PROMPTS) {
    const row = app.$(`[data-prompt="${p.id}"]`);
    assert.deepEqual(row.querySelectorAll('button').map((b) => b.textContent), ['Copy', 'Use in chat'], p.id);
    assert.equal(row.querySelector('[data-action="use-prompt"]').attrs['data-id'], p.id);
  }
});

test('it_opens_the_dock_fills_the_input_with_the_prompt_text_and_sends_nothing', async () => {
  const app = await open();
  assert.equal(app.$('#chat-dock').attrs['data-dock'], 'closed');
  const first = READY_PROMPTS[0];
  app.click(`[data-action="use-prompt"][data-id="${first.id}"]`);
  assert.equal(app.$('#chat-dock').attrs['data-dock'], 'open');
  assert.equal(app.$('#chat-input').value, first.text);
  assert.equal(app.$$('#chat-list li').length, 0, 'not sent');
  assert.equal(app.doc.activeElement.id, 'chat-input');
  assert.equal(app.$('[data-action="toggle-chat"]').attrs['aria-expanded'], 'true');
});

test('a_second_prompt_replaces_the_text_and_send_then_sends_exactly_that_text', async () => {
  const app = await open();
  app.click(`[data-action="use-prompt"][data-id="${READY_PROMPTS[0].id}"]`);
  app.click(`[data-action="use-prompt"][data-id="${READY_PROMPTS[3].id}"]`);
  assert.equal(app.$('#chat-input').value, READY_PROMPTS[3].text);
  app.submit('#chat-form');
  assert.equal(app.$$('#chat-list li')[0].textContent, `You ${READY_PROMPTS[3].text}`);
  assert.equal(app.$$('#chat-list li').length, 2);
  assert.equal(app.$('#chat-input').value, '');
  store.resetAll();
});

test('it_stays_on_the_materials_step_and_the_same_tab_and_the_route_does_not_change', async () => {
  const app = await open();
  const hash = app.location.hash;
  app.click(`[data-action="use-prompt"][data-id="${READY_PROMPTS[1].id}"]`);
  assert.equal(app.location.hash, hash);
  assert.equal(app.$('[data-step="materials"]').hidden, false);
  assert.equal(app.$('#materials-tab-body').attrs['data-tab'], 'prompts');
});

test('it_works_on_a_sample_and_in_a_room_without_size_because_it_edits_nothing', async () => {
  const sample = await open('#/workspace/villa/living');
  sample.click(`[data-action="use-prompt"][data-id="${READY_PROMPTS[0].id}"]`);
  assert.equal(sample.$('#chat-input').value, READY_PROMPTS[0].text);
  const p = store.create({ name: 'No size', rooms: ['living'] }).project;
  const app = await open(`#/workspace/${p.id}/living`);
  assert.equal(app.$('[data-action="use-prompt"]').disabled, false);
  app.click(`[data-action="use-prompt"][data-id="${READY_PROMPTS[0].id}"]`);
  assert.equal(app.$('#chat-input').value, READY_PROMPTS[0].text);
  store.resetAll();
});

test('copy_still_works_and_use_in_chat_changes_no_project_data', async () => {
  const before = JSON.stringify(store.list());
  const app = await open();
  app.click(`[data-action="use-prompt"][data-id="${READY_PROMPTS[0].id}"]`);
  assert.equal(JSON.stringify(store.list()), before);
  assert.equal(app.$(`[data-action="copy-prompt"][data-id="${READY_PROMPTS[0].id}"]`).textContent, 'Copy');
});
