// M8 (C12): the real app.js against the real app.html. Plan to Build, build walls with the button and the chat, look at 2D and 3D, delete, resize, undo.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C13';
import { parseHash } from '../docs/app/routes.js?v=C13';

const at = (x, y) => ({ clientX: 10 + x * 40, clientY: 10 + y * 40 });

test('full_flow_create_size_build_wall_by_clicks_and_by_chat_view_in_3d_delete_and_resize', async () => {
  store.resetAll();
  const p = store.create({ name: 'Wired', rooms: ['living'] }).project;
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.equal(app.location.hash, `#/workspace/${p.id}/living`);
  app.type('#size-w', '5'); app.type('#size-l', '4'); app.type('#size-h', '2.6');
  app.submit('#room-form');
  app.click('[data-action="select-step"][data-id="build"]');
  assert.equal(app.location.hash, `#/workspace/${p.id}/living`, 'the step does not change the route');
  assert.equal(parseHash(app.location.hash).name, 'workspace');

  app.click('#build-wall');
  app.fire(app.$('#build-2d #plan-rect'), 'click', at(2, 0));
  app.fire(app.$('#build-2d #plan-rect'), 'click', at(2, 3));
  app.type('#chat-input', 'build wall from 0,1 to 2,1'); app.submit('#chat-form');
  assert.deepEqual(app.$$('#wall-list li').map((li) => li.textContent), ['Wall 1: 2.0,0.0 to 2.0,3.0 Delete', 'Wall 2: 0.0,1.0 to 2.0,1.0 Delete']);

  app.click('[data-action="build-view"][data-id="3d"]');
  assert.equal(app.$$('#build-3d-svg .b3-partition').length, 2);
  assert.equal(app.$$('#walls li').length, 2);
  app.click('[data-action="build-view"][data-id="2d"]');
  assert.equal(app.$$('#build-2d .plan-wall').length, 2);

  app.click('[data-action="select-step"][data-id="plan"]');
  assert.equal(app.$$('#plan2d-body .plan-wall').length, 2);
  app.type('#size-w', '1.5');
  app.submit('#room-form');
  assert.match(app.$('#err-form').textContent, /^Wall 1: 2\.0,0\.0 to 2\.0,3\.0 would be outside/);

  app.click('[data-action="select-step"][data-id="build"]');
  app.click('[data-action="delete-wall"][data-id="wall-1"]');
  assert.deepEqual(app.$$('#wall-list li').map((li) => li.textContent), ['Wall 1: 0.0,1.0 to 2.0,1.0 Delete']);
  app.click('#undo');
  assert.equal(app.$$('#wall-list li').length, 2);
  app.click('#undo'); app.click('#undo');
  assert.equal(app.$('#no-walls').textContent, 'No walls yet.');
  store.resetAll();
});

test('every_new_button_is_wired_and_none_of_them_changes_the_route', async () => {
  const p = store.create({ name: 'Wired', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  const hash = app.location.hash;
  app.click('[data-action="select-step"][data-id="build"]');
  app.click('#build-wall');
  assert.equal(app.$('#build-wall').attrs['aria-pressed'], 'true');
  app.key('Escape');
  assert.equal(app.$('#build-wall').attrs['aria-pressed'], 'false');
  app.fire(app.$('#build-2d #plan-rect'), 'click', at(1, 1));
  app.click('#build-wall');
  app.fire(app.$('#build-2d #plan-rect'), 'click', at(1, 1)); app.fire(app.$('#build-2d #plan-rect'), 'click', at(3, 1));
  app.click('[data-action="delete-wall"]');
  assert.equal(app.$$('#wall-list li').length, 0);
  assert.equal(app.location.hash, hash);
  store.remove(p.id);
});

test('esc_still_collapses_the_expanded_view_when_no_wall_is_being_built', async () => {
  const p = store.create({ name: 'Wired', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-action="expand"]');
  app.key('Escape');
  assert.equal(app.$('#workspace-wrap').attrs['data-expanded'], 'false');
  store.remove(p.id);
});

test('a_wall_survives_a_reload_and_the_chat_command_works_after_it', async () => {
  const p = store.create({ name: 'Wired', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  const first = await loadApp({ hash: `#/workspace/${p.id}/living` });
  first.type('#chat-input', 'build wall from 1,1 to 4,1'); first.submit('#chat-form');
  const again = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.equal(again.$$('#plan2d-body .plan-wall').length, 1);
  again.type('#chat-input', 'build wall from 1,2 to 4,2'); again.submit('#chat-form');
  assert.equal(store.getScene(p.id, 'living').walls.length, 2);
  store.resetAll();
});
