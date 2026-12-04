// M3 (C5): drag a sticker onto the plan (pointer events); it lands where dropped, snapped to 0.1 m. Plan drawing: 40 units per metre, room corner at 10, 10.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C17';
import { clientToMetres } from '../docs/app/scene.js?v=C17';

const px = (m) => 10 + 40 * m; // metres to client pixels (the stand-in svg is drawn 1 to 1)
const ev = (x, y) => ({ clientX: x, clientY: y, pointerId: 1 });
function project() {
  const p = store.create({ name: 'Flat', rooms: ['living', 'bedroom'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  return p;
}
function dragSticker(app, id, from, to) {
  const el = app.$(`[data-sticker="${id}"]`);
  app.fire(el, 'pointerdown', ev(...from));
  app.fire(el, 'pointermove', ev((from[0] + to[0]) / 2, (from[1] + to[1]) / 2));
  app.fire(el, 'pointermove', ev(...to));
  app.fire(el, 'pointerup', ev(...to));
  return app.fire(el, 'click');
}

test('a_drop_is_placed_where_dropped_and_snapped_to_a_tenth_of_a_metre', async () => {
  const p = project();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  dragSticker(app, 'sofa', [20, 400], [px(2.34), px(1.57)]);
  const items = store.getScene(p.id, 'living').items;
  assert.equal(items.length, 1, 'the click after the drag did not add a second one');
  assert.deepEqual([items[0].x, items[0].y], [2.3, 1.6]);
  store.remove(p.id);
});

test('several_drops_land_on_their_own_snapped_spots', async () => {
  const p = project();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  dragSticker(app, 'armchair', [20, 400], [px(1.04), px(2.96)]);
  dragSticker(app, 'rug', [20, 400], [px(3.449), px(2.051)]);
  const [a, r] = store.getScene(p.id, 'living').items;
  assert.deepEqual([a.type, a.x, a.y], ['armchair', 1.0, 3.0]);
  assert.deepEqual([r.type, r.x, r.y], ['rug', 3.4, 2.1]);
  store.remove(p.id);
});

test('a_drop_near_a_wall_is_pulled_inside', async () => {
  const p = project();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  dragSticker(app, 'sofa', [20, 400], [px(0.1), px(0.05)]);
  const it = store.getScene(p.id, 'living').items[0];
  assert.deepEqual([it.x, it.y], [1, 0.5], 'half of 2.0 by half of 0.9, so the whole sofa is inside');
  store.remove(p.id);
});

test('a_drop_outside_the_plan_adds_nothing_and_the_next_click_still_works', async () => {
  const p = project();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  dragSticker(app, 'sofa', [20, 400], [900, 900]);
  assert.equal(store.getScene(p.id, 'living').items.length, 0);
  app.click('[data-sticker="sofa"]');
  assert.equal(store.getScene(p.id, 'living').items.length, 1, 'a plain click adds at the centre');
  store.remove(p.id);
});

test('a_press_that_barely_moves_is_a_click_and_adds_at_the_centre_once', async () => {
  const p = project();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  dragSticker(app, 'sofa', [20, 400], [22, 401]);
  const items = store.getScene(p.id, 'living').items;
  assert.equal(items.length, 1);
  assert.deepEqual([items[0].x, items[0].y], [2.5, 2]);
  store.remove(p.id);
});

test('the_pointer_is_captured_on_the_sticker_so_touch_and_mouse_work_the_same', async () => {
  const p = project();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  const el = app.$('[data-sticker="sofa"]');
  app.fire(el, 'pointerdown', ev(20, 400));
  assert.equal(el.captured, 1);
  app.fire(el, 'pointerup', ev(20, 400));
  store.remove(p.id);
});

test('a_room_with_no_size_accepts_no_drop', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.equal(app.$('[data-sticker]'), null);
  assert.equal(app.$('#plan-svg'), null, 'no drop target exists');
  const direct = store.updateScene(p.id, 'living', (s) => ({ ...s, items: [{ id: 'sofa-1', type: 'sofa', x: 2, y: 2, rotation: 0, w: 2, d: 0.9, h: 0.8 }] }));
  assert.equal(direct.ok, false, 'and the store refuses too');
  store.remove(p.id);
});

test('pixels_become_metres_whatever_the_size_of_the_svg_on_screen', () => {
  // A drawing 220 by 250 units shown in a 440 by 600 box keeps its shape: it is 2x, centred top to bottom.
  const m = clientToMetres({ x: 100 + 440 * (10 + 40 * 2) / 220, y: 50 + 50 + 2 * (10 + 40 * 1) }, { left: 100, top: 50, width: 440, height: 600 }, '0 0 220 250', 40, 10);
  assert.ok(Math.abs(m.x - 2) < 1e-9 && Math.abs(m.y - 1) < 1e-9, JSON.stringify(m));
});
