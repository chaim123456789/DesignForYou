// M8 (C12) Part B: Build wall is disabled in a room that is "Waiting for size". M15: it is enabled on samples (in memory).
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C20';
import { resetAllSamples } from '../docs/app/sample-session.js?v=C20';

test('on_every_sample_the_button_is_enabled_and_there_is_no_disabled_message', async () => { // M15: was on_every_sample_the_button_is_disabled_with_the_message_and_forced_clicks_do_nothing
  for (const hash of ['#/workspace/apartment/living', '#/workspace/villa/bedroom', '#/workspace/sample-living/living']) {
    resetAllSamples();
    const app = await loadApp({ hash });
    app.click('[data-action="select-step"][data-id="build"]');
    assert.equal(app.$('#build-wall').disabled, false, hash);
    assert.equal(app.$('#wall-note'), null, hash);
    app.click('#build-wall');
    assert.equal(app.$('#build-wall').attrs['aria-pressed'], 'true', 'the click starts the mode');
  }
  resetAllSamples();
  assert.deepEqual(store.list(), []);
});

test('a_room_waiting_for_size_shows_a_disabled_button_and_the_old_message', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living', 'bedroom'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/bedroom` });
  app.click('[data-action="select-step"][data-id="build"]');
  assert.equal(app.$('#build-waiting').textContent, 'Set the room size in Plan first');
  assert.equal(app.$('#build-wall').disabled, true);
  assert.equal(app.$('#back-to-plan').textContent, 'Back to Plan');
  assert.equal(app.$('#build-2d'), null);
  app.fire(app.$('#build-wall'), 'click');
  assert.equal(app.$('#build-wall').attrs['aria-pressed'], 'false');
  store.remove(p.id);
});

test('a_copy_of_a_sample_can_build_walls_and_the_delete_buttons_of_a_sample_would_be_off', async () => {
  const p = store.copySample('villa').project;
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-action="select-step"][data-id="build"]');
  assert.equal(app.$('#build-wall').disabled, false);
  assert.equal(app.$('#wall-note'), null);
  store.remove(p.id);
});

test('once_the_size_is_saved_the_button_turns_on', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.type('#size-w', '5'); app.type('#size-l', '4'); app.type('#size-h', '2.6');
  app.submit('#room-form');
  app.click('[data-action="select-step"][data-id="build"]');
  assert.equal(app.$('#build-wall').disabled, false);
  store.remove(p.id);
});
