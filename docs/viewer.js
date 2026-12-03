// The page script. It loads the sample run file, fills the clash list, the
// caption and the details panel, draws the home in 3D, and shows a plain
// message if the file cannot be read or the browser cannot do 3D. All text
// goes in with textContent, so a strange name can never become page code.
// This is the only file that uses Three.js. It draws what buildScene returns
// and nothing else.
//
// Every feature (slider, floor buttons, Reset view, turning, clicking, labels)
// is set up in its own protected step (see attempt below). If one step fails, a
// red message with the error text appears at the top of the page and the other
// steps still run.
const PAGE_VERSION = 'fix-look-2';
// The files this page loads carry the version in their address, so a browser
// cannot mix an old copy of one file with a new copy of another.
const SCENE_DATA_FILE = `./scene-data.js?v=${PAGE_VERSION}`;
const THEME_COLOURS_FILE = `./workspace/theme-colours.js?v=${PAGE_VERSION}`;
const AGENTS_INFO_FILE = `./workspace/agents-info.js?v=${PAGE_VERSION}`;
const FLOOR_TEXTURE_FILE = `./floor-texture.js?v=${PAGE_VERSION}`;

// Filled in by start(). These come from scene-data.js.
let buildScene;
let describeItem;
let separateLabels;
let floorLabels;
let filterByFloor;
let viewBounds;
let fitCamera;
let floorLabelText;
let floorButtonText;
let shapeParts;
let LAYERS;
let layerOf;
let ownersAt;
let softShapes;
// Colours come from the theme (docs/tokens.css) through theme-colours.js. No colour is written in this file.
let readThreeColours;
let readColour;
let AGENT_INFO;
let infoFor;
// Floor patterns drawn in code (docs/floor-texture.js).
let floorKindFor;
let makeFloorCanvas;
let FLOOR_REPEAT_METRES;

// The colours in use now, read from the theme. They are read again when the theme changes (refreshTheme).
let COLOURS = {};
let ownerOf = new Map(); // item id -> the agent that owns it, for the version being shown
let layersOn = {}; // layer id -> shown or not
const CLASH_OUTLINE = 0.1; // metres the red outline sticks out from a clashing box

const SAMPLE_RUN_FILE = 'sample-run.json';

const el = (id) => document.getElementById(id);
let sampleRun = null;
let currentVersion = 0;
let openItemId = null;
let userMovedCamera = false; // true once the visitor turns or zooms; the view then stops refitting itself
let shownFloor = 'all'; // 'all', or a floor's order number
let hoveredItemId = null; // the block under the mouse, if any
let hoveredRoomId = null; // the room whose floor is under the mouse, if no block is
let showAllLabels = false; // the "Show all labels" checkbox

// The colours of the theme, read once at the start and again whenever the theme changes. Agent colours are kept by the agent's name.
function loadColours() {
  COLOURS = { ...readThreeColours(), agents: {} };
  for (const info of AGENT_INFO) COLOURS.agents[info.name] = readColour(`--agent-${info.key}`);
}
const agentKey = (owner) => (infoFor(owner) ? infoFor(owner).key : 'neutral');
const agentLetter = (owner) => (infoFor(owner) ? infoFor(owner).letter : '?');

// ---- Problems and protected steps -----------------------------------------

const FAILED = Symbol('failed');
const shownProblems = [];

// Put one line of text in the red box at the top of the page. The same line is never shown twice.
function showProblem(text) {
  try {
    if (shownProblems.includes(text)) return;
    shownProblems.push(text);
    const box = el('error-message');
    const lines = ['Something went wrong on this page. Please take a screenshot of this red message.', ...shownProblems];
    box.replaceChildren(...lines.map((line) => {
      const p = document.createElement('p');
      p.textContent = line;
      return p;
    }));
    box.hidden = false;
  } catch (secondError) {
    // The red box itself is broken. The browser's own error list is the last place left.
    console.error(text, secondError);
  }
}

function reportProblem(step, error) {
  const detail = error && error.message ? error.message : String(error);
  showProblem(`Step "${step}" failed: ${detail}`);
  console.error(step, error);
}

// Run one step. If it throws (or its promise fails), show the red message and carry on.
// Returns FAILED when the step failed, otherwise whatever the step returned.
function attempt(step, work) {
  try {
    const result = work();
    if (result && typeof result.then === 'function') {
      return result.then((value) => value, (error) => { reportProblem(step, error); return FAILED; });
    }
    return result;
  } catch (error) {
    reportProblem(step, error);
    return FAILED;
  }
}

// An event handler that can never throw out of the browser's event: its failure is shown on the page.
function guarded(step, handler) {
  return (...args) => attempt(step, () => handler(...args));
}

// A small line at the bottom of the page. It tells the owner which copy of the script is running.
function setScriptStatus(text) {
  attempt('Script status line', () => { el('script-status').textContent = `Page script ${PAGE_VERSION}: ${text}`; });
}

if (typeof window !== 'undefined' && window.addEventListener) {
  window.addEventListener('error', (event) => reportProblem('Unexpected error', event.error || event.message));
  window.addEventListener('unhandledrejection', (event) => reportProblem('Unexpected error', event.reason));
}

function showError(message) {
  showProblem(message);
  el('caption').textContent = 'The sample home is not shown.';
  el('clash-summary').textContent = '';
  el('clash-list').replaceChildren();
  el('version-slider').disabled = true;
}

function checkShape(data) {
  const ok = data && Array.isArray(data.floors) && Array.isArray(data.versions) && Array.isArray(data.snapshots)
    && data.snapshots.length === data.versions.length + 1;
  if (!ok) throw new Error('The sample file is not in the expected shape.');
}

function clashReport(version) {
  const snap = sampleRun.snapshots.find((s) => s.version === version);
  return snap.items.find((i) => i.kind === 'clash');
}

function firstDrawnItem(clash, version) {
  const snap = sampleRun.snapshots.find((s) => s.version === version);
  return clash.items.find((id) => snap.items.some((i) => i.id === id && i.room !== undefined));
}

function closePanel() {
  openItemId = null;
  const p = document.createElement('p');
  p.textContent = 'Click a block to see its details.';
  el('details-text').replaceChildren(p);
  refreshLabels();
}

function showDetails(itemId) {
  const d = describeItem(sampleRun, currentVersion, itemId);
  if (!d) { closePanel(); return; }
  openItemId = itemId;
  attempt('Opening the details panel', () => setDetailsShown(true));
  const lines = [`Name: ${d.name}`, `Status: ${d.status}`, `Owner: ${d.owner}`, `Kind: ${d.kind}`];
  if (d.room) lines.push(`Room: ${d.room}`);
  for (const sentence of d.clashes) lines.push(sentence);
  el('details-text').replaceChildren(...lines.map((line) => {
    const p = document.createElement('p');
    p.textContent = line;
    return p;
  }));
  refreshLabels();
}

// How many clashes are only about things on layers that are switched off, so their red outline is not on the drawing right now.
function hiddenClashCount(version, report) {
  const boxes = buildScene(sampleRun, version);
  return report.clashes.filter((clash) => {
    const mine = boxes.filter((b) => b.itemId !== undefined && clash.items.includes(b.itemId));
    return mine.length > 0 && mine.every((b) => layersOn[layerOf(b)] === false);
  }).length;
}

function fillHiddenClashNote(version, report) {
  const note = el('clash-hidden-note');
  const count = report ? hiddenClashCount(version, report) : 0;
  note.textContent = count === 0 ? '' : `${count === 1 ? '1 clash is' : `${count} clashes are`} about things on a layer that is switched off, so ${count === 1 ? 'it is' : 'they are'} not outlined in red in the 3D view. Switch the layer on to see ${count === 1 ? 'it' : 'them'}.`;
  note.hidden = count === 0;
}

function fillClashList(version) {
  const report = clashReport(version);
  const list = el('clash-list');
  attempt('Clash note about hidden layers', () => fillHiddenClashNote(version, report));
  list.replaceChildren();
  if (!report || !report.clashes.length) {
    el('clash-summary').textContent = report ? report.summary : 'No clashes found';
    return;
  }
  el('clash-summary').textContent = report.summary;
  for (const clash of report.clashes) {
    const li = document.createElement('li');
    const text = `${clash.severity}: ${clash.description}`;
    const target = firstDrawnItem(clash, version);
    if (target) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = text;
      button.addEventListener('click', guarded('Clash list button', () => focusItem(target)));
      li.appendChild(button);
    } else {
      li.textContent = text;
    }
    list.appendChild(li);
  }
}

// ---- 3D drawing -----------------------------------------------------------

const view = { THREE: null, renderer: null, scene: null, camera: null, controls: null, group: null, labels: [], boxes: [] };
const CLICK_MOVE_LIMIT = 5; // pixels. A press that moves further than this is a drag, not a click.
const CLOSE_UP_DISTANCE = 9; // metres from the item when the camera turns to it
// Camera limits. The polar angle is measured from straight up (0) to straight sideways (90 degrees = pi / 2).
// Staying between these two means the view can never flip over the top or go under the floor.
const MIN_POLAR_ANGLE = 0.2; // radians, about 11 degrees from straight above
const MAX_POLAR_ANGLE = Math.PI / 2 - 0.05; // just above sideways-on
const MIN_ZOOM_DISTANCE = 3; // metres from the point looked at
const MAX_ZOOM_OUT = 2.5; // times the distance that fits the whole home

function showSceneMessage(text) {
  const p = document.createElement('p');
  p.className = 'scene-message';
  p.textContent = text;
  el('scene-area').replaceChildren(p);
}

function disposeGroup(group) {
  group.traverse((obj) => {
    if (obj.geometry) obj.geometry.dispose();
    // A slab has a list of materials (its top has the floor pattern). The patterns themselves are shared and are kept until the theme changes.
    if (obj.material) for (const material of new Set(Array.isArray(obj.material) ? obj.material : [obj.material])) material.dispose();
  });
  group.clear();
}

// The floor pattern of a room: a repeating picture (boards or tiles) on the top face of its slab. One picture covers FLOOR_REPEAT_METRES, so a
// bigger room shows more repeats and the boards keep one size everywhere. Returns null when no picture could be drawn.
const floorTextures = new Map(); // kind of floor -> texture (or null)
function floorColours() {
  return { wood: COLOURS.floorWood, woodDark: COLOURS.floorWoodDark, tile: COLOURS.floorTile, grout: COLOURS.floorGrout };
}
function floorTexture(THREE, kind) {
  if (floorTextures.has(kind)) return floorTextures.get(kind);
  const canvas = makeFloorCanvas(document, kind, floorColours());
  let texture = null;
  if (canvas) {
    texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.colorSpace = THREE.SRGBColorSpace;
  }
  floorTextures.set(kind, texture);
  return texture;
}
function clearFloorTextures() {
  for (const texture of floorTextures.values()) if (texture) texture.dispose();
  floorTextures.clear();
}
function roomNameOf(roomId) {
  for (const floor of sampleRun.floors) {
    const room = floor.rooms.find((r) => r.id === roomId);
    if (room) return room.name;
  }
  return undefined;
}
function floorMaterial(THREE, geometry, b, roomId) {
  const texture = floorTexture(THREE, floorKindFor(roomNameOf(roomId)));
  if (!texture) return null;
  // The top face of a box is its third face (four corners each): stretch its picture coordinates to the room's size.
  const uv = geometry.attributes.uv;
  for (let i = 8; i < 12; i += 1) uv.setXY(i, uv.getX(i) * (b.width / FLOOR_REPEAT_METRES), uv.getY(i) * (b.depth / FLOOR_REPEAT_METRES));
  uv.needsUpdate = true;
  return new THREE.MeshLambertMaterial({ map: texture });
}

function addBox(THREE, group, b) {
  const centre = [b.x + b.width / 2, b.y + b.height / 2, b.z + b.depth / 2];
  const geometry = new THREE.BoxGeometry(b.width, b.height, b.depth);

  if (b.type === 'floor-slab') {
    // A solid slab. Its top shows a floor pattern drawn in code (boards or tiles) when the page can draw one; the sides are plain.
    const roomId = b.key.slice('slab:'.length);
    const top = attempt('Floor pattern', () => floorMaterial(THREE, geometry, b, roomId));
    const plain = new THREE.MeshLambertMaterial({ color: COLOURS.slab });
    const slab = new THREE.Mesh(geometry, top && top !== FAILED ? [plain, plain, top, plain, plain, plain] : plain);
    slab.position.set(...centre);
    slab.receiveShadow = true;
    slab.userData = { boxKey: b.key, type: b.type, roomId };
    group.add(slab);
    const rim = new THREE.LineSegments(new THREE.EdgesGeometry(geometry), new THREE.LineBasicMaterial({ color: COLOURS.slabEdge }));
    rim.position.set(...centre);
    group.add(rim);
    return;
  }

  if (b.type === 'room') {
    // Walls are thin outlines only: no filled faces, so nothing inside is hidden.
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geometry), new THREE.LineBasicMaterial({ color: COLOURS.room }));
    edges.position.set(...centre);
    edges.userData = { boxKey: b.key, type: b.type };
    group.add(edges);
    return;
  }

  // A piece with a known type is drawn as a few boxes (its parts). If that fails, or there are no
  // parts (the sample's furniture, doors and windows), the plain block below is drawn as before.
  const parts = attempt(`3D shape of ${b.label || 'an object'}`, () => shapeParts(b));
  if (Array.isArray(parts) && parts.length > 0) {
    addShapeParts(THREE, group, b, parts);
    addClashOutline(THREE, group, b, centre);
    return;
  }

  const isWindow = b.type === 'window';
  const mesh = new THREE.Mesh(geometry, new THREE.MeshLambertMaterial({
    color: bodyColour(b),
    transparent: isWindow,
    opacity: isWindow ? 0.6 : 1,
  }));
  mesh.position.set(...centre);
  mesh.castShadow = !isWindow;
  mesh.receiveShadow = true;
  mesh.userData = { boxKey: b.key, type: b.type, itemId: b.itemId };
  group.add(mesh);

  // Doors get a light edge, windows a white edge. A Locked item gets a bright edge in every case (status is not shown by colour any more:
  // colour now says which agent owns the item).
  if (b.type === 'door' || isWindow || b.status === 'Locked') {
    const edgeColour = b.status === 'Locked' ? COLOURS.lockedEdge : isWindow ? COLOURS.windowEdge : COLOURS.doorEdge;
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geometry), new THREE.LineBasicMaterial({ color: edgeColour }));
    edges.position.set(...centre);
    group.add(edges);
  }

  addClashOutline(THREE, group, b, centre);
}

// A slightly larger red box seen from the inside: a thick outline over the status colour.
// Drawn once per object, around its overall box, whether it is a plain block or a shape.
function addClashOutline(THREE, group, b, centre) {
  if (!b.clash) return;
  const g = CLASH_OUTLINE * 2;
  const outline = new THREE.Mesh(
    new THREE.BoxGeometry(b.width + g, b.height + g, b.depth + g),
    new THREE.MeshBasicMaterial({ color: COLOURS.clash, side: THREE.BackSide }),
  );
  outline.position.set(...centre);
  group.add(outline);
}

// The body colour of an item: the colour of the agent that owns it. An item whose owner is not one of the eight (the older four-agent
// run) gets the neutral colour.
function bodyColour(b) {
  const owner = b.itemId === undefined ? undefined : ownerOf.get(b.itemId);
  return (owner && COLOURS.agents[owner]) || COLOURS.neutral;
}

// The geometry of one part: a plain block, a block with rounded upright corners, or a cylinder (a round top). The corners are rounded
// with a flat shape (a rectangle with rounded corners) that is stretched upward, so only Three.js's own classes are used.
function partGeometry(THREE, part, form, radius) {
  if (form === 'cylinder') {
    // A cylinder as wide as the part, squashed to its depth, so a round table is round and an oval one is oval.
    return new THREE.CylinderGeometry(part.width / 2, part.width / 2, part.height, 40);
  }
  if (form === 'rounded' && radius > 0.005) {
    const w = part.width;
    const d = part.depth;
    const r = Math.min(radius, w / 2.01, d / 2.01);
    const shape = new THREE.Shape();
    shape.moveTo(r, 0);
    shape.lineTo(w - r, 0);
    shape.quadraticCurveTo(w, 0, w, r);
    shape.lineTo(w, d - r);
    shape.quadraticCurveTo(w, d, w - r, d);
    shape.lineTo(r, d);
    shape.quadraticCurveTo(0, d, 0, d - r);
    shape.lineTo(0, r);
    shape.quadraticCurveTo(0, 0, r, 0);
    const geometry = new THREE.ExtrudeGeometry(shape, { depth: part.height, bevelEnabled: false, curveSegments: 6 });
    geometry.rotateX(-Math.PI / 2); // the flat shape lay in x and y; now it lies on the floor and goes up
    geometry.center();
    return geometry;
  }
  return new THREE.BoxGeometry(part.width, part.height, part.depth);
}

// One mesh per part, all with the owner's colour and the object's key and item id, so clicking any part opens that object's panel.
// The bath's inner part is a lighter shade of the same colour, and a window's glass is see-through. Doors and windows keep their light and white
// edges, and a Locked object has a bright edge on every part.
function addShapeParts(THREE, group, b, parts) {
  const shapes = softShapes(b, parts);
  for (const { part, form, radius } of shapes) {
    const geometry = partGeometry(THREE, part, form, radius);
    // Window glass has its own tint from the theme; every other part has the colour of the agent that owns the object.
    const colour = new THREE.Color(part.seeThrough ? COLOURS.glass : bodyColour(b));
    if (part.lighter) colour.lerp(new THREE.Color(COLOURS.sky), 0.45);
    const mesh = new THREE.Mesh(geometry, new THREE.MeshLambertMaterial({
      color: colour,
      transparent: Boolean(part.seeThrough),
      opacity: part.seeThrough ? 0.35 : 1,
      depthWrite: !part.seeThrough,
    }));
    mesh.castShadow = !part.seeThrough;
    mesh.receiveShadow = true;
    const partCentre = [part.x + part.width / 2, part.y + part.height / 2, part.z + part.depth / 2];
    mesh.position.set(...partCentre);
    if (form === 'cylinder' && part.depth !== part.width) mesh.scale.z = part.depth / part.width;
    mesh.userData = { boxKey: b.key, type: b.type, itemId: b.itemId, part: part.role };
    group.add(mesh);
    const edgeColour = b.status === 'Locked' ? COLOURS.lockedEdge : (b.type === 'door' || b.type === 'window') && !part.seeThrough
      ? (b.type === 'window' ? COLOURS.windowEdge : COLOURS.doorEdge) : null;
    if (edgeColour && !part.seeThrough) {
      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geometry), new THREE.LineBasicMaterial({ color: edgeColour }));
      edges.position.set(...partCentre);
      if (form === 'cylinder' && part.depth !== part.width) edges.scale.z = part.depth / part.width;
      group.add(edges);
    }
  }
}

// Text labels are page elements laid over the drawing, so they are always readable.
// Room names, then item names. Item labels sit above the top of their block.
// Which labels are shown (workspace fixes F4): a block's label only when the mouse is over it, when it is selected, or when it is part of a clash.
// A room's name shows while the mouse is over that room's floor, and a floor's name while only that floor is shown. "Show all labels" shows every one.
function labelIsWanted(label) {
  if (showAllLabels || label.clash) return true;
  if (label.itemId !== undefined) return label.itemId === hoveredItemId || label.itemId === openItemId;
  if (label.roomId !== undefined) return label.roomId === hoveredRoomId;
  if (label.floorLabel) return shownFloor !== 'all';
  return false;
}

// Show or hide labels after the hover, selection or checkbox changed.
function refreshLabels() {
  if (view.renderer && view.scene && view.camera) attempt('Updating the text labels', drawFrame);
}

function addLabels(boxes) {
  const area = el('scene-area');
  for (const old of view.labels) old.element.remove();
  view.labels = [];
  const add = (b, text, className, y, extra) => {
    const element = document.createElement('span');
    element.className = `scene-label ${className}`;
    element.textContent = text;
    // The label shows its owner's letter and colour (the stylesheet writes the letter in front of the text), and says Locked or Clash in words.
    if (extra && extra.itemId !== undefined) {
      const owner = ownerOf.get(extra.itemId);
      element.setAttribute('data-agent', agentKey(owner));
      element.setAttribute('data-letter', agentLetter(owner));
      if (b.status === 'Locked') element.setAttribute('data-locked', 'yes');
      if (extra.clash) element.setAttribute('data-clash', 'yes');
    }
    area.appendChild(element);
    view.labels.push({ element, point: [b.x + b.width / 2, y, b.z + b.depth / 2], ...extra });
  };
  for (const b of boxes) {
    if (b.itemId === undefined || b.noLabel) continue; // one label per item, also when it is drawn as several small marks
    add(b, b.label, `${b.type}-label${b.clash ? ' clash-label' : ''}`, b.y + b.height, { itemId: b.itemId, clash: Boolean(b.clash) });
  }
  for (const b of boxes) {
    if (b.type === 'room') add(b, b.label, 'room-label', b.y + b.height, { roomId: b.key.slice('room:'.length) });
  }
  for (const f of filterByFloor(floorLabels(sampleRun), shownFloor)) {
    add({ x: f.x, z: f.z, width: 0, depth: 0 }, f.text, 'floor-label', f.y, { floorLabel: true });
  }
}

function drawFrame() {
  const { renderer, scene, camera } = view;
  renderer.render(scene, camera);
  camera.updateMatrixWorld();
  // The drawing is already on screen. If the labels fail, only the labels are lost.
  attempt('Placing the text labels', placeLabels);
}

function placeLabels() {
  const { THREE, renderer, camera } = view;
  const width = renderer.domElement.clientWidth;
  const height = renderer.domElement.clientHeight;
  const v = new THREE.Vector3();
  const shown = [];
  for (const label of view.labels) {
    v.set(...label.point).project(camera);
    const visible = labelIsWanted(label) && v.z > -1 && v.z < 1;
    label.element.style.display = visible ? '' : 'none';
    if (!visible) continue;
    const w = label.element.offsetWidth;
    const h = label.element.offsetHeight;
    // Keep the whole label inside the drawing, then move colliding labels apart.
    const x = Math.min(Math.max((v.x * 0.5 + 0.5) * width, w / 2 + 4), width - w / 2 - 4);
    const y = Math.min(Math.max((-v.y * 0.5 + 0.5) * height - 4, h + 4), height - 4);
    shown.push({ label, rect: { x, y, width: w, height: h } });
  }
  const bottoms = separateLabels(shown.map((s) => s.rect));
  shown.forEach((s, i) => {
    s.label.element.style.left = `${s.rect.x}px`;
    s.label.element.style.top = `${Math.max(bottoms[i], s.rect.height + 2)}px`;
  });
}

// Place the camera so everything shown is completely inside the drawing, at an angle
// that shows both floors. The maths is in scene-data.js (fitCamera) so it can be tested.
// The shadow light looks at the whole home: its view is made just large enough to hold it.
function fitShadow(boxes) {
  const { sun } = view;
  if (!sun || boxes.length === 0) return;
  const b = viewBounds(boxes);
  const centre = [(b.min[0] + b.max[0]) / 2, (b.min[1] + b.max[1]) / 2, (b.min[2] + b.max[2]) / 2];
  const radius = Math.max(1, Math.hypot(b.max[0] - b.min[0], b.max[1] - b.min[1], b.max[2] - b.min[2]) / 2);
  sun.position.set(centre[0] - radius * 0.5, centre[1] + radius * 1.4, centre[2] + radius * 1.0);
  sun.target.position.set(...centre);
  const cam = sun.shadow.camera;
  cam.left = -radius; cam.right = radius; cam.top = radius; cam.bottom = -radius;
  cam.near = 0.5; cam.far = radius * 5;
  cam.updateProjectionMatrix();
  sun.target.updateMatrixWorld();
}

function frameHome(boxes) {
  const { camera, controls } = view;
  const labels = filterByFloor(floorLabels(sampleRun), shownFloor);
  const fit = fitCamera(viewBounds(boxes, labels), { fov: camera.fov, aspect: camera.aspect });
  camera.position.set(...fit.position);
  camera.near = Math.max(0.1, fit.distance / 100);
  camera.far = fit.distance * 6;
  camera.updateProjectionMatrix();
  controls.target.set(...fit.target);
  controls.maxDistance = fit.distance * MAX_ZOOM_OUT;
  controls.update();
}

function resizeScene() {
  const area = el('scene-area');
  const width = Math.max(1, area.clientWidth);
  const height = Math.max(1, area.clientHeight);
  view.renderer.setSize(width, height, false);
  view.camera.aspect = width / height;
  view.camera.updateProjectionMatrix();
  if (!userMovedCamera && view.boxes.length > 0) frameHome(view.boxes);
  drawFrame();
}

// Draw the blocks, then (as a separate protected step) their text labels. A failing label
// step never stops the blocks, the clicking or the buttons.
function drawScene(version) {
  ownerOf = ownersAt(sampleRun, version);
  const boxes = filterByFloor(buildScene(sampleRun, version), shownFloor).filter((b) => layersOn[layerOf(b)] !== false);
  if (view.group) { disposeGroup(view.group); view.scene.remove(view.group); }
  view.group = new view.THREE.Group();
  for (const b of boxes) addBox(view.THREE, view.group, b);
  view.scene.add(view.group);
  view.boxes = boxes;
  attempt('Shadow light', () => fitShadow(boxes));
  attempt('Text labels on the blocks', () => addLabels(boxes));
  return boxes;
}

// A click or tap on the drawing: open the nearest item under the pointer, or close the panel
// when the click lands on empty space or on a room.
const SMALL_MARKS = Object.freeze(['light-marker', 'switch', 'socket', 'rug']);
function itemUnder(event) {
  const { THREE, renderer, camera, group } = view;
  const rect = renderer.domElement.getBoundingClientRect();
  const pointer = new THREE.Vector2(
    ((event.clientX - rect.left) / rect.width) * 2 - 1,
    -((event.clientY - rect.top) / rect.height) * 2 + 1,
  );
  const raycaster = new THREE.Raycaster();
  raycaster.setFromCamera(pointer, camera);
  if (!group) return undefined;
  const items = group.children.filter((obj) => obj.userData && obj.userData.itemId !== undefined);
  const hits = raycaster.intersectObjects(items, false);
  // The design team's small marks (lights, switches, sockets, rugs) never hide a door, window or piece of furniture behind them:
  // a click picks the nearest block that is not a mark, and a mark only when nothing else is under the mouse.
  const solid = hits.find((h) => !SMALL_MARKS.includes(h.object.userData.type));
  const hit = solid || hits[0];
  return hit ? hit.object.userData.itemId : undefined;
}

function pickAt(event) {
  const itemId = itemUnder(event);
  if (itemId !== undefined) showDetails(itemId);
  else closePanel();
}

// The room whose floor is under the pointer (when no block is in front of it).
function roomUnder(event) {
  const { THREE, renderer, camera, group } = view;
  if (!group) return undefined;
  const rect = renderer.domElement.getBoundingClientRect();
  const pointer = new THREE.Vector2(
    ((event.clientX - rect.left) / rect.width) * 2 - 1,
    -((event.clientY - rect.top) / rect.height) * 2 + 1,
  );
  const raycaster = new THREE.Raycaster();
  raycaster.setFromCamera(pointer, camera);
  const slabs = group.children.filter((obj) => obj.userData && obj.userData.type === 'floor-slab');
  const hit = raycaster.intersectObjects(slabs, false)[0];
  return hit ? hit.object.userData.roomId : undefined;
}

// The block under the mouse gets its label shown while the mouse is over it; with no block under it, the room whose floor it is over.
function setHovered(itemId, roomId) {
  const next = itemId === undefined ? null : itemId;
  const nextRoom = itemId === undefined && roomId !== undefined ? roomId : null;
  if (next === hoveredItemId && nextRoom === hoveredRoomId) return;
  hoveredItemId = next;
  hoveredRoomId = nextRoom;
  refreshLabels();
}

// Open the details of an item. With the 3D view running, also turn the camera toward it.
function focusItem(itemId) {
  showDetails(itemId);
  const { THREE, camera, controls } = view;
  const box = view.boxes.find((b) => b.itemId === itemId);
  if (!THREE || !camera || !controls || !box) return;
  userMovedCamera = true;
  const centre = new THREE.Vector3(box.x + box.width / 2, box.y + box.height / 2, box.z + box.depth / 2);
  const offset = camera.position.clone().sub(controls.target);
  const distance = Math.min(offset.length(), CLOSE_UP_DISTANCE);
  camera.position.copy(centre).addScaledVector(offset.normalize(), distance);
  controls.target.copy(centre);
  controls.update();
  drawFrame();
}

// Clicks and taps. Pressing and moving is turning the view, so it does not count as a click.
function setUpClicks() {
  const canvas = view.renderer.domElement;
  let pressed = null;
  canvas.addEventListener('pointerdown', (event) => { pressed = { x: event.clientX, y: event.clientY }; });
  canvas.addEventListener('pointermove', guarded('Hovering over a block', (event) => {
    if (event.buttons) return; // turning the view, not pointing
    const itemId = itemUnder(event);
    setHovered(itemId, itemId === undefined ? roomUnder(event) : undefined);
  }));
  canvas.addEventListener('pointerleave', guarded('Mouse leaving the drawing', () => setHovered(undefined)));
  canvas.addEventListener('pointerup', guarded('Clicking a block', (event) => {
    if (!pressed) return;
    const moved = Math.hypot(event.clientX - pressed.x, event.clientY - pressed.y);
    pressed = null;
    if (moved <= CLICK_MOVE_LIMIT) pickAt(event);
  }));
}

// Turning and zooming, with limits so the view cannot flip over or go under the floor.
function setUpControls(OrbitControls) {
  const controls = new OrbitControls(view.camera, view.renderer.domElement);
  view.controls = controls;
  controls.minPolarAngle = MIN_POLAR_ANGLE;
  controls.maxPolarAngle = MAX_POLAR_ANGLE;
  controls.minDistance = MIN_ZOOM_DISTANCE;
  controls.addEventListener('change', guarded('Redrawing after turning', () => {
    if (controls.target.y < 0) { // sliding the view sideways must not carry it under the floor
      controls.target.y = 0;
      controls.update();
      return;
    }
    drawFrame();
  }));
  controls.addEventListener('start', () => { userMovedCamera = true; });
}

async function startScene() {
  const area = el('scene-area');
  let THREE;
  let OrbitControls;
  const loaded = await attempt('Loading the 3D library', async () => {
    THREE = await import('three');
    ({ OrbitControls } = await import('./vendor/OrbitControls.js'));
    view.renderer = new THREE.WebGLRenderer({ antialias: true });
  });
  if (loaded === FAILED) {
    showSceneMessage('The 3D view cannot be shown in this browser. The clash list and the details below still work.');
    return;
  }
  const built = attempt('Building the 3D scene', () => {
    view.THREE = THREE;
    view.scene = new THREE.Scene();
    view.scene.background = new THREE.Color(COLOURS.background);
    // Warm, soft light: a sky-and-ground light from all sides, and one warm light from above and the side that casts soft shadows.
    view.hemisphere = new THREE.HemisphereLight(COLOURS.sky, COLOURS.ground, 1.8);
    view.scene.add(view.hemisphere);
    view.sun = new THREE.DirectionalLight(COLOURS.warm, 0.95);
    view.sun.position.set(-4, 12, 10);
    view.sun.castShadow = true;
    view.sun.shadow.mapSize.set(2048, 2048);
    view.sun.shadow.radius = 4; // the blur of the shadow edge: soft, not hard
    view.sun.shadow.bias = -0.0005;
    view.sun.shadow.normalBias = 0.03;
    view.scene.add(view.sun, view.sun.target);
    // Shadows are switched on when the renderer can draw them. In the Three.js copy used here the filtered kind (PCFShadowMap) is the soft one: the
    // light's shadow.radius sets how much its edge is blurred. (PCFSoftShadowMap was removed from that library.)
    if (view.renderer.shadowMap) {
      view.renderer.shadowMap.enabled = true;
      view.renderer.shadowMap.type = THREE.PCFShadowMap;
    }
    view.camera = new THREE.PerspectiveCamera(45, 1, 0.1, 200);
    area.replaceChildren(view.renderer.domElement);
  });
  if (built === FAILED) {
    showSceneMessage('The 3D view cannot be shown in this browser. The clash list and the details below still work.');
    return;
  }
  // Each of these is its own step. Clicking is attached before anything is drawn.
  attempt('Turning and zooming the view', () => setUpControls(OrbitControls));
  attempt('Clicking on blocks', setUpClicks);
  attempt('Drawing the blocks', () => drawScene(currentVersion));
  attempt('Fitting the camera', () => { resizeScene(); frameHome(view.boxes); drawFrame(); });
  attempt('Watching the window size', () => new ResizeObserver(guarded('Resizing the view', resizeScene)).observe(area));
}

// The six layer check boxes (Structure, Openings, Lighting, Furniture, Decor, Style). A layer that is off is not drawn. The camera stays where it is.
function redrawLayers() {
  attempt('Clash note about hidden layers', () => fillHiddenClashNote(currentVersion, clashReport(currentVersion)));
  if (!view.THREE || !view.group) return;
  const boxes = drawScene(currentVersion);
  if (openItemId !== null && !boxes.some((b) => b.itemId === openItemId)) closePanel();
  drawFrame();
}

function setUpLayerToggles() {
  for (const layer of LAYERS) {
    const box = el(`layer-${layer.id}`);
    layersOn[layer.id] = Boolean(box.checked);
    box.addEventListener('change', guarded(`Layer ${layer.label}`, () => {
      layersOn[layer.id] = Boolean(box.checked);
      redrawLayers();
    }));
  }
}

// The theme changed (dark or light): read the colours again and draw again.
function refreshTheme() {
  attempt('Reading the theme colours', loadColours);
  if (!view.THREE || !view.scene) return;
  attempt('Redrawing for the new theme', () => {
    view.scene.background = new view.THREE.Color(COLOURS.background);
    view.hemisphere.color.set(COLOURS.sky);
    view.hemisphere.groundColor.set(COLOURS.ground);
    view.sun.color.set(COLOURS.warm);
    clearFloorTextures();
    if (view.group) drawScene(currentVersion);
    drawFrame();
  });
}

// The three floor buttons: Both, Ground floor, Upper floor.
function markFloorButtons(which) {
  for (const button of document.querySelectorAll('.floor-button')) {
    button.setAttribute('aria-pressed', String(button.dataset.floor === String(which)));
  }
}

function chooseFloor(which) {
  shownFloor = which;
  markFloorButtons(which);
  if (!view.THREE || !view.group) return;
  const boxes = drawScene(currentVersion);
  if (openItemId !== null && !boxes.some((b) => b.itemId === openItemId)) closePanel();
  userMovedCamera = false;
  frameHome(boxes);
  drawFrame();
}

// "Reset view": back to the starting camera for what is shown now.
function resetView() {
  if (!view.THREE || !view.group) return;
  userMovedCamera = false;
  frameHome(view.boxes);
  drawFrame();
}

function setUpFloorButtons() {
  for (const button of document.querySelectorAll('.floor-button')) {
    const which = button.dataset.floor === 'all' ? 'all' : Number(button.dataset.floor);
    button.addEventListener('click', guarded(`Floor button "${button.textContent}"`, () => chooseFloor(which)));
  }
}

// The Details group of the ribbon: the panel beside the 3D view (legend, history, clashes, details of the selected item) is shown or hidden.
// It starts hidden so the 3D view has the room, and it opens by itself when a block is selected. It floats over the 3D view and never makes it smaller.
function setDetailsShown(shown) {
  el('viewer-panel').setAttribute('data-details', shown ? 'on' : 'off');
  const button = el('details-toggle');
  button.textContent = shown ? 'Hide details' : 'Show details';
  button.setAttribute('aria-pressed', String(shown));
}

function setUpDetailsToggle() {
  const button = el('details-toggle');
  button.addEventListener('click', guarded('Details button', () => setDetailsShown(el('viewer-panel').getAttribute('data-details') !== 'on')));
}

// The "Show all labels" checkbox (off by default).
function setUpLabelsCheckbox() {
  const box = el('show-all-labels');
  showAllLabels = Boolean(box.checked);
  box.addEventListener('change', guarded('Show all labels checkbox', () => {
    showAllLabels = Boolean(box.checked);
    refreshLabels();
  }));
}

function setUpResetButton() {
  el('reset-view').addEventListener('click', guarded('Reset view button', resetView));
}

// The slider moved: update the text parts, then redraw the blocks as they were at that
// version. The text step runs first so an open panel is refreshed or closed for the new version.
// The camera is left where the visitor put it. Past views are read only.
function changeVersion(version) {
  hoveredItemId = null;
  hoveredRoomId = null;
  render(version);
  if (!view.THREE || !view.group) return; // without 3D only the text parts change
  attempt('Redrawing the blocks for this version', () => {
    const boxes = drawScene(version);
    if (openItemId !== null && !boxes.some((b) => b.itemId === openItemId)) closePanel();
    drawFrame();
  });
}

// The slider's range for the run data being shown. Called for every run.
function configureSlider(last) {
  const slider = el('version-slider');
  slider.min = '0';
  slider.max = String(last);
  slider.value = String(last);
  slider.disabled = false;
}

// The slider's handler is attached once, the first time run data is shown.
function setUpSlider(last) {
  const slider = el('version-slider');
  configureSlider(last);
  slider.addEventListener('input', guarded('Version slider', () => changeVersion(Number(slider.value))));
}

// The text parts of the page for one version. Each part is its own protected step.
function render(version) {
  currentVersion = version;
  const last = sampleRun.versions.length;
  attempt('Version number and caption', () => {
    el('version-number').textContent = `${version} of ${last}`;
    el('caption').textContent = version === 0 ? 'Before any change' : sampleRun.versions[version - 1].sentence;
  });
  attempt('Clash list', () => fillClashList(version));
  attempt('Details panel', () => { if (openItemId !== null) showDetails(openItemId); });
}

// ---- The design team panel (design-team D5) ---------------------------------------------------

// The eight agents in order, what each did, which were re-checked and why, and every proposal with its tag (Rule-based or AI),
// its rule and the answer. Only run data with a "team" part has this; for any other the panel stays hidden. All text goes in
// with textContent.
function fillTeamPanel(run) {
  const section = el('team-panel');
  const list = el('team-panel-list');
  const team = run && run.team;
  if (!team || !Array.isArray(team.agents)) {
    list.replaceChildren();
    el('team-panel-sentence').textContent = '';
    section.hidden = true;
    return;
  }
  const make = (tag, text, className) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  el('team-panel-sentence').textContent = (team.sentences || []).join(' ');
  list.replaceChildren(...team.agents.map((agent) => {
    const li = make('li');
    li.append(make('h3', `${agent.number}. ${agent.name}: ${agent.status}`));
    li.append(make('p', agent.summary));
    for (const note of agent.notes || []) {
      const word = { 're-check': 'Re-checked', 'not-affected': 'Not affected', skipped: 'Switched off', 'needs-look': 'Needs your look', 'left-stale': 'Left out of date' }[note.event] || note.event;
      li.append(make('p', `${word}: ${note.text.replace(/"?\bitem-\d+\b"?/g, 'an item')}`));
    }
    const proposals = make('ul');
    for (const pass of agent.passes || []) {
      for (const p of pass.proposals) {
        const row = make('li');
        row.append(make('span', p.tag, p.tag === 'AI' ? 'source-tag source-tag-ai' : 'source-tag'));
        const ai = p.ai ? ` AI task ${p.ai.task}, cost $${p.ai.costUsd} (${p.ai.label}).` : '';
        row.append(document.createTextNode(` ${p.item} (${pass.kind}). Rule: ${p.rule}. ${p.why}${ai} Choices: ${p.options.join(', ')}, Skip. Answer: ${p.answer}${p.answeredBy ? ` (${p.answeredBy})` : ''}.`));
        proposals.append(row);
      }
    }
    if (proposals.children.length > 0) li.append(proposals);
    return li;
  }));
  section.hidden = false;
}

// ---- Showing run data -----------------------------------------------------------------------

// The floor buttons are named after the floors of the run data being shown. A button for a floor
// that does not exist is hidden. For the sample the names are the ones already on the page.
function nameFloorButtons(run) {
  for (const button of document.querySelectorAll('.floor-button')) {
    if (button.dataset.floor === 'all') continue;
    const floor = run.floors.find((f) => f.order === Number(button.dataset.floor));
    button.hidden = !floor;
    if (floor) button.textContent = floorButtonText(floor);
  }
}

// After a second set of run data arrives: draw its blocks, close any open details, frame the view again.
function redrawForNewRun() {
  if (!view.THREE || !view.group) return; // without 3D only the text parts change
  const boxes = drawScene(currentVersion);
  closePanel();
  userMovedCamera = false;
  frameHome(boxes);
  drawFrame();
}

let controlsReady = false; // the slider, floor, reset and label handlers are attached once
let sceneRequested = false; // the 3D scene is built once and reused for every run

// Show one set of run data: the page's controls, the text parts and the 3D view. This is the one
// function that "Try the sample" and the run of a visitor's own project both go through. It can be
// called again with other run data: it replaces what is shown and starts at the latest version.
// kind is 'own' for a visitor's project; anything else is the sample. It only changes the text alternative of the 3D view.
async function showRunData(run, { kind } = {}) {
  checkShape(run);
  sampleRun = run;
  openItemId = null;
  hoveredItemId = null;
  hoveredRoomId = null;
  shownFloor = 'all';
  userMovedCamera = false;
  const last = sampleRun.versions.length;
  attempt('Text alternative of the 3D view', () => {
    el('scene-area').setAttribute('aria-label', kind === 'own' ? '3D view of your project' : '3D view of the sample home');
  });
  attempt('Floor button names', () => nameFloorButtons(run));
  attempt('Design team panel', () => fillTeamPanel(run));
  if (!controlsReady) {
    controlsReady = true;
    // The page controls come first and do not depend on 3D, so they work even if 3D fails.
    attempt('Version slider', () => setUpSlider(last));
    attempt('Floor buttons', setUpFloorButtons);
    attempt('Reset view button', setUpResetButton);
    attempt('Show all labels checkbox', setUpLabelsCheckbox);
    attempt('Details button', setUpDetailsToggle);
    attempt('Layer check boxes', setUpLayerToggles);
  } else {
    attempt('Version slider', () => configureSlider(last));
    attempt('Floor buttons', () => markFloorButtons('all'));
  }
  render(last);
  if (!sceneRequested) {
    sceneRequested = true;
    await startScene();
  } else {
    attempt('Drawing the new project', redrawForNewRun);
  }
}

// What the intake screens use (they are a separate script, so the two never share a failure).
// Both return true when the data is shown, false when it could not be (the red message says why).
let loadedSample = null; // the sample run file, read once at the start
let ownRunShown = false;

let helpersLoading = null; // the loading of scene-data.js, so a call that comes too early waits for it

async function showRunDataSafely(run, options = {}) {
  if (helpersLoading && (await helpersLoading) === FAILED) return false;
  const kind = options.kind === 'own' ? 'own' : 'sample';
  if (kind === 'own') ownRunShown = true;
  const result = await attempt('Showing the project in the viewer', () => showRunData(run, { kind }));
  return result !== FAILED;
}

async function showSample() {
  if (!loadedSample) return false;
  return showRunDataSafely(loadedSample, { kind: 'sample' });
}

// getRun: the run data being shown now (the Agents page reads the design team's part of it). refreshTheme: draw again with the theme's colours.
globalThis.designForYouViewer = { showRunData: showRunDataSafely, showSample, getRun: () => sampleRun, refreshTheme };

async function start() {
  setScriptStatus('started.');
  helpersLoading = attempt('Loading scene-data.js', async () => {
    ({ buildScene, describeItem, separateLabels, floorLabels, filterByFloor, viewBounds, fitCamera, floorLabelText, floorButtonText, shapeParts, LAYERS, layerOf, ownersAt, softShapes } = await import(SCENE_DATA_FILE));
    ({ readThreeColours, readColour } = await import(THEME_COLOURS_FILE));
    ({ AGENT_INFO, infoFor } = await import(AGENTS_INFO_FILE));
    ({ floorKindFor, makeFloorCanvas, FLOOR_REPEAT_METRES } = await import(FLOOR_TEXTURE_FILE));
    loadColours();
    for (const layer of LAYERS) layersOn[layer.id] = layer.on;
  });
  const helperLoaded = await helpersLoading;
  if (helperLoaded === FAILED) return;
  let fetched;
  try {
    const response = await fetch(SAMPLE_RUN_FILE);
    if (!response.ok) throw new Error('The sample file could not be read.');
    fetched = await response.json();
    checkShape(fetched);
  } catch (error) {
    showError('The sample home could not be loaded, so nothing is shown. If you opened this page by double-clicking the file on your computer, use the web link instead (see the README).');
    return;
  }
  loadedSample = fetched;
  // If a visitor's own project was already shown, the sample must not replace it.
  if (!ownRunShown) await showRunData(fetched);
  setScriptStatus('finished setting up.');
}

start();
