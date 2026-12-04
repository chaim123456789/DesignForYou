// M4 (C8) Part A: docs/config/inspiration.json holds 8 style cards: id, label, text. No images.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { INSPIRATION } from '../docs/app/config.js?v=C14';

const raw = readFileSync(new URL('../docs/config/inspiration.json', import.meta.url), 'utf8');
const list = JSON.parse(raw);

test('eight_cards_each_with_id_label_and_text_only', () => {
  assert.equal(list.length, 8);
  for (const c of list) {
    assert.deepEqual(Object.keys(c).sort(), ['id', 'label', 'text']);
    assert.ok(c.id && c.label.trim() && c.text.trim());
  }
  assert.equal(new Set(list.map((c) => c.id)).size, 8);
});

test('the_page_reads_all_eight_in_order', () => {
  assert.deepEqual(INSPIRATION, list);
});

test('no_images_urls_or_brand_names_in_the_file', () => {
  assert.doesNotMatch(raw, /https?:|\/\/|\.png|\.jpg|\.jpeg|\.svg|\.webp|url\(|data:/i);
  assert.doesNotMatch(raw, /ikea|pinterest|houzz|dulux|farrow/i);
});
