// M9 (C13) Part C: invalid change-plan messages give a reason and change nothing.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C16';
import { addItem } from '../docs/app/scene.js?v=C16';
import { parseChangePlan, USAGE } from '../docs/app/plan-command.js?v=C16';

const SIZE = { w: 5, l: 4, h: 2.6 };
const mk = (size = true) => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  if (size) { store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' }); store.updateScene(p.id, 'living', (s) => addItem(s, 'sofa', 2.5, 3, SIZE)); }
  return p;
};
const say = (app, text) => { app.type('#chat-input', text); app.submit('#chat-form'); return app.$$('#chat-list li').at(-1).textContent; };

test('text_that_starts_like_the_command_but_is_incomplete_is_usage_and_other_text_is_not_a_command', () => {
  for (const t of ['change plan', 'change plan to', 'change plan to 6', 'change plan to six x four', 'change plan to 6 x', 'change plan to 6 x 4 x 2 x 3']) assert.deepEqual(parseChangePlan(t), { kind: 'usage' }, t);
  for (const t of ['hello', 'please change plan to 6 x 4', 'plan', '', null, undefined]) assert.equal(parseChangePlan(t), null, String(t));
});

test('an_incomplete_command_gets_the_usage_line_and_changes_nothing', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.equal(say(app, 'change plan to 6'), `Chat ${USAGE}`);
  assert.deepEqual(store.getRoomSize(p.id, 'living'), SIZE);
  store.remove(p.id);
});

test('things_that_do_not_fit_are_named_with_cannot_apply_and_nothing_changes', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.equal(say(app, 'change plan to 1.5 x 4'), 'Chat Cannot apply: Sofa does not fit');
  assert.deepEqual(store.getRoomSize(p.id, 'living'), SIZE);
  assert.equal(store.getScene(p.id, 'living').items[0].x, 2.5);
  assert.equal(app.$('#plan-label').textContent, '5 × 4 m');
  store.remove(p.id);
});

test('sizes_outside_the_limits_give_the_limit_message', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.match(say(app, 'change plan to 25 x 4'), /^Chat Cannot apply: Use a number from 1\.5 to 20\.$/);
  assert.match(say(app, 'change plan to 6 x 4 x 9'), /^Chat Cannot apply: Use a number from 2 to 4\.5\.$/);
  assert.match(say(app, 'change plan to 6.123 x 4'), /^Chat Cannot apply: Use a number with at most 2 decimals/);
  assert.deepEqual(store.getRoomSize(p.id, 'living'), SIZE);
  assert.equal(store.canUndo(p.id, 'living'), true, 'only the sofa step; no plan step was added');
  store.remove(p.id);
});

test('a_room_without_a_size_says_so', async () => {
  const p = mk(false);
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.equal(say(app, 'change plan to 6 x 4'), 'Chat Set the room size in Plan first.');
  assert.equal(store.getRoomSize(p.id, 'living'), null);
  store.remove(p.id);
});

test('other_chat_still_works_and_the_wall_command_is_not_confused_with_it', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.match(say(app, 'how big is this room'), /5 × 4 m/);
  assert.equal(say(app, 'build wall from 1,1 to 3,1'), 'Chat Wall built.');
  assert.match(say(app, 'what plan do you suggest'), /./);
  assert.deepEqual(store.getRoomSize(p.id, 'living'), SIZE);
  store.remove(p.id);
});
