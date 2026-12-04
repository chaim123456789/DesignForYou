// M16 (C20): with prefers-reduced-motion there is no animation and no frame loop. Walkthrough shows the first of four fixed views; "Next view" steps through them.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import { TOUR } from '../docs/app/config.js?v=C20';

async function setup(reduced = true) {
  let calls = 0;
  globalThis.requestAnimationFrame = () => { calls += 1; return calls; };
  globalThis.cancelAnimationFrame = () => {};
  globalThis.matchMedia = (q) => ({ matches: reduced && /reduce/.test(q) });
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  app.click('[data-action="select-step"][data-id="build"]');
  app.click('[data-action="build-view"][data-id="3d"]');
  return { app, calls: () => calls };
}
const tops = (app) => app.$$('.b3-item').map((g) => g.querySelectorAll('polygon')[2].attrs.points).join('|');

test('reduced_motion_gives_four_static_views_and_never_asks_for_a_frame', async () => {
  const { app, calls } = await setup();
  assert.equal(app.$('#tour-next'), null, 'no Next view before the walkthrough');
  app.click('#tour-toggle');
  assert.equal(calls(), 0);
  assert.equal(app.$('#tour-toggle').textContent, 'Stop');
  assert.equal(app.$('#tour-next').textContent, 'Next view');
  const seen = [];
  for (let n = 1; n <= 4; n += 1) {
    assert.equal(app.$('#tour-position').textContent, `View ${n} of 4`);
    seen.push(tops(app));
    if (n < 4) app.click('#tour-next');
  }
  assert.equal(new Set(seen).size, 4, 'four different views');
  app.click('#tour-next');
  assert.equal(app.$('#tour-position').textContent, 'View 1 of 4', 'it goes round');
  assert.equal(tops(app), seen[0]);
  assert.equal(calls(), 0, 'no frame loop at any point');
  assert.equal(TOUR.stillViews.length, 4);
});

test('Stop_a_tap_on_the_view_and_leaving_the_step_end_the_static_tour', async () => {
  const { app, calls } = await setup();
  const start = tops(app);
  app.click('#tour-toggle'); app.click('#tour-next');
  app.click('#tour-toggle');
  assert.equal(app.$('#tour-toggle').textContent, 'Walkthrough');
  assert.equal(app.$('#tour-next'), null);
  assert.equal(tops(app), start);
  app.click('#tour-toggle');
  app.fire(app.$('#build-3d-svg'), 'pointerdown', { clientX: 1, clientY: 1, pointerId: 1 });
  assert.equal(app.$('#tour-next'), null);
  app.click('#tour-toggle');
  app.click('[data-action="select-step"][data-id="plan"]');
  app.click('[data-action="select-step"][data-id="build"]');
  app.click('[data-action="build-view"][data-id="3d"]');
  assert.equal(app.$('#tour-toggle').textContent, 'Walkthrough');
  assert.equal(calls(), 0);
});

test('the_still_tilts_are_inside_the_limits', () => {
  for (const v of TOUR.stillViews) assert.ok(v.tilt >= TOUR.tilt.min && v.tilt <= TOUR.tilt.max);
});

test('the_Settings_reduce_motion_choice_also_counts', async () => {
  let calls = 0;
  globalThis.requestAnimationFrame = () => { calls += 1; return 1; };
  globalThis.cancelAnimationFrame = () => {};
  globalThis.matchMedia = () => ({ matches: false });
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  app.doc.documentElement.setAttribute('data-reduce-motion', 'yes');
  app.click('[data-action="select-step"][data-id="build"]');
  app.click('[data-action="build-view"][data-id="3d"]');
  app.click('#tour-toggle');
  assert.ok(app.$('#tour-next'));
  assert.equal(calls, 0);
});
