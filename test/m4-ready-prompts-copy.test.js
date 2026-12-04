// M4 (C8) Part C: Ready Prompts. Copy uses navigator.clipboard when it exists and the button then says "Copied"; otherwise the text is shown selected for manual copy.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C12';
import { READY_PROMPTS } from '../docs/app/config.js?v=C12';

const original = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
const setNavigator = (value) => Object.defineProperty(globalThis, 'navigator', { value, configurable: true, writable: true });
const restore = () => { if (original) Object.defineProperty(globalThis, 'navigator', original); else delete globalThis.navigator; };
const tick = () => new Promise((r) => setTimeout(r, 0));
const open = async (hash = '#/workspace/apartment/living') => { const app = await loadApp({ hash }); app.click('[data-action="select-step"][data-id="materials"]'); app.click('[data-action="materials-tab"][data-id="prompts"]'); return app; };

test('each_prompt_has_a_copy_button_and_copy_works_even_on_a_sample', async (t) => {
  t.after(restore);
  const written = [];
  setNavigator({ clipboard: { writeText: async (text) => { written.push(text); } } });
  const app = await open();
  const rows = app.$$('#prompt-list li');
  assert.equal(rows.length, 8);
  for (const r of rows) assert.equal(r.querySelector('button').textContent, 'Copy');
  const first = READY_PROMPTS[0];
  app.click(`[data-action="copy-prompt"][data-id="${first.id}"]`);
  await tick();
  assert.deepEqual(written, [first.text]);
  assert.equal(app.$(`[data-action="copy-prompt"][data-id="${first.id}"]`).textContent, 'Copied');
  assert.equal(app.$(`[data-action="copy-prompt"][data-id="${READY_PROMPTS[1].id}"]`).textContent, 'Copy');
  assert.equal(app.$('#prompt-manual'), null);
});

test('without_a_clipboard_the_text_is_shown_selected_for_manual_copy', async (t) => {
  t.after(restore);
  setNavigator({});
  const app = await open();
  const second = READY_PROMPTS[1];
  app.click(`[data-action="copy-prompt"][data-id="${second.id}"]`);
  const box = app.$('#prompt-manual');
  assert.ok(box);
  assert.equal(box.textContent, second.text);
  assert.ok('readonly' in box.attrs);
  assert.equal(app.doc.activeElement, box, 'the box has the focus');
  assert.equal(app.$(`[data-action="copy-prompt"][data-id="${second.id}"]`).textContent, 'Copy', 'it did not claim to have copied');
});

test('a_clipboard_that_refuses_falls_back_to_the_manual_box', async (t) => {
  t.after(restore);
  setNavigator({ clipboard: { writeText: () => Promise.reject(new Error('denied')) } });
  const app = await open();
  app.click(`[data-action="copy-prompt"][data-id="${READY_PROMPTS[2].id}"]`);
  await tick();
  assert.equal(app.$('#prompt-manual').textContent, READY_PROMPTS[2].text);
  assert.equal(app.$(`[data-action="copy-prompt"][data-id="${READY_PROMPTS[2].id}"]`).textContent, 'Copy');
});

test('copy_changes_nothing_in_the_project_and_switching_tab_resets_the_label', async (t) => {
  t.after(restore);
  setNavigator({ clipboard: { writeText: async () => {} } });
  const before = JSON.stringify(store.list());
  const app = await open();
  app.click(`[data-action="copy-prompt"][data-id="${READY_PROMPTS[0].id}"]`);
  await tick();
  app.click('[data-action="materials-tab"][data-id="furniture"]');
  app.click('[data-action="materials-tab"][data-id="prompts"]');
  assert.equal(app.$(`[data-action="copy-prompt"][data-id="${READY_PROMPTS[0].id}"]`).textContent, 'Copy');
  assert.equal(JSON.stringify(store.list()), before);
});
