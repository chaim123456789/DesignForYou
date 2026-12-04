// M9 (C13) Part C: "change plan to 6 x 4.5" (or "x 2.8") runs the same scaling, replies with the preview text and applies it.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C20';
import { resetAllSamples } from '../docs/app/sample-session.js?v=C20';
import { addItem } from '../docs/app/scene.js?v=C20';
import { addWall } from '../docs/app/walls.js?v=C20';
import { parseChangePlan } from '../docs/app/plan-command.js?v=C20';

const SIZE = { w: 5, l: 4, h: 2.6 };
const mk = () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  store.updateScene(p.id, 'living', (s) => addWall(addItem(addItem(s, 'sofa', 2.5, 3, SIZE), 'rug', 2.5, 2, SIZE), { x1: 2, y1: 0, x2: 2, y2: 3 }));
  return p;
};
const say = (app, text) => { app.type('#chat-input', text); app.submit('#chat-form'); return app.$$('#chat-list li').at(-1).textContent; };

test('the_parser_accepts_two_or_three_numbers_x_times_sign_star_case_and_a_unit', () => {
  assert.deepEqual(parseChangePlan('change plan to 6 x 4.5'), { kind: 'change', w: '6', l: '4.5', h: null });
  assert.deepEqual(parseChangePlan('change plan to 6 x 4.5 x 2.8'), { kind: 'change', w: '6', l: '4.5', h: '2.8' });
  assert.deepEqual(parseChangePlan('  Change the plan to 6X4.5 .'), { kind: 'change', w: '6', l: '4.5', h: null });
  assert.deepEqual(parseChangePlan('change plan to 6 × 4.5 × 2.8 m'), { kind: 'change', w: '6', l: '4.5', h: '2.8' });
  assert.deepEqual(parseChangePlan('change plan to 6*4'), { kind: 'change', w: '6', l: '4', h: null });
});

test('it_replies_with_the_preview_text_and_applies_the_change_keeping_the_height', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.equal(say(app, 'change plan to 6 x 4.5'), 'Chat 2 items will move, 1 wall will move. Plan changed.');
  assert.deepEqual(store.getRoomSize(p.id, 'living'), { w: 6, l: 4.5, h: 2.6 });
  assert.deepEqual(store.getScene(p.id, 'living').items.map((i) => [i.x, i.y]), [[3, 3.4], [3, 2.3]]);
  assert.deepEqual(store.getScene(p.id, 'living').walls[0], { id: 'wall-1', x1: 2.4, y1: 0, x2: 2.4, y2: 3.4 });
  assert.equal(app.$('#plan-label').textContent, '6 × 4.5 m', 'the plan is redrawn');
  assert.equal(app.$('#size-w').value, '6');
  store.remove(p.id);
});

test('a_height_in_the_command_is_used', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.match(say(app, 'change plan to 6 x 4.5 x 2.8'), /Plan changed\.$/);
  assert.deepEqual(store.getRoomSize(p.id, 'living'), { w: 6, l: 4.5, h: 2.8 });
  store.remove(p.id);
});

test('it_is_one_undo_step_that_restores_size_and_layout', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  say(app, 'change plan to 8 x 6');
  app.click('#undo');
  assert.deepEqual(store.getRoomSize(p.id, 'living'), { w: 5, l: 4, h: 2.6 });
  assert.equal(store.getScene(p.id, 'living').items[0].x, 2.5);
  store.remove(p.id);
});

test('on_a_sample_the_plan_changes_in_memory_and_nothing_is_stored', async () => { // M15: was on_a_sample_the_reply_is_make_my_own_copy_to_change_the_plan
  resetAllSamples();
  const app = await loadApp({ hash: '#/workspace/villa/living' });
  assert.match(say(app, 'change plan to 6 x 4.5'), /Plan changed\.$/);
  assert.deepEqual(store.list(), []);
  assert.equal(app.$('#plan-label').textContent, '6 × 4.5 m');
  assert.deepEqual(store.getRoomSize('villa', 'living'), { w: 7.5, l: 5.5, h: 3 }, 'the original size is untouched');
  store.resetAll();
});

test('it_works_from_any_step_and_both_chat_lines_are_saved', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-action="select-step"][data-id="build"]');
  say(app, 'change plan to 6 x 4.5');
  assert.equal(app.$('#build-2d #plan-label').textContent, '6 × 4.5 m');
  assert.equal(JSON.parse(app.storage.getItem('dfy.chat.v1'))[p.id].length, 2);
  store.remove(p.id);
});
