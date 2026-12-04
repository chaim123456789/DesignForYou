// M8 (C12) Part C: walls are thick lines in the 2D views (Plan, Build 2D, the Materials preview).
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C20';
import { addWall } from '../docs/app/walls.js?v=C20';
import { screenHtml } from '../docs/app/views.js?v=C20';
import { parseHash } from '../docs/app/routes.js?v=C20';

const mk = () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  store.updateScene(p.id, 'living', (s) => addWall(addWall(s, { x1: 2, y1: 0, x2: 2, y2: 3 }), { x1: 0.5, y1: 1.5, x2: 4, y2: 1.5 }));
  return p;
};

test('a_wall_is_a_line_with_the_right_ends_and_a_0_1_m_thickness', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  const lines = app.$$('#plan2d-body .plan-wall');
  assert.equal(lines.length, 2);
  assert.deepEqual(['x1', 'y1', 'x2', 'y2'].map((k) => lines[0].attrs[k]), ['90', '10', '90', '130']);
  assert.deepEqual(['x1', 'y1', 'x2', 'y2'].map((k) => lines[1].attrs[k]), ['30', '70', '170', '70']);
  assert.equal(lines[0].attrs['stroke-width'], '4', '0.1 m at 40 units per metre');
  assert.equal(lines[0].attrs['data-wall-id'], 'wall-1');
  assert.equal(lines[0].attrs.stroke, 'currentColor');
  store.remove(p.id);
});

test('the_same_walls_show_in_build_2d_and_the_materials_preview_and_cannot_be_picked_up', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-action="select-step"][data-id="build"]');
  assert.equal(app.$$('#build-2d .plan-wall').length, 2);
  assert.equal(app.$$('#build-2d [data-item]').length, 0);
  app.click('[data-action="select-step"][data-id="materials"]');
  assert.equal(app.$$('#preview-body .plan-wall').length, 2);
  assert.equal(app.$$('.plan-wall [data-item], .plan-wall[tabindex]').length, 0);
  store.remove(p.id);
});

test('the_wall_is_drawn_over_the_floor_and_under_the_items', async () => {
  const p = mk();
  store.updateScene(p.id, 'living', (s) => ({ ...s, items: [{ id: 'sofa-1', type: 'sofa', x: 3, y: 3, rotation: 0, w: 2, d: 0.9, h: 0.8 }] }));
  const html = screenHtml(parseHash(`#/workspace/${p.id}/living`)).match(/<svg id="plan-svg"[\s\S]*?<\/svg>/)[0];
  assert.ok(html.indexOf('id="plan-rect"') < html.indexOf('class="plan-wall"'));
  assert.ok(html.indexOf('class="plan-wall"') < html.indexOf('class="plan-item"'));
  store.remove(p.id);
});

test('a_room_without_walls_draws_none_and_the_old_picture_is_unchanged', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.equal(app.$$('.plan-wall').length, 0);
  assert.equal(app.$$('#plan2d-body rect').length, 1);
  store.remove(p.id);
});

test('samples_draw_no_walls_and_a_wall_being_built_shows_its_start_point', async () => {
  const sample = await loadApp({ hash: '#/workspace/villa/living' });
  assert.equal(sample.$$('.plan-wall').length, 0);
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-action="select-step"][data-id="build"]');
  app.click('#build-wall');
  app.fire(app.$('#build-2d #plan-rect'), 'click', { clientX: 10 + 3 * 40, clientY: 10 + 1 * 40 });
  assert.deepEqual([app.$('#wall-start').attrs.cx, app.$('#wall-start').attrs.cy], ['130', '50']);
  store.remove(p.id);
});
