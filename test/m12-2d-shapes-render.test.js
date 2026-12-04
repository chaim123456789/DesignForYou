// M12 (C16) Part C: in the 2D views each item is drawn as a shape inside its footprint (sofa: base, back and arms; bed: frame and pillows; lamp: a circle). The label stays.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C18';
import { outline2d } from '../docs/app/shapes.js?v=C18';
import { stickerById } from '../docs/app/scene.js?v=C18';

const mk = (rooms = ['living', 'bedroom']) => { const p = store.create({ name: 'Flat', rooms }).project; for (const r of rooms) store.setRoomSize(p.id, r, { w: '6', l: '5', h: '2.6' }); return p; };
const item = (type) => { const s = stickerById(type); return { type, w: s.w, d: s.d, h: s.h }; };

test('the_sofa_outline_is_four_rectangles_inside_the_footprint', () => {
  const o = outline2d(item('sofa'));
  assert.equal(o.length, 4);
  for (const p of o) { assert.ok(p.x >= -1 - 1e-9 && p.x + p.w <= 1 + 1e-9); assert.ok(p.y >= -0.45 - 1e-9 && p.y + p.d <= 0.45 + 1e-9); }
  assert.ok(o.some((p) => p.w === 2 && p.d < 0.3), 'the back runs the whole width at the back');
  assert.deepEqual(o.map((p) => p.level), [...o.map((p) => p.level)].sort(), 'low parts first, high parts after');
});

test('the_bed_has_a_frame_and_two_pillows_the_lamp_is_a_circle_and_the_table_is_rounded', () => {
  assert.equal(outline2d(item('double-bed')).length, 4);
  const lamp = outline2d(item('floor-lamp'));
  assert.ok(lamp.some((p) => p.round), 'a round shade');
  const table = outline2d(item('coffee-table'));
  assert.ok(table.some((p) => p.rounded));
});

test('every_item_of_the_catalogue_draws_in_the_plan_with_the_right_part_count_and_its_label', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  for (const id of ['sofa', 'armchair', 'coffee-table', 'tv-unit', 'rug', 'floor-lamp', 'bookshelf']) app.click(`[data-sticker="${id}"]`);
  const g = (n) => app.$(`[data-item="${n}-1"]`);
  assert.equal(g('sofa').querySelectorAll('.plan-part').length, 4);
  assert.equal(g('coffee-table').querySelectorAll('.plan-part').length, 5);
  assert.equal(g('floor-lamp').querySelectorAll('ellipse').length, 1, 'the shade is a circle');
  assert.equal(g('bookshelf').querySelectorAll('.plan-part').length, 6);
  assert.equal(g('rug').querySelectorAll('.plan-part').length, 1);
  assert.equal(g('sofa').querySelector('text').textContent, 'Sofa');
  assert.equal(g('floor-lamp').querySelector('text').textContent, 'Floor lamp');
  store.remove(p.id);
});

test('the_bedroom_pieces_draw_too', async () => {
  const p = mk(['bedroom']);
  const app = await loadApp({ hash: `#/workspace/${p.id}/bedroom` });
  for (const id of ['double-bed', 'wardrobe', 'desk', 'chair', 'dresser', 'bedside-table']) app.click(`[data-sticker="${id}"]`);
  const counts = Object.fromEntries(app.$$('.plan-item').map((g) => [g.attrs['data-type'], g.querySelectorAll('.plan-part').length]));
  assert.deepEqual(counts, { 'double-bed': 4, wardrobe: 3, desk: 5, chair: 6, dresser: 4, 'bedside-table': 2 });
  store.remove(p.id);
});

test('the_shapes_sit_inside_the_item_group_so_they_turn_and_move_with_the_item_and_never_catch_the_pointer', async () => {
  const p = mk(['living']);
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-sticker="sofa"]');
  app.click('#item-rotate');
  const g = app.$('[data-item="sofa-1"]');
  assert.match(g.attrs.transform, /rotate\(90\)/);
  assert.equal(g.querySelectorAll('.plan-part').length, 4);
  assert.equal(g.querySelector('.plan-shape').parent, g);
  for (const part of g.querySelectorAll('.plan-part')) assert.equal(part.attrs.fill, undefined, 'the colour comes from the style sheet');
  store.remove(p.id);
});

test('samples_draw_their_shapes_in_plan_build_2d_and_the_materials_preview', async () => {
  const app = await loadApp({ hash: '#/workspace/villa/living' });
  const planParts = app.$$('#plan2d-body .plan-part').length;
  assert.ok(planParts >= 15);
  app.click('[data-action="select-step"][data-id="build"]');
  assert.equal(app.$$('#build-2d .plan-part').length, planParts);
  app.click('[data-action="select-step"][data-id="materials"]');
  assert.equal(app.$$('#preview-body .plan-part').length, planParts);
  assert.equal(app.$$('#preview-body [data-item]').length, 0, 'the preview is still read-only');
});

test('the_style_sheet_draws_the_parts_as_token_overlays_and_the_label_keeps_its_ink', () => {
  const css = readFileSync(new URL('../docs/app/app.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  assert.match(css, /\.plan-item \.plan-part \{ fill: var\(--shade-ink\); stroke: var\(--shade-ink\); stroke-width: var\(--line-width\); pointer-events: none; \}/);
  assert.match(css, /\.plan-item \.plan-part\[data-level="0"\] \{ fill-opacity: 0\.1; \}/);
  assert.match(css, /\.plan-item \.plan-part\[data-level="1"\] \{ fill-opacity: 0\.2; \}/);
  // The label has a halo in the item colour, so the dark overlays of the parts never lower its contrast.
  assert.match(css, /\.plan-item text \{ fill: var\(--agent-ink\); font-weight: var\(--weight-strong\); paint-order: stroke; stroke: var\(--item-fill, var\(--agent-style\)\); stroke-width: var\(--focus-width\); \}/);
});
