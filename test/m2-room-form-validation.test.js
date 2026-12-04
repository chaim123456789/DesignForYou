// M2 (C4): Width, Length, Height and Save size. Limits come from docs/config/room-limits.json. Numbers with at most 2 decimals. Invalid input shows an inline error and blocks saving.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as store from '../docs/app/project-store.js?v=C17';
import { LIMITS, validateSize, checkValue } from '../docs/app/room-size.js?v=C17';
import { CONFIG } from '../docs/app/config.js?v=C17';
import { createState } from '../docs/app/workspace-state.js?v=C17';
import { workspaceHtml } from '../docs/app/views.js?v=C17';

const file = JSON.parse(readFileSync(new URL('../docs/config/room-limits.json', import.meta.url), 'utf8'));

test('limits_come_from_the_one_config_file', () => {
  assert.deepEqual(file, { width: { min: 1.5, max: 20 }, length: { min: 1.5, max: 20 }, height: { min: 2, max: 4.5 } });
  assert.deepEqual(LIMITS, { w: { min: 1.5, max: 20 }, l: { min: 1.5, max: 20 }, h: { min: 2, max: 4.5 } });
  const code = readFileSync(new URL('../docs/app/room-size.js', import.meta.url), 'utf8').replace(/\/\/.*$/gm, '');
  assert.match(code, /room-limits\.json/);
  assert.doesNotMatch(code, /\b(?:1\.5|20|4\.5)\b/, 'no limit number is written in the code');
});

test('values_at_the_edges_are_accepted', () => {
  for (const [key, v] of [['w', '1.5'], ['w', '20'], ['l', '1.5'], ['l', '20'], ['h', '2'], ['h', '4.5'], ['h', '2.00'], ['w', 4.25], ['w', ' 5 ']]) assert.equal(checkValue(key, v).ok, true, `${key} ${v}`);
});

test('values_outside_the_limits_are_refused', () => {
  for (const [key, v] of [['w', '1.49'], ['w', '20.01'], ['l', '1'], ['l', '21'], ['h', '1.99'], ['h', '4.51']]) assert.equal(checkValue(key, v).ok, false, `${key} ${v}`);
});

test('not_a_number_or_too_many_decimals_is_refused', () => {
  for (const v of ['', '  ', 'abc', '4,5', '4.123', '-3', '1e1', '4.', '.5', 'NaN', 'Infinity', null, undefined, NaN, {}]) assert.equal(checkValue('w', v).ok, false, String(v));
  assert.equal(checkValue('w', '').error, 'Enter a number.');
  assert.match(checkValue('w', '4.123').error, /at most 2 decimals/);
  assert.match(checkValue('w', '30').error, /1\.5 to 20/);
});

test('an_invalid_save_is_blocked_and_nothing_is_stored', () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  const bad = store.setRoomSize(p.id, 'living', { w: '25', l: 'x', h: '3' });
  assert.equal(bad.ok, false);
  assert.deepEqual(Object.keys(bad.errors).sort(), ['l', 'w']);
  assert.equal(store.getRoomSize(p.id, 'living'), null);
  assert.deepEqual(validateSize({ w: '4', l: '4', h: '3' }), { ok: true, errors: {}, value: { w: 4, l: 4, h: 3 } });
  store.remove(p.id);
});

test('the_form_has_three_fields_and_a_save_button_and_shows_inline_errors', () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  const state = createState(CONFIG);
  const plan = { project: store.get(p.id), room: 'living' };
  const html = workspaceHtml(state, CONFIG, plan);
  assert.deepEqual([...html.matchAll(/<label for="size-([wlh])">([^<]*)<\/label>/g)].map((m) => [m[1], m[2]]), [['w', 'Width (m)'], ['l', 'Length (m)'], ['h', 'Height (m)']]);
  assert.match(html, /<button type="submit" id="size-save">Save size<\/button>/);
  assert.doesNotMatch(html, /<p class="form-error" id="err-w" role="alert">[^<]/);
  state.sizeForm = { room: 'living', values: { w: '99', l: '4', h: 'tall' }, errors: store.setRoomSize(p.id, 'living', { w: '99', l: '4', h: 'tall' }).errors };
  const after = workspaceHtml(state, CONFIG, plan);
  assert.match(after, /<p class="form-error" id="err-w" role="alert">Use a number from 1\.5 to 20\.<\/p>/);
  assert.match(after, /<p class="form-error" id="err-h" role="alert">Use a number with at most 2 decimals/);
  assert.match(after, /<p class="form-error" id="err-l" role="alert"><\/p>/);
  assert.match(after, /id="size-w"[^>]*value="99"[^>]*aria-invalid="true"/);
  assert.match(after, /Waiting for size/);
  store.remove(p.id);
});

test('saving_a_room_the_project_does_not_have_or_an_unknown_project_is_refused', () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  assert.equal(store.setRoomSize(p.id, 'bedroom', { w: '4', l: '4', h: '3' }).ok, false);
  assert.equal(store.setRoomSize('nope', 'living', { w: '4', l: '4', h: '3' }).ok, false);
  assert.equal(store.setRoomSize(p.id, 'kitchen', { w: '4', l: '4', h: '3' }).ok, false);
  store.remove(p.id);
});
