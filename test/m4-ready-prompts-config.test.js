// M4 (C8) Part A: docs/config/ready-prompts.json holds 8 prompts: id, label, text.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { READY_PROMPTS } from '../docs/app/config.js?v=C11';

const raw = readFileSync(new URL('../docs/config/ready-prompts.json', import.meta.url), 'utf8');
const list = JSON.parse(raw);

test('eight_prompts_each_with_id_label_and_text_only', () => {
  assert.equal(list.length, 8);
  for (const p of list) {
    assert.deepEqual(Object.keys(p).sort(), ['id', 'label', 'text']);
    assert.ok(p.id && p.label.trim() && p.text.trim());
  }
  assert.equal(new Set(list.map((p) => p.id)).size, 8);
});

test('the_example_prompt_is_there_and_the_page_reads_all_eight', () => {
  assert.ok(list.some((p) => /^Make this living room feel warmer/.test(p.text)));
  assert.deepEqual(READY_PROMPTS, list);
});

test('no_urls_or_brand_names_in_the_file', () => {
  assert.doesNotMatch(raw, /https?:|\/\/|ikea|chatgpt|openai|claude/i);
});
