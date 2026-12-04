// Category B fix: the shell is the app, "Start my own" is a roadmap message, and the mic is a placeholder with one plain note (M7).
// What these tests CANNOT show: how the landing page looks, a real click, a real microphone or browser speech error.
// Pending owner check in a real browser.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { readDoc } from '../test-helpers/fake-page.js';
import { CONFIG } from '../docs/app/config.js?v=design-tokens-only';
import { parseHash } from '../docs/app/routes.js?v=design-tokens-only';
import { createState, dispatch } from '../docs/app/workspace-state.js?v=design-tokens-only';
import { screenHtml, workspaceHtml } from '../docs/app/views.js?v=design-tokens-only';
import { MIC_NOTE } from '../docs/app/chat.js?v=design-tokens-only';

const landing = readDoc('index.html');
const chatInput = (html) => /<input type="text" id="chat-input"[^>]*>/.exec(html)[0];
const note = (html) => />([^<]*)<\/p><form class="chat-form"/.exec(html)[1];

function withStorage(fn) {
  const had = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  const data = new Map();
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: { getItem: (k) => (data.has(k) ? data.get(k) : null), setItem: (k, v) => data.set(k, String(v)), removeItem: (k) => data.delete(k) } });
  try { return fn(); } finally { if (had) Object.defineProperty(globalThis, 'localStorage', had); else delete globalThis.localStorage; }
}

// Runs landing.js against a stand-in document and returns the two elements.
async function loadLanding() {
  const listeners = {};
  const button = { addEventListener: (type, fn) => { listeners[type] = fn; } };
  const out = { textContent: '' };
  const had = Object.getOwnPropertyDescriptor(globalThis, 'document');
  Object.defineProperty(globalThis, 'document', { configurable: true, value: { getElementById: (id) => ({ 'start-own': button, 'landing-note': out })[id] || null } });
  try { await import(`../docs/app/landing.js?v=design-tokens-only&t=${Math.random()}`); } finally { if (had) Object.defineProperty(globalThis, 'document', had); else delete globalThis.document; }
  return { listeners, out };
}

test('try_sample_opens_shell_projects', () => {
  const link = /<a class="app-button" id="try-sample" href="([^"]*)">Open sample Living project<\/a>/.exec(landing);
  assert.ok(link, 'the sample entry is a link');
  assert.equal(link[1], 'app.html?v=C16#/workspace/sample-living/living');
  const [file, hash] = link[1].split('#');
  assert.equal(file.split('?')[0], 'app.html');
  assert.ok(readdirSync(new URL('../docs/', import.meta.url)).includes('app.html'));
  assert.deepEqual(parseHash(`#${hash}`), { name: 'workspace', project: 'sample-living', room: 'living' });
  const html = screenHtml({ name: 'projects' });
  assert.match(html, /<h1[^>]*>Projects<\/h1>/);
  // C2: Projects lists stored projects only; the static samples are not listed.
  assert.doesNotMatch(/<section id="your-projects"[\s\S]*?<\/section>/.exec(html)[0], /Apartment|Villa/);
  assert.equal((html.match(/data-project=/g) || []).length, 0);
});

test('landing_has_no_app_shell_link', () => {
  assert.doesNotMatch(landing, /App shell|open-app-shell/i);
  const anchors = [...landing.matchAll(/<a\s[^>]*>/g)].map((m) => m[0]);
  assert.equal(anchors.length, 1);
  assert.match(anchors[0], /id="try-sample"/);
  assert.doesNotMatch(landing, /<header id="top-bar"/);
});

test('start_my_own_shows_roadmap_message', async () => {
  assert.match(landing, /<button type="button" class="app-button" id="start-own">Start my own project<\/button>/);
  assert.match(landing, /<p id="landing-note" role="status"><\/p>/);
  const { listeners, out } = await loadLanding();
  assert.equal(out.textContent, '');
  assert.equal(typeof listeners.click, 'function');
  const navigated = [];
  const had = Object.getOwnPropertyDescriptor(globalThis, 'location');
  Object.defineProperty(globalThis, 'location', { configurable: true, value: { set href(v) { navigated.push(v); }, assign: (v) => navigated.push(v), replace: (v) => navigated.push(v) } });
  try { listeners.click(); } finally { if (had) Object.defineProperty(globalThis, 'location', had); else delete globalThis.location; }
  assert.equal(out.textContent, 'Roadmap — not in this demo');
  assert.deepEqual(navigated, []);
  assert.doesNotMatch(readDoc('app/landing.js').replace(/\/\/.*$/gm, ''), /location|window\.open|fetch|import\s/);
});

// M7: there is no voice input any more (the Mic button is a placeholder). The three tests that covered the real microphone now cover what remains:
// words put in the text box are not sent until Send, the Mic note is plain text, and typing always works.
test('words_in_the_text_box_are_not_sent_until_send', () => {
  withStorage(() => {
    const state = createState(CONFIG);
    dispatch(state, { type: 'use-prompt', id: 'warmer' }, CONFIG);
    assert.match(state.chat.draft, /warmer/);
    assert.equal(state.chat.messages.length, 0, 'nothing was sent');
    const input = chatInput(workspaceHtml(state, CONFIG));
    assert.match(input, /value="Make this living room feel warmer\."/);
    assert.doesNotMatch(input, /readonly|disabled/);
    state.chat.draft += ' a little';
    assert.equal(state.chat.messages.length, 0);
    assert.equal(dispatch(state, { type: 'send', text: state.chat.draft, reply: 'ok' }, CONFIG), true);
    assert.equal(state.chat.messages[0].text, 'Make this living room feel warmer. a little');
    assert.equal(state.chat.draft, '');
  });
});

test('mic_note_is_one_plain_message', () => {
  assert.equal(MIC_NOTE, 'Voice input is not active in this demo. Please type.');
  withStorage(() => {
    const state = createState(CONFIG);
    assert.equal(dispatch(state, { type: 'mic-note' }, CONFIG), true);
    assert.equal(state.chat.micNote, MIC_NOTE);
    assert.equal(note(workspaceHtml(state, CONFIG)), MIC_NOTE);
  });
});

test('typing_works_after_the_mic_note', () => {
  withStorage(() => {
    const state = createState(CONFIG);
    dispatch(state, { type: 'mic-note' }, CONFIG);
    assert.notEqual(state.chat.micNote, '');
    const html = workspaceHtml(state, CONFIG);
    assert.doesNotMatch(chatInput(html), /readonly|disabled/);
    assert.doesNotMatch(/<button type="submit" class="chat-send"[^>]*>/.exec(html)[0], /disabled/);
    state.chat.draft = 'typed words';
    assert.equal(dispatch(state, { type: 'send', text: state.chat.draft, reply: 'a reply' }, CONFIG), true);
    assert.deepEqual(state.chat.messages.map((m) => m.text), ['typed words', 'a reply']);
  });
});

test('old_flow_not_reachable_from_landing', () => {
  assert.deepEqual([...landing.matchAll(/<script[^>]*>/g)].map((m) => m[0]), ['<script type="module" src="app/landing.js?v=C16">']);
  assert.doesNotMatch(landing, /old-flow|intake\/|viewer\.js|scene-data|sample-run|styles\.css|screen-start|choose-sample|choose-own/);
  assert.deepEqual([...landing.matchAll(/(?:href|src)="([^"]*)"/g)].map((m) => m[1]).sort(), ['app.html?v=C16#/workspace/sample-living/living', 'app/app.css?v=C16', 'app/landing.js?v=C16', 'tokens.css?v=C16']);
  // Nothing in the shell or the landing script points back to the old page or its scripts.
  for (const f of ['app.html', ...readdirSync(new URL('../docs/app/', import.meta.url)).filter((n) => n.endsWith('.js')).map((n) => `app/${n}`)]) {
    assert.doesNotMatch(readDoc(f), /old-flow|intake\/screens|viewer\.js|index\.html/, f);
  }
  // The old page is kept as a file only, and no longer links to the shell.
  assert.ok(readdirSync(new URL('../docs/', import.meta.url)).includes('old-flow.html'));
  assert.doesNotMatch(readDoc('old-flow.html'), /app\.html|App shell/);
});
