// M4 (C8) Part A: docs/config/materials.json holds six floors and seven walls (M13 adds White): id, label, kind, colour (hex). Text and colour only.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { MATERIALS, materialsOfKind } from '../docs/app/finishes.js?v=C18';

const raw = readFileSync(new URL('../docs/config/materials.json', import.meta.url), 'utf8');
const list = JSON.parse(raw);

test('six_floors_and_seven_walls_with_the_agreed_names', () => {
  assert.deepEqual(list.filter((m) => m.kind === 'floor').map((m) => m.label), ['Oak', 'Walnut', 'Light stone', 'Dark stone', 'Grey tile', 'Beige carpet']);
  assert.deepEqual(list.filter((m) => m.kind === 'wall').map((m) => m.label), ['Warm white', 'White', 'Sand', 'Sage', 'Charcoal', 'Navy', 'Terracotta']);
  assert.equal(list.length, 13);
});

test('every_entry_has_exactly_id_label_kind_and_a_hex_colour_and_ids_are_unique', () => {
  for (const m of list) {
    assert.deepEqual(Object.keys(m).sort(), ['colour', 'id', 'kind', 'label']);
    assert.match(m.id, /^[a-z-]+$/);
    assert.match(m.colour, /^#[0-9a-fA-F]{6}$/);
    assert.ok(['floor', 'wall'].includes(m.kind));
  }
  assert.equal(new Set(list.map((m) => m.id)).size, list.length);
});

test('the_page_reads_all_thirteen_and_the_file_has_no_images_urls_or_brand_names', () => {
  assert.equal(MATERIALS.length, 13);
  assert.equal(materialsOfKind('floor').length, 6);
  assert.equal(materialsOfKind('wall').length, 7);
  assert.doesNotMatch(raw, /https?:|\/\/|\.png|\.jpg|\.jpeg|\.svg|\.webp|url\(|data:/i);
  assert.doesNotMatch(raw, /ikea|dulux|farrow|benjamin|sherwin|pantone|ral\b/i);
});
