// M15 (C19): Build wall and Change plan work on a sample, in memory. No "disabled on samples" message is left.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C20';
import * as session from '../docs/app/sample-session.js?v=C20';
import { sampleScene } from '../docs/app/data.js?v=C20';
import { resetSampleLooks } from '../docs/app/workspace-state.js?v=C20';

const fresh = () => { session.resetAllSamples(); resetSampleLooks(); };
const say = (app, text) => { app.type('#chat-input', text); app.submit('#chat-form'); return app.$$('#chat-list li').slice(-1)[0].textContent; };

test('build_wall_works_on_a_sample_by_the_chat_command_and_it_is_not_stored', async () => {
  fresh(); store.resetAll();
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  assert.equal(say(app, 'build wall from 2,0 to 2,3'), 'Chat Wall built.');
  app.click('[data-action="select-step"][data-id="build"]');
  assert.equal(app.$$('#build-2d .plan-wall').length, 1);
  assert.equal(app.$$('#wall-list li').length, 1);
  assert.equal(Array.isArray(store.getScene('apartment', 'living').walls), false, 'the original has no wall');
  assert.deepEqual(store.list(), []);
  fresh();
});

test('build_wall_works_on_a_sample_by_two_clicks_and_can_be_deleted_and_undone', async () => {
  fresh(); store.resetAll();
  const app = await loadApp({ hash: '#/workspace/villa/living' });
  app.click('[data-action="select-step"][data-id="build"]');
  assert.equal(app.$('#build-wall').disabled, false);
  app.click('#build-wall');
  assert.equal(app.$('#build-wall').attrs['aria-pressed'], 'true');
  const at = (x, y) => ({ clientX: 10 + x * 40, clientY: 10 + y * 40 });
  app.fire(app.$('#build-2d #plan-rect'), 'click', at(2, 0));
  app.fire(app.$('#build-2d #plan-rect'), 'click', at(2, 3));
  assert.equal(app.$('#wall-message').textContent, 'Wall built.');
  assert.equal(app.$$('#wall-list li').length, 1);
  app.click('[data-action="delete-wall"]');
  assert.equal(app.$$('#build-2d .plan-wall').length, 0, 'a wall on a sample can be deleted');
  app.click('#undo');
  assert.equal(app.$$('#build-2d .plan-wall').length, 1, 'and Undo brings it back');
  fresh();
});

test('change_plan_works_on_a_sample_by_the_panel_and_by_chat_and_the_original_stays', async () => {
  fresh(); store.resetAll();
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  assert.equal(app.$('#plan-change-note'), null);
  app.type('#plan-w', '6'); app.type('#plan-l', '4.5');
  app.click('#plan-preview-btn');
  assert.equal(app.$('#plan-apply').disabled, false);
  app.click('#plan-apply');
  assert.equal(app.$('#plan-label').textContent, '6 × 4.5 m');
  assert.deepEqual(store.getRoomSize('apartment', 'living'), { w: 5, l: 4, h: 2.6 });
  app.click('#undo');
  assert.equal(app.$('#plan-label').textContent, '5 × 4 m', 'Undo restores the size and the layout together');
  assert.match(say(app, 'change plan to 6 x 4.5'), /Plan changed\./);
  assert.equal(app.$('#plan-label').textContent, '6 × 4.5 m');
  assert.equal(JSON.stringify(store.getScene('apartment', 'living')), JSON.stringify(sampleScene('apartment', 'living')));
  assert.deepEqual(store.list(), []);
  fresh();
});

test('the_old_disabled_on_samples_messages_are_gone_from_every_sample_screen', async () => {
  fresh(); store.resetAll();
  for (const hash of ['#/workspace/apartment/living', '#/workspace/villa/bedroom', '#/workspace/sample-living/living']) {
    const app = await loadApp({ hash });
    app.click('[data-action="select-step"][data-id="build"]');
    app.click('[data-action="select-step"][data-id="plan"]');
    const all = app.$('[data-box="view"]').textContent;
    for (const gone of ['Make my own copy to build walls', 'Make my own copy to change the plan', 'Sample sizes are fixed', 'Sample project. Make my own copy to edit.']) assert.ok(!all.includes(gone), `${hash}: ${gone}`);
  }
  fresh();
});

test('save_size_works_on_a_sample_and_a_bad_size_shows_the_same_errors_as_an_own_project', async () => {
  fresh(); store.resetAll();
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  app.type('#size-w', '0'); app.type('#size-l', '4'); app.type('#size-h', '2.6'); app.submit('#room-form');
  assert.notEqual(app.$('#err-w').textContent, '');
  assert.equal(app.$('#plan-label').textContent, '5 × 4 m');
  app.type('#size-w', '5.5'); app.submit('#room-form');
  assert.equal(app.$('#plan-label').textContent, '5.5 × 4 m');
  assert.deepEqual(store.list(), []);
  fresh();
});
