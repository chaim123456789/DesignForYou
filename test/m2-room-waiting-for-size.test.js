// M2 (C4): a room with no saved width and length shows "Waiting for size" in the properties region and in the plan2d area, with no room shape.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as store from '../docs/app/project-store.js?v=C13';
import { screenHtml } from '../docs/app/views.js?v=C13';
import { parseHash } from '../docs/app/routes.js?v=C13';

const region = (html, name) => new RegExp(`<section data-region="${name}"[\\s\\S]*?</section>`).exec(html)[0];

test('a_new_project_waits_for_size_in_both_rooms', () => {
  const p = store.create({ name: 'New', rooms: ['living', 'bedroom'] }).project;
  assert.deepEqual(p.roomSizes, {});
  for (const room of ['living', 'bedroom']) {
    const html = screenHtml(parseHash(`#/workspace/${p.id}/${room}`));
    assert.match(region(html, 'properties'), /<p id="size-status" role="status">Waiting for size<\/p>/);
    assert.match(region(html, 'plan2d'), /Waiting for size/);
    assert.doesNotMatch(region(html, 'plan2d'), /<svg|<rect/);
  }
  store.remove(p.id);
});

test('typing_without_saving_still_waits', () => {
  const p = store.create({ name: 'New', rooms: ['living'] }).project;
  assert.equal(store.setRoomSize(p.id, 'living', { w: '4', l: '', h: '3' }).ok, false);
  const html = screenHtml(parseHash(`#/workspace/${p.id}/living`));
  assert.match(region(html, 'properties'), /Waiting for size/);
  assert.match(region(html, 'plan2d'), /Waiting for size/);
  store.remove(p.id);
});

test('tampered_saved_data_missing_width_or_length_waits', () => {
  for (const bad of [{ l: 4, h: 3 }, { w: 4, h: 3 }, { w: 0.5, l: 4, h: 3 }, { w: 4, l: 4 }]) {
    const text = JSON.stringify([{ id: 'x1', name: 'T', rooms: ['living'], createdAt: '', scenes: {}, roomSizes: { living: bad } }]);
    const s = store.createStore({ getItem: () => text, setItem() {} });
    assert.equal(s.getRoomSize('x1', 'living'), null, JSON.stringify(bad));
  }
});
