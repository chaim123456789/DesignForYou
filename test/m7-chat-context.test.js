// M7 (C11): the reply is built from the current room, the room size and the scene summary, which are passed into the matcher.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C14';
import { replyTo, fillReply, sceneSummary, matchRule } from '../docs/app/chat-skills.js?v=C14';
import { applyFinish } from '../docs/app/finishes.js?v=C14';
import { addItem } from '../docs/app/scene.js?v=C14';

const item = (id, type) => ({ id, type, x: 2, y: 2, rotation: 0, w: 1, d: 1, h: 1 });
const scene = { version: 1, room: 'living', finishes: { floor: 'oak', wall: 'sage' }, items: [item('sofa-1', 'sofa'), item('rug-1', 'rug'), item('rug-2', 'rug')] };

test('room_size_and_scene_all_reach_the_reply', () => {
  const ctx = { room: 'living', size: { w: 5, l: 4.25, h: 2.6 }, scene };
  assert.equal(replyTo('how big is it', ctx), 'The living room is 5 × 4.25 m, 2.6 m high.');
  assert.equal(replyTo('what is in this room', ctx), 'In the living room: 3 items: Sofa, Rug x2.');
  assert.equal(replyTo('which floor and walls', ctx), 'Finishes in the living room: floor Oak, walls Sage. You can change them in the Materials step.');
});

test('a_different_room_a_different_size_and_a_different_scene_give_a_different_reply', () => {
  const a = replyTo('how big', { room: 'living', size: { w: 5, l: 4, h: 2.6 }, scene });
  const b = replyTo('how big', { room: 'bedroom', size: { w: 3.5, l: 3, h: 2.5 }, scene });
  assert.notEqual(a, b);
  assert.match(b, /bedroom is 3\.5 × 3 m, 2\.5 m high/);
  assert.notEqual(replyTo('what is in this room', { room: 'living', size: null, scene }), replyTo('what is in this room', { room: 'living', size: null, scene: { ...scene, items: [] } }));
  assert.match(replyTo('what is in this room', { room: 'living', scene: { ...scene, items: [] } }), /nothing placed yet/);
});

test('a_missing_size_or_scene_is_said_plainly', () => {
  assert.match(replyTo('how big', { room: 'living', size: null, scene: null }), /not set yet\. Set the room size in Plan first/);
  assert.match(replyTo('floor colour', { room: 'living', scene: { version: 1, room: 'living', items: [] } }), /no floor or wall finish yet/);
  assert.match(replyTo('warmer', {}), /room/);
  assert.match(replyTo('how big', undefined), /not set yet/);
});

test('the_placeholders_are_filled_from_the_context_and_nothing_else_is_touched', () => {
  const text = fillReply('{room} / {size} / {items} / {finishes} / {other}', { room: 'bedroom', size: { w: 4, l: 3, h: 2.5 }, scene });
  assert.equal(text, 'bedroom / 4 × 3 m, 2.5 m high / 3 items: Sofa, Rug x2 / floor Oak, walls Sage / {other}');
});

test('sceneSummary_counts_kinds_and_names_the_finishes_and_ignores_a_wrong_kind', () => {
  assert.deepEqual(sceneSummary(scene), { count: 3, kinds: [{ label: 'Sofa', n: 1 }, { label: 'Rug', n: 2 }], floor: 'Oak', wall: 'Sage' });
  assert.deepEqual(sceneSummary(null), { count: 0, kinds: [], floor: null, wall: null });
  assert.equal(sceneSummary({ items: [], finishes: { floor: 'sage' } }).floor, null);
});

test('the_matcher_takes_the_most_keywords_and_the_first_rule_on_a_tie', () => {
  assert.equal(matchRule('what floor and wall finish do i have').rule.id, 'finishes');
  assert.equal(matchRule('what is in this room').rule.id, 'contents');
  assert.equal(matchRule('hello').rule.id, 'greeting');
  const rules = [{ id: 'a', keywords: ['x'], reply: '1' }, { id: 'b', keywords: ['x'], reply: '2' }];
  assert.equal(matchRule('x', rules).rule.id, 'a');
});

test('in_the_page_the_reply_uses_the_real_room_size_and_scene_of_the_open_project_and_follows_changes', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living', 'bedroom'] }).project;
  store.setRoomSize(p.id, 'living', { w: '6', l: '4.5', h: '2.7' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  const ask = (text) => { app.type('#chat-input', text); app.submit('#chat-form'); return app.$$('#chat-list li').at(-1).textContent; };
  assert.equal(ask('how big is the room'), 'Chat The living room is 6 × 4.5 m, 2.7 m high.');
  assert.match(ask('what is in this room'), /nothing placed yet/);
  store.updateScene(p.id, 'living', (s) => addItem(applyFinish(s, 'walnut'), 'sofa', 3, 2, { w: 6, l: 4.5, h: 2.7 }));
  assert.match(ask('what is in this room'), /1 item: Sofa/);
  assert.match(ask('which floor'), /floor Walnut/);
  app.go(`#/workspace/${p.id}/bedroom`);
  assert.match(ask('how big is the room'), /The bedroom is not set yet\. Set the room size in Plan first/);
  store.resetAll();
});

test('in_the_page_a_sample_uses_its_fixed_size_and_preset_finishes', async () => {
  const app = await loadApp({ hash: '#/workspace/villa/living' });
  app.type('#chat-input', 'how big is the room'); app.submit('#chat-form');
  assert.equal(app.$$('#chat-list li')[1].textContent, 'Chat The living room is 7.5 × 5.5 m, 3 m high.');
  app.type('#chat-input', 'which floor'); app.submit('#chat-form');
  assert.match(app.$$('#chat-list li')[3].textContent, /floor Dark stone, walls Charcoal/);
  store.resetAll();
});
