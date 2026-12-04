// M12 (C16) Part B: tables and the other pieces. coffee table and desk = top + four legs; rug = a very thin box; lamp = thin stand + shade;
// bookshelf = frame + shelf boards; wardrobe = body with a door gap line.
import test from 'node:test';
import assert from 'node:assert/strict';
import { parts } from '../docs/app/shapes.js?v=C18';
import { stickerById } from '../docs/app/scene.js?v=C18';

const make = (type, rotation = 0) => { const s = stickerById(type); return { id: `${type}-1`, type, x: 2, y: 2, rotation, w: s.w, d: s.d, h: s.h }; };
const by = (list, name) => list.find((p) => p.name === name);

for (const type of ['coffee-table', 'desk']) {
  test(`${type}_is_a_top_on_four_legs_at_the_corners`, () => {
    const p = parts(make(type));
    assert.equal(p.length, 5);
    const top = by(p, 'top');
    const legs = p.filter((x) => x.name.startsWith('leg'));
    assert.equal(legs.length, 4);
    assert.ok(top.z > 0 && top.h < 0.2 * make(type).h, 'a thin top, raised');
    for (const leg of legs) { assert.equal(leg.z, 0); assert.ok(Math.abs(leg.z + leg.h - top.z) < 1e-9, 'a leg reaches the top'); assert.ok(leg.w < 0.2 * make(type).w); }
    assert.deepEqual(legs.map((l) => [Math.sign(l.dx), Math.sign(l.dy)]).sort().join('|'), [[-1, -1], [-1, 1], [1, -1], [1, 1]].join('|'), 'one in each corner');
    assert.equal(top.w, make(type).w);
  });
}

test('the_rug_is_one_very_thin_box_of_0_02_m', () => {
  const p = parts(make('rug'));
  assert.equal(p.length, 1);
  assert.equal(p[0].h, 0.02);
  assert.equal(p[0].z, 0);
  assert.deepEqual([p[0].w, p[0].d], [2, 1.4]);
});

test('the_floor_lamp_is_a_thin_stand_under_a_wider_shade', () => {
  const p = parts(make('floor-lamp'));
  assert.deepEqual(p.map((x) => x.name).sort(), ['shade', 'stand']);
  const [stand, shade] = [by(p, 'stand'), by(p, 'shade')];
  assert.ok(stand.w < 0.3 * shade.w && stand.d < 0.3 * shade.d, 'thin');
  assert.ok(Math.abs(stand.z + stand.h - shade.z) < 1e-9, 'the shade sits on the stand');
  assert.equal(shade.round, true, 'the shade is drawn round in 2D');
  assert.equal(shade.z + shade.h, make('floor-lamp').h);
});

test('the_bookshelf_is_a_frame_of_a_back_and_two_sides_with_shelf_boards', () => {
  const p = parts(make('bookshelf'));
  assert.deepEqual(p.map((x) => x.name).sort(), ['back', 'board-bottom', 'board-middle', 'board-top', 'side-left', 'side-right']);
  assert.equal(by(p, 'back').h, make('bookshelf').h);
  for (const b of p.filter((x) => x.name.startsWith('board'))) assert.ok(b.h < 0.05 * make('bookshelf').h + 1e-9, 'a board is thin');
  assert.ok(by(p, 'board-bottom').z < by(p, 'board-middle').z && by(p, 'board-middle').z < by(p, 'board-top').z);
});

test('the_wardrobe_has_a_body_and_two_doors_with_a_gap_between_them', () => {
  const p = parts(make('wardrobe'));
  assert.deepEqual(p.map((x) => x.name).sort(), ['body', 'door-left', 'door-right']);
  const [l, r] = [by(p, 'door-left'), by(p, 'door-right')];
  const gap = (r.dx - r.w / 2) - (l.dx + l.w / 2);
  assert.ok(gap > 0 && gap < 0.05 * make('wardrobe').w, `a narrow gap: ${gap}`);
  assert.ok(l.dy > by(p, 'body').dy, 'the doors are in front of the body');
});

test('the_dresser_has_three_drawer_fronts_with_gaps_and_the_small_cabinets_have_a_body_and_a_top', () => {
  const d = parts(make('dresser'));
  const fronts = d.filter((x) => x.name.startsWith('drawer')).sort((a, b) => a.z - b.z);
  assert.equal(fronts.length, 3);
  assert.ok(fronts[0].z + fronts[0].h < fronts[1].z && fronts[1].z + fronts[1].h < fronts[2].z, 'a gap between drawers');
  for (const type of ['tv-unit', 'bedside-table']) assert.deepEqual(parts(make(type)).map((x) => x.name).sort(), ['body', 'top'], type);
});

test('the_dining_style_chair_has_four_legs_a_seat_and_a_back', () => {
  const p = parts(make('chair'));
  assert.equal(p.filter((x) => x.name.startsWith('leg')).length, 4);
  assert.ok(by(p, 'seat') && by(p, 'back'));
  assert.ok(by(p, 'back').z >= by(p, 'seat').z + by(p, 'seat').h - 1e-9, 'the back stands on the seat');
});
