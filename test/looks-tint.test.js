// M13 (C17): the look tint is one pure function in finishes.js; the three tints are valid and distinct, and the drawings use them.
import test from 'node:test';
import assert from 'node:assert/strict';
import { lookTint, tintInk, tintShade } from '../docs/app/finishes.js?v=C18';
import { LOOKS, applyLook } from '../docs/app/looks.js?v=C18';
import { sampleScene } from '../docs/app/data.js?v=C18';

test('each_look_has_a_valid_hex_tint_and_the_three_are_distinct', () => {
  const tints = LOOKS.map((l) => l.tint);
  for (const t of tints) assert.match(t, /^#[0-9a-f]{6}$/i);
  assert.equal(new Set(tints.map((t) => t.toLowerCase())).size, 3);
});

test('lookTint_is_pure_and_returns_the_tint_of_the_look_or_null', () => {
  const scene = sampleScene('apartment', 'living');
  const frozen = JSON.stringify(scene);
  for (const l of LOOKS) assert.equal(lookTint(applyLook(scene, l.id)), l.tint);
  assert.equal(JSON.stringify(scene), frozen);
  assert.equal(lookTint({ items: [] }), null);
  assert.equal(lookTint(null), null);
});

test('the_dark_tint_is_dark_and_the_bright_tint_is_light_with_readable_text_colours', () => {
  const dark = LOOKS.find((l) => l.id === 'dark').tint; const bright = LOOKS.find((l) => l.id === 'bright').tint;
  assert.equal(tintInk(dark), '#f5f5f7');
  assert.equal(tintInk(bright), '#1c1c1e');
  assert.match(tintShade(bright), /^#[0-9a-f]{6}$/);
  assert.notEqual(tintShade(dark), tintShade(bright));
});
