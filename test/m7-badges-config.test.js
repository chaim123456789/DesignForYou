// M7 (C11) Part D: docs/config/agent-badges.json holds exactly 8 entries: id, label, state "idle". The labels are placeholders.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { AGENT_BADGES } from '../docs/app/config.js?v=C13';

const raw = readFileSync(new URL('../docs/config/agent-badges.json', import.meta.url), 'utf8');
const list = JSON.parse(raw);

test('exactly_eight_entries_with_id_label_and_state_idle', () => {
  assert.equal(list.length, 8);
  for (const b of list) {
    assert.deepEqual(Object.keys(b).sort(), ['id', 'label', 'state']);
    assert.equal(b.state, 'idle');
    assert.match(b.id, /^[a-z-]+$/);
  }
  assert.equal(new Set(list.map((b) => b.id)).size, 8);
});

test('the_labels_are_the_agreed_placeholders_in_order', () => {
  assert.deepEqual(list.map((b) => b.label), ['Coordinator', 'Construction lead', 'Services lead', 'Interior lead', 'Reviewer', 'Structure', 'Lighting', 'Budget']);
});

test('the_page_reads_all_eight_and_the_file_has_no_urls_images_or_agent_logic', () => {
  assert.deepEqual(AGENT_BADGES, list);
  assert.doesNotMatch(raw, /https?:|\/\/|\.png|\.svg|function|=>|prompt|skills/i);
});

test('every_badge_state_is_idle_even_if_the_file_said_otherwise', () => {
  assert.ok(AGENT_BADGES.every((b) => b.state === 'idle'));
});
