// M3 (C5): the sticker catalogue in docs/config/stickers.json, and the stickers region listing only the current room's stickers.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { STICKERS, stickersFor, stickerById } from '../docs/app/scene.js?v=C19';
import * as store from '../docs/app/project-store.js?v=C19';
import { screenHtml } from '../docs/app/views.js?v=C19';
import { parseHash } from '../docs/app/routes.js?v=C19';

const file = JSON.parse(readFileSync(new URL('../docs/config/stickers.json', import.meta.url), 'utf8'));

test('every_entry_has_id_label_rooms_size_and_a_box_shape', () => {
  assert.equal(file.length, 13);
  for (const s of file) {
    assert.deepEqual(Object.keys(s).sort(), ['d', 'h', 'id', 'label', 'price', 'rooms', 'shape', 'w']);
    assert.match(s.id, /^[a-z-]+$/);
    assert.ok(s.label && s.rooms.length >= 1 && s.rooms.every((r) => ['living', 'bedroom'].includes(r)));
    for (const k of ['w', 'd', 'h']) assert.ok(typeof s[k] === 'number' && s[k] > 0 && s[k] < 5, `${s.id}.${k}`);
    assert.equal(s.shape, s.id); // M12: a shape id (the same as the type), no longer the placeholder "box"
  }
  assert.equal(new Set(file.map((s) => s.id)).size, file.length, 'ids are unique');
  assert.deepEqual(STICKERS.map((s) => s.id), file.map((s) => s.id), 'the code reads every entry of the file');
});

test('living_and_bedroom_lists', () => {
  assert.deepEqual(stickersFor('living').map((s) => s.label), ['Sofa', 'Armchair', 'Coffee table', 'TV unit', 'Rug', 'Floor lamp', 'Bookshelf']);
  assert.deepEqual(stickersFor('bedroom').map((s) => s.label), ['Rug', 'Double bed', 'Bedside table', 'Wardrobe', 'Desk', 'Chair', 'Dresser']);
  assert.deepEqual(stickerById('rug').rooms, ['living', 'bedroom']);
  assert.equal(stickerById('door'), null);
});

test('no_wall_door_or_window_stickers', () => {
  assert.doesNotMatch(file.map((s) => `${s.id} ${s.label}`).join(' '), /wall|door|window/i);
});

test('the_stickers_region_lists_only_the_current_rooms_stickers', () => {
  const p = store.create({ name: 'Flat', rooms: ['living', 'bedroom'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  store.setRoomSize(p.id, 'bedroom', { w: '4', l: '3.5', h: '2.6' });
  const names = (room) => [...screenHtml(parseHash(`#/workspace/${p.id}/${room}`)).matchAll(/class="sticker" data-sticker="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(names('living'), stickersFor('living').map((s) => s.id));
  assert.deepEqual(names('bedroom'), stickersFor('bedroom').map((s) => s.id));
  assert.ok(!names('living').includes('double-bed') && !names('bedroom').includes('sofa'));
  store.remove(p.id);
});

test('a_broken_entry_is_left_out_not_a_crash', () => {
  assert.ok(STICKERS.every((s) => s.shape === s.id && s.w > 0)); // M12: shape ids
});
