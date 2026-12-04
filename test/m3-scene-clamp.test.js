// M3 (C5): positions are clamped so an item stays inside the room. Overlap between items is allowed; there is no collision logic.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C14';
import { clampCentre, validateScene, addItem, emptyScene, footprint } from '../docs/app/scene.js?v=C14';
import { readFileSync } from 'node:fs';

const px = (m) => 10 + 40 * m;
const ev = (x, y) => ({ clientX: x, clientY: y, pointerId: 2 });

test('dragging_far_outside_the_room_stops_at_the_walls', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-sticker="sofa"]'); // 2.0 x 0.9
  const g = app.$('[data-item]');
  app.fire(g, 'pointerdown', ev(px(2.5), px(2)));
  app.fire(g, 'pointermove', ev(px(2.5) + 400, px(2) + 400));
  assert.equal(g.attrs.transform, `translate(${px(4)} ${px(3.5)}) rotate(0)`, 'the live picture is clamped too');
  app.fire(g, 'pointerup', ev(px(2.5) + 400, px(2) + 400));
  let it = store.getScene(p.id, 'living').items[0];
  assert.deepEqual([it.x, it.y], [4, 3.5]);
  const g2 = app.$('[data-item]');
  app.fire(g2, 'pointerdown', ev(px(4), px(3.5)));
  app.fire(g2, 'pointermove', ev(-500, -500));
  app.fire(g2, 'pointerup', ev(-500, -500));
  it = store.getScene(p.id, 'living').items[0];
  assert.deepEqual([it.x, it.y], [1, 0.5]);
  store.remove(p.id);
});

test('every_clamped_position_validates_for_every_sticker_rotation_and_a_tricky_room', () => {
  const sizes = [{ w: 5, l: 4, h: 2.6 }, { w: 3.37, l: 2.93, h: 2.5 }, { w: 1.5, l: 20, h: 3 }, { w: 7.5, l: 5.5, h: 3 }];
  const tries = [[-3, -3], [0, 0], [99, 99], [1.234, 5.678], [0.05, 3.95]];
  const catalogue = JSON.parse(readFileSync(new URL('../docs/config/stickers.json', import.meta.url), 'utf8'));
  for (const size of sizes) for (const st of catalogue) for (const rotation of [0, 90, 180, 270]) for (const [x, y] of tries) {
    const room = st.rooms[0];
    const item = { id: 'i', type: st.id, x: 1, y: 1, rotation, w: st.w, d: st.d, h: st.h };
    const at = clampCentre(item, size, x, y);
    const { fw, fd } = footprint(item);
    if (fw > size.w || fd > size.l) { assert.equal(at.fits, false); continue; }
    assert.equal(at.fits, true);
    assert.equal(validateScene({ version: 1, room, items: [{ ...item, x: at.x, y: at.y }] }, size).ok, true, `${st.id} ${rotation} in ${size.w}x${size.l} from ${x},${y} -> ${at.x},${at.y}`);
  }
});

test('an_item_bigger_than_the_room_is_not_added', () => {
  assert.equal(addItem(emptyScene('bedroom'), 'double-bed', 1, 1, { w: 1.5, l: 1.9, h: 2.5 }), null);
});

test('overlap_is_allowed_and_there_is_no_collision_code', () => {
  const size = { w: 5, l: 4, h: 2.6 };
  let s = emptyScene('living');
  s = addItem(s, 'sofa', 2.5, 2, size);
  s = addItem(s, 'coffee-table', 2.5, 2, size);
  assert.equal(validateScene(s, size).ok, true);
  const src = readFileSync(new URL('../docs/app/scene.js', import.meta.url), 'utf8').replace(/\/\/.*$/gm, '');
  assert.doesNotMatch(src, /collid|collision|overlap|intersect/i);
});
