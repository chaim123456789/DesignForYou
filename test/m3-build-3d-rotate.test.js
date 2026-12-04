// M3 (C6): Rotate left and Rotate right turn the 3D view by 90 degrees. Dragging with the pointer also turns it.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C19';
import { build3d } from '../docs/app/iso.js?v=C19';
import { sampleScene } from '../docs/app/data.js?v=C19';

async function setup() {
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  app.click('[data-action="select-step"][data-id="build"]');
  app.click('[data-action="build-view"][data-id="3d"]');
  return app;
}
const turn = (app) => Number(app.$('#build-3d-svg').attrs['data-turn']);
const tops = (app) => app.$$('.b3-item').map((g) => g.querySelectorAll('polygon')[2].attrs.points);

test('two_buttons_are_there_and_turn_the_view_by_one_quarter', async () => {
  const app = await setup();
  assert.deepEqual(app.$$('.build-3d-tools button').slice(0, 2).map((b) => b.textContent), ['Rotate left', 'Rotate right']);
  assert.equal(turn(app), 0);
  app.click('[data-action="rotate-view"][data-id="right"]');
  assert.equal(turn(app), 1);
  app.click('[data-action="rotate-view"][data-id="right"]');
  assert.equal(turn(app), 2);
  app.click('[data-action="rotate-view"][data-id="left"]');
  assert.equal(turn(app), 1);
});

test('left_from_the_start_goes_to_the_last_quarter_and_four_turns_come_back', async () => {
  const app = await setup();
  const start = tops(app);
  app.click('[data-action="rotate-view"][data-id="left"]');
  assert.equal(turn(app), 3);
  app.click('[data-action="rotate-view"][data-id="right"]');
  assert.deepEqual(tops(app), start);
  for (let n = 0; n < 4; n += 1) app.click('[data-action="rotate-view"][data-id="right"]');
  assert.equal(turn(app), 0);
  assert.deepEqual(tops(app), start);
});

test('each_turn_redraws_with_the_projection_for_that_turn', async () => {
  const app = await setup();
  const size = { w: 5, l: 4, h: 2.6 };
  for (let q = 1; q <= 3; q += 1) {
    app.click('[data-action="rotate-view"][data-id="right"]');
    const want = build3d(sampleScene('apartment', 'living'), size, q);
    assert.equal(app.$('#build-3d-svg').attrs.viewBox, want.viewBox, `turn ${q}`);
    assert.deepEqual(app.$$('.b3-item').map((g) => g.attrs['data-b3-item']), want.items.map((i) => i.id));
  }
});

test('dragging_right_turns_right_and_dragging_left_turns_left', async () => {
  const app = await setup();
  const drag = (dx) => {
    const svg = app.$('#build-3d-svg');
    app.fire(svg, 'pointerdown', { clientX: 300, clientY: 200, pointerId: 3 });
    app.fire(svg, 'pointermove', { clientX: 300 + dx / 2, clientY: 200, pointerId: 3 });
    app.fire(svg, 'pointerup', { clientX: 300 + dx, clientY: 200, pointerId: 3 });
  };
  drag(70);
  assert.equal(turn(app), 1);
  drag(-70);
  assert.equal(turn(app), 0);
  drag(-130);
  assert.equal(turn(app), 2, 'a long drag turns twice');
  drag(10);
  assert.equal(turn(app), 2, 'a short drag does not turn');
});

test('the_drag_captures_the_pointer', async () => {
  const app = await setup();
  const svg = app.$('#build-3d-svg');
  app.fire(svg, 'pointerdown', { clientX: 1, clientY: 1, pointerId: 9 });
  assert.equal(svg.captured, 9);
});

test('turning_the_view_never_changes_the_saved_scene', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-sticker="sofa"]');
  const before = JSON.stringify(store.getScene(p.id, 'living'));
  app.click('[data-action="select-step"][data-id="build"]');
  app.click('[data-action="build-view"][data-id="3d"]');
  app.click('[data-action="rotate-view"][data-id="right"]');
  assert.equal(JSON.stringify(store.getScene(p.id, 'living')), before);
  store.remove(p.id);
});
