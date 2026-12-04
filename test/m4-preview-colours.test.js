// M4 (C8) Part C: the Materials preview is the plan drawing with the floor filled in the floor colour and the wall outline in the wall colour.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C11';
import { materialById } from '../docs/app/finishes.js?v=C11';

const mk = () => { const p = store.create({ name: 'Flat', rooms: ['living'] }).project; store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' }); return p; };

test('without_finishes_the_preview_is_the_plain_plan_drawing', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-action="select-step"][data-id="materials"]');
  const rect = app.$('#preview-rect');
  assert.equal(rect.attrs.fill, 'none');
  assert.equal(rect.attrs.stroke, 'currentColor');
  assert.match(app.$('#preview-label').textContent, /5 × 4 m/);
  store.remove(p.id);
});

test('the_floor_fill_and_the_wall_outline_follow_the_applied_finishes', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-action="select-step"][data-id="materials"]');
  app.click('[data-action="materials-tab"][data-id="materials"]');
  app.click('[data-action="apply-finish"][data-id="dark-stone"]');
  assert.equal(app.$('#preview-rect').attrs.fill, materialById('dark-stone').colour);
  assert.equal(app.$('#preview-rect').attrs.stroke, 'currentColor', 'no wall finish yet');
  app.click('[data-action="apply-finish"][data-id="terracotta"]');
  assert.equal(app.$('#preview-rect').attrs.stroke, materialById('terracotta').colour);
  app.click('[data-action="apply-finish"][data-id="oak"]');
  assert.equal(app.$('#preview-rect').attrs.fill, materialById('oak').colour);
  app.click('[data-action="clear-finish"][data-kind="floor"]');
  assert.equal(app.$('#preview-rect').attrs.fill, 'none');
  store.remove(p.id);
});

test('a_sample_preview_uses_its_preset_colours_and_stays_read_only', async () => {
  const app = await loadApp({ hash: '#/workspace/villa/living' });
  app.click('[data-action="select-step"][data-id="materials"]');
  assert.equal(app.$('#preview-rect').attrs.fill, materialById('dark-stone').colour);
  assert.equal(app.$('#preview-rect').attrs.stroke, materialById('charcoal').colour);
  assert.equal(app.$$('[data-region="preview"] [data-item], [data-region="preview"] button, [data-region="preview"] input').length, 0);
});

test('the_preview_svg_has_no_inline_style_so_the_page_rules_allow_it', async () => {
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  app.click('[data-action="select-step"][data-id="materials"]');
  assert.doesNotMatch(app.$('[data-step="materials"]').innerHTML, /style=|<image|<img|xlink/);
});
