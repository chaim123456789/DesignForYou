// M3 (C5): move a placed item by pointer drag; the position snaps to 0.1 m; a click selects it.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C19';
import { moveItem, emptyScene, addItem } from '../docs/app/scene.js?v=C19';

const px = (m) => 10 + 40 * m;
const ev = (x, y) => ({ clientX: x, clientY: y, pointerId: 7 });
async function setup() {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-sticker="armchair"]'); // at 2.5, 2.0, selected
  app.click('#plan-svg'); // click on empty floor: put it down
  return { p, app };
}
const item = (p) => store.getScene(p.id, 'living').items[0];

test('dragging_an_item_moves_it_by_the_distance_and_snaps_to_the_grid', async () => {
  const { p, app } = await setup();
  const g = app.$('[data-item]');
  app.fire(g, 'pointerdown', ev(px(2.5), px(2)));
  app.fire(g, 'pointermove', ev(px(2.5) + 30, px(2) + 10));
  app.fire(g, 'pointerup', ev(px(2.5) + 53, px(2) - 27)); // +1.325 m, -0.675 m
  assert.deepEqual([item(p).x, item(p).y], [3.8, 1.3]);
  store.remove(p.id);
});

test('the_item_follows_the_pointer_while_dragging_without_saving_yet', async () => {
  const { p, app } = await setup();
  const g = app.$('[data-item]');
  app.fire(g, 'pointerdown', ev(px(2.5), px(2)));
  app.fire(g, 'pointermove', ev(px(2.5) + 40, px(2)));
  assert.equal(g.attrs.transform, 'translate(150 90) rotate(0)');
  assert.deepEqual([item(p).x, item(p).y], [2.5, 2], 'still the old place in the store');
  app.fire(g, 'pointerup', ev(px(2.5) + 40, px(2)));
  assert.equal(item(p).x, 3.5);
  store.remove(p.id);
});

test('a_drag_selects_the_item_and_shows_its_controls', async () => {
  const { p, app } = await setup();
  assert.equal(app.$('#item-controls'), null, 'nothing selected after putting it down');
  const g = app.$('[data-item]');
  app.fire(g, 'pointerdown', ev(px(2.5), px(2)));
  app.fire(g, 'pointermove', ev(px(2.5) + 20, px(2)));
  app.fire(g, 'pointerup', ev(px(2.5) + 20, px(2)));
  assert.ok(app.$('#item-controls'));
  assert.equal(app.$('[data-item]').attrs['data-selected'], 'true');
  store.remove(p.id);
});

test('a_click_selects_without_moving', async () => {
  const { p, app } = await setup();
  const g = app.$('[data-item]');
  app.fire(g, 'pointerdown', ev(px(2.5), px(2)));
  app.fire(g, 'pointerup', ev(px(2.5), px(2)));
  app.fire(g, 'click');
  assert.deepEqual([item(p).x, item(p).y], [2.5, 2]);
  assert.equal(app.$('#item-selected').textContent, 'Selected: Armchair');
  app.click('#plan-svg');
  assert.equal(app.$('#item-controls'), null, 'a click on empty floor deselects');
  store.remove(p.id);
});

test('only_the_dragged_item_moves_and_overlap_is_allowed', async () => {
  const { p, app } = await setup();
  app.click('[data-sticker="rug"]');
  app.click('#plan-svg');
  const [chair, rug] = app.$$('[data-item]');
  assert.equal(chair.attrs['data-item'], 'armchair-1');
  app.fire(rug, 'pointerdown', ev(px(2.5), px(2)));
  app.fire(rug, 'pointermove', ev(px(2.5) + 40, px(2)));
  app.fire(rug, 'pointerup', ev(px(2.5) + 40, px(2)));
  const [a, r] = store.getScene(p.id, 'living').items;
  assert.deepEqual([a.x, a.y], [2.5, 2]);
  assert.deepEqual([r.x, r.y], [3.5, 2]);
  store.remove(p.id);
});

test('moveItem_is_pure_and_returns_null_for_an_unknown_id', () => {
  const size = { w: 5, l: 4, h: 2.6 };
  const s = addItem(emptyScene('living'), 'sofa', 2.5, 2, size);
  const moved = moveItem(s, 'sofa-1', 3.04, 1.46, size);
  assert.deepEqual([moved.items[0].x, moved.items[0].y], [3, 1.5]);
  assert.deepEqual([s.items[0].x, s.items[0].y], [2.5, 2], 'the old scene is not changed');
  assert.equal(moveItem(s, 'nope', 1, 1, size), null);
});
