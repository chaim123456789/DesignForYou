// C1: the chat dock button is on every step, bottom-right, and the dock starts closed. Opening and closing changes nothing else.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readDoc } from '../test-helpers/fake-page.js';
import { CONFIG } from '../docs/app/config.js?v=B4';
import { createState, dispatch } from '../docs/app/workspace-state.js?v=B4';
import { workspaceHtml } from '../docs/app/views.js?v=B4';

const withStorage = (fn) => {
  const had = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  const data = new Map();
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: { getItem: (k) => (data.has(k) ? data.get(k) : null), setItem: (k, v) => data.set(k, String(v)) } });
  try { return fn(); } finally { if (had) Object.defineProperty(globalThis, 'localStorage', had); else delete globalThis.localStorage; }
};
const buttons = (html) => html.match(/<button type="button" class="chat-dock-toggle"[^>]*>[^<]*<\/button>/g) || [];

test('chat_dock_button_is_on_every_step_and_starts_closed', () => {
  withStorage(() => {
    const state = createState(CONFIG);
    assert.equal(state.chatOpen, false);
    for (const step of CONFIG.steps.map((s) => s.id)) {
      dispatch(state, { type: 'select-step', id: step }, CONFIG);
      const html = workspaceHtml(state, CONFIG);
      assert.equal(buttons(html).length, 1, step);
      assert.match(buttons(html)[0], /data-action="toggle-chat" aria-expanded="false"/);
      assert.match(html, /id="workspace-wrap"[^>]*data-chat="closed"/);
      assert.match(html, /<section class="ws-box ws-chat"[^>]*id="chat-dock" data-dock="closed"/);
    }
    // A new visit starts closed: it is not remembered.
    dispatch(state, { type: 'toggle-chat' }, CONFIG);
    assert.equal(createState(CONFIG).chatOpen, false);
  });
});

test('chat_dock_button_opens_and_closes_the_dock_on_any_step', () => {
  withStorage(() => {
    const state = createState(CONFIG);
    dispatch(state, { type: 'select-step', id: 'build' }, CONFIG);
    assert.equal(dispatch(state, { type: 'toggle-chat' }, CONFIG), true);
    const open = workspaceHtml(state, CONFIG);
    assert.match(open, /data-chat="open"/);
    assert.match(open, /id="chat-dock" data-dock="open"/);
    assert.match(buttons(open)[0], /aria-expanded="true"/);
    assert.equal(state.currentStep, 'build', 'opening the dock does not change the step');
    dispatch(state, { type: 'toggle-chat' }, CONFIG);
    assert.match(workspaceHtml(state, CONFIG), /data-chat="closed"/);
  });
});

test('chat_dock_is_styled_bottom_right_and_hidden_when_closed_without_fixed_position', () => {
  const css = readDoc('app/app.css').replace(/\/\*[\s\S]*?\*\//g, '');
  const rule = /\.chat-dock-toggle \{([^}]*)\}/.exec(css)[1];
  assert.match(rule, /position: absolute/);
  assert.match(rule, /right: [^;]+;/);
  assert.match(rule, /bottom: [^;]+;/);
  assert.match(css, /\.workspace-wrap\[data-chat="closed"\] \.ws-chat \{ display: none; \}/);
});
