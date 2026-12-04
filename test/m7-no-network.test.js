// M7 (C11): the files changed or added in docs/app/ and docs/config/ have no fetch, XHR, other network API, external URL, canvas or image. Comments are ignored.
// The reply rules are local files read as JSON modules. Browser storage stays in the four store files.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const NEW_OR_CHANGED = ['app.js', 'chat.js', 'chat-skills.js', 'chat-store.js', 'config.js', 'project-store.js', 'views.js', 'workspace-state.js'];
const CONFIG = ['chat-skills.json', 'chat-examples.json', 'agent-badges.json'];
const ALL = readdirSync(new URL('../docs/app/', import.meta.url)).filter((n) => n.endsWith('.js'));
const read = (rel) => readFileSync(new URL(`../docs/${rel}`, import.meta.url), 'utf8');
const code = (f) => read(`app/${f}`).replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');

test('the_new_files_are_in_the_list', () => {
  for (const f of ['chat-skills.js', 'chat-store.js']) assert.ok(ALL.includes(f) && NEW_OR_CHANGED.includes(f), f);
});

test('no_fetch_xhr_or_other_network_api_in_any_app_file', () => {
  for (const f of ALL) assert.doesNotMatch(code(f), /\bfetch\s*\(|XMLHttpRequest|\bWebSocket\b|EventSource|sendBeacon|importScripts|navigator\.serviceWorker|\bimport\s*\(/, f);
});

test('no_external_urls_canvas_or_images_in_code_css_and_config', () => {
  for (const f of NEW_OR_CHANGED) {
    assert.doesNotMatch(code(f), /(?:https?:)?\/\/[a-z0-9-]+\.[a-z]{2,}/i, f);
    assert.doesNotMatch(code(f), /@import|url\(\s*['"]?(?:https?:)?\/\//i, f);
    assert.doesNotMatch(code(f), /<canvas|getContext\(|WebGL|xmlns|xlink|<image|<img|new Image/i, f);
  }
  assert.doesNotMatch(read('app/app.css'), /@import|url\(\s*['"]?(?:https?:)?\/\/|https?:\/\//i);
  for (const f of CONFIG) assert.doesNotMatch(read(`config/${f}`), /https?:|\/\/|cdn|\.png|\.jpe?g|\.svg|data:/i, f);
});

test('the_reply_code_imports_only_local_files_and_nothing_from_node_or_the_skills_brain', () => {
  for (const f of ALL) {
    const text = code(f);
    for (const m of text.matchAll(/(?:from|import)\s+'([^']+)'/g)) assert.match(m[1], /^\.\.?\//, `${f}: ${m[1]}`);
    assert.doesNotMatch(text, /node:|skillsBrain|skills-brain|loadKnowledge|listQuizzes|loadQuiz|\brequire\s*\(/, f);
  }
});

test('local_storage_is_used_only_by_the_four_store_files_and_the_chat_key_is_dfy_prefixed', () => {
  for (const f of ALL) {
    if (['project-store.js', 'profile-store.js', 'template-store.js', 'chat-store.js', 'ghost-store.js'].includes(f)) continue;
    assert.doesNotMatch(code(f), /localStorage|sessionStorage|indexedDB|document\.cookie/, f);
  }
  assert.match(code('chat-store.js'), /'dfy\.chat\.v1'/);
});

test('no_browser_dialogs_no_new_css_file_and_no_script_tag_added', () => {
  for (const f of ALL) assert.doesNotMatch(code(f), /\b(?:window\.)?(?:confirm|alert|prompt)\s*\(/, f);
  const html = read('app.html');
  assert.deepEqual(html.match(/href="[^"]*\.css[^"]*"/g), ['href="tokens.css?v=C20"', 'href="app/app.css?v=C20"']);
  assert.deepEqual(html.match(/<script[^>]*>/g), ['<script type="module" src="app/app.js?v=C20">']);
  assert.deepEqual(readdirSync(new URL('../docs/app/', import.meta.url)).filter((f) => f.endsWith('.css')), ['app.css']);
});
