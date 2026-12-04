// M16 (C20): the Walkthrough button on Build 3D. The frame loop is driven by hand here (a stand-in requestAnimationFrame); no real clock.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import { TOUR } from '../docs/app/config.js?v=C20';

function frames() {
  const q = new Map(); let id = 0;
  globalThis.requestAnimationFrame = (fn) => { id += 1; q.set(id, fn); return id; };
  globalThis.cancelAnimationFrame = (n) => { q.delete(n); };
  globalThis.matchMedia = () => ({ matches: false });
  return { pending: () => q.size, run(now) { const list = [...q.entries()]; q.clear(); for (const [, fn] of list) fn(now); } };
}
async function setup(hash = '#/workspace/apartment/living') {
  const f = frames();
  const app = await loadApp({ hash });
  app.click('[data-action="select-step"][data-id="build"]');
  app.click('[data-action="build-view"][data-id="3d"]');
  return { app, f };
}
const label = (app) => app.$('#tour-toggle').textContent;
const view = (app) => app.$('#build-3d-svg').attrs.viewBox;
const tops = (app) => app.$$('.b3-item').map((g) => g.querySelectorAll('polygon')[2].attrs.points).join('|');

test('the_button_says_Walkthrough_then_Stop_and_back', async () => {
  const { app, f } = await setup();
  assert.equal(label(app), 'Walkthrough');
  assert.equal(app.$('#tour-toggle').attrs['aria-pressed'], 'false');
  app.click('#tour-toggle');
  assert.equal(label(app), 'Stop');
  assert.equal(app.$('#tour-toggle').attrs['aria-pressed'], 'true');
  assert.equal(f.pending(), 1);
  app.click('#tour-toggle');
  assert.equal(label(app), 'Walkthrough');
  assert.equal(f.pending(), 0);
});

test('frames_move_the_picture_with_a_fixed_frame_and_the_tour_ends_at_the_start_view', async () => {
  const { app, f } = await setup();
  const before = tops(app);
  app.click('#tour-toggle');
  const box = view(app);
  f.run(1000);
  f.run(1000 + TOUR.durationMs / 4);
  assert.notEqual(tops(app), before, 'the picture moved');
  assert.equal(app.$('#build-3d-svg').attrs['data-tour'], 'on');
  assert.equal(view(app), box, 'the frame does not change size');
  assert.ok(!app.$$('.b3-shadow')[0].attrs.filter, 'no blur while it plays');
  f.run(1000 + TOUR.durationMs / 2);
  assert.notEqual(tops(app), before);
  f.run(1000 + TOUR.durationMs);
  assert.equal(label(app), 'Walkthrough');
  assert.equal(tops(app), before, 'back at the starting view');
  assert.equal(app.$('#build-3d-svg').attrs['data-tour'], undefined);
  assert.equal(f.pending(), 0);
});

test('the_tour_starts_from_the_turn_the_viewer_already_has', async () => {
  const { app, f } = await setup();
  app.click('[data-action="rotate-view"][data-id="right"]');
  const before = tops(app);
  app.click('#tour-toggle');
  f.run(0); f.run(TOUR.durationMs);
  assert.equal(app.$('#build-3d-svg').attrs['data-turn'], '1');
  assert.equal(tops(app), before);
});

test('a_pointerdown_on_the_3d_view_stops_the_tour_and_does_not_start_a_drag', async () => {
  const { app, f } = await setup();
  const before = tops(app);
  app.click('#tour-toggle');
  f.run(0); f.run(3000);
  app.fire(app.$('#build-3d-svg'), 'pointerdown', { clientX: 10, clientY: 10, pointerId: 1 });
  assert.equal(label(app), 'Walkthrough');
  assert.equal(f.pending(), 0);
  assert.equal(tops(app), before, 'back at the starting view');
  app.fire(app.$('#build-3d-svg'), 'pointerup', { clientX: 200, clientY: 10, pointerId: 1 });
  assert.equal(app.$('#build-3d-svg').attrs['data-turn'], '0', 'the stopping press did not also turn the view');
});

test('a_touchstart_on_the_3d_view_stops_the_tour', async () => {
  const { app, f } = await setup();
  app.click('#tour-toggle');
  f.run(0);
  app.fire(app.$('#build-3d-svg'), 'touchstart', {});
  assert.equal(label(app), 'Walkthrough');
  assert.equal(f.pending(), 0);
});

test('a_press_on_something_else_and_Esc', async () => {
  const { app, f } = await setup();
  app.click('#tour-toggle');
  app.fire(app.$('#build-header'), 'pointerdown', { clientX: 1, clientY: 1, pointerId: 1 });
  assert.equal(label(app), 'Stop', 'a press outside the 3D view does not stop it');
  app.key('Escape');
  assert.equal(label(app), 'Walkthrough');
  assert.equal(f.pending(), 0);
});

test('switching_steps_or_to_2d_stops_the_tour_and_cleans_up_the_frame_request', async () => {
  for (const leave of ['[data-action="select-step"][data-id="plan"]', '[data-action="select-step"][data-id="materials"]', '[data-action="build-view"][data-id="2d"]', '#back-to-plan']) {
    const { app, f } = await setup();
    app.click('#tour-toggle');
    f.run(0);
    assert.equal(f.pending(), 1);
    app.click(leave);
    assert.equal(f.pending(), 0, leave);
    app.click('[data-action="select-step"][data-id="build"]');
    app.click('[data-action="build-view"][data-id="3d"]');
    assert.equal(label(app), 'Walkthrough', `${leave}: the tour is off when you come back`);
  }
});

test('leaving_the_room_stops_the_tour', async () => {
  const { app, f } = await setup();
  app.click('#tour-toggle');
  app.go('#/home');
  assert.equal(f.pending(), 0);
  app.go('#/workspace/villa/living');
  app.click('[data-action="select-step"][data-id="build"]');
  app.click('[data-action="build-view"][data-id="3d"]');
  assert.equal(label(app), 'Walkthrough');
});

test('it_works_on_villa_and_a_look_change_during_the_tour_changes_the_look', async () => {
  const { app, f } = await setup('#/workspace/villa/living');
  app.click('#tour-toggle');
  f.run(0); f.run(2000);
  const fill = () => app.$('#b3-floor').attrs.fill;
  const tint = () => app.$('#build-3d-svg').attrs['data-look-tint'];
  const was = tint();
  assert.ok(app.$$('[data-action="look"]').length >= 3);
  const other = app.$$('[data-action="look"]').find((b) => b.attrs['aria-pressed'] === 'false');
  app.click(other);
  assert.equal(label(app), 'Stop', 'still playing');
  f.run(4000);
  assert.notEqual(tint(), was, 'the look changed');
  assert.ok(fill());
  assert.equal(f.pending(), 1);
});

test('a_chat_edit_during_the_tour_changes_the_room_and_the_tour_goes_on', async () => {
  const { app, f } = await setup();
  const count = () => app.$$('.b3-item').length;
  const was = count();
  app.click('[data-action="toggle-chat"]');
  app.type('#chat-input', 'add a bookshelf');
  app.click('#tour-toggle');
  app.submit('#chat-form');
  f.run(0); f.run(2000);
  assert.equal(count(), was + 1, 'the bookshelf is in the picture');
  assert.equal(label(app), 'Stop');
  assert.equal(f.pending(), 1);
});

test('a_frame_that_cannot_be_drawn_stops_the_tour_with_an_inline_message_and_no_console_error', async () => {
  const { app, f } = await setup();
  const errors = []; const real = console.error; console.error = (...a) => errors.push(a);
  try {
    app.click('#tour-toggle');
    f.run(0);
    const parse = globalThis.DOMParser;
    globalThis.DOMParser = class { parseFromString(m) { if (m.includes('data-tour="on"')) throw new Error('boom'); return new parse().parseFromString(m); } };
    f.run(1000);
    globalThis.DOMParser = parse;
  } finally { console.error = real; }
  assert.equal(label(app), 'Walkthrough');
  assert.match(app.$('#tour-message').textContent, /stopped/);
  assert.equal(f.pending(), 0);
  assert.deepEqual(errors, []);
});
