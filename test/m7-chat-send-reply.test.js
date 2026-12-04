// M7 (C11) Part A: Send (and Enter) adds the message and a reply from the local reply rules.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C11';

const mk = () => { const p = store.create({ name: 'Flat', rooms: ['living', 'bedroom'] }).project; store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' }); return p; };
const texts = (app) => app.$$('#chat-list li').map((li) => li.textContent);

test('send_adds_your_message_and_a_reply_and_clears_the_box', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.equal(app.$('.chat-send').textContent, 'Send');
  app.type('#chat-input', '  How big is this room?  ');
  app.submit('#chat-form');
  assert.deepEqual(app.$$('#chat-list li').map((li) => li.attrs.class), ['msg msg-you', 'msg msg-chat']);
  assert.equal(texts(app)[0], 'You How big is this room?');
  assert.equal(texts(app)[1], 'Chat The living room is 5 × 4 m, 2.6 m high.');
  assert.equal(app.$('#chat-input').value, '');
  store.remove(p.id);
});

test('enter_in_the_box_sends_the_same_as_the_button', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.type('#chat-input', 'hello');
  const e = app.fire(app.$('#chat-input'), 'keydown', { key: 'Enter' });
  assert.equal(e.defaultPrevented, true, 'the page does not also submit the form');
  assert.equal(app.$$('#chat-list li').length, 2);
  assert.match(texts(app)[1], /Hello\./);
  store.remove(p.id);
});

test('shift_enter_and_other_keys_do_not_send_and_empty_text_is_ignored', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.type('#chat-input', 'hello');
  app.fire(app.$('#chat-input'), 'keydown', { key: 'Enter', shiftKey: true });
  app.fire(app.$('#chat-input'), 'keydown', { key: 'a' });
  assert.equal(app.$$('#chat-list li').length, 0);
  app.type('#chat-input', '   ');
  app.submit('#chat-form');
  app.fire(app.$('#chat-input'), 'keydown', { key: 'Enter' });
  assert.equal(app.$$('#chat-list li').length, 0);
  store.remove(p.id);
});

test('two_messages_stay_in_order_and_the_reply_follows_the_words_not_a_fixed_line', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.type('#chat-input', 'Make this living room feel warmer'); app.submit('#chat-form');
  app.type('#chat-input', 'thanks'); app.submit('#chat-form');
  const t = texts(app);
  assert.equal(t.length, 4);
  assert.match(t[1], /warmer.*Oak or Walnut/);
  assert.equal(t[3], 'Chat You are welcome.');
  assert.doesNotMatch(t.join(' '), /Chat answers come later/);
  store.remove(p.id);
});

test('typed_html_is_shown_as_text', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.type('#chat-input', '<b>hi</b>'); app.submit('#chat-form');
  assert.equal(app.$$('#chat-list b').length, 0);
  assert.equal(texts(app)[0], 'You <b>hi</b>');
  store.remove(p.id);
});

test('send_works_on_every_step_and_on_a_sample', async () => {
  const app = await loadApp({ hash: '#/workspace/villa/living' });
  for (const step of ['build', 'materials', 'plan']) {
    app.click(`[data-action="select-step"][data-id="${step}"]`);
    app.type('#chat-input', 'hi'); app.submit('#chat-form');
  }
  assert.equal(app.$$('#chat-list li').length, 6);
  store.resetAll();
});
