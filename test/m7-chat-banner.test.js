// M7 (C11) Part A: the dock has the header "Assistant" and a banner that is always visible. The dock is closed at the start and has a toggle on every step.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import { LIVE_AI_BANNER } from '../docs/app/chat.js?v=C11';

const TEXT = 'Live AI is OFF in this demo. Replies come from built-in local skills.';

test('the_banner_text_is_exact', async () => {
  assert.equal(LIVE_AI_BANNER, TEXT);
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  assert.equal(app.$('#chat-banner').textContent, TEXT);
  assert.equal(app.$('#chat-header').textContent, 'Assistant');
  assert.equal(app.$$('#chat-dock #chat-banner').length, 1);
});

test('the_dock_is_closed_at_the_start_and_the_banner_is_in_the_page_whether_open_or_closed', async () => {
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  assert.equal(app.$('#chat-dock').attrs['data-dock'], 'closed');
  assert.equal(app.$('#chat-banner').hidden, false);
  assert.equal(app.$('#chat-dock').hidden, false, 'closing is done by the page style, never by hiding the banner');
  app.click('[data-action="toggle-chat"]');
  assert.equal(app.$('#chat-dock').attrs['data-dock'], 'open');
  assert.equal(app.$('#chat-banner').textContent, TEXT);
  app.click('[data-action="toggle-chat"]');
  assert.equal(app.$('#chat-dock').attrs['data-dock'], 'closed');
});

test('the_toggle_and_the_banner_are_on_every_step_and_after_a_message_and_when_expanded', async () => {
  const app = await loadApp({ hash: '#/workspace/villa/bedroom' });
  for (const step of ['plan', 'build', 'materials']) {
    app.click(`[data-action="select-step"][data-id="${step}"]`);
    assert.equal(app.$$('[data-action="toggle-chat"]').length, 1, step);
    assert.equal(app.$('#chat-banner').textContent, TEXT, step);
  }
  app.type('#chat-input', 'hello'); app.submit('#chat-form');
  assert.equal(app.$('#chat-banner').textContent, TEXT);
  app.click('[data-action="expand"]');
  assert.equal(app.$('#chat-banner').textContent, TEXT);
  assert.equal(app.$('#chat-dock').attrs.inert, undefined, 'the chat is still usable when the view is expanded');
});

test('the_banner_is_not_a_message_and_it_is_not_removed_by_clear_chat', async () => {
  const app = await loadApp({ hash: '#/workspace/villa/living' });
  app.type('#chat-input', 'hello'); app.submit('#chat-form');
  app.click('[data-action="clear-chat"]');
  assert.equal(app.$$('#chat-list li').length, 0);
  assert.equal(app.$('#chat-banner').textContent, TEXT);
});

test('the_page_level_demo_banner_is_unchanged', async () => {
  const app = await loadApp({ hash: '#/home' });
  const { readFileSync } = await import('node:fs');
  const html = readFileSync(new URL('../docs/app.html', import.meta.url), 'utf8');
  assert.equal([...html.matchAll(/id="honest-banner"/g)].length, 1);
  assert.match(html, /Demo mode: live AI generation is built but switched off/);
  assert.ok(app.screen);
});
