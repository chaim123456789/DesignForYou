// M7 (C11) Part A: messages are saved per project under dfy.chat.v1. The same chat works on samples and on your own projects.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C19';
import { createChatStore, CHAT_KEY } from '../docs/app/chat-store.js?v=C19';

const mk = (name) => { const p = store.create({ name, rooms: ['living'] }).project; store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' }); return p; };
const say = (app, text) => { app.type('#chat-input', text); app.submit('#chat-form'); };

test('the_key_and_shape', async () => {
  store.resetAll();
  assert.equal(CHAT_KEY, 'dfy.chat.v1');
  const p = mk('A');
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  say(app, 'hello');
  const saved = JSON.parse(app.storage.getItem('dfy.chat.v1'));
  assert.deepEqual(Object.keys(saved), [p.id]);
  assert.deepEqual(saved[p.id].map((m) => m.who), ['you', 'chat']);
  assert.deepEqual(Object.keys(saved[p.id][0]).sort(), ['text', 'who']);
  store.resetAll();
});

test('each_project_keeps_its_own_messages_and_a_reload_brings_them_back', async () => {
  store.resetAll();
  const a = mk('A'); const b = mk('B');
  const app = await loadApp({ hash: `#/workspace/${a.id}/living` });
  say(app, 'hello');
  app.go(`#/workspace/${b.id}/living`);
  assert.equal(app.$$('#chat-list li').length, 0, 'B starts empty');
  say(app, 'thanks'); say(app, 'help');
  app.go(`#/workspace/${a.id}/living`);
  assert.equal(app.$$('#chat-list li').length, 2);
  assert.match(app.$$('#chat-list li')[0].textContent, /hello/);
  const again = await loadApp({ hash: `#/workspace/${b.id}/living` });
  assert.equal(again.$$('#chat-list li').length, 4);
  store.resetAll();
});

test('the_same_chat_works_on_samples_and_both_rooms_of_a_project_share_it', async () => {
  store.resetAll();
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  say(app, 'hello');
  app.go('#/workspace/apartment/bedroom');
  assert.equal(app.$$('#chat-list li').length, 2, 'the chat belongs to the project, not the room');
  assert.deepEqual(Object.keys(JSON.parse(app.storage.getItem('dfy.chat.v1'))), ['apartment']);
  app.go('#/workspace/villa/living');
  assert.equal(app.$$('#chat-list li').length, 0);
  store.resetAll();
});

test('a_sample_chat_changes_nothing_in_storage_except_its_messages', async () => { // M15: was the_samples_themselves_stay_read_only
  store.resetAll();
  const app = await loadApp({ hash: '#/workspace/villa/living' });
  say(app, 'hello');
  assert.deepEqual(store.list(), []);
  assert.equal(app.$('#size-w').disabled, false, 'a sample size can be edited in memory');
  assert.deepEqual(JSON.parse(app.storage.getItem('dfy.projects.v1') || '[]'), [], 'no project was stored');
  store.resetAll();
});

test('removing_a_project_and_resetting_demo_data_remove_its_messages', async () => {
  store.resetAll();
  const p = mk('Gone');
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  say(app, 'hello');
  store.remove(p.id);
  assert.equal(app.storage.getItem('dfy.chat.v1'), null);
  const q = mk('Reset me');
  app.go(`#/workspace/${q.id}/living`);
  say(app, 'hello');
  assert.notEqual(app.storage.getItem('dfy.chat.v1'), null);
  store.resetAll();
  assert.equal(app.storage.getItem('dfy.chat.v1'), null);
});

test('storage_trouble_does_not_crash_and_damaged_data_is_ignored', () => {
  const d = {};
  const st = { getItem: (k) => d[k] ?? null, setItem: (k, v) => { d[k] = v; } };
  const s = createChatStore(st);
  s.save('p1', [{ who: 'you', text: 'hi' }, { who: 'robot', text: 'x' }, { who: 'chat' }, null]);
  assert.deepEqual(s.load('p1'), [{ who: 'you', text: 'hi' }]);
  d[CHAT_KEY] = '{oops';
  assert.deepEqual(createChatStore(st).load('p1'), []);
  d[CHAT_KEY] = '[]';
  assert.deepEqual(createChatStore(st).load('p1'), []);
  const mem = createChatStore(null);
  mem.save('p', [{ who: 'you', text: 'kept in memory' }]);
  assert.equal(mem.load('p').length, 1);
  const refuses = createChatStore({ getItem: () => null, setItem: () => { throw new Error('full'); } });
  refuses.save('p', [{ who: 'you', text: 'x' }]);
  assert.equal(refuses.load('p').length, 1);
  assert.deepEqual(mem.load('__proto__'), []);
});
