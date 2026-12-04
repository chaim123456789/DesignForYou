// M15 (C19): typing a request changes the room. The reply names what changed. The 2D and 3D views, the total and the why-line follow. Local rules, not live AI.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C19';
import * as session from '../docs/app/sample-session.js?v=C19';
import { resetSampleLooks } from '../docs/app/workspace-state.js?v=C19';
import { sampleScene } from '../docs/app/data.js?v=C19';
import { roomTotal } from '../docs/app/outcome.js?v=C19';
import { LIVE_AI_BANNER } from '../docs/app/chat.js?v=C19';
import { USAGE } from '../docs/app/wall-command.js?v=C19';

const say = (app, text) => { app.type('#chat-input', text); app.submit('#chat-form'); return app.$$('#chat-list li').slice(-1)[0].textContent; };
const fresh = () => { session.resetAllSamples(); resetSampleLooks(); store.resetAll(); };
const plan = (app) => app.$('[data-step="plan"] [data-outcome="plan"]');
const totalOf = (app) => plan(app).querySelector('.outcome-total').textContent;
const money = (n) => `£${n.toLocaleString('en-GB')}`;
const mk = (name = 'Flat') => { const p = store.create({ name, rooms: ['living', 'bedroom'] }).project; store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' }); return p; };

test('make_it_cosier_on_apartment_changes_the_room_and_the_reply_names_what_changed', async () => {
  fresh();
  const app = await loadApp({ hash: '#/workspace/villa/living' }); // Villa is Dark Luxury, so the look visibly changes
  const darkTint = app.$('#plan-svg').attrs['data-look-tint'];
  const n = app.$$('.plan-item').length;
  const hadRug = sampleScene('villa', 'living').items.some((i) => i.type === 'rug');
  const hadLamp = sampleScene('villa', 'living').items.some((i) => i.type === 'floor-lamp');
  const reply = say(app, 'make it cosier');
  assert.match(reply, /^Chat Switched to Warm/);
  if (!hadRug) assert.match(reply, /added a rug/);
  if (!hadLamp) assert.match(reply, /floor lamp/);
  assert.notEqual(app.$('#plan-svg').attrs['data-look-tint'], darkTint, 'the look changed');
  assert.equal(app.$('#plan-svg').attrs['data-look-tint'], '#f1dcb8', 'Warm');
  assert.equal(app.$$('.plan-item').length, n + (hadRug ? 0 : 1) + (hadLamp ? 0 : 1));
  assert.deepEqual(store.list(), [], 'a sample edit is not stored');
  fresh();
});

test('the_exact_reply_for_an_empty_room', async () => {
  fresh();
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.equal(say(app, 'make it cosier'), 'Chat Switched to Warm, added a rug and a floor lamp.');
  assert.deepEqual(store.getScene(p.id, 'living').items.map((i) => i.type).sort(), ['floor-lamp', 'rug']);
  assert.equal(say(app, 'Make it COSIER'), 'Chat It is already cosy: Warm look, with a rug and a floor lamp. Nothing changed.');
  store.remove(p.id);
});

test('brighter_and_more_luxurious_change_the_look_on_a_sample_and_on_an_own_project', async () => {
  fresh();
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  const n = app.$$('.plan-item').length;
  assert.equal(say(app, 'make it brighter'), 'Chat Switched to Bright.');
  assert.equal(app.$('#plan-svg').attrs['data-look-tint'], '#eaf3fb');
  assert.equal(app.$('[data-action="look"][data-id="bright"]').attrs['aria-pressed'], 'true');
  assert.equal(say(app, 'make it more luxurious'), 'Chat Switched to Dark Luxury.');
  assert.equal(app.$('#plan-svg').attrs['data-look-tint'], '#26282c');
  assert.equal(app.$('[data-action="look"][data-id="dark"]').attrs['aria-pressed'], 'true');
  assert.equal(app.$$('.plan-item').length, n, 'a look change removes and adds nothing');
  const p = mk();
  const own = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.equal(say(own, 'make it brighter'), 'Chat Switched to Bright.');
  assert.equal(own.$('#plan-svg').attrs['data-look-tint'], '#eaf3fb');
  assert.deepEqual(store.getScene(p.id, 'living').finishes, { floor: 'light-stone', wall: 'white' });
  store.remove(p.id); fresh();
});

test('a_chat_look_wins_over_an_earlier_makeover_chip_on_a_sample', async () => {
  fresh();
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  app.click('[data-action="look"][data-id="dark"]');
  assert.equal(say(app, 'make it brighter'), 'Chat Switched to Bright.');
  assert.equal(app.$('#plan-svg').attrs['data-look-tint'], '#eaf3fb');
  fresh();
});

test('add_a_bookshelf_adds_one_in_a_free_spot_and_remove_takes_it_away', async () => {
  fresh();
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  const shelves = () => app.$$('.plan-item').filter((g) => g.attrs['data-type'] === 'bookshelf').length;
  const before = shelves();
  assert.equal(say(app, 'add a bookshelf'), 'Chat Added a bookshelf.');
  assert.equal(shelves(), before + 1);
  assert.equal(say(app, 'remove the bookshelf'), 'Chat Removed the bookshelf.');
  assert.equal(shelves(), before);
  assert.equal(say(app, 'add a dragon'), `Chat ${app.$$('#chat-list li').slice(-1)[0].textContent.slice(5)}`);
  assert.match(app.$$('#chat-list li').slice(-1)[0].textContent, /I do not have a built-in answer/);
  fresh();
});

test('the_total_and_the_why_line_update_at_once_and_so_does_build_3d', async () => {
  fresh();
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.equal(totalOf(app), 'Total: £0 (demo estimate)');
  say(app, 'add a sofa');
  assert.equal(totalOf(app), `Total: ${money(650)} (demo estimate)`);
  say(app, 'make it cosier');
  assert.equal(totalOf(app), `Total: ${money(roomTotal(store.getScene(p.id, 'living')))} (demo estimate)`);
  assert.equal(totalOf(app), `Total: ${money(650 + 150 + 70)} (demo estimate)`);
  assert.match(plan(app).querySelector('.outcome-why').textContent, /Warm wood and soft light/);
  assert.equal(say(app, 'make it more luxurious'), 'Chat Switched to Dark Luxury.');
  assert.match(plan(app).querySelector('.outcome-why').textContent, /Dark stone and charcoal/);
  assert.equal(totalOf(app), `Total: ${money(870)} (demo estimate)`, 'a look does not change the total');
  app.click('[data-action="select-step"][data-id="build"]');
  app.click('[data-action="build-view"][data-id="3d"]');
  assert.equal(app.$$('#build-3d-svg .b3-item').length, 3, 'the 3D view shows the three items');
  say(app, 'remove the sofa');
  assert.equal(app.$$('#build-3d-svg .b3-item').length, 2);
  app.click('[data-action="select-step"][data-id="plan"]');
  assert.equal(totalOf(app), `Total: ${money(220)} (demo estimate)`);
  store.remove(p.id);
});

test('the_total_updates_on_a_sample_and_the_original_total_comes_back_after_reset', async () => {
  fresh();
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  const original = roomTotal(sampleScene('apartment', 'living'));
  assert.equal(totalOf(app), `Total: ${money(original)} (demo estimate)`);
  say(app, 'add a bookshelf');
  assert.equal(totalOf(app), `Total: ${money(original + 210)} (demo estimate)`);
  app.click('#reset-sample');
  assert.equal(totalOf(app), `Total: ${money(original)} (demo estimate)`);
  fresh();
});

test('undo_that_goes_back_one_step_through_the_same_history_as_the_Undo_button', async () => {
  fresh();
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.equal(say(app, 'undo that'), 'Chat There is nothing to undo.');
  say(app, 'add a sofa'); say(app, 'add an armchair');
  assert.equal(say(app, 'undo that'), 'Chat Undid the last change.');
  assert.deepEqual(store.getScene(p.id, 'living').items.map((i) => i.type), ['sofa']);
  app.click('#redo');
  assert.equal(store.getScene(p.id, 'living').items.length, 2, 'Redo works after a chat undo');
  assert.equal(say(app, 'make it cosier').startsWith('Chat Switched to Warm'), true);
  assert.equal(say(app, 'undo that'), 'Chat Undid the last change.');
  assert.deepEqual(store.getScene(p.id, 'living').items.map((i) => i.type), ['sofa', 'armchair'], 'one cosier is one step');
  store.remove(p.id);
  fresh();
  const sample = await loadApp({ hash: '#/workspace/villa/living' });
  const n = sample.$$('.plan-item').length;
  say(sample, 'add a bookshelf');
  assert.equal(say(sample, 'undo that'), 'Chat Undid the last change.');
  assert.equal(sample.$$('.plan-item').length, n);
  fresh();
});

test('no_space_says_so_and_changes_nothing_on_screen', async () => {
  fresh();
  const p = store.create({ name: 'Tiny', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '2', l: '1.5', h: '2.4' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.equal(say(app, 'add a sofa'), 'Chat Added a sofa.');
  const reply = say(app, 'add a sofa');
  assert.equal(reply, 'Chat Nothing changed: there is no free space for a sofa.');
  assert.equal(store.getScene(p.id, 'living').items.length, 1);
  assert.equal(app.$$('.plan-item').length, 1);
  store.remove(p.id);
});

test('the_existing_commands_and_rules_still_come_first_or_as_before', async () => {
  fresh();
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  assert.equal(say(app, 'build wall from 2,0 to 2,3'), 'Chat Wall built.');
  assert.equal(say(app, 'build wall from 2,0'), `Chat ${USAGE}`);
  assert.match(say(app, 'change plan to 6 x 4.5'), /Plan changed\.$/);
  assert.match(say(app, 'how big is this room'), /6 × 4\.5 m/);
  assert.match(say(app, 'hello'), /Hello\./);
  assert.match(say(app, 'qwerty zxcv'), /I do not have a built-in answer for that yet\./);
  fresh();
});

test('the_banner_still_says_live_ai_is_off_and_the_replies_never_claim_it', async () => {
  fresh();
  assert.equal(LIVE_AI_BANNER, 'Live AI is OFF in this demo. Replies come from built-in local skills.');
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  assert.match(app.$('#chat-dock').textContent, /Live AI is OFF in this demo\. Replies come from built-in local skills\./);
  for (const t of ['make it cosier', 'make it brighter', 'add a bookshelf', 'remove the bookshelf', 'undo that', 'make it more luxurious']) assert.doesNotMatch(say(app, t), /\bAI\b|artificial|assistant/i, t);
  fresh();
});

test('a_room_with_no_size_says_so', async () => {
  fresh();
  const p = store.create({ name: 'Blank', rooms: ['living'] }).project;
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.equal(say(app, 'make it cosier'), 'Chat Set the room size in Plan first.');
  store.remove(p.id);
});
