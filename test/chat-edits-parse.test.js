// M15 (C19): parseEdit reads plain typed requests. Case does not matter. Unknown text and unknown items give null. Local rules, not live AI.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseEdit } from '../docs/app/chat-edits.js?v=C19';
import { STICKERS } from '../docs/app/scene.js?v=C19';

test('the_cosy_phrases', () => {
  for (const t of ['make it cosier', 'Make it cosier', 'MAKE IT COSIER!', 'cosy', 'make it cosy', 'make it more cosy', 'make it cozier', 'please make it cosier', 'Could you make this room cosier?']) {
    assert.deepEqual(parseEdit(t), { kind: 'cosy' }, t);
  }
});

test('the_bright_phrases', () => {
  for (const t of ['make it brighter', 'Make it Brighter.', 'lighter', 'make it lighter', 'make it more bright']) assert.deepEqual(parseEdit(t), { kind: 'look', look: 'bright' }, t);
});

test('the_luxury_phrases', () => {
  for (const t of ['make it more luxurious', 'Make It More Luxurious', 'luxurious', 'darker', 'make it darker', 'make it dark']) assert.deepEqual(parseEdit(t), { kind: 'look', look: 'dark' }, t);
});

test('add_and_remove_work_for_every_one_of_the_13_stickers', () => {
  assert.equal(STICKERS.length, 13);
  for (const s of STICKERS) {
    const name = s.label.toLowerCase();
    assert.deepEqual(parseEdit(`add a ${name}`), { kind: 'add', item: s.id }, s.id);
    assert.deepEqual(parseEdit(`Add an ${name}`), { kind: 'add', item: s.id }, s.id);
    assert.deepEqual(parseEdit(`remove the ${name}`), { kind: 'remove', item: s.id }, s.id);
    assert.deepEqual(parseEdit(`REMOVE THE ${name.toUpperCase()}.`), { kind: 'remove', item: s.id }, s.id);
  }
});

test('a_few_plain_other_words_for_things', () => {
  assert.deepEqual(parseEdit('add a lamp'), { kind: 'add', item: 'floor-lamp' });
  assert.deepEqual(parseEdit('add a couch'), { kind: 'add', item: 'sofa' });
  assert.deepEqual(parseEdit('add a bookshelf please'), { kind: 'add', item: 'bookshelf' });
  assert.deepEqual(parseEdit('remove the rug'), { kind: 'remove', item: 'rug' });
  assert.deepEqual(parseEdit('delete the tv unit'), { kind: 'remove', item: 'tv-unit' });
});

test('undo_that', () => {
  for (const t of ['undo that', 'Undo that', 'UNDO THAT!', 'undo it']) assert.deepEqual(parseEdit(t), { kind: 'undo' }, t);
});

test('unknown_text_returns_null', () => {
  for (const t of ['', '   ', 'hello', 'what is in this room?', 'make it blue', 'add a dragon', 'remove the unicorn', 'add', 'remove the', 'how big is this room', 'make this living room feel warmer',
    'undo', 'redo that', 'change plan to 6 x 4.5', 'build wall from 2,0 to 2,3', 'tell me about a bright idea for the room', 'add a sofa and a rug']) {
    assert.equal(parseEdit(t), null, JSON.stringify(t));
  }
  for (const v of [null, undefined, 5, {}, []]) assert.equal(parseEdit(v), null);
});

test('the_parser_has_no_network_storage_or_ai_code', () => {
  const src = readFileSync(new URL('../docs/app/chat-edits.js', import.meta.url), 'utf8');
  assert.doesNotMatch(src, /fetch\(|XMLHttpRequest|WebSocket|localStorage|sessionStorage|import\(|require\(/);
});
