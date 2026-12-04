// M7 (C11): the real app.js: the Mic button, the Send button and the dock work together; Mic never sends and never fills the box.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C12';

test('mic_then_type_then_send_then_mic_again', async () => {
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  app.click('[data-action="toggle-chat"]');
  app.click('[data-action="mic"]');
  assert.equal(app.$('#chat-mic-note').textContent, 'Voice input is not active in this demo. Please type.');
  assert.equal(app.$('#chat-input').value, '');
  assert.equal(app.doc.activeElement.id, 'chat-input', 'the focus goes back to the text box so you can type');
  app.type('#chat-input', 'hello'); app.submit('#chat-form');
  assert.equal(app.$('#chat-mic-note').textContent, '');
  app.click('[data-action="mic"]');
  assert.equal(app.$('#chat-mic-note').textContent, 'Voice input is not active in this demo. Please type.');
  assert.equal(app.$$('#chat-list li').length, 2, 'the mic added no message');
  store.resetAll();
});

test('the_mic_button_works_when_the_view_is_expanded_and_on_a_project_of_your_own', async () => {
  const p = store.create({ name: 'Mine', rooms: ['bedroom'] }).project;
  const app = await loadApp({ hash: `#/workspace/${p.id}/bedroom` });
  app.click('[data-action="expand"]');
  app.click('[data-action="mic"]');
  assert.match(app.$('#chat-mic-note').textContent, /not active in this demo/);
  store.remove(p.id);
});

test('a_browser_with_speech_recognition_still_gets_the_same_placeholder', async () => {
  globalThis.SpeechRecognition = class { constructor() { throw new Error('must not be used'); } };
  globalThis.webkitSpeechRecognition = globalThis.SpeechRecognition;
  try {
    const app = await loadApp({ hash: '#/workspace/villa/living' });
    app.click('[data-action="mic"]');
    assert.equal(app.$('#chat-mic-note').textContent, 'Voice input is not active in this demo. Please type.');
  } finally { delete globalThis.SpeechRecognition; delete globalThis.webkitSpeechRecognition; }
});

test('the_old_mic_messages_are_gone', async () => {
  const app = await loadApp({ hash: '#/workspace/villa/living' });
  app.click('[data-action="mic"]');
  assert.doesNotMatch(app.$('#chat-dock').textContent, /Listening|Mic not available|permission denied/);
});
