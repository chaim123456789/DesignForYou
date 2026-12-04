// Category B3: the docked Chat / Ask panel and the honest banner.
// What these tests CANNOT show: how the panel and banner look, whether the chat sits beside the expanded view on a real screen, a real microphone, real typing and Enter.
// Pending owner check in a real browser.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { readDoc } from '../test-helpers/fake-page.js';
import { CONFIG } from '../docs/app/config.js?v=design-tokens-only';
import { createState, dispatch } from '../docs/app/workspace-state.js?v=design-tokens-only';
import { workspaceHtml } from '../docs/app/views.js?v=design-tokens-only';
import { createChat, sendMessage, LIVE_AI_BANNER, MIC_NOTE } from '../docs/app/chat.js?v=design-tokens-only';

const BANNER = 'Demo mode: live AI generation is built but switched off to avoid API charges during judging. These samples are real outputs from the same engine, and every change you make here runs live in your browser.';
const count = (html, re) => (html.match(re) || []).length;
const chatBox = (html) => /<section class="ws-box ws-chat"[^>]*>[\s\S]*?<\/section>/.exec(html)[0];
const stripComments = (code) => code.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');

// A recording stand-in for the browser's storage, so createState can run.
function withStorage(fn) {
  const had = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  const data = new Map();
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: { getItem: (k) => (data.has(k) ? data.get(k) : null), setItem: (k, v) => data.set(k, String(v)), removeItem: (k) => data.delete(k) } });
  try { return fn(); } finally { if (had) Object.defineProperty(globalThis, 'localStorage', had); else delete globalThis.localStorage; }
}

test('chat_panel_visible_in_workspace', () => {
  withStorage(() => {
    const html = workspaceHtml(createState(CONFIG), CONFIG);
    const box = chatBox(html);
    assert.doesNotMatch(box, /\sinert|\shidden\b(?! ?>)/);
    assert.match(box, /<h2>Chat<\/h2>/);
    assert.match(box, /id="chat-banner"/); // M7: the banner replaced the old "Chat / Ask" line
    assert.match(box, /<ul class="chat-list" id="chat-list"/);
    assert.match(box, /<input type="text" id="chat-input"/);
    assert.match(box, /<button type="submit" class="chat-send">Send<\/button>/);
    assert.match(box, /<button type="button" class="chat-mic" data-action="mic"/);
    // Still there when the ribbon is hidden.
    const state = createState(CONFIG);
    dispatch(state, { type: 'toggle-ribbon' }, CONFIG);
    assert.doesNotMatch(chatBox(workspaceHtml(state, CONFIG)), /\sinert|\shidden\b(?! ?>)/);
    // M7: a reply is shown as given; each reply has an empty hidden "why" slot.
    const sent = createState(CONFIG);
    dispatch(sent, { type: 'send', text: 'hello', reply: 'A local reply' }, CONFIG);
    assert.match(chatBox(workspaceHtml(sent, CONFIG)), /<li class="msg msg-chat"><span class="who">Chat<\/span> A local reply<p class="why" hidden><\/p><\/li>/);
  });
});

test('chat_panel_visible_when_3d_expanded', () => {
  withStorage(() => {
    const state = createState(CONFIG);
    dispatch(state, { type: 'expand' }, CONFIG);
    const html = workspaceHtml(state, CONFIG);
    assert.match(html, /id="workspace-wrap" data-expanded="true"/);
    const box = chatBox(html);
    assert.doesNotMatch(box, /\sinert/, 'the chat can still be used while expanded');
    assert.match(box, /id="chat-input"/);
    // The other boxes are locked, the chat is not.
    assert.equal(count(html, / inert/g) >= 4, true);
    // What was typed and sent before expanding is still there.
    const s2 = createState(CONFIG);
    dispatch(s2, { type: 'send', text: 'kept words' }, CONFIG);
    s2.chat.draft = 'half typed';
    dispatch(s2, { type: 'expand' }, CONFIG);
    const kept = chatBox(workspaceHtml(s2, CONFIG));
    assert.match(kept, /kept words/);
    assert.match(kept, /value="half typed"/);
  });
  // In the style sheet the expanded view leaves room for the chat (to the right on a wide screen, below on a narrow one), and the chat sits above it.
  const css = readDoc('app/app.css').replace(/\/\*[\s\S]*?\*\//g, '');
  assert.match(css, /\.workspace-wrap\[data-expanded="true"\] \.ws-view\[data-expanded="true"\] \{ bottom: var\(--chat-height\); \}/);
  assert.match(css, /\.workspace-wrap\[data-expanded="true"\] \.ws-view\[data-expanded="true"\] \{ bottom: 0; right: var\(--chat-width\); \}/);
  assert.match(css, /\.workspace-wrap\[data-expanded="true"\] \.ws-chat \{ position: absolute;[^}]*z-index: 6;/);
  assert.doesNotMatch(css, /position:\s*fixed/);
});

test('typing_sends_message_without_mic', () => {
  const chat = createChat();
  assert.equal(sendMessage(chat, '   '), false);
  assert.equal(sendMessage(chat, ''), false);
  assert.equal(chat.messages.length, 0);
  assert.equal(sendMessage(chat, '  Make the sofa blue  ', 'A local reply'), true); // M7: the reply is given by the page
  assert.deepEqual(chat.messages, [{ who: 'you', text: 'Make the sofa blue' }, { who: 'chat', text: 'A local reply' }]);
  withStorage(() => {
    // Through the same path the Send button uses, with no speech support anywhere.
    const state = createState(CONFIG);
    assert.equal(dispatch(state, { type: 'send', text: '<b>hi</b>' }, CONFIG), true);
    const box = chatBox(workspaceHtml(state, CONFIG));
    assert.match(box, /<li class="msg msg-you"><span class="who">You<\/span> &lt;b&gt;hi&lt;\/b&gt;<\/li>/);
    assert.equal(state.chat.draft, '');
  });
  // The page wires Send as a form, so Enter works too.
  assert.match(readDoc('app/app.js'), /addEventListener\('submit'/);
});

test('mic_is_a_placeholder_and_typing_still_works', () => {
  // M7: there is no voice input. The Mic button only shows a note; typing always works.
  assert.equal(MIC_NOTE, 'Voice input is not active in this demo. Please type.');
  assert.equal(LIVE_AI_BANNER, 'Live AI is OFF in this demo. Replies come from built-in local skills.');
  withStorage(() => {
    const state = createState(CONFIG);
    assert.equal(dispatch(state, { type: 'mic-note' }, CONFIG), true);
    assert.match(chatBox(workspaceHtml(state, CONFIG)), /<p class="chat-mic-note" id="chat-mic-note" role="status">Voice input is not active in this demo\. Please type\.<\/p>/);
    assert.equal(dispatch(state, { type: 'send', text: 'typed instead', reply: 'ok' }, CONFIG), true);
    const after = chatBox(workspaceHtml(state, CONFIG));
    assert.match(after, /typed instead/);
    assert.match(after, /id="chat-mic-note" role="status"><\/p>/, 'sending clears the note');
  });
});

test('no_network_call_from_chat', () => {
  // The chat code has no way to reach the network.
  const code = stripComments(readDoc('app/chat.js'));
  assert.doesNotMatch(code, /\bfetch\b|XMLHttpRequest|WebSocket|EventSource|sendBeacon|\bimport\s*\(|https?:\/\/|localStorage|sessionStorage|\.cookie/);
  for (const f of readdirSync(new URL('../docs/app/', import.meta.url)).filter((n) => n.endsWith('.js'))) {
    assert.doesNotMatch(stripComments(readDoc(`app/${f}`)), /\bfetch\s*\(|XMLHttpRequest|WebSocket|EventSource|sendBeacon/, f);
  }
  // And running it makes no call: every network door is a recorder that fails the test.
  const doors = ['fetch', 'XMLHttpRequest', 'WebSocket', 'EventSource'];
  const saved = Object.fromEntries(doors.map((d) => [d, Object.getOwnPropertyDescriptor(globalThis, d)]));
  const calls = [];
  for (const d of doors) Object.defineProperty(globalThis, d, { configurable: true, writable: true, value: function recorder(...a) { calls.push(d); return undefined; } });
  try {
    withStorage(() => {
      const state = createState(CONFIG);
      dispatch(state, { type: 'send', text: 'hello' }, CONFIG);
      dispatch(state, { type: 'mic-note' }, CONFIG);
      workspaceHtml(state, CONFIG);
    });
  } finally {
    for (const d of doors) { if (saved[d]) Object.defineProperty(globalThis, d, saved[d]); else delete globalThis[d]; }
  }
  assert.deepEqual(calls, []);
});

test('banner_text_is_exact_and_always_visible', () => {
  const html = readDoc('app.html');
  const banners = [...html.matchAll(/<p id="honest-banner"([^>]*)>([^<]*)<\/p>/g)];
  assert.equal(banners.length, 1);
  assert.equal(banners[0][2], BANNER);
  assert.equal(count(html, /Demo mode: live AI generation/g), 1);
  // It is plain page text, outside the area the app redraws, with nothing that hides it.
  assert.doesNotMatch(banners[0][1], /hidden|aria-hidden|style=/);
  assert.ok(html.indexOf('id="honest-banner"') < html.indexOf('id="breadcrumb"'));
  assert.ok(html.indexOf('id="honest-banner"') < html.indexOf('id="app-screen"'));
  const css = readDoc('app/app.css').replace(/\/\*[\s\S]*?\*\//g, '');
  const rule = /#honest-banner \{([^}]*)\}/.exec(css)[1];
  assert.match(rule, /position: sticky; top: 0;/);
  assert.doesNotMatch(rule, /display:\s*none|visibility|opacity|height:\s*0/);
  // No script changes or removes it.
  for (const f of readdirSync(new URL('../docs/app/', import.meta.url)).filter((n) => n.endsWith('.js'))) {
    assert.doesNotMatch(readDoc(`app/${f}`), /honest-banner/, f);
  }
  // It is the same on every screen: the screens are drawn inside #app-screen only.
  assert.match(html, /<main id="app-screen"><\/main>/);
});
