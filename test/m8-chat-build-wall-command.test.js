// M8 (C12) Part E: the chat command "build wall from 2,0 to 2,3" (metres) builds a wall through the same code as the button. Valid and invalid cases.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C20';
import { resetAllSamples } from '../docs/app/sample-session.js?v=C20';
import { parseBuildWall, USAGE } from '../docs/app/wall-command.js?v=C20';

const mk = () => { const p = store.create({ name: 'Flat', rooms: ['living', 'bedroom'] }).project; store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' }); return p; };
const say = (app, text) => { app.type('#chat-input', text); app.submit('#chat-form'); return app.$$('#chat-list li').at(-1).textContent; };

test('the_parser_accepts_both_wordings_decimals_brackets_and_case', () => {
  const want = { kind: 'build', start: { x: 2, y: 0 }, end: { x: 2, y: 3 } };
  assert.deepEqual(parseBuildWall('build wall from 2,0 to 2,3'), want);
  assert.deepEqual(parseBuildWall('Build a wall from 2,0 to 2,3'), want);
  assert.deepEqual(parseBuildWall('  BUILD WALL FROM 2 , 0 TO 2 , 3.  '), want);
  assert.deepEqual(parseBuildWall('build wall from (2,0) to (2,3)'), want);
  assert.deepEqual(parseBuildWall('build wall from 0.5,1.25 to 3,1.25'), { kind: 'build', start: { x: 0.5, y: 1.25 }, end: { x: 3, y: 1.25 } });
});

test('text_that_starts_like_the_command_but_is_not_complete_gets_the_usage_and_other_text_is_not_a_command', () => {
  for (const t of ['build wall', 'build a wall from 2,0', 'build wall from 2,0 to', 'build wall from two to three', 'build wall from 2,0 to 2,3 and 4,4']) assert.deepEqual(parseBuildWall(t), { kind: 'usage' }, t);
  for (const t of ['hello', 'please build a wall from 2,0 to 2,3', 'how do I build a house', '', null, undefined]) assert.equal(parseBuildWall(t), null, String(t));
});

test('a_valid_command_builds_the_wall_and_replies_wall_built', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.equal(say(app, 'build wall from 2,0 to 2,3'), 'Chat Wall built.');
  assert.deepEqual(store.getScene(p.id, 'living').walls, [{ id: 'wall-1', x1: 2, y1: 0, x2: 2, y2: 3 }]);
  assert.equal(say(app, 'build a wall from 0.5,1 to 4,1'), 'Chat Wall built.');
  assert.equal(store.getScene(p.id, 'living').walls.length, 2);
  assert.equal(app.$$('#plan2d-body .plan-wall').length, 2, 'the plan is redrawn');
  assert.equal(app.$('#undo').disabled, false);
  store.remove(p.id);
});

test('the_end_point_snaps_to_the_dominant_axis_like_the_button', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  say(app, 'build wall from 1,1 to 3.2,1.4');
  assert.deepEqual(store.getScene(p.id, 'living').walls[0], { id: 'wall-1', x1: 1, y1: 1, x2: 3.2, y2: 1 });
  store.remove(p.id);
});

test('invalid_walls_reply_with_the_validation_message_and_create_nothing', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.equal(say(app, 'build wall from 2,1 to 2,1.3'), 'Chat A wall must be at least 0.5 m long.');
  assert.equal(say(app, 'build wall from 2,1 to 2,9'), 'Chat A wall must be inside the room.');
  assert.equal(say(app, 'build wall from -1,1 to 3,1'), 'Chat A wall must be inside the room.');
  assert.equal(say(app, 'build wall from 2,1 to 7,1'), 'Chat A wall must be inside the room.');
  assert.equal('walls' in store.getScene(p.id, 'living'), false);
  assert.equal(say(app, 'build wall from 2,0'), `Chat ${USAGE}`);
  store.remove(p.id);
});

test('on_a_sample_the_wall_is_built_in_memory_and_nothing_is_stored', async () => { // M15: was on_a_sample_the_reply_is_make_my_own_copy_to_build_walls_and_nothing_changes
  resetAllSamples();
  const app = await loadApp({ hash: '#/workspace/villa/living' });
  assert.equal(say(app, 'build wall from 2,0 to 2,3'), 'Chat Wall built.');
  assert.equal(app.$$('.plan-wall').length, 1);
  assert.equal('walls' in store.getScene('villa', 'living'), false, 'the original has no wall');
  assert.deepEqual(store.list(), []);
  store.resetAll();
});

test('a_room_with_no_size_says_so_and_a_normal_chat_message_still_goes_to_the_reply_rules', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/bedroom` });
  assert.equal(say(app, 'build wall from 1,1 to 3,1'), 'Chat Set the room size in Plan first.');
  assert.match(say(app, 'how big is this room'), /not set yet/);
  assert.match(say(app, 'hello'), /Hello\./);
  store.remove(p.id);
});

test('the_command_works_from_any_step_and_both_chat_lines_are_saved', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-action="select-step"][data-id="materials"]');
  say(app, 'build wall from 2,0 to 2,3');
  assert.equal(store.getScene(p.id, 'living').walls.length, 1);
  assert.equal(JSON.parse(app.storage.getItem('dfy.chat.v1'))[p.id].length, 2);
  store.remove(p.id);
});
