// M7 (C11) Part A: if no rule matches, a fixed fallback and the example questions from docs/config/chat-examples.json are shown.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadApp } from './helpers/stub-dom.js';
import { parseEdit } from '../docs/app/chat-edits.js?v=C20';
import { replyTo, matchRule, EXAMPLES, FALLBACK, fallbackReply, RULES } from '../docs/app/chat-skills.js?v=C20';

const raw = JSON.parse(readFileSync(new URL('../docs/config/chat-examples.json', import.meta.url), 'utf8'));

test('the_examples_file_has_3_to_8_text_examples_and_the_page_reads_them', () => {
  assert.ok(raw.length >= 3 && raw.length <= 8); // M15: was 3 to 5 (three chat-edit examples were added)
  for (const e of raw) assert.equal(typeof e, 'string');
  assert.deepEqual(EXAMPLES, raw);
});

test('every_example_is_answered_by_a_rule_or_a_chat_edit_not_by_the_fallback', () => {
  for (const e of EXAMPLES) {
    assert.ok(matchRule(e) || parseEdit(e), e); // M15: a chat edit (make it cosier, ...) counts as an answer
    if (!parseEdit(e)) assert.doesNotMatch(replyTo(e, { room: 'living', size: { w: 5, l: 4, h: 2.6 }, scene: null }), new RegExp(FALLBACK), e); // an edit is answered by the page, before the rules
  }
});

test('a_message_no_rule_matches_gets_the_fixed_fallback_and_every_example', () => {
  const reply = replyTo('xyzzy plugh', { room: 'living' });
  assert.ok(reply.startsWith(FALLBACK));
  for (const e of EXAMPLES) assert.ok(reply.includes(`"${e}"`), e);
  assert.equal(reply, fallbackReply());
  assert.equal(replyTo('', { room: 'living' }), reply);
  assert.equal(replyTo('qwerty', undefined), reply, 'the same fixed text whatever the context');
});

test('words_that_only_contain_a_keyword_do_not_match_it', () => {
  assert.equal(matchRule('this', RULES), null, '"hi" is not inside "this"');
  assert.equal(matchRule('shipping', RULES), null);
  assert.equal(matchRule('warmth', RULES), null);
});

test('with_no_examples_the_fallback_is_still_a_sentence', () => {
  assert.equal(fallbackReply([]), FALLBACK);
});

test('in_the_page_an_unknown_question_shows_the_fallback_with_the_examples', async () => {
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  app.type('#chat-input', 'qwerty zxcv'); app.submit('#chat-form');
  const reply = app.$$('#chat-list li')[1].textContent;
  assert.match(reply, /I do not have a built-in answer for that yet\./);
  for (const e of EXAMPLES) assert.ok(reply.includes(e));
  store_reset();
});
function store_reset() { import('../docs/app/project-store.js?v=C20').then((s) => s.resetAll()); }
