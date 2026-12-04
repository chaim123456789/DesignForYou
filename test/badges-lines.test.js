// M14 (C18): every badge gives one real line from the scene. Local only, no live AI.
import test from 'node:test';
import assert from 'node:assert/strict';
import { badgeLine, BADGE_TOPIC, reviewScene } from '../docs/app/outcome.js?v=C18';
import { AGENT_BADGES } from '../docs/app/config.js?v=C18';
import { sampleScene, sampleSize } from '../docs/app/data.js?v=C18';
import { addItem } from '../docs/app/scene.js?v=C18';
import { applyLook } from '../docs/app/looks.js?v=C18';
import { addWall } from '../docs/app/walls.js?v=C18';

const project = { id: 'apartment', name: 'Apartment', roomSizes: { living: { w: 5, l: 4, h: 2.6 } } };
const lines = (scene, p = project) => Object.fromEntries(AGENT_BADGES.map((b) => [b.id, badgeLine(b.id, p, 'living', scene)]));

test('all_eight_badges_give_a_non_empty_line_on_every_sample_room', () => {
  assert.equal(AGENT_BADGES.length, 8);
  assert.equal(new Set(Object.values(BADGE_TOPIC)).size, 8, 'each topic is used once');
  for (const [id, room] of [['apartment', 'living'], ['apartment', 'bedroom'], ['villa', 'living'], ['villa', 'bedroom']]) {
    for (const b of AGENT_BADGES) {
      const line = badgeLine(b.id, { id, roomSizes: { [room]: sampleSize(id, room) } }, room, sampleScene(id, room));
      assert.ok(line.length > 0 && !line.includes('\n'), `${id}/${room}/${b.id}`);
      assert.doesNotMatch(line, /not active|AI is|live ai/i);
    }
  }
});

test('the_lines_say_what_is_in_the_scene', () => {
  const base = sampleScene('apartment', 'living');
  const l = lines(base);
  assert.equal(l['construction-lead'], 'No walls built yet.');
  assert.equal(l.structure, 'No doors or windows placed yet.');
  assert.equal(l['interior-lead'], 'Floor finish: Oak.');
  assert.equal(l.lighting, 'Light tint follows the Warm look.');
  assert.match(l.budget, /^Placed \d+ items, total £[\d,]+\.$/);
  assert.match(l['services-lead'], /^\d+ rugs?, \d+ lamps?\.$/);
  assert.equal(l.coordinator, 'Current look: Warm.');
  assert.equal(l.reviewer, 'No problems found.');
});

test('the_lines_change_when_the_scene_changes', () => {
  const base = sampleScene('apartment', 'living');
  const size = project.roomSizes.living;
  let next = addItem(base, 'armchair', 4.5, 1, size) || base;
  next = applyLook(next, 'dark');
  next = addWall(next, { id: 'wall-1', x1: 2, y1: 0, x2: 2, y2: 3 }) || next;
  const before = lines(base); const after = lines(next);
  for (const id of ['construction-lead', 'interior-lead', 'lighting', 'budget', 'coordinator']) assert.notEqual(after[id], before[id], id);
  assert.match(after['construction-lead'], /^1 wall, 3 m in total\.$/);
  assert.equal(after.structure, before.structure, 'doors and windows are not built yet, and the line says so');
});

test('the_decor_line_counts_rugs_and_lamps', () => {
  const size = project.roomSizes.living;
  let s = { version: 1, room: 'living', items: [] };
  assert.equal(badgeLine('services-lead', project, 'living', s), '0 rugs, 0 lamps.');
  s = addItem(s, 'rug', 2.5, 2, size);
  s = addItem(s, 'floor-lamp', 0.5, 0.5, size);
  assert.equal(badgeLine('services-lead', project, 'living', s), '1 rug, 1 lamp.');
});

test('the_reviewer_counts_outside_and_overlapping_items_and_ignores_a_rug_under_furniture', () => {
  const item = (id, type, x, y, w, d) => ({ id, type, x, y, rotation: 0, w, d, h: 0.5 });
  const size = { w: 5, l: 4, h: 2.6 };
  const ok = { version: 1, room: 'living', items: [item('r', 'rug', 2.5, 2, 2, 1.4), item('t', 'coffee-table', 2.5, 2, 1.1, 0.6)] };
  assert.deepEqual(reviewScene(ok, size), { outside: 0, overlaps: 0 });
  assert.equal(badgeLine('reviewer', { roomSizes: { living: size } }, 'living', ok), 'No problems found.');
  const bad = { version: 1, room: 'living', items: [item('a', 'sofa', 2.5, 2, 2, 0.9), item('b', 'armchair', 2.9, 2.1, 0.9, 0.9), item('c', 'bookshelf', 4.9, 2, 0.9, 0.35)] };
  assert.deepEqual(reviewScene(bad, size), { outside: 1, overlaps: 1 });
  assert.equal(badgeLine('reviewer', { roomSizes: { living: size } }, 'living', bad), '1 item outside the room, 1 overlapping pair.');
});

test('the_samples_pass_the_reviewer', () => {
  for (const [id, room] of [['apartment', 'living'], ['apartment', 'bedroom'], ['villa', 'living'], ['villa', 'bedroom']]) {
    assert.equal(badgeLine('reviewer', { id, roomSizes: { [room]: sampleSize(id, room) } }, room, sampleScene(id, room)), 'No problems found.', `${id}/${room}`);
  }
});
