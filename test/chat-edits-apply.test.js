// M15 (C19): applyEdit returns a new scene and a one-line "what changed" text. findFreeSpot finds a spot on the 0.1 m grid, inside the room, with no overlap.
import test from 'node:test';
import assert from 'node:assert/strict';
import { applyEdit, findFreeSpot, parseEdit } from '../docs/app/chat-edits.js?v=C20';
import { sampleScene, sampleSize } from '../docs/app/data.js?v=C20';
import { validateScene, footprint, STICKERS, emptyScene } from '../docs/app/scene.js?v=C20';
import { lookOf, applyLook } from '../docs/app/looks.js?v=C20';

const living = () => sampleScene('apartment', 'living');
const size = () => sampleSize('apartment', 'living');
const types = (scene) => scene.items.map((i) => i.type);
const rect = (i) => { const { fw, fd } = footprint(i); return { x1: i.x - fw / 2, x2: i.x + fw / 2, y1: i.y - fd / 2, y2: i.y + fd / 2 }; };
const touch = (a, b) => a.x1 < b.x2 - 1e-6 && a.x2 > b.x1 + 1e-6 && a.y1 < b.y2 - 1e-6 && a.y2 > b.y1 + 1e-6;
const noOverlap = (scene) => scene.items.every((a, n) => scene.items.every((b, m) => n === m || !touch(rect(a), rect(b))));
const bare = (room = 'living') => ({ version: 1, room, items: [] });

test('cosier_adds_a_rug_and_a_floor_lamp_and_the_warm_look', () => {
  const scene = applyLook(bare(), 'dark');
  const r = applyEdit(scene, { kind: 'cosy' }, size());
  assert.equal(r.changed, true);
  assert.equal(lookOf(r.scene), 'warm');
  assert.deepEqual(types(r.scene).sort(), ['floor-lamp', 'rug']);
  assert.equal(r.text, 'Switched to Warm, added a rug and a floor lamp.');
  assert.deepEqual(r.changes, ['Switched to Warm', 'Added a rug', 'Added a floor lamp']);
  assert.equal(lookOf(scene), 'dark', 'the scene given in is not changed');
  assert.equal(scene.items.length, 0);
  assert.equal(validateScene(r.scene, size()).ok, true);
});

test('cosier_adds_only_what_is_missing', () => {
  const scene = { ...bare(), items: [{ id: 'rug-1', type: 'rug', x: 2.5, y: 2, rotation: 0, w: 2, d: 1.4, h: 0.02 }] };
  const r = applyEdit(scene, { kind: 'cosy' }, size());
  assert.deepEqual(types(r.scene).sort(), ['floor-lamp', 'rug']);
  assert.equal(r.text, 'Switched to Warm, added a floor lamp.');
  const again = applyEdit(r.scene, { kind: 'cosy' }, size());
  assert.equal(again.changed, false);
  assert.equal(again.scene, r.scene);
  assert.match(again.text, /already cosy/i);
});

test('cosier_in_a_bedroom_has_no_floor_lamp_to_add', () => {
  const r = applyEdit(bare('bedroom'), { kind: 'cosy' }, sampleSize('apartment', 'bedroom'));
  assert.deepEqual(types(r.scene), ['rug']);
  assert.equal(r.text, 'Switched to Warm, added a rug.');
});

test('brighter_and_more_luxurious_change_the_look_only', () => {
  const scene = living();
  for (const [look, label] of [['bright', 'Bright'], ['dark', 'Dark Luxury'], ['warm', 'Warm']]) {
    const r = applyEdit(applyLook(scene, look === 'warm' ? 'dark' : 'warm'), { kind: 'look', look }, size());
    assert.equal(r.changed, true, look);
    assert.equal(lookOf(r.scene), look);
    assert.deepEqual(r.scene.items, scene.items, 'no item was added or removed');
    assert.deepEqual(r.changes, [`Switched to ${label}`]);
    assert.equal(r.text, `Switched to ${label}.`);
  }
  const bright = applyEdit(applyLook(scene, 'bright'), { kind: 'look', look: 'bright' }, size());
  assert.equal(bright.changed, false);
  assert.match(bright.text, /already Bright/);
});

test('add_puts_one_item_in_a_free_spot_and_remove_takes_one_away', () => {
  const scene = bare();
  const added = applyEdit(scene, parseEdit('add a bookshelf'), size());
  assert.equal(added.changed, true);
  assert.deepEqual(types(added.scene), ['bookshelf']);
  assert.equal(added.text, 'Added a bookshelf.');
  const armchair = applyEdit(added.scene, parseEdit('add an armchair'), size());
  assert.equal(armchair.text, 'Added an armchair.');
  const removed = applyEdit(armchair.scene, parseEdit('remove the bookshelf'), size());
  assert.equal(removed.changed, true);
  assert.deepEqual(types(removed.scene), ['armchair']);
  assert.equal(removed.text, 'Removed the bookshelf.');
  assert.deepEqual(removed.changes, ['Removed the bookshelf']);
  const none = applyEdit(removed.scene, parseEdit('remove the sofa'), size());
  assert.equal(none.changed, false);
  assert.equal(none.scene, removed.scene);
  assert.match(none.text, /no sofa/);
});

test('remove_takes_only_one_of_two', () => {
  let scene = bare();
  scene = applyEdit(scene, parseEdit('add a rug'), size()).scene;
  scene = applyEdit(scene, parseEdit('add a floor lamp'), size()).scene;
  scene = applyEdit(scene, parseEdit('add a floor lamp'), size()).scene;
  assert.equal(types(scene).filter((t) => t === 'floor-lamp').length, 2);
  assert.equal(types(applyEdit(scene, parseEdit('remove the floor lamp'), size()).scene).filter((t) => t === 'floor-lamp').length, 1);
});

test('an_item_that_does_not_belong_in_the_room_is_refused', () => {
  const r = applyEdit(bare('bedroom'), parseEdit('add a sofa'), sampleSize('apartment', 'bedroom'));
  assert.equal(r.changed, false);
  assert.match(r.text, /does not go in the bedroom/);
});

test('no_space_says_so_and_changes_nothing', () => {
  const tiny = { w: 1, l: 1, h: 2.4 };
  const r = applyEdit(bare(), parseEdit('add a sofa'), tiny);
  assert.equal(r.changed, false);
  assert.equal(r.scene.items.length, 0);
  assert.match(r.text, /no free space for a sofa/);
  const full = { w: 2.1, l: 1, h: 2.4 };
  const one = applyEdit(bare(), parseEdit('add a sofa'), full);
  assert.equal(one.changed, true);
  const two = applyEdit(one.scene, parseEdit('add a sofa'), full);
  assert.equal(two.changed, false);
  assert.equal(two.scene, one.scene);
  assert.match(two.text, /no free space/);
  assert.equal(findFreeSpot(one.scene, full, STICKERS.find((s) => s.id === 'sofa')), null);
});

test('cosier_with_no_space_for_the_rug_still_switches_the_look_and_says_so', () => {
  const small = { w: 1.5, l: 1.5, h: 2.4 };
  const r = applyEdit(bare(), { kind: 'cosy' }, small);
  assert.equal(lookOf(r.scene), 'warm');
  assert.equal(r.text, 'Switched to Warm, added a floor lamp, no free space for a rug.');
});

test('items_stay_inside_the_room_on_the_grid_and_never_overlap_or_cross_a_wall', () => {
  for (const [id, room] of [['apartment', 'living'], ['apartment', 'bedroom'], ['villa', 'living'], ['villa', 'bedroom']]) {
    const sz = sampleSize(id, room);
    let scene = { ...sampleScene(id, room), walls: [{ id: 'wall-1', x1: 2, y1: 0, x2: 2, y2: 2 }] };
    for (let n = 0; n < 40; n += 1) {
      const sticker = STICKERS.filter((s) => s.rooms.includes(room))[n % STICKERS.filter((s) => s.rooms.includes(room)).length];
      const spot = findFreeSpot(scene, sz, sticker);
      if (!spot) continue;
      assert.equal(Math.abs(spot.x * 10 - Math.round(spot.x * 10)) < 1e-9 && Math.abs(spot.y * 10 - Math.round(spot.y * 10)) < 1e-9, true, 'on the 0.1 m grid');
      const r = applyEdit(scene, { kind: 'add', item: sticker.id }, sz);
      assert.equal(r.changed, true);
      scene = r.scene;
      const added = scene.items[scene.items.length - 1];
      assert.deepEqual([added.x, added.y], [spot.x, spot.y], 'the item is where findFreeSpot said');
      const a = rect(added);
      assert.ok(a.x1 >= -1e-6 && a.y1 >= -1e-6 && a.x2 <= sz.w + 1e-6 && a.y2 <= sz.l + 1e-6, `${id} ${room}: inside the room`);
      assert.equal(touch(a, { x1: 1.95, x2: 2.05, y1: 0, y2: 2.05 }), false, 'not on the wall');
    }
    assert.equal(validateScene(scene, sz).ok, true, `${id} ${room} stays a valid scene`);
    assert.equal(noOverlap({ items: scene.items.filter((i) => !sampleScene(id, room).items.some((o) => o.id === i.id)).concat([]) }), true, 'new items do not overlap each other');
  }
});

test('find_free_spot_is_pure_and_answers_the_same_every_time', () => {
  const scene = living(); const before = JSON.stringify(scene);
  const lamp = STICKERS.find((s) => s.id === 'floor-lamp');
  const a = findFreeSpot(scene, size(), lamp);
  assert.deepEqual(findFreeSpot(scene, size(), lamp), a);
  assert.equal(JSON.stringify(scene), before);
  assert.equal(findFreeSpot(emptyScene('living'), null, lamp), null);
  assert.equal(findFreeSpot(null, size(), lamp), null);
});

test('undo_that_is_flagged_for_the_page_and_changes_nothing_here', () => {
  const scene = living();
  const r = applyEdit(scene, { kind: 'undo' }, size());
  assert.equal(r.undo, true);
  assert.equal(r.changed, false);
  assert.equal(r.scene, scene);
});
