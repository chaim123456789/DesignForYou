// Workspace fixes F4: a legible 3D view. Recognisable shapes built in code, doors with a swing arc on the plan, windows with tinted glass, floor patterns
// drawn on a canvas, soft shadows and warm light, and labels only on hover, on selection and for clashes.
// What these tests CANNOT show: how any of it looks. The stand-in draws nothing; the tests look at the objects handed to Three.js and at the drawing
// instructions. Whether a sofa "reads as a sofa" is on the owner's list.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildScene, shapeParts, shapeHeight, shapeTypeOf, SHAPE_HEIGHTS, softShapes } from '../docs/scene-data.js';
import { createState, setProjectName, addFloor, addRoom, addPlaced } from '../docs/intake/state.js';
import { runDesignTeam } from '../docs/intake/build-brain.js';
import { buildOwnRunData } from '../docs/intake/run-data.js';
import { PLACE_TYPES } from '../docs/intake/limits.js';
import { drawPlan, doorSwing } from '../docs/intake/place-plan.js';
import * as geometry from '../docs/intake/place-geometry.js';
import { FLOOR_KINDS, floorKindFor, paintFloor, makeFloorCanvas, FLOOR_REPEAT_METRES } from '../docs/floor-texture.js';
import { readDoc, themeVariables } from '../test-helpers/fake-page.js';
import { withLook } from '../test-helpers/look-page.js';
import { installFakePage, createFakePage } from '../test-helpers/fake-page.js';

const dark = themeVariables('dark');
const light = themeVariables('light');
const hex = (value) => Number.parseInt(value.slice(1), 16);
const EPS = 1e-6;

const box = (furnitureType, { width, depth, turn = 0 } = {}) => {
  const [w, d] = [width, depth];
  return { key: `item:${furnitureType}`, itemId: 'item-1', status: 'Unsure', colour: 'unsure', clash: false, type: 'furniture', furnitureType, turn, x: 2, y: 0, z: 3, width: w, height: shapeHeight(furnitureType) || 1, depth: d };
};
const sizes = {
  sofa: [2, 0.9], armchair: [0.9, 0.85], bed: [1.6, 2], table: [1.4, 0.8], 'dining table': [1.8, 1], 'coffee table': [1, 0.55], wardrobe: [1.2, 0.6],
  desk: [1.2, 0.6], bath: [1.7, 0.75], 'kitchen unit': [2.4, 0.6], toilet: [0.4, 0.7], basin: [0.55, 0.45],
};
const partsOf = (type, turn = 0) => {
  const [width, depth] = sizes[type];
  const swapped = turn === 90 || turn === 270;
  return shapeParts(box(type, { width: swapped ? depth : width, depth: swapped ? width : depth, turn }));
};
const roles = (parts) => parts.map((p) => p.role);
const count = (parts, role) => parts.filter((p) => p.role === role).length;
const top = (p) => p.y + p.height;

// ---- Shapes ---------------------------------------------------------------------------------------------------------------------

test('F4: every piece the place screen offers has a shape, and every part stays inside its footprint, whichever way it is turned', () => {
  const layoutTypes = Object.entries(PLACE_TYPES).filter(([, v]) => v.kind === 'layout').map(([k]) => k);
  for (const type of layoutTypes) {
    assert.ok(Object.hasOwn(SHAPE_HEIGHTS, type), `${type} has a height table`);
    for (const turn of [0, 90, 180, 270]) {
      const swapped = turn === 90 || turn === 270;
      const [w, d] = sizes[type];
      const b = box(type, { width: swapped ? d : w, depth: swapped ? w : d, turn });
      const parts = shapeParts(b);
      assert.ok(parts.length >= 2, `${type} is drawn as several parts`);
      for (const p of parts) {
        assert.ok(p.x >= b.x - EPS && p.x + p.width <= b.x + b.width + EPS && p.z >= b.z - EPS && p.z + p.depth <= b.z + b.depth + EPS, `${type} ${p.role} (turn ${turn}) is inside the footprint`);
        assert.ok(p.height > 0 && p.width > 0 && p.depth > 0);
      }
    }
  }
  assert.deepEqual(layoutTypes.sort(), ['armchair', 'bath', 'bed', 'basin', 'coffee table', 'desk', 'dining table', 'kitchen unit', 'sofa', 'table', 'toilet', 'wardrobe'].sort());
});

test('F4: a sofa has a back and two arms; an armchair has the same parts, squarer', () => {
  const sofa = partsOf('sofa');
  assert.deepEqual(roles(sofa).sort(), ['arm', 'arm', 'back', 'seat']);
  const chair = partsOf('armchair');
  assert.deepEqual(roles(chair).sort(), ['arm', 'arm', 'back', 'seat']);
  const heights = (parts) => Object.fromEntries(parts.map((p) => [p.role, p.height]));
  assert.ok(heights(chair).back > heights(chair).arm && heights(chair).arm > heights(chair).seat);
  const armWidth = (parts) => parts.find((p) => p.role === 'arm').width / (parts.find((p) => p.role === 'back').width);
  assert.ok(armWidth(chair) > armWidth(sofa), 'the armchair\'s arms are wider for its size');
});

test('F4: a bed has a headboard taller than the mattress and pillows on the mattress at the head; a single bed has one pillow', () => {
  const parts = partsOf('bed');
  const mattress = parts.find((p) => p.role === 'mattress');
  const head = parts.find((p) => p.role === 'headboard');
  assert.ok(head.height > mattress.height);
  assert.equal(count(parts, 'pillow'), 2);
  for (const pillow of parts.filter((p) => p.role === 'pillow')) {
    assert.ok(Math.abs(pillow.y - top(mattress)) < EPS, 'a pillow lies on the mattress');
    assert.ok(pillow.z < mattress.z + mattress.depth / 2, 'at the head end');
  }
  const single = shapeParts(box('bed', { width: 0.9, depth: 2 }));
  assert.equal(count(single, 'pillow'), 1);
});

test('F4: a dining table has a top on four legs, with chairs on its long sides that tuck under it; a coffee table is low with a shelf', () => {
  const dining = partsOf('dining table');
  assert.equal(count(dining, 'top'), 1);
  assert.equal(count(dining, 'leg'), 4);
  const seats = dining.filter((p) => p.role === 'seat');
  const backs = dining.filter((p) => p.role === 'chairback');
  assert.ok(seats.length >= 4 && seats.length === backs.length, `${seats.length} chairs`);
  const tabletop = dining.find((p) => p.role === 'top');
  for (const seat of seats) assert.ok(top(seat) < tabletop.y, 'a seat is below the table top, so the chair tucks in');
  for (const back of backs) assert.ok(back.height > seats[0].height, 'a chair back is taller than a seat');
  assert.equal(new Set(backs.map((b) => Math.round(b.z * 100))).size, 2, 'chairs on two sides');
  const coffee = partsOf('coffee table');
  assert.equal(count(coffee, 'top'), 1);
  assert.equal(count(coffee, 'shelf'), 1);
  assert.ok(top(coffee.find((p) => p.role === 'top')) < 0.5, 'a coffee table is low');
  assert.ok(top(dining.find((p) => p.role === 'top')) > 0.7, 'a dining table is table height');
});

test('F4: a wardrobe is tall with a door line and handles; kitchen units have a base, a worktop and a door line every 60 cm; a bath is hollow with a tap', () => {
  const wardrobe = partsOf('wardrobe');
  assert.equal(count(wardrobe, 'body'), 1);
  assert.equal(count(wardrobe, 'doorline'), 1);
  assert.equal(count(wardrobe, 'handle'), 2);
  assert.ok(top(wardrobe.find((p) => p.role === 'body')) >= 2);
  const kitchen = partsOf('kitchen unit');
  assert.equal(count(kitchen, 'base'), 1);
  assert.equal(count(kitchen, 'worktop'), 1);
  assert.equal(count(kitchen, 'doorline'), 3, 'a 2.4 m run has door lines at 60, 120 and 180 cm');
  const base = kitchen.find((p) => p.role === 'base');
  assert.ok(Math.abs(kitchen.find((p) => p.role === 'worktop').y - top(base)) < EPS, 'the worktop sits on the base');
  const bath = partsOf('bath');
  assert.equal(count(bath, 'outer'), 4);
  assert.equal(count(bath, 'inner'), 1);
  assert.equal(count(bath, 'tap'), 1);
});

test('F4: a toilet has a cistern behind a bowl; a basin has a pedestal under a bowl with a tap', () => {
  const toilet = partsOf('toilet');
  assert.deepEqual(roles(toilet).sort(), ['bowl', 'cistern']);
  const cistern = toilet.find((p) => p.role === 'cistern');
  const bowl = toilet.find((p) => p.role === 'bowl');
  assert.ok(cistern.height > bowl.height, 'the cistern is taller than the bowl');
  assert.ok(cistern.z < bowl.z + bowl.depth / 2, 'the cistern is at the wall end');
  const basin = partsOf('basin');
  assert.deepEqual(roles(basin).sort(), ['bowl', 'pedestal', 'tap']);
  assert.ok(Math.abs(basin.find((p) => p.role === 'bowl').y - top(basin.find((p) => p.role === 'pedestal'))) < EPS, 'the bowl sits on the pedestal');
});

test('F4: the sample\'s "Coffee table" (type table) is drawn as a coffee table; a plain table stays a round table', () => {
  assert.equal(shapeTypeOf({ type: 'table', name: 'Coffee table' }), 'coffee table');
  assert.equal(shapeTypeOf({ type: 'table', name: 'Table' }), 'table');
  assert.equal(shapeTypeOf({ type: 'sofa', name: 'Coffee sofa' }), 'sofa');
  const sample = JSON.parse(readDoc('sample-run.json'));
  const boxes = buildScene(sample, sample.versions.length).filter((b) => b.type === 'furniture');
  assert.ok(boxes.some((b) => b.furnitureType === 'coffee table' && b.height < 0.5));
  const run = (() => {
    const s = createState();
    setProjectName(s, 'Rooms');
    const room = addRoom(s, addFloor(s, 'Ground').id, 'Den', 6, 5).id;
    for (const [i, type] of ['armchair', 'dining table', 'coffee table', 'toilet', 'basin'].entries()) addPlaced(s, { type, room, status: 'Unsure', x: 20 + i * 100, y: 20 + i * 60, width: Math.round(sizes[type][0] * 100), depth: Math.round(sizes[type][1] * 100) });
    const result = runDesignTeam(s);
    assert.equal(result.ok, true, 'the design team runs with the new types');
    return buildOwnRunData(result.project, s);
  })();
  const types = buildScene(run, run.snapshots.length - 1).filter((b) => b.type === 'furniture').map((b) => b.furnitureType).sort();
  assert.deepEqual(types, ['armchair', 'basin', 'coffee table', 'dining table', 'toilet']);
  assert.deepEqual(softShapes({ type: 'furniture', furnitureType: 'coffee table' }, [{ role: 'top', width: 1, depth: 0.55 }])[0].form, 'rounded');
});

test('F4: the place screen offers the new types, each with a start name and size', () => {
  for (const [type, name, w, d] of [['armchair', 'Armchair', 90, 85], ['dining table', 'Dining table', 180, 100], ['coffee table', 'Coffee table', 100, 55], ['toilet', 'Toilet', 40, 70], ['basin', 'Basin', 55, 45]]) {
    assert.deepEqual([PLACE_TYPES[type].kind, PLACE_TYPES[type].name, PLACE_TYPES[type].width, PLACE_TYPES[type].depth], ['layout', name, w, d]);
  }
});

// ---- Doors and windows ----------------------------------------------------------------------------------------------------------

test('F4: a door has a frame (two sides and a top) and a leaf; a window has a frame and a pane of glass that is see-through', () => {
  const door = shapeParts({ key: 'item:d', itemId: 'item-2', status: 'Unsure', clash: false, type: 'door', furnitureType: 'door', wall: 'front', x: 4, y: 0, z: 6, width: 0.9, height: 2, depth: 0.1 });
  assert.deepEqual(roles(door), ['frame', 'frame', 'frame', 'leaf']);
  const window = shapeParts({ key: 'item:w', itemId: 'item-3', status: 'Unsure', clash: false, type: 'window', furnitureType: 'window', wall: 'back', x: 4, y: 0.9, z: 6, width: 1.2, height: 1.2, depth: 0.1 });
  assert.equal(count(window, 'frame'), 4);
  assert.equal(count(window, 'glass'), 1);
  assert.equal(window.find((p) => p.role === 'glass').seeThrough, true);
  assert.ok(window.filter((p) => p.role !== 'glass').every((p) => !p.seeThrough));
});

test('F4: in the 3D view window glass is tinted with the theme\'s glass colour, see-through and casts no shadow; the frame is solid', async () => {
  const run = (() => {
    const s = createState();
    setProjectName(s, 'Glass');
    const room = addRoom(s, addFloor(s, 'Ground').id, 'Den', 5, 4).id;
    addPlaced(s, { type: 'window', name: 'Window', room, status: 'Unsure', x: 100, y: 0, width: 120, depth: 10 });
    addPlaced(s, { type: 'door', name: 'Door', room, status: 'Unsure', x: 300, y: 0, width: 90, depth: 10 });
    const result = runDesignTeam(s);
    assert.equal(result.ok, true);
    return buildOwnRunData(result.project, s);
  })();
  await withLook({}, async (page) => {
    assert.equal(await globalThis.designForYouViewer.showRunData(run, { kind: 'own' }), true);
    const group = page.scene.children.find((c) => c.type === 'Group');
    const meshes = group.children.filter((o) => o.isMesh && o.userData.part !== undefined);
    const glass = meshes.find((m) => m.userData.part === 'glass');
    assert.ok(glass, 'a glass pane is drawn');
    assert.equal(glass.material.color.getHex(), hex(dark['--three-glass']));
    assert.equal(glass.material.transparent, true);
    assert.ok(glass.material.opacity > 0 && glass.material.opacity < 0.6);
    assert.equal(glass.castShadow, false);
    const frame = meshes.find((m) => m.userData.type === 'window' && m.userData.part === 'frame');
    assert.equal(frame.material.transparent, false);
    assert.equal(frame.castShadow, true);
    assert.deepEqual(page.problemLines(), []);
  });
});

test('F4: on the plan a door shows its swing: an open leaf and a quarter-circle arc into the room, from the hinge, for every wall', () => {
  const room = { width: 400, depth: 300 };
  const cases = [
    { name: 'top wall', object: { x: 100, y: 0, width: 90, depth: 10 }, hinge: [100, 5], open: [100, 95], sweep: 1 },
    { name: 'bottom wall', object: { x: 100, y: 290, width: 90, depth: 10 }, hinge: [100, 295], open: [100, 205], sweep: 0 },
    { name: 'left wall', object: { x: 0, y: 100, width: 10, depth: 90 }, hinge: [5, 100], open: [95, 100], sweep: 0 },
    { name: 'right wall', object: { x: 390, y: 100, width: 10, depth: 90 }, hinge: [395, 100], open: [305, 100], sweep: 1 },
  ];
  for (const c of cases) {
    const swing = doorSwing({ kind: 'door', ...c.object }, room);
    assert.deepEqual([swing.hinge.x, swing.hinge.y], c.hinge, c.name);
    assert.deepEqual([swing.open.x, swing.open.y], c.open, c.name);
    assert.equal(swing.sweep, c.sweep, c.name);
    assert.equal(swing.radius, 90);
    // The arc runs from the closed end to the open end, and both are one leaf-length from the hinge.
    const far = (p) => Math.hypot(p.x - swing.hinge.x, p.y - swing.hinge.y);
    assert.ok(Math.abs(far(swing.closed) - 90) < EPS && Math.abs(far(swing.open) - 90) < EPS, c.name);
    assert.match(swing.path, /^M [\d.]+ [\d.]+ A 90 90 0 0 [01] [\d.]+ [\d.]+$/);
    // It opens into the room, never out through the wall.
    assert.ok(swing.open.x >= 0 && swing.open.x <= room.width && swing.open.y >= 0 && swing.open.y <= room.depth, `${c.name}: inside the room`);
  }
  assert.equal(doorSwing({ kind: 'window', x: 0, y: 0, width: 120, depth: 10 }, room), null);
  assert.equal(doorSwing({ kind: 'layout', x: 0, y: 0, width: 120, depth: 10 }, room), null);
});

test('F4: the plan draws the swing for a door and for nothing else, as decoration the screen reader skips', async () => {
  const page = createFakePage();
  const restore = installFakePage(page);
  try {
    const room = { name: 'Den', width: 4, depth: 3 };
    const objects = [
      { id: 'a', kind: 'door', name: 'Door', status: 'Unsure', x: 100, y: 0, width: 90, depth: 10 },
      { id: 'b', kind: 'window', name: 'Window', status: 'Unsure', x: 250, y: 0, width: 120, depth: 10 },
      { id: 'c', kind: 'layout', name: 'Sofa', status: 'Locked', x: 50, y: 100, width: 200, depth: 90 },
    ];
    const svg = drawPlan(geometry, { room, objects, selectedId: 'a' });
    const all = [];
    const walkNode = (n) => { all.push(n); n.children.forEach(walkNode); };
    walkNode(svg);
    const swings = all.filter((n) => n.attributes.class === 'plan-swing');
    const leaves = all.filter((n) => n.attributes.class === 'plan-leaf');
    assert.equal(swings.length, 1);
    assert.equal(leaves.length, 1);
    assert.equal(swings[0].attributes['aria-hidden'], 'true');
    assert.match(swings[0].attributes.d, /^M \d+ \d+ A 90 90 0 0 1 \d+ \d+$/);
    assert.match(readDoc('styles.css'), /\.plan-swing \{ fill: none; stroke: var\(--plan-ink\); \}/);
  } finally { restore(); }
});

// ---- Floors ----------------------------------------------------------------------------------------------------------------------

const colours = { wood: '#7a5638', woodDark: '#4a321f', tile: '#9aa2aa', grout: '#4d545b' };
function recordPainting(kind, size = 256) {
  const calls = [];
  const ctx = new Proxy({}, {
    get: (t, name) => (name in t ? t[name] : (...args) => { calls.push([name, ...args]); }),
    set: (t, name, value) => { t[name] = value; calls.push(['set', name, value]); return true; },
  });
  paintFloor(ctx, size, kind, colours);
  return calls;
}

test('F4: the floor patterns are drawn in code: boards with grain and staggered seams, tiles with grout, the same every time, with only the colours given', () => {
  assert.deepEqual(FLOOR_KINDS, ['wood', 'tile']);
  const wood = recordPainting('wood');
  const tile = recordPainting('tile');
  assert.deepEqual(recordPainting('wood'), wood, 'the same pattern each time');
  assert.notDeepEqual(wood, tile);
  const used = (calls) => new Set(calls.filter((c) => c[0] === 'set' && (c[1] === 'fillStyle' || c[1] === 'strokeStyle')).map((c) => c[2]));
  assert.deepEqual([...used(wood)].sort(), [colours.wood, colours.woodDark].sort(), 'boards use the two wood colours from the theme');
  assert.deepEqual([...used(tile)].sort(), [colours.grout, colours.tile].sort(), 'tiles use the tile and grout colours from the theme');
  assert.ok(wood.filter((c) => c[0] === 'quadraticCurveTo').length >= 30, 'wavy grain lines');
  assert.ok(wood.filter((c) => c[0] === 'lineTo').length >= 24, 'seams between boards');
  assert.ok(tile.filter((c) => c[0] === 'lineTo').length >= 10, 'grout lines');
  for (const calls of [wood, tile]) for (const c of calls) if (c[0] === 'fillRect') assert.ok(c.slice(1).every((n) => n >= 0 && n <= 256), 'all drawing is inside the picture');
});

test('F4: wet and hard-wearing rooms get tiles and the others get boards', () => {
  for (const name of ['Kitchen', 'Bathroom', 'Hall', 'Utility room', 'Toilet', 'WC', 'Cloakroom']) assert.equal(floorKindFor(name), 'tile', name);
  for (const name of ['Living Room', 'Bedroom', 'Study', 'Dining room']) assert.equal(floorKindFor(name), 'wood', name);
  assert.equal(floorKindFor(undefined), 'wood');
});

test('F4: makeFloorCanvas gives null, not an error, when the page cannot draw (no canvas, no drawing surface, an unknown kind)', () => {
  assert.equal(makeFloorCanvas(undefined, 'wood', colours), null);
  assert.equal(makeFloorCanvas({ createElement: () => ({}) }, 'wood', colours), null);
  assert.equal(makeFloorCanvas({ createElement: () => ({ getContext: () => null }) }, 'wood', colours), null);
  assert.equal(makeFloorCanvas({ createElement: () => { throw new Error('no'); } }, 'wood', colours), null);
  assert.equal(makeFloorCanvas({ createElement: () => ({ getContext: () => ({}) }) }, 'marble', colours), null);
});

test('F4: in the 3D view each floor has its pattern on the top of its slab: tiles in the Kitchen and Bathroom, boards elsewhere, repeating at a fixed size', async () => {
  await withLook({}, async (page) => {
    page.el('choose-sample').click();
    const group = page.scene.children.find((c) => c.type === 'Group');
    const slabs = group.children.filter((o) => o.userData && o.userData.type === 'floor-slab');
    assert.equal(slabs.length, 4);
    const kinds = new Map(page.canvases.map((c) => [c.ctx.calls.some((call) => call[0] === 'quadraticCurveTo') ? 'wood' : 'tile', c]));
    assert.deepEqual([...kinds.keys()].sort(), ['tile', 'wood'], 'one picture of each kind was drawn, and shared');
    const byRoom = Object.fromEntries(slabs.map((s) => [s.userData.roomId, s]));
    const sample = JSON.parse(readDoc('sample-run.json'));
    for (const room of sample.floors.flatMap((f) => f.rooms)) {
      const slab = byRoom[room.id];
      assert.ok(Array.isArray(slab.material) && slab.material.length === 6, `${room.name}: the slab has a material for each face`);
      const map = slab.material[2].map;
      assert.ok(map && map.isCanvasTexture, `${room.name}: the top has a picture`);
      assert.equal(map.image, kinds.get(floorKindFor(room.name)).ctx ? kinds.get(floorKindFor(room.name)) : null, `${room.name}: the right kind of floor`);
      assert.equal(map.wrapS, 1000, 'the picture repeats');
      assert.equal(slab.receiveShadow, true);
      // The picture's size on the floor is fixed, so a bigger room shows more repeats.
      const uv = slab.geometry.attributes.uv;
      assert.ok(Math.abs(Math.max(...[8, 9, 10, 11].map((i) => uv.getX(i))) - room.width / FLOOR_REPEAT_METRES) < 1e-5);
      assert.ok(Math.abs(Math.max(...[8, 9, 10, 11].map((i) => uv.getY(i))) - room.depth / FLOOR_REPEAT_METRES) < 1e-5);
      assert.ok([1, 3, 4, 5].every((i) => slab.material[i] === slab.material[0]), 'the sides are plain');
    }
    assert.deepEqual(page.problemLines(), []);
  });
});

test('F4: if the page cannot draw a floor picture, the floors are plain and nothing breaks', async () => {
  await withLook({ configure: (page) => { page.noCanvas = true; } }, async (page) => {
    page.el('choose-sample').click();
    const group = page.scene.children.find((c) => c.type === 'Group');
    const slabs = group.children.filter((o) => o.userData && o.userData.type === 'floor-slab');
    assert.equal(slabs.length, 4);
    for (const slab of slabs) assert.equal(Array.isArray(slab.material), false, 'one plain material');
    assert.deepEqual(page.problemLines(), []);
  });
});

test('F4: the floor colours are in the theme for both modes, and the picture is drawn again with the new colours when the theme changes', async () => {
  for (const name of ['--three-floor-wood', '--three-floor-wood-dark', '--three-floor-tile', '--three-floor-grout', '--three-warm', '--three-glass']) {
    assert.match(dark[name], /^#[0-9a-f]{6}$/i, `dark ${name}`);
    assert.match(light[name], /^#[0-9a-f]{6}$/i, `light ${name}`);
    assert.notEqual(dark[name], light[name], `${name} differs between the themes`);
  }
  await withLook({}, async (page) => {
    page.el('choose-sample').click();
    const before = page.canvases.length;
    page.el('theme-toggle').click();
    assert.equal(page.canvases.length, before + 2, 'two new pictures, one of each kind, for the light theme');
    const colour = (c) => c.ctx.calls.find((call) => call[0] === 'fillRect');
    assert.ok(colour(page.canvases[before]) && colour(page.canvases[before + 1]));
    assert.deepEqual(page.problemLines(), []);
  });
});

test('F4: no file is read for a floor: the picture code has no image, fetch, address or colour of its own', () => {
  const code = readFileSync(new URL('../docs/floor-texture.js', import.meta.url), 'utf8').replace(/\/\/.*$/gm, '');
  assert.doesNotMatch(code, /new Image|fetch\(|https?:|\.png|\.jpg|\.jpeg|\.webp|url\(|import\s/);
  assert.doesNotMatch(code, /#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/, 'no colour is written in it');
});

// ---- Light and shadows -----------------------------------------------------------------------------------------------------------

test('F4: the light is warm and the shadows are soft: a warm light from the theme casts blurred shadows, and the renderer draws the filtered (soft) kind', async () => {
  await withLook({}, async (page) => {
    page.el('choose-sample').click();
    const sun = page.scene.children.find((c) => c.type === 'DirectionalLight');
    assert.equal(sun.color.getHex(), hex(dark['--three-warm']));
    assert.equal(sun.castShadow, true);
    assert.ok(sun.shadow.radius >= 2, 'a blurred edge');
    assert.ok(sun.shadow.mapSize.x >= 1024);
    assert.ok(sun.intensity < 1.2, 'gentle');
    const THREE = await import('three');
    assert.equal(page.renderer.shadowMap.enabled, true);
    assert.equal(page.renderer.shadowMap.type, THREE.PCFShadowMap, 'the filtered kind, which is the soft one in the Three.js copy used here');
    assert.notEqual(THREE.PCFShadowMap, THREE.BasicShadowMap);
    // The shadow light looks at the whole home.
    const cam = sun.shadow.camera;
    assert.ok(cam.right > 4 && cam.left < -4 && cam.far > cam.near);
    const group = page.scene.children.find((c) => c.type === 'Group');
    const furniture = group.children.filter((o) => o.isMesh && o.userData.type === 'furniture');
    assert.ok(furniture.length > 5);
    assert.ok(furniture.every((m) => m.castShadow && m.receiveShadow), 'furniture casts and receives shadows');
    page.el('theme-toggle').click();
    assert.equal(sun.color.getHex(), hex(light['--three-warm']), 'the light follows the theme');
    assert.deepEqual(page.problemLines(), []);
  });
});

test('F4: both theme skies are warm (red at least as strong as blue)', () => {
  for (const [name, theme] of [['dark', dark], ['light', light]]) {
    for (const key of ['--three-sky', '--three-warm']) {
      const v = hex(theme[key]);
      assert.ok(((v >> 16) & 255) >= (v & 255), `${name} ${key} is warm`);
    }
  }
});
