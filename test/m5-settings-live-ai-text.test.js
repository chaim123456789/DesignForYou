// M5 (C9) Part D: the Settings page has one static line about Live AI, with this exact text, and no control to turn it on.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import { screenHtml } from '../docs/app/views.js?v=C15';

const LINE = 'Live AI: OFF in this demo. Replies use built-in local skills.';

test('the_line_is_exact_and_static', async () => {
  const app = await loadApp({ hash: '#/settings' });
  assert.equal(app.$('#live-ai-line').textContent, LINE);
  assert.equal(app.$('#live-ai-line').children.length, 1, 'plain text only');
  assert.equal(app.$('#screen-heading').textContent, 'Settings');
});

test('there_is_no_switch_input_or_form_for_live_ai_and_the_only_button_is_reset', async () => {
  const app = await loadApp({ hash: '#/settings' });
  assert.equal(app.$$('input, select, form, textarea').length, 0);
  assert.deepEqual(app.$$('#app-screen button').map((b) => b.textContent), ['Reset demo data']);
});

test('the_line_is_the_same_in_both_reset_states_and_the_placeholder_text_is_gone', () => {
  for (const ctx of [{}, { confirmReset: true }]) {
    const html = screenHtml({ name: 'settings' }, ctx);
    assert.ok(html.includes(LINE));
    assert.doesNotMatch(html, /Placeholder — built later/);
  }
});
