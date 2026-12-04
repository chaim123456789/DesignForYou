// M8 (C12) Part B: "Build wall" in the Build header. Click a start point, then an end point; the end snaps to the dominant axis; Esc cancels.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C16';

const mk = () => { const p = store.create({ name: 'Flat', rooms: ['living'] }).project; store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' }); return p; };
const at = (x, y) => ({ clientX: 10 + x * 40, clientY: 10 + y * 40 });
const tap = (app, x, y) => app.fire(app.$('#build-2d #plan-rect'), 'click', at(x, y));
const open = async (p) => { const app = await loadApp({ hash: `#/workspace/${p.id}/living` }); app.click('[data-action="select-step"][data-id="build"]'); return app; };

test('the_button_is_in_the_build_header_between_the_toggle_and_back_to_plan', async () => {
  const p = mk();
  const app = await open(p);
  assert.deepEqual(app.$$('#build-header button').map((b) => b.textContent), ['2D', '3D', 'Build wall', 'Back to Plan']);
  assert.equal(app.$('#build-wall').disabled, false);
  assert.equal(app.$('#build-wall').attrs['aria-pressed'], 'false');
  store.remove(p.id);
});

test('two_clicks_make_a_wall_and_the_mode_ends', async () => {
  const p = mk();
  const app = await open(p);
  app.click('#build-wall');
  assert.equal(app.$('#build-wall').attrs['aria-pressed'], 'true');
  assert.equal(app.$('#wall-message').textContent, 'Click the start point on the plan. Esc cancels.');
  tap(app, 2, 0);
  assert.equal(app.$('#wall-message').textContent, 'Click the end point on the plan. Esc cancels.');
  tap(app, 2.1, 3);
  assert.deepEqual(store.getScene(p.id, 'living').walls, [{ id: 'wall-1', x1: 2, y1: 0, x2: 2, y2: 3 }]);
  assert.equal(app.$('#build-wall').attrs['aria-pressed'], 'false');
  assert.equal(app.$('#wall-message').textContent, 'Wall built.');
  assert.equal(app.$('#wall-list li').textContent, 'Wall 1: 2.0,0.0 to 2.0,3.0 Delete');
  assert.equal(app.$$('#build-2d .plan-wall').length, 1);
  tap(app, 1, 1); tap(app, 3, 1);
  assert.equal(store.getScene(p.id, 'living').walls.length, 1, 'clicks after the mode ended do nothing');
  store.remove(p.id);
});

test('the_end_snaps_to_the_dominant_axis', async () => {
  const p = mk();
  const app = await open(p);
  app.click('#build-wall'); tap(app, 1, 1); tap(app, 3.7, 1.3);
  assert.deepEqual(store.getScene(p.id, 'living').walls[0], { id: 'wall-1', x1: 1, y1: 1, x2: 3.7, y2: 1 });
  app.click('#build-wall'); tap(app, 1, 2); tap(app, 1.4, 3.9);
  assert.deepEqual(store.getScene(p.id, 'living').walls[1], { id: 'wall-2', x1: 1, y1: 2, x2: 1, y2: 3.9 });
  store.remove(p.id);
});

test('escape_cancels_before_and_after_the_first_click_and_creates_nothing', async () => {
  const p = mk();
  const app = await open(p);
  app.click('#build-wall'); app.key('Escape');
  assert.equal(app.$('#build-wall').attrs['aria-pressed'], 'false');
  assert.equal(app.doc.activeElement.id, 'build-wall');
  app.click('#build-wall'); tap(app, 1, 1);
  assert.ok(app.$('#wall-start'));
  app.key('Escape');
  assert.equal(app.$('#wall-start'), null);
  assert.equal(app.$('#wall-message').textContent, '');
  tap(app, 3, 1);
  assert.equal('walls' in store.getScene(p.id, 'living'), false);
  store.remove(p.id);
});

test('pressing_the_button_again_leaves_the_mode_and_the_click_in_3d_switches_to_2d', async () => {
  const p = mk();
  const app = await open(p);
  app.click('#build-wall'); app.click('#build-wall');
  assert.equal(app.$('#build-wall').attrs['aria-pressed'], 'false');
  app.click('[data-action="build-view"][data-id="3d"]');
  app.click('#build-wall');
  assert.ok(app.$('#build-2d'), 'wall mode needs the 2D plan');
  assert.equal(app.$('#build-3d'), null);
  store.remove(p.id);
});

test('the_wall_is_one_undo_step_and_a_click_outside_the_plan_does_nothing', async () => {
  const p = mk();
  const app = await open(p);
  app.click('#build-wall'); tap(app, 1, 1);
  app.fire(app.$('#build-header'), 'click', at(3, 3));
  assert.ok(app.$('#wall-start'), 'the first point is kept');
  tap(app, 3, 1);
  assert.equal(app.$('#undo').disabled, false);
  app.click('#undo');
  assert.equal('walls' in store.getScene(p.id, 'living'), false);
  store.remove(p.id);
});
