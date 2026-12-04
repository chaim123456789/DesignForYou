// M11 (C15) Part C: a 1 m grid is drawn as an SVG pattern in the 2D area (Plan, Build 2D and the Materials preview).
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C18';

const mk = (w = '5', l = '4') => { const p = store.create({ name: 'Flat', rooms: ['living'] }).project; store.setRoomSize(p.id, 'living', { w, l, h: '2.6' }); return p; };

test('the_plan_has_one_pattern_exactly_one_metre_wide_and_a_path_filled_with_it', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  const pattern = app.$('#plan-svg pattern');
  assert.equal(pattern.attrs.id, 'plan-grid');
  assert.equal(pattern.attrs.patternUnits, 'userSpaceOnUse');
  assert.deepEqual([pattern.attrs.width, pattern.attrs.height], ['40', '40'], '40 drawing units are 1 m');
  assert.deepEqual([pattern.attrs.x, pattern.attrs.y], ['10', '10'], 'the grid starts at the room corner');
  const fill = app.$('#plan-svg .plan-grid');
  assert.equal(fill.attrs.fill, 'url(#plan-grid)');
  assert.equal(fill.attrs['pointer-events'], 'none', 'the grid never catches a click or a drag');
  assert.equal(fill.attrs.d, 'M 10 10 h 200 v 160 h -200 z', 'it covers exactly the room');
  store.remove(p.id);
});

test('the_grid_follows_the_room_size_and_the_scale', async () => {
  const p = mk('6.5', '3');
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.equal(app.$('#plan-svg .plan-grid').attrs.d, 'M 10 10 h 260 v 120 h -260 z');
  store.remove(p.id);
});

test('each_picture_has_its_own_pattern_id_so_no_id_is_used_twice', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-action="select-step"][data-id="build"]');
  assert.equal(app.$('#build-2d pattern').attrs.id, 'build-grid');
  assert.equal(app.$('#build-2d .plan-grid').attrs.fill, 'url(#build-grid)');
  app.click('[data-action="select-step"][data-id="materials"]');
  assert.equal(app.$('#preview-body pattern').attrs.id, 'preview-grid');
  const gridIds = () => [...app.$('#workspace-wrap').outerHTML.matchAll(/<pattern id="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(gridIds(), ['plan-grid', 'preview-grid'], 'the Plan drawing is always there, the Build one only in Build');
  app.click('[data-action="select-step"][data-id="build"]');
  assert.deepEqual(gridIds(), ['plan-grid', 'build-grid']);
  assert.equal(new Set(gridIds()).size, gridIds().length);
  store.remove(p.id);
});

test('the_grid_line_takes_its_colour_from_the_style_sheet_and_the_drawing_keeps_its_parts', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  const html = app.$('#plan-svg').outerHTML;
  assert.doesNotMatch(html.match(/<pattern[\s\S]*?<\/pattern>/)[0], /stroke=|#[0-9a-fA-F]{3,8}/);
  assert.equal(app.$$('#plan-svg rect').length, 1, 'still one rect: the room');
  assert.ok(app.$('#plan-rect') && app.$('#plan-label'));
  assert.match(readCss(), /\.plan-grid-line \{ fill: none; stroke: var\(--line-control\); stroke-width: var\(--line-width\);/);
  store.remove(p.id);
});

test('a_room_with_no_size_has_no_grid_and_a_sample_has_one', async () => {
  const empty = store.create({ name: 'No size', rooms: ['living'] }).project;
  const none = await loadApp({ hash: `#/workspace/${empty.id}/living` });
  assert.equal(none.$('.plan-grid'), null);
  const sample = await loadApp({ hash: '#/workspace/villa/living' });
  assert.equal(sample.$('#plan-svg .plan-grid').attrs.d, 'M 10 10 h 300 v 220 h -300 z');
  store.remove(empty.id);
});
import { readFileSync } from 'node:fs';
function readCss() { return readFileSync(new URL('../docs/app/app.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, ''); }
