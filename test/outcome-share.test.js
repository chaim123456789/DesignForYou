// M14 (C18): the share text, and the three ways out: the share sheet, the clipboard, the text shown selected. No network.
import test from 'node:test';
import assert from 'node:assert/strict';
import { shareText, shareOut, roomTotal, whyText, SHARE_NOTES } from '../docs/app/outcome.js?v=C18';
import { sampleScene } from '../docs/app/data.js?v=C18';

const villa = { id: 'villa', name: 'Villa' };
const scene = sampleScene('villa', 'living');

test('the_text_has_project_room_look_why_items_and_total', () => {
  const lines = shareText(villa, 'living', scene).split('\n');
  assert.equal(lines[0], 'Villa, Living');
  assert.ok(lines.includes('Look: Dark Luxury'));
  assert.ok(lines.includes(whyText(scene, villa)));
  assert.ok(lines.includes(`Items: ${scene.items.length}`));
  assert.ok(lines.some((l) => l === `Total: £${roomTotal(scene).toLocaleString('en-GB')} (demo estimate)`));
  assert.equal(lines.length, 5);
});

test('the_text_has_no_links_and_no_emoji', () => {
  const t = shareText(villa, 'bedroom', sampleScene('villa', 'bedroom'));
  assert.doesNotMatch(t, /https?:|www\.|\.com/);
  assert.doesNotMatch(t, /\p{Extended_Pictographic}/u);
});

test('the_share_sheet_goes_first', async () => {
  const sent = [];
  const nav = { share: async (d) => { sent.push(d); }, clipboard: { writeText: async () => { sent.push('clipboard'); } } };
  assert.equal(await shareOut('hello', nav), 'shared');
  assert.deepEqual(sent, [{ text: 'hello' }]);
});

test('when_share_is_missing_or_fails_the_clipboard_is_used', async () => {
  const wrote = [];
  const board = { writeText: async (t) => { wrote.push(t); } };
  assert.equal(await shareOut('a', { clipboard: board }), 'copied');
  assert.equal(await shareOut('b', { share: async () => { throw new Error('no'); }, clipboard: board }), 'copied');
  assert.equal(await shareOut('c', { share: () => { throw new Error('sync'); }, clipboard: board }), 'copied');
  assert.deepEqual(wrote, ['a', 'b', 'c']);
});

test('when_both_are_missing_or_fail_the_text_is_shown_selected', async () => {
  assert.equal(await shareOut('x', {}), 'manual');
  assert.equal(await shareOut('x', null), 'manual');
  assert.equal(await shareOut('x', { share: async () => { throw new Error('no'); }, clipboard: { writeText: async () => { throw new Error('no'); } } }), 'manual');
  assert.equal(await shareOut('x', { clipboard: { writeText: () => Promise.reject(new Error('denied')) } }), 'manual');
});

test('closing_the_share_sheet_does_not_copy_behind_the_back', async () => {
  const wrote = [];
  const abort = Object.assign(new Error('cancelled'), { name: 'AbortError' });
  assert.equal(await shareOut('x', { share: async () => { throw abort; }, clipboard: { writeText: async (t) => wrote.push(t) } }), 'cancelled');
  assert.deepEqual(wrote, []);
});

test('the_three_notes_are_Shared_Copied_and_Select_and_copy', () => {
  assert.deepEqual(SHARE_NOTES, { shared: 'Shared', copied: 'Copied', manual: 'Select and copy' });
});
