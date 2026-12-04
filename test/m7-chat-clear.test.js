// M7 (C11) Part A: Clear chat empties the project's messages (the list and the saved copy) and nothing else.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C17';

const say = (app, text) => { app.type('#chat-input', text); app.submit('#chat-form'); };

test('clear_chat_is_a_button_disabled_while_the_list_is_empty', async () => {
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  assert.equal(app.$('[data-action="clear-chat"]').textContent, 'Clear chat');
  assert.equal(app.$('[data-action="clear-chat"]').attrs.type, 'button');
  assert.equal(app.$('[data-action="clear-chat"]').disabled, true);
  say(app, 'hello');
  assert.equal(app.$('[data-action="clear-chat"]').disabled, false);
  store.resetAll();
});

test('clearing_empties_the_list_and_the_saved_messages_of_this_project_only', async () => {
  store.resetAll();
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  say(app, 'hello');
  app.go('#/workspace/villa/living');
  say(app, 'hello');
  app.click('[data-action="clear-chat"]');
  assert.equal(app.$$('#chat-list li').length, 0);
  assert.deepEqual(Object.keys(JSON.parse(app.storage.getItem('dfy.chat.v1'))), ['apartment']);
  app.go('#/workspace/apartment/living');
  assert.equal(app.$$('#chat-list li').length, 2);
  app.click('[data-action="clear-chat"]');
  assert.equal(app.storage.getItem('dfy.chat.v1'), null);
  store.resetAll();
});

test('clearing_keeps_what_is_typed_in_the_box_and_the_scene_and_the_history', async () => {
  store.resetAll();
  const p = store.create({ name: 'A', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-sticker="sofa"]');
  say(app, 'hello');
  app.type('#chat-input', 'half typed');
  app.click('[data-action="clear-chat"]');
  assert.equal(app.$('#chat-input').value, 'half typed');
  assert.equal(store.getScene(p.id, 'living').items.length, 1);
  assert.equal(app.$('#undo').disabled, false);
  store.resetAll();
});

test('a_disabled_clear_button_does_nothing_when_forced', async () => {
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  const e = app.fire(app.$('[data-action="clear-chat"]'), 'click');
  assert.ok(e);
  assert.equal(app.$$('#chat-list li').length, 0);
});

test('after_clearing_you_can_chat_again', async () => {
  store.resetAll();
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  say(app, 'hello'); app.click('[data-action="clear-chat"]'); say(app, 'thanks');
  assert.equal(app.$$('#chat-list li').length, 2);
  store.resetAll();
});
