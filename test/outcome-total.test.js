// M14 (C18): the room total is the sum of the demo prices in stickers.json.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { roomTotal, money } from '../docs/app/outcome.js?v=C20';
import { sampleScene } from '../docs/app/data.js?v=C20';
import { STICKERS, addItem, deleteItem, roomCentre } from '../docs/app/scene.js?v=C20';

const price = (id) => JSON.parse(readFileSync(new URL('../docs/config/stickers.json', import.meta.url), 'utf8')).find((s) => s.id === id).price;

test('all_13_stickers_have_a_whole_number_gbp_price', () => {
  const raw = JSON.parse(readFileSync(new URL('../docs/config/stickers.json', import.meta.url), 'utf8'));
  assert.equal(raw.length, 13);
  for (const s of raw) assert.ok(Number.isInteger(s.price) && s.price > 0, s.id);
  for (const s of STICKERS) assert.equal(s.price, price(s.id), s.id);
});

test('an_empty_or_missing_scene_is_0', () => {
  assert.equal(roomTotal({ version: 1, room: 'living', items: [] }), 0);
  assert.equal(roomTotal(null), 0);
  assert.equal(roomTotal(undefined), 0);
});

test('each_sample_room_total_is_the_sum_of_its_item_prices', () => {
  for (const [id, room] of [['apartment', 'living'], ['apartment', 'bedroom'], ['villa', 'living'], ['villa', 'bedroom']]) {
    const scene = sampleScene(id, room);
    const expected = scene.items.reduce((s, i) => s + price(i.type), 0);
    assert.ok(expected > 0, `${id}/${room}`);
    assert.equal(roomTotal(scene), expected, `${id}/${room}`);
  }
});

test('adding_an_item_raises_the_total_and_deleting_it_brings_it_back', () => {
  const empty = { version: 1, room: 'living', items: [] };
  const size = { w: 5, l: 4, h: 2.6 };
  const c = roomCentre(size);
  const scene = addItem(empty, 'sofa', c.x, c.y, size);
  assert.equal(roomTotal(scene), price('sofa'));
  const two = addItem(scene, 'rug', c.x, c.y, size);
  assert.equal(roomTotal(two), price('sofa') + price('rug'));
  assert.equal(roomTotal(deleteItem(two, scene.items[0].id)), price('rug'));
  assert.equal(roomTotal(empty), 0, 'the scene given in is never changed');
});

test('money_has_a_pound_sign_and_thousands_commas', () => {
  assert.equal(money(0), '£0');
  assert.equal(money(650), '£650');
  assert.equal(money(2140), '£2,140');
});
