// Category B fix: the shell is the app, "Start my own" is a roadmap message, and the mic fills the text box with plain status messages.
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
import { startMic, micMessage, MIC_MESSAGES, MIC_MISSING, MIC_LISTENING } from '../docs/app/chat.js?v=design-tokens-only';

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
  assert.equal(link[1], 'app.html?v=design-tokens-only#/workspace/apartment/living');
  const [file, hash] = link[1].split('#');
  assert.equal(file.split('?')[0], 'app.html');
  assert.ok(readdirSync(new URL('../docs/', import.meta.url)).includes('app.html'));
  assert.deepEqual(parseHash(`#${hash}`), { name: 'workspace', project: 'apartment', room: 'living' });
  const html = screenHtml({ name: 'projects' });
  assert.match(html, /<h1[^>]*>Projects<\/h1>/);
  assert.match(html, /data-project="apartment"[^>]*><strong>Apartment<\/strong>/);
  assert.match(html, /data-project="villa"[^>]*><strong>Villa<\/strong>/);
  assert.equal((html.match(/data-project=/g) || []).length, 2);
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

test('speech_result_fills_text_box_without_sending', () => {
  withStorage(() => {
    const state = createState(CONFIG);
    let made;
    class Hears { constructor() { made = this; } start() {} }
    const sent = [];
    assert.equal(startMic({ SpeechRecognition: Hears }, {
      onText: (text) => dispatch(state, { type: 'mic-text', text }, CONFIG),
      onFail: () => assert.fail('no failure'),
      onListening: () => dispatch(state, { type: 'mic-listening' }, CONFIG),
    }), true);
    assert.equal(state.chat.micNote, MIC_LISTENING);
    made.onresult({ results: [[{ transcript: ' move the sofa left ' }]] });
    assert.equal(state.chat.draft, 'move the sofa left');
    assert.equal(state.chat.messages.length, 0, 'nothing was sent');
    assert.equal(state.chat.micNote, '');
    const input = chatInput(workspaceHtml(state, CONFIG));
    assert.match(input, /value="move the sofa left"/);
    assert.doesNotMatch(input, /readonly|disabled/);
    // The words can be edited, and only Send puts them in the list.
    state.chat.draft += ' a little';
    assert.equal(state.chat.messages.length, 0);
    assert.equal(dispatch(state, { type: 'send', text: state.chat.draft }, CONFIG), true);
    assert.equal(state.chat.messages[0].text, 'move the sofa left a little');
    sent.push(1);
    assert.equal(state.chat.draft, '');
  });
});

test('mic_error_codes_map_to_plain_messages', () => {
  assert.equal(MIC_LISTENING, 'Listening...');
  assert.equal(MIC_MISSING, 'Mic not available, please type');
  const codes = ['not-allowed', 'no-speech', 'network', 'service-not-allowed', 'audio-capture'];
  assert.deepEqual(Object.keys(MIC_MESSAGES).sort(), [...codes].sort());
  assert.match(micMessage('not-allowed'), /permission denied/i);
  assert.match(micMessage('no-speech'), /No speech heard/);
  assert.match(micMessage('network'), /network/i);
  assert.match(micMessage('service-not-allowed'), /blocked/i);
  assert.match(micMessage('audio-capture'), /No microphone found/);
  assert.equal(new Set(codes.map(micMessage)).size, 5, 'each code has its own message');
  for (const code of ['aborted', 'language-not-supported', 'unsupported', 'error', '', undefined, 'toString', '__proto__']) assert.equal(micMessage(code), MIC_MISSING, String(code));
  withStorage(() => {
    for (const code of codes) {
      const state = createState(CONFIG);
      let made;
      class Errors { constructor() { made = this; } start() {} }
      const calls = [];
      startMic({ SpeechRecognition: Errors }, { onText: () => assert.fail('no words'), onFail: (c) => { calls.push(c); dispatch(state, { type: 'mic-failed', code: c }, CONFIG); } });
      made.onerror({ error: code });
      made.onend(); // the browser always ends after an error; it must not replace the message
      assert.deepEqual(calls, [code]);
      assert.equal(state.chat.micNote, MIC_MESSAGES[code]);
      assert.equal(note(workspaceHtml(state, CONFIG)), MIC_MESSAGES[code].replace(/'/g, '&#39;'));
    }
    // Ending with nothing heard says so. No SpeechRecognition at all says "Mic not available".
    const state = createState(CONFIG);
    let made;
    class Quiet { constructor() { made = this; } start() {} }
    startMic({ SpeechRecognition: Quiet }, { onText: () => {}, onFail: (c) => dispatch(state, { type: 'mic-failed', code: c }, CONFIG) });
    made.onend();
    assert.equal(state.chat.micNote, MIC_MESSAGES['no-speech']);
    startMic({}, { onText: () => {}, onFail: (c) => dispatch(state, { type: 'mic-failed', code: c }, CONFIG) });
    assert.equal(state.chat.micNote, MIC_MISSING);
  });
});

test('typing_works_when_mic_fails', () => {
  withStorage(() => {
    const failures = [
      (fail) => startMic({}, { onText: () => {}, onFail: fail }),
      (fail) => startMic({ SpeechRecognition: class { start() { throw new Error('blocked'); } } }, { onText: () => {}, onFail: fail }),
      (fail) => { let m; startMic({ SpeechRecognition: class { constructor() { m = this; } start() {} } }, { onText: () => {}, onFail: fail }); m.onerror({ error: 'not-allowed' }); },
    ];
    for (const run of failures) {
      const state = createState(CONFIG);
      run((code) => dispatch(state, { type: 'mic-failed', code }, CONFIG));
      assert.notEqual(state.chat.micNote, '');
      const html = workspaceHtml(state, CONFIG);
      assert.doesNotMatch(chatInput(html), /readonly|disabled/);
      assert.doesNotMatch(/<button type="submit" class="chat-send"[^>]*>/.exec(html)[0], /disabled/);
      state.chat.draft = 'typed words';
      assert.equal(dispatch(state, { type: 'send', text: state.chat.draft }, CONFIG), true);
      assert.deepEqual(state.chat.messages.map((m) => m.text), ['typed words', 'Chat answers come later']);
    }
  });
});

test('old_flow_not_reachable_from_landing', () => {
  assert.deepEqual([...landing.matchAll(/<script[^>]*>/g)].map((m) => m[0]), ['<script type="module" src="app/landing.js?v=design-tokens-only">']);
  assert.doesNotMatch(landing, /old-flow|intake\/|viewer\.js|scene-data|sample-run|styles\.css|screen-start|choose-sample|choose-own/);
  assert.deepEqual([...landing.matchAll(/(?:href|src)="([^"]*)"/g)].map((m) => m[1]).sort(), ['app.html?v=design-tokens-only#/workspace/apartment/living', 'app/app.css?v=design-tokens-only', 'app/landing.js?v=design-tokens-only', 'tokens.css?v=design-tokens-only']);
  // Nothing in the shell or the landing script points back to the old page or its scripts.
  for (const f of ['app.html', ...readdirSync(new URL('../docs/app/', import.meta.url)).filter((n) => n.endsWith('.js')).map((n) => `app/${n}`)]) {
    assert.doesNotMatch(readDoc(f), /old-flow|intake\/screens|viewer\.js|index\.html/, f);
  }
  // The old page is kept as a file only, and no longer links to the shell.
  assert.ok(readdirSync(new URL('../docs/', import.meta.url)).includes('old-flow.html'));
  assert.doesNotMatch(readDoc('old-flow.html'), /app\.html|App shell/);
});
