// M14 (C18): one "why" sentence per look, and the sample's own look when a room has none.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { whyText, NO_LOOK_WHY } from '../docs/app/outcome.js?v=C18';
import { applyLook } from '../docs/app/looks.js?v=C18';
import { sampleScene } from '../docs/app/data.js?v=C18';

const looks = JSON.parse(readFileSync(new URL('../docs/config/looks.json', import.meta.url), 'utf8'));
const WHY = {
  warm: 'Warm wood and soft light make a cosy room.',
  dark: 'Dark stone and charcoal make a calm, rich room.',
  bright: 'Pale floors and white walls make a small room feel larger.',
};

test('every_look_has_one_one_line_sentence', () => {
  assert.equal(looks.length, 3);
  for (const l of looks) { assert.equal(l.why, WHY[l.id], l.id); assert.doesNotMatch(l.why, /\n/); }
});

test('the_why_follows_the_look_applied_to_the_scene', () => {
  const base = sampleScene('apartment', 'living');
  for (const id of ['warm', 'dark', 'bright']) assert.equal(whyText(applyLook(base, id), { id: 'mine' }), WHY[id], id);
});

test('a_sample_without_a_look_uses_its_own_look_apartment_warm_villa_dark', () => {
  const none = { version: 1, room: 'living', items: [] };
  assert.equal(whyText(none, { id: 'apartment' }), WHY.warm);
  assert.equal(whyText(none, { id: 'sample-living' }), WHY.warm);
  assert.equal(whyText(none, { id: 'villa' }), WHY.dark);
  assert.equal(whyText(sampleScene('villa', 'living'), { id: 'villa' }), WHY.dark);
  assert.equal(whyText(sampleScene('apartment', 'bedroom'), { id: 'apartment' }), WHY.warm);
});

test('an_own_project_with_no_look_gets_a_plain_honest_line', () => {
  assert.equal(whyText({ version: 1, room: 'living', items: [] }, { id: 'p-1' }), NO_LOOK_WHY);
});
