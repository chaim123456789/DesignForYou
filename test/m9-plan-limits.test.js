// M9 (C13) Part B: the new Width, Length and Height use the same limits as the room form (docs/config/room-limits.json).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C18';
import { LIMITS, ERRORS } from '../docs/app/room-size.js?v=C18';
import { parseChangePlan } from '../docs/app/plan-command.js?v=C18';

const limits = JSON.parse(readFileSync(new URL('../docs/config/room-limits.json', import.meta.url), 'utf8'));
const mk = () => { const p = store.create({ name: 'Flat', rooms: ['living'] }).project; store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' }); return p; };
const tryIt = async (p, w, l, h) => { const app = await loadApp({ hash: `#/workspace/${p.id}/living` }); app.type('#plan-w', w); app.type('#plan-l', l); app.type('#plan-h', h); app.click('#plan-preview-btn'); return app; };

test('the_limits_come_from_the_same_file_as_the_room_form', () => {
  assert.deepEqual(LIMITS.w, { min: limits.width.min, max: limits.width.max });
  assert.deepEqual(LIMITS.h, { min: limits.height.min, max: limits.height.max });
});

test('too_small_and_too_big_values_show_the_same_inline_errors_as_save_size_and_nothing_is_previewed', async () => {
  const p = mk();
  const app = await tryIt(p, '1.4', '20.5', '4.6');
  assert.equal(app.$('#plan-err-w').textContent, ERRORS.range(limits.width.min, limits.width.max));
  assert.equal(app.$('#plan-err-l').textContent, ERRORS.range(limits.length.min, limits.length.max));
  assert.equal(app.$('#plan-err-h').textContent, ERRORS.range(limits.height.min, limits.height.max));
  assert.equal(app.$('#plan-w').attrs['aria-invalid'], 'true');
  assert.equal(app.$('#plan-preview').textContent, '');
  assert.equal(app.$('#plan-apply').disabled, true);
  store.remove(p.id);
});

test('the_edges_of_the_limits_are_allowed', async () => {
  const p = mk();
  const app = await tryIt(p, '20', '20', '4.5');
  assert.equal(app.$('#plan-err-w').textContent, '');
  assert.match(app.$('#plan-preview').textContent, /will move|No items/);
  const small = store.create({ name: 'Small', rooms: ['living'] }).project;
  store.setRoomSize(small.id, 'living', { w: '5', l: '4', h: '2.6' });
  assert.equal(store.changePlan(small.id, 'living', { w: '1.5', l: '1.5', h: '2' }).ok, true);
  store.remove(p.id); store.remove(small.id);
});

test('empty_text_and_wrong_formats_get_the_same_messages', async () => {
  const p = mk();
  const app = await tryIt(p, '', 'abc', '2.555');
  assert.equal(app.$('#plan-err-w').textContent, ERRORS.required);
  assert.equal(app.$('#plan-err-l').textContent, ERRORS.format);
  assert.equal(app.$('#plan-err-h').textContent, ERRORS.format);
  store.remove(p.id);
});

test('the_store_checks_the_limits_too_and_changes_nothing_when_they_fail', () => {
  const p = mk();
  const r = store.changePlan(p.id, 'living', { w: '25', l: '4', h: '2.6' });
  assert.equal(r.ok, false);
  assert.ok(r.errors.w);
  assert.deepEqual(store.getRoomSize(p.id, 'living'), { w: 5, l: 4, h: 2.6 });
  assert.equal(store.canUndo(p.id, 'living'), false);
  store.remove(p.id);
});

test('the_chat_command_uses_the_same_limits', () => {
  assert.deepEqual(parseChangePlan('change plan to 25 x 4'), { kind: 'change', w: '25', l: '4', h: null });
});
