// M7 (C11): the real app.js against the real app.html. Open the dock, ask, use a Ready Prompt, send with Enter, clear, reload.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C20';

test('full_flow_dock_prompt_enter_reply_reload_and_clear', async () => {
  store.resetAll();
  const p = store.create({ name: 'Wired', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.equal(app.$('#chat-dock').attrs['data-dock'], 'closed');
  app.click('[data-action="toggle-chat"]');
  assert.equal(app.$('#chat-dock').attrs['data-dock'], 'open');

  app.click('[data-sticker="sofa"]');
  app.click('[data-action="select-step"][data-id="materials"]');
  app.click('[data-action="materials-tab"][data-id="prompts"]');
  app.click('[data-action="use-prompt"][data-id="warmer"]');
  assert.equal(app.$('#chat-input').value, 'Make this living room feel warmer.');
  assert.equal(app.$$('#chat-list li').length, 0);
  app.fire(app.$('#chat-input'), 'keydown', { key: 'Enter' });
  assert.equal(app.$$('#chat-list li').length, 2);
  assert.match(app.$$('#chat-list li')[1].textContent, /Oak or Walnut/);
  assert.match(app.$$('#chat-list li')[1].textContent, /Right now: no floor or wall finish yet/);
  assert.equal(app.$('[data-step="materials"]').hidden, false, 'the step did not change');

  app.type('#chat-input', 'what is in this room'); app.submit('#chat-form');
  assert.match(app.$$('#chat-list li')[3].textContent, /1 item: Sofa/);

  const again = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.equal(again.$$('#chat-list li').length, 4, 'the messages came back after a reload');

  again.click('[data-action="clear-chat"]');
  assert.equal(again.$$('#chat-list li').length, 0);
  const third = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.equal(third.$$('#chat-list li').length, 0);
  store.resetAll();
});

test('a_message_with_the_dock_buttons_does_not_trigger_other_screens', async () => {
  const app = await loadApp({ hash: '#/workspace/villa/bedroom' });
  app.type('#chat-input', 'undo export template'); app.submit('#chat-form');
  assert.match(app.$$('#chat-list li')[1].textContent, /top bar has Undo, Redo, Save as Template and Export/);
  assert.equal(app.location.hash, '#/workspace/villa/bedroom');
  store.resetAll();
});

test('the_chat_dock_does_not_show_on_other_routes_and_the_form_submit_there_does_nothing', async () => {
  const app = await loadApp({ hash: '#/projects' });
  assert.equal(app.$('#chat-form'), null);
  store.resetAll();
});

test('the_input_value_is_kept_when_the_workspace_redraws', async () => {
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  app.type('#chat-input', 'half typed');
  app.click('[data-action="toggle-chat"]'); // any control that redraws the workspace
  assert.equal(app.$('#chat-input').value, 'half typed');
  store.resetAll();
});
