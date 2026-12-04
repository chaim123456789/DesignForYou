// M8 (C12) Part A: the optional walls field. Axis-aligned, 0.1 m grid, at least 0.5 m long, inside the room. The scene version stays 1.
import test from 'node:test';
import assert from 'node:assert/strict';
import { checkWall, validateWalls, WALL_MIN, WALL_THICKNESS, MESSAGES } from '../docs/app/walls.js?v=C12';
import { validateScene, emptyScene, VERSION } from '../docs/app/scene.js?v=C12';

const size = { w: 5, l: 4, h: 2.6 };
const wall = (o = {}) => ({ id: 'wall-1', x1: 2, y1: 0, x2: 2, y2: 3, ...o });
const sceneWith = (walls) => ({ ...emptyScene('living'), walls });

test('constants_and_version', () => {
  assert.equal(WALL_MIN, 0.5);
  assert.equal(WALL_THICKNESS, 0.1);
  assert.equal(VERSION, 1);
});

test('a_scene_without_walls_is_still_valid_and_so_is_one_with_good_walls', () => {
  assert.equal('walls' in emptyScene('living'), false);
  assert.equal(validateScene(emptyScene('living'), size).ok, true);
  assert.deepEqual(validateScene(sceneWith([wall(), wall({ id: 'wall-2', x1: 0, y1: 1.5, x2: 5, y2: 1.5 })]), size), { ok: true, errors: [] });
  assert.equal(validateScene(sceneWith([]), size).ok, true);
});

test('horizontal_and_vertical_pass_a_slanted_wall_fails', () => {
  assert.equal(checkWall(wall({ x1: 1, y1: 1, x2: 3, y2: 1 }), size).ok, true);
  assert.equal(checkWall(wall({ x1: 1, y1: 1, x2: 1, y2: 3 }), size).ok, true);
  const slanted = checkWall(wall({ x1: 1, y1: 1, x2: 3, y2: 2 }), size);
  assert.deepEqual(slanted, { ok: false, error: MESSAGES.straight });
});

test('points_must_be_on_the_0_1_m_grid', () => {
  assert.equal(checkWall(wall({ x1: 2.05, x2: 2.05 }), size).ok, false);
  assert.equal(checkWall(wall({ y2: 3.25 }), size).ok, false);
  assert.equal(checkWall(wall({ x1: 2.3, x2: 2.3, y2: 3.1 }), size).ok, true);
});

test('at_least_half_a_metre_and_both_ends_inside_the_room', () => {
  assert.equal(checkWall(wall({ y2: 0.4 }), size).error, MESSAGES.short);
  assert.equal(checkWall(wall({ y2: 0.5 }), size).ok, true);
  assert.equal(checkWall(wall({ y2: 0 }), size).error, MESSAGES.short, 'a point is not a wall');
  assert.equal(checkWall(wall({ y2: 4.1 }), size).error, MESSAGES.outside);
  assert.equal(checkWall(wall({ x1: 5.1, x2: 5.1 }), size).error, MESSAGES.outside);
  assert.equal(checkWall(wall({ x1: -0.1, x2: -0.1 }), size).error, MESSAGES.outside);
  assert.equal(checkWall(wall({ x1: 5, x2: 5, y2: 4 }), size).ok, true, 'on the boundary is inside');
});

test('numbers_ids_extra_keys_and_a_missing_size_are_checked', () => {
  assert.equal(checkWall(wall({ x1: '2' }), size).ok, false);
  assert.equal(checkWall(wall({ x1: NaN }), size).ok, false);
  assert.equal(checkWall(null, size).ok, false);
  assert.ok(validateWalls([wall(), wall()], size).some((e) => /used twice/.test(e)));
  assert.ok(validateWalls([wall({ id: '' })], size).some((e) => /id must be text/.test(e)));
  assert.ok(validateWalls([wall({ thickness: 0.2 })], size).some((e) => /does not belong/.test(e)));
  assert.ok(validateWalls('x', size).length);
  assert.equal(validateScene(sceneWith([wall()]), null).ok, false, 'no room size yet, so no walls');
  assert.equal(validateScene({ ...emptyScene('living'), walls: 'x' }, size).ok, false);
});

test('a_bad_wall_makes_the_whole_scene_invalid_and_the_message_names_it', () => {
  const r = validateScene(sceneWith([wall(), wall({ id: 'wall-2', y2: 9 })]), size);
  assert.equal(r.ok, false);
  assert.match(r.errors.join(' '), /walls\[1\].*inside the room/);
});
