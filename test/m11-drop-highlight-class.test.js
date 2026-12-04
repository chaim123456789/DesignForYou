// M11 (C15) Part C: while a sticker is dragged over the plan, the plan area gets the class "drop-target". It goes away when the drag ends. Nothing else changes.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C16';

const mk = () => { const p = store.create({ name: 'Flat', rooms: ['living'] }).project; store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' }); return p; };
const open = async (p) => loadApp({ hash: `#/workspace/${p.id}/living` });
const area = (app) => app.$('#plan2d-body');
const inside = { clientX: 110, clientY: 90 };   // inside the 5 x 4 m room (drawing units)
const outside = { clientX: 500, clientY: 400 };  // far outside the drawing

test('dragging_a_sticker_over_the_plan_highlights_it_and_leaving_removes_it', async () => {
  const p = mk();
  const app = await open(p);
  const sticker = app.$('[data-sticker="sofa"]');
  assert.equal(area(app).classList.contains('drop-target'), false);
  app.fire(sticker, 'pointerdown', { clientX: 5, clientY: 5, pointerId: 1 });
  app.fire(sticker, 'pointermove', { clientX: 6, clientY: 6 });
  assert.equal(area(app).classList.contains('drop-target'), false, 'a tiny move is not a drag, and it is not over the plan');
  app.fire(sticker, 'pointermove', { ...inside });
  assert.equal(area(app).classList.contains('drop-target'), true);
  app.fire(sticker, 'pointermove', { ...outside });
  assert.equal(area(app).classList.contains('drop-target'), false);
  app.fire(sticker, 'pointermove', { ...inside });
  assert.equal(area(app).classList.contains('drop-target'), true);
  store.remove(p.id);
});

test('dropping_on_the_plan_adds_the_item_exactly_as_before_and_clears_the_highlight', async () => {
  const p = mk();
  const app = await open(p);
  const sticker = app.$('[data-sticker="sofa"]');
  app.fire(sticker, 'pointerdown', { clientX: 5, clientY: 5, pointerId: 1 });
  app.fire(sticker, 'pointermove', { ...inside });
  app.fire(sticker, 'pointerup', { ...inside });
  assert.equal(store.getScene(p.id, 'living').items.length, 1);
  assert.equal(area(app).classList.contains('drop-target'), false);
  store.remove(p.id);
});

test('dropping_outside_the_plan_adds_nothing_and_a_cancelled_drag_clears_the_highlight', async () => {
  const p = mk();
  const app = await open(p);
  const sticker = app.$('[data-sticker="armchair"]');
  app.fire(sticker, 'pointerdown', { clientX: 5, clientY: 5, pointerId: 1 });
  app.fire(sticker, 'pointermove', { ...inside });
  app.fire(sticker, 'pointerup', { ...outside });
  assert.equal(store.getScene(p.id, 'living').items.length, 0);
  assert.equal(area(app).classList.contains('drop-target'), false);
  app.fire(sticker, 'pointerdown', { clientX: 5, clientY: 5, pointerId: 2 });
  app.fire(sticker, 'pointermove', { ...inside });
  assert.equal(area(app).classList.contains('drop-target'), true);
  app.fire(sticker, 'pointercancel', {});
  assert.equal(area(app).classList.contains('drop-target'), false);
  store.remove(p.id);
});

test('moving_an_item_on_the_plan_does_not_show_the_sticker_highlight_and_a_plain_click_never_does', async () => {
  const p = mk();
  const app = await open(p);
  app.click('[data-sticker="sofa"]');
  const item = app.$('[data-item="sofa-1"]');
  app.fire(item, 'pointerdown', { clientX: 110, clientY: 90, pointerId: 3 });
  app.fire(item, 'pointermove', { clientX: 130, clientY: 100 });
  assert.equal(area(app).classList.contains('drop-target'), false);
  app.fire(item, 'pointerup', { clientX: 130, clientY: 100 });
  app.click('[data-sticker="rug"]');
  assert.equal(area(app).classList.contains('drop-target'), false);
  store.remove(p.id);
});

test('the_style_sheet_draws_the_highlight_with_tokens_and_it_does_not_move_anything', () => {
  const css = readFileSync(new URL('../docs/app/app.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const rule = /#plan2d-body\.drop-target \{([^}]*)\}/.exec(css)[1];
  assert.match(rule, /border-color: var\(--focus\)/);
  assert.match(rule, /background: var\(--accent-soft\)/);
  assert.doesNotMatch(rule, /transform:|margin|padding|(^|[\s;])width:|height:|position:/);
});
