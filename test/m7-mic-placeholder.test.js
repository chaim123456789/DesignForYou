// M7 (C11) Part B: the Mic button is a placeholder. It shows one note, has the label "Microphone (demo only)", and no voice or audio API is used anywhere.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { loadApp } from './helpers/stub-dom.js';
import { MIC_NOTE, MIC_LABEL } from '../docs/app/chat.js?v=C16';

const APP = new URL('../docs/app/', import.meta.url);
const strip = (t) => t.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');
const FORBIDDEN = /SpeechRecognition|webkitSpeech|SpeechGrammar|speechSynthesis|SpeechSynthesis|getUserMedia|mediaDevices|enumerateDevices|AudioContext|webkitAudioContext|MediaRecorder|MediaStream|\bnew\s+Audio\b|createMediaStream|<audio|<video|navigator\.permissions/;

test('the_texts_and_the_label_are_exact', () => {
  assert.equal(MIC_NOTE, 'Voice input is not active in this demo. Please type.');
  assert.equal(MIC_LABEL, 'Microphone (demo only)');
});

test('the_button_is_always_visible_beside_the_input_with_the_accessible_label', async () => {
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  const mic = app.$('[data-action="mic"]');
  assert.equal(mic.attrs['aria-label'], 'Microphone (demo only)');
  assert.equal(mic.attrs.type, 'button');
  assert.equal(mic.disabled, false);
  assert.equal(mic.hidden, false);
  assert.equal(mic.parent, app.$('#chat-input').parent, 'the same form as the text box');
  const kids = mic.parent.children.map((c) => c.attrs.id || c.attrs.class || c.tagName);
  assert.ok(kids.indexOf('chat-input') < kids.indexOf('chat-mic') && kids.indexOf('chat-mic') - kids.indexOf('chat-input') <= 2);
  for (const step of ['build', 'materials', 'plan']) { app.click(`[data-action="select-step"][data-id="${step}"]`); assert.equal(app.$$('[data-action="mic"]').length, 1, step); }
});

test('clicking_it_shows_the_note_and_nothing_else_happens', async () => {
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  assert.equal(app.$('#chat-mic-note').textContent, '');
  app.type('#chat-input', 'typed words');
  app.click('[data-action="mic"]');
  assert.equal(app.$('#chat-mic-note').textContent, 'Voice input is not active in this demo. Please type.');
  assert.equal(app.$('#chat-mic-note').attrs.role, 'status');
  assert.equal(app.$('#chat-input').value, 'typed words', 'the box is untouched');
  assert.equal(app.$$('#chat-list li').length, 0, 'nothing is sent');
  app.click('[data-action="mic"]');
  assert.equal(app.$('#chat-mic-note').textContent, MIC_NOTE);
});

test('sending_a_message_clears_the_note_and_typing_still_works', async () => {
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  app.click('[data-action="mic"]');
  app.type('#chat-input', 'hello'); app.submit('#chat-form');
  assert.equal(app.$('#chat-mic-note').textContent, '');
  assert.equal(app.$$('#chat-list li').length, 2);
});

test('the_click_never_touches_a_microphone_or_audio_object_even_if_the_browser_has_one', async () => {
  const had = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  const touched = [];
  const trap = new Proxy({}, { get: (_, k) => { touched.push(String(k)); return undefined; } });
  Object.defineProperty(globalThis, 'navigator', { value: new Proxy({ mediaDevices: trap }, { get: (t, k) => { touched.push(`navigator.${String(k)}`); return t[k]; } }), configurable: true, writable: true });
  globalThis.SpeechRecognition = class { constructor() { touched.push('SpeechRecognition'); } };
  globalThis.webkitSpeechRecognition = globalThis.SpeechRecognition;
  globalThis.AudioContext = class { constructor() { touched.push('AudioContext'); } };
  try {
    const app = await loadApp({ hash: '#/workspace/apartment/living' });
    app.click('[data-action="mic"]');
  } finally {
    delete globalThis.SpeechRecognition; delete globalThis.webkitSpeechRecognition; delete globalThis.AudioContext;
    if (had) Object.defineProperty(globalThis, 'navigator', had); else delete globalThis.navigator;
  }
  assert.deepEqual(touched.filter((t) => !/^navigator\.clipboard$/.test(t)), []);
});

test('the_code_has_no_speech_microphone_or_audio_api_anywhere_in_docs_app_and_the_pages', () => {
  const files = readdirSync(APP).filter((n) => n.endsWith('.js'));
  assert.ok(files.includes('chat.js') && files.includes('app.js') && files.includes('views.js'));
  for (const f of files) assert.doesNotMatch(strip(readFileSync(new URL(f, APP), 'utf8')), FORBIDDEN, f);
  for (const page of ['app.html', 'index.html']) assert.doesNotMatch(strip(readFileSync(new URL(`../docs/${page}`, import.meta.url), 'utf8')), FORBIDDEN, page);
  assert.doesNotMatch(readFileSync(new URL('app.css', APP), 'utf8'), /\.chat-mic[^}]*display:\s*none/);
});

test('the_forbidden_pattern_does_notice_a_planted_use', () => {
  for (const planted of ['new SpeechRecognition()', 'navigator.mediaDevices.getUserMedia({ audio: true })', 'new AudioContext()', 'new Audio("x")']) assert.match(planted, FORBIDDEN, planted);
});
