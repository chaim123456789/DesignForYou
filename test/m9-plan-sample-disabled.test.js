// M9 (C13) Part B: Change plan is disabled in a room that is "Waiting for size". M15: it is enabled on samples (in memory).
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C20';
import { sampleScene } from '../docs/app/data.js?v=C20';
import { resetAllSamples } from '../docs/app/sample-session.js?v=C20';

const controls = (app) => [...app.$$('#change-plan-form input'), ...app.$$('#change-plan-form button')];

test('on_every_sample_the_panel_is_enabled_and_has_no_disabled_message', async () => { // M15: was on_every_sample_everything_in_the_panel_is_disabled_with_the_message
  const before = JSON.stringify(sampleScene('villa', 'living'));
  for (const hash of ['#/workspace/apartment/living', '#/workspace/villa/bedroom', '#/workspace/sample-living/living']) {
    resetAllSamples();
    const app = await loadApp({ hash });
    assert.equal(app.$('#plan-change-note'), null, hash);
    assert.equal(controls(app).length, 5);
    for (const c of controls(app)) if (c.attrs.id !== 'plan-apply') assert.equal(c.disabled, false, `${hash} ${c.attrs.id}`);
    assert.equal(app.$('#plan-apply').disabled, true, 'Apply waits for a valid preview');
  }
  resetAllSamples();
  assert.equal(JSON.stringify(sampleScene('villa', 'living')), before);
  assert.deepEqual(store.list(), []);
});

test('a_room_waiting_for_size_is_disabled_with_its_own_message', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.equal(app.$('#plan-waiting').textContent, 'Waiting for size');
  assert.equal(app.$('#plan-change-note').textContent, 'Set the room size in Plan first');
  for (const c of controls(app)) assert.equal(c.disabled, true, c.attrs.id);
  app.fire(app.$('#plan-preview-btn'), 'click');
  assert.equal(store.getRoomSize(p.id, 'living'), null);
  assert.equal(app.$('#size-w').disabled, false, 'the room form itself still works');
  store.remove(p.id);
});

test('after_the_size_is_saved_the_panel_turns_on_and_a_copy_of_a_sample_can_use_it', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.type('#size-w', '5'); app.type('#size-l', '4'); app.type('#size-h', '2.6'); app.submit('#room-form');
  assert.equal(app.$('#plan-change-note'), null);
  assert.equal(app.$('#plan-w').disabled, false);
  assert.equal(app.$('#plan-w').value, '5');
  const copy = store.copySample('villa').project;
  const sampleCopy = await loadApp({ hash: `#/workspace/${copy.id}/living` });
  assert.equal(sampleCopy.$('#plan-change-note'), null);
  assert.equal(sampleCopy.$('#plan-preview-btn').disabled, false);
  store.remove(p.id); store.remove(copy.id);
});

test('the_store_refuses_a_sample_and_a_room_without_size', () => {
  assert.equal(store.changePlan('villa', 'living', { w: '9', l: '6', h: '3' }).errors.project, 'Make my own copy to change the plan');
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  assert.equal(store.changePlan(p.id, 'living', { w: '9', l: '6', h: '3' }).errors.project, 'Set the room size in Plan first');
  assert.equal(store.changePlan('ghost', 'living', { w: '9', l: '6', h: '3' }).ok, false);
  store.remove(p.id);
});
