// M6 (C10) Part A: the top bar sits above the step bar and shows the project name, the current room and Undo, Redo, Save as Template, Export.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C19';

const mk = () => { const p = store.create({ name: 'Flat', rooms: ['living', 'bedroom'] }).project; store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' }); return p; };
const labels = (app) => app.$$('#topbar-buttons button').map((b) => b.textContent);

test('name_room_and_the_four_buttons_in_order', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/bedroom` });
  assert.equal(app.$('#topbar-name').textContent, 'Flat');
  assert.equal(app.$('#topbar-room').textContent, 'Bedroom');
  assert.deepEqual(labels(app), ['Undo', 'Redo', 'Save as Template', 'Export']);
  app.go(`#/workspace/${p.id}/living`);
  assert.equal(app.$('#topbar-room').textContent, 'Living');
  store.remove(p.id);
});

test('the_top_bar_is_in_the_steps_box_above_the_step_list', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  const box = app.$('[data-box="steps"]');
  assert.deepEqual(box.children.map((c) => c.attrs.id || c.attrs.class || c.tagName), ['h2', 'topbar', 'agent-badges', 'badge-note', 'steps']); // M7: the badge strip and its note sit under the top bar
  assert.equal(app.$$('#topbar').length, 1);
  assert.equal(app.$('#topbar').attrs.role, 'group');
  store.remove(p.id);
});

test('undo_and_redo_follow_the_history_and_the_other_two_stay_on', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.deepEqual([app.$('#undo').disabled, app.$('#redo').disabled], [true, true]);
  app.click('[data-sticker="sofa"]');
  assert.deepEqual([app.$('#undo').disabled, app.$('#redo').disabled], [false, true]);
  app.click('#undo');
  assert.deepEqual([app.$('#undo').disabled, app.$('#redo').disabled], [true, false]);
  assert.equal(app.$('#template-open').disabled, false);
  assert.equal(app.$('#export').disabled, false);
  store.remove(p.id);
});

test('the_bar_is_on_every_step_and_the_buttons_are_real_buttons', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  for (const step of ['build', 'materials', 'plan']) {
    app.click(`[data-action="select-step"][data-id="${step}"]`);
    assert.equal(app.$$('#topbar-buttons button').length, 4, step);
    for (const b of app.$$('#topbar-buttons button')) assert.equal(b.attrs.type, 'button');
  }
  store.remove(p.id);
});

test('on_a_sample_only_undo_and_redo_are_off_and_template_and_export_are_on', async () => {
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  assert.deepEqual(app.$$('#topbar-buttons button').map((b) => [b.textContent, b.disabled]), [['Undo', true], ['Redo', true], ['Save as Template', false], ['Export', false]]);
  assert.equal(app.$('#topbar-sample').textContent, 'Sample project');
});

test('a_room_with_no_size_has_the_bar_and_a_history_that_starts_empty', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/bedroom` });
  assert.equal(app.$('#plan-waiting').textContent, 'Waiting for size');
  assert.equal(app.$('#undo').disabled, true);
  assert.equal(app.$('#export').disabled, false);
  store.remove(p.id);
});
