// M7 (C11) Part A: at most 50 messages are kept per project (the newest 50).
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C16';
import { createChatStore } from '../docs/app/chat-store.js?v=C16';
import { CHAT_MAX, createChat, sendMessage } from '../docs/app/chat.js?v=C16';

test('the_cap_is_50', () => assert.equal(CHAT_MAX, 50));

test('the_store_keeps_the_newest_50', () => {
  const s = createChatStore(null);
  s.save('p', Array.from({ length: 80 }, (_, i) => ({ who: i % 2 ? 'chat' : 'you', text: `m${i}` })));
  const list = s.load('p');
  assert.equal(list.length, 50);
  assert.equal(list[0].text, 'm30');
  assert.equal(list.at(-1).text, 'm79');
});

test('sending_past_the_cap_drops_the_oldest', () => {
  const chat = createChat();
  for (let i = 0; i < 40; i += 1) sendMessage(chat, `q${i}`, `a${i}`);
  assert.equal(chat.messages.length, 50);
  assert.equal(chat.messages[0].text, 'q15');
  assert.equal(chat.messages.at(-1).text, 'a39');
});

test('in_the_page_the_list_and_the_saved_data_both_stop_at_50_and_other_projects_are_not_cut', async () => {
  store.resetAll();
  const a = store.create({ name: 'A', rooms: ['living'] }).project;
  const b = store.create({ name: 'B', rooms: ['living'] }).project;
  const app = await loadApp({ hash: `#/workspace/${b.id}/living` });
  app.type('#chat-input', 'hello'); app.submit('#chat-form');
  app.go(`#/workspace/${a.id}/living`);
  for (let i = 0; i < 30; i += 1) { app.type('#chat-input', `hello ${i}`); app.submit('#chat-form'); }
  assert.equal(app.$$('#chat-list li').length, 50);
  const saved = JSON.parse(app.storage.getItem('dfy.chat.v1'));
  assert.equal(saved[a.id].length, 50);
  assert.equal(saved[b.id].length, 2);
  assert.match(app.$$('#chat-list li')[0].textContent, /hello 5$/);
  store.resetAll();
});
