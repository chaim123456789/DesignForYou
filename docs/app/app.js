// B1 and B2 shell: reads the hash, draws the breadcrumb and the screen, and handles the ribbon, steps and Expand buttons. No outside connections.
import { parseHash, toHash, projectById } from './routes.js?v=C20';
import { breadcrumbHtml, screenHtml, materialsLock, currentLookId, shownScene, tourFrameHtml } from './views.js?v=C20';
import { CONFIG, TOUR } from './config.js?v=C20';
import { tourAngle, tourTilt, tourDone, nextStill } from './tour.js?v=C20';
import { replyTo } from './chat-skills.js?v=C20';
import { loadChat, saveChat } from './chat-store.js?v=C20';
import { buildWall, addWall, deleteWall } from './walls.js?v=C20';
import { validateSize } from './room-size.js?v=C20';
import { scalePlan } from './plan-scale.js?v=C20';
import { parseChangePlan, USAGE as PLAN_USAGE } from './plan-command.js?v=C20';
import { parseBuildWall, USAGE, BUILT_REPLY } from './wall-command.js?v=C20';
import * as scenes from './workspace-scene.js?v=C20';
import { parseEdit, applyEdit } from './chat-edits.js?v=C20';
import { createState, dispatch, handleKey, setSampleLook } from './workspace-state.js?v=C20';
import * as projects from './project-store.js?v=C20';
import * as profile from './profile-store.js?v=C20';
import { saveTemplate, removeTemplate } from './template-store.js?v=C20';
import { exportFor } from './export.js?v=C20';
import { clientToMetres, clampCentre, addItem, roomCentre, moveItem, nudgeItem, rotateItem, deleteItem } from './scene.js?v=C20';
import { wrapQuarter } from './iso.js?v=C20';
import { applyFinish, clearFinish } from './finishes.js?v=C20';
import { READY_PROMPTS } from './config.js?v=C20';
import { themeForProject } from './theme.js?v=C20';
import { applyLook, lookOf, nextLook } from './looks.js?v=C20';
import { isSampleId } from './data.js?v=C20';
import { GHOST } from './ghost.js?v=C20';
import { dismissEmpty } from './ghost-store.js?v=C20';
import { shareText, shareOut, SHARE_NOTES } from './outcome.js?v=C20';

// M10: the look follows the saved profile style (Warm timeless: warm, Dark luxury: dark, otherwise warm). Applied on every route and after a profile save. M11: a workspace follows its project.
function applyTheme() {
  // M11: in a workspace the project decides (Apartment warm, Villa dark, a copy keeps its sample's theme); everywhere else, and for other projects, the profile style does.
  const project = route.name === 'workspace' ? (projects.get(route.project) || { id: route.project }) : null;
  document.documentElement.setAttribute('data-theme', themeForProject(project, profile.getProfile()));
}

const crumbs = document.getElementById('breadcrumb');
const screen = document.getElementById('app-screen');
let route = { name: 'home' };
let state = null;
let ui = {};
let pendingNotice = null; // M5: shown once on Home after "Reset demo data"

// The markup comes from views.js: fixed lists and the config files, escaped. The page rules ban innerHTML, so it is parsed and adopted here.
function show(target, markup) {
  const doc = new DOMParser().parseFromString(markup, 'text/html');
  target.replaceChildren(...Array.from(doc.body.childNodes).map((n) => document.importNode(n, true)));
}

// M16 Walkthrough. One frame request at a time (tourRaf). The tour stops when the button is pressed, on a pointer or touch on the 3D view, when the step or the 2D/3D
// switch changes (checked on every redraw), and when the room is left (render). A frame that cannot be drawn stops it with a message. Reduced motion has no frame loop.
let tourRaf = 0;
let tourStart = null;
let tourLast = -Infinity;
let tourTapped = false; // the pointerdown that stopped the tour must not also start a drag
const reducedMotion = () => Boolean(globalThis.matchMedia && globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches)
  || (document.documentElement && document.documentElement.getAttribute('data-reduce-motion') === 'yes');
const cancelFrame = () => { if (tourRaf && globalThis.cancelAnimationFrame) globalThis.cancelAnimationFrame(tourRaf); tourRaf = 0; };
// Ends the tour and forgets the frame request. It does not redraw: the caller does (the view goes back to the quarter turn it had).
function endTour(message = '') {
  cancelFrame();
  tourStart = null; tourLast = -Infinity;
  if (state) { state.tour = null; state.tourMessage = message; }
}
const tourWanted = () => Boolean(state && route.name === 'workspace' && state.currentStep === 'build' && state.buildView === '3d');
function stopTour(message = '') {
  if (!state || !state.tour) { cancelFrame(); return false; }
  endTour(message);
  drawWorkspace();
  return true;
}
function tourFrame(now) {
  tourRaf = 0;
  if (!state || !state.tour || state.tour.mode !== 'play') return;
  if (!tourWanted()) { stopTour(); return; }
  if (tourStart === null) tourStart = now;
  const elapsed = now - tourStart;
  if (tourDone(elapsed, TOUR.durationMs)) { stopTour(); return; } // back at the starting view
  if (now - tourLast >= TOUR.frameMs) {
    tourLast = now;
    state.tour.angle = tourAngle(elapsed, TOUR.durationMs);
    state.tour.tilt = tourTilt(elapsed, TOUR.durationMs, TOUR.tilt);
    try {
      const old = document.getElementById('build-3d-svg');
      if (!old) throw new Error('no 3D view');
      const doc = new DOMParser().parseFromString(tourFrameHtml(state, route.project, route.room), 'text/html');
      const next = doc.getElementById('build-3d-svg');
      if (!next) throw new Error('no picture');
      old.replaceWith(document.importNode(next, true));
    } catch {
      stopTour('The walkthrough stopped: the view could not be drawn.');
      return;
    }
  }
  tourRaf = globalThis.requestAnimationFrame(tourFrame);
}
function startTour() {
  if (!tourWanted() || !scenes.getRoomSize(route.project, route.room)) return;
  endTour();
  if (reducedMotion() || !globalThis.requestAnimationFrame) {
    state.tour = { mode: 'still', index: 0 };
    drawWorkspace();
    return;
  }
  state.tour = { mode: 'play', angle: 0, tilt: TOUR.tilt.base };
  drawWorkspace();
  tourRaf = globalThis.requestAnimationFrame(tourFrame);
}
function tourClick(event) {
  const el = event.target && event.target.closest ? event.target.closest('[data-action="tour-toggle"], [data-action="tour-next"]') : null;
  if (!el) return false;
  if (el.dataset.action === 'tour-toggle') {
    if (state.tour) stopTour(); else startTour();
  } else if (state.tour && state.tour.mode === 'still') {
    state.tour.index = nextStill(state.tour.index, TOUR.stillViews.length);
    drawWorkspace();
  }
  const keep = document.getElementById(el.dataset.action === 'tour-next' && state.tour ? 'tour-next' : 'tour-toggle');
  if (keep) keep.focus({ preventScroll: true });
  return true;
}
// Any pointer or touch on the 3D view stops the tour. (A button press is a click and is handled above.)
function tourTouch(event) {
  if (!state || !state.tour || !event.target || !event.target.closest || !event.target.closest('#build-3d-svg')) return;
  tourTapped = event.type === 'pointerdown';
  stopTour();
}

function drawWorkspace() {
  if (state && state.tour && !tourWanted()) endTour(); // the step or the 2D/3D switch changed
  const wrap = document.getElementById('workspace-wrap');
  const doc = new DOMParser().parseFromString(screenHtml(route, { state, config: CONFIG }), 'text/html');
  wrap.replaceWith(document.importNode(doc.getElementById('workspace-wrap'), true));
  const list = document.getElementById('chat-list');
  if (list) list.scrollTop = list.scrollHeight;
}

function focusAfter(action, id) {
  const next = { send: '#chat-input', expand: '[data-action="collapse"]', collapse: '[data-action="expand"]', 'toggle-ribbon': '[data-action="toggle-ribbon"]', 'toggle-chat': '[data-action="toggle-chat"]', 'back-to-plan': '[data-action="select-step"][data-id="plan"]', 'toggle-build-expand': '[data-action="toggle-build-expand"]' }[action]
    || `[data-action="${action}"][data-id="${id}"]`;
  const el = document.querySelector(next);
  if (el) el.focus({ preventScroll: true });
}

function render() {
  endTour();
  if (!location.hash) { location.replace(toHash({ name: 'home' })); return; }
  route = parseHash(location.hash);
  ui = {};
  applyTheme();
  if (route.name === 'home' && pendingNotice) ui.notice = pendingNotice;
  pendingNotice = null;
  state = route.name === 'workspace' ? createState(CONFIG) : null;
  if (state) state.chat.messages = loadChat(route.project); // M7: the messages of this project
  show(crumbs, breadcrumbHtml(route));
  show(screen, screenHtml(route, { state, config: CONFIG, ...ui }));
  screen.classList.remove('fade');
  void screen.offsetWidth;
  screen.classList.add('fade');
  document.title = `${route.name === 'home' ? 'Home' : 'DesignForYou'} - DesignForYou`;
  const heading = document.getElementById('screen-heading');
  if (heading) heading.focus({ preventScroll: true });
}

// C2: redraw the screen after a change in the Projects page (delete question, form errors) without moving the page or replaying the fade.
function redraw(focusSelector) {
  show(screen, screenHtml(route, { state, config: CONFIG, ...ui }));
  const el = focusSelector ? document.querySelector(focusSelector) : null;
  if (el) el.focus({ preventScroll: true });
}

function submitCreate() {
  const name = document.getElementById('project-name').value;
  const rooms = Array.from(document.querySelectorAll('#create-form input[name="rooms"]')).filter((box) => box.checked).map((box) => box.value);
  const startBox = document.getElementById('start-from');
  const start = startBox ? startBox.value : '';
  const made = projects.create(start ? { name, rooms, template: start } : { name, rooms });
  if (made.ok) { location.hash = toHash({ name: 'project', project: made.project.id }); return; }
  ui.form = { name, rooms, start, errors: made.errors };
  redraw(made.errors.name ? '#project-name' : (made.errors.start ? '#start-from' : '#rooms-error'));
}

function projectsClick(event) {
  const el = event.target.closest ? event.target.closest('[data-act]') : null;
  if (!el || route.name !== 'projects') return;
  const id = el.dataset.id;
  if (el.dataset.act === 'delete') { ui.confirmDelete = id; redraw(`[data-act="delete-yes"][data-id="${id}"]`); }
  if (el.dataset.act === 'delete-no') { ui.confirmDelete = null; redraw(`[data-act="delete"][data-id="${id}"]`); }
  if (el.dataset.act === 'copy-sample') copySample(id);
  if (el.dataset.act === 'ghost-dismiss') { dismissEmpty(); redraw('#create-project'); }
  if (el.dataset.act === 'tpl-delete') { ui.confirmTemplate = id; redraw(`[data-act="tpl-delete-yes"][data-id="${id}"]`); }
  if (el.dataset.act === 'tpl-delete-no') { ui.confirmTemplate = null; redraw(`[data-act="tpl-delete"][data-id="${id}"]`); }
  if (el.dataset.act === 'tpl-delete-yes') { removeTemplate(id); ui.confirmTemplate = null; redraw('#my-templates'); }
  if (el.dataset.act === 'delete-yes') { projects.remove(id); ui.confirmDelete = null; redraw('#screen-heading'); }
}

// M5: Profile Save and the Settings reset question.
function submitProfile() {
  const checked = Array.from(document.querySelectorAll('#profile-form input[name="style"]')).find((r) => r.checked);
  const values = { name: document.getElementById('profile-name').value, style: checked ? checked.value : undefined };
  const made = profile.saveProfile(values);
  if (made.ok) { ui.profileForm = undefined; ui.profileSaved = true; applyTheme(); redraw('#profile-status'); return; }
  ui.profileSaved = false;
  ui.profileForm = { name: values.name, style: values.style, errors: made.errors };
  redraw(made.errors.name ? '#profile-name' : '#profile-save');
}

function settingsClick(event) {
  const el = event.target.closest ? event.target.closest('[data-act]') : null;
  if (!el || route.name !== 'settings') return;
  if (el.dataset.act === 'reset-demo') { ui.confirmReset = true; redraw('[data-act="reset-yes"]'); }
  if (el.dataset.act === 'reset-no') { ui.confirmReset = false; redraw('#reset-demo'); }
  if (el.dataset.act === 'reset-yes') {
    projects.resetAll();
    ui.confirmReset = false;
    pendingNotice = 'Demo data cleared';
    if (location.hash === toHash({ name: 'home' })) render(); else location.hash = toHash({ name: 'home' });
  }
}

// M2: "Make my own copy" makes a stored project from a sample and opens it.
function copySample(id) {
  const made = projects.copySample(id);
  if (made.ok) { ui.copied = made.project.id; redraw('#open-copy'); }
}

// ---- M9: Change plan. The Plan step panel and the chat command both scale the whole layout to a new size and save it as one history entry. ----
const sizeStrings = (size) => ({ w: String(size.w), l: String(size.l), h: String(size.h) });

// Checks the new size and scales the current scene. Returns { ok, text, preview } where preview is { text, valid } and errors are the size field errors.
function planPreview(values) {
  const size = roomSize();
  const check = validateSize(values);
  if (!check.ok) return { ok: false, errors: check.errors, preview: null };
  const scaled = scalePlan(size, check.value, scenes.getScene(route.project, route.room));
  return { ok: true, size: check.value, preview: { text: scaled.text, valid: scaled.ok } };
}

function readPlanInputs() {
  const read = (key) => { const el = document.getElementById(`plan-${key}`); return el ? el.value : ''; };
  return { w: read('w'), l: read('l'), h: read('h') };
}

function planChangeClick(event) {
  const el = event.target && event.target.closest ? event.target.closest('[data-action="preview-plan"],[data-action="apply-plan"]') : null;
  if (!el || route.name !== 'workspace' || !state) return false;
  if (el.disabled || !roomSize()) return true;
  const values = readPlanInputs();
  const result = planPreview(values);
  if (!result.ok) { state.planChange = { room: route.room, values, errors: result.errors, preview: null }; drawWorkspace(); return true; }
  if (el.dataset.action === 'preview-plan') {
    state.planChange = { room: route.room, values, errors: {}, preview: result.preview };
  } else if (!result.preview.valid) {
    state.planChange = { room: route.room, values, errors: {}, preview: result.preview };
  } else {
    const made = scenes.changePlan(route.project, route.room, values);
    state.planChange = made.ok
      ? { room: route.room, values: sizeStrings(made.size), errors: {}, preview: { text: `Plan changed: ${made.text}`, valid: false } }
      : { room: route.room, values, errors: made.errors.project ? {} : made.errors, preview: { text: made.errors.project || '', valid: false } };
    state.sizeForm = null;
  }
  drawWorkspace();
  const focus = document.getElementById(el.dataset.action === 'apply-plan' ? 'plan-preview-btn' : 'plan-apply'); if (focus && !focus.disabled) focus.focus({ preventScroll: true });
  return true;
}

// The chat command. Returns the reply text.
function changePlanFromChat(command) {
  const size = roomSize();
  if (!size) return 'Set the room size in Plan first.';
  const values = { w: command.w, l: command.l, h: command.h === null ? String(size.h) : command.h };
  const result = planPreview(values);
  if (!result.ok) return `Cannot apply: ${Object.values(result.errors)[0]}`;
  if (!result.preview.valid) return result.preview.text;
  const made = scenes.changePlan(route.project, route.room, values);
  if (!made.ok) return made.errors.project || 'Cannot apply.';
  state.planChange = null; state.sizeForm = null;
  return `${made.text}. Plan changed.`;
}

// ---- M8: walls. The Build wall button, two clicks on the 2D plan, the Walls list and the chat command all create walls through the same code. ----
const wallLock = () => (!roomSize() ? 'Set the room size in Plan first' : null);

// Creates a wall from two points (metres) through updateScene. Returns { ok: true } or { ok: false, error }.
function createWall(start, end) {
  const size = roomSize();
  const made = buildWall(start, end, size);
  if (!made.ok) return { ok: false, error: made.error };
  const saved = scenes.updateScene(route.project, route.room, (scene) => addWall(scene, made.wall));
  return saved.ok ? { ok: true } : { ok: false, error: saved.errors.project };
}

function wallClick(event) {
  const target = event.target;
  if (!state || !target || !target.closest || route.name !== 'workspace') return false;
  const button = target.closest('[data-action="build-wall"],[data-action="delete-wall"]');
  if (button && button.closest('#build-header, #walls')) {
    if (button.disabled || wallLock()) return true;
    if (button.dataset.action === 'delete-wall') {
      scenes.updateScene(route.project, route.room, (scene) => deleteWall(scene, button.dataset.id));
      state.wallMessage = '';
      drawWorkspace();
      const next = document.getElementById('build-wall'); if (next) next.focus({ preventScroll: true });
      return true;
    }
    state.wallMode = !state.wallMode; state.wallStart = null; state.wallMessage = '';
    if (state.wallMode) state.buildView = '2d';
    drawWorkspace();
    const el = document.getElementById('build-wall'); if (el) el.focus({ preventScroll: true });
    return true;
  }
  if (!state.wallMode || state.currentStep !== 'build' || !target.closest('#build-2d')) return false;
  const svg = target.closest('svg');
  if (!svg) return true;
  const at = clientToMetres({ x: event.clientX, y: event.clientY }, svg.getBoundingClientRect(), svg.getAttribute('viewBox'), PLAN_K, PLAN_MARGIN);
  const point = { x: Math.round(at.x * 10) / 10, y: Math.round(at.y * 10) / 10 };
  const size = roomSize();
  if (!state.wallStart) {
    if (point.x < 0 || point.y < 0 || point.x > size.w || point.y > size.l) state.wallMessage = 'A wall must be inside the room.';
    else { state.wallStart = point; state.wallMessage = ''; }
  } else {
    const made = createWall(state.wallStart, point);
    state.wallStart = null;
    if (made.ok) { state.wallMode = false; state.wallMessage = 'Wall built.'; } else state.wallMessage = made.error;
  }
  drawWorkspace();
  return true;
}

// ---- M6: the top bar. Undo and Redo, Rename, Save as Template and Export. ----
function afterHistory(made, kind) {
  if (made.ok) {
    state.topNote = kind === 'undo' ? GHOST.undo : '';
    if (state.selectedId && !made.scene.items.some((i) => i.id === state.selectedId)) state.selectedId = null;
    state.planChange = null; // the Change plan numbers follow the restored size
    drawWorkspace();
    const button = document.getElementById(kind);
    const next = button && !button.disabled ? button : document.querySelector(`[data-action="select-step"][data-id="${state.currentStep}"]`);
    if (next) next.focus({ preventScroll: true });
  }
}
function doHistory(kind) {
  if (!state || route.name !== 'workspace') return false;
  afterHistory(kind === 'undo' ? scenes.undo(route.project, route.room) : scenes.redo(route.project, route.room), kind);
  return true;
}

function submitRename() {
  const box = document.getElementById('rename-input');
  const value = box ? box.value : '';
  const made = projects.rename(route.project, value);
  if (made.ok) {
    state.renaming = false; state.renameError = ''; state.renameDraft = '';
    show(crumbs, breadcrumbHtml(route));
    redraw('#rename-open');
    return;
  }
  state.renameDraft = value;
  state.renameError = made.errors.name || made.errors.project;
  drawWorkspace();
  const el = document.getElementById('rename-input'); if (el) el.focus({ preventScroll: true });
}

function submitTemplate() {
  const box = document.getElementById('template-name');
  const value = box ? box.value : '';
  const made = saveTemplate({ name: value, room: route.room, size: roomSize(), scene: scenes.getScene(route.project, route.room) });
  if (made.ok) {
    state.templateOpen = false; state.templateError = ''; state.templateDraft = '';
    state.topNote = `Template saved: ${made.template.name}`;
    drawWorkspace();
    const el = document.getElementById('template-open'); if (el) el.focus({ preventScroll: true });
    return;
  }
  state.templateDraft = value;
  state.templateError = made.errors.limit || made.errors.name || made.errors.size;
  drawWorkspace();
  const el = document.getElementById('template-name'); if (el) el.focus({ preventScroll: true });
}

// Downloads text as a file through a Blob and an anchor. Nothing is sent anywhere.
function downloadFile(fileName, text) {
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  const host = document.body || null;
  if (host && host.appendChild) host.appendChild(link);
  link.click();
  if (host && link.remove) link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 0);
}

function doExport() {
  const out = exportFor(route.project);
  if (!out) return;
  downloadFile(out.fileName, out.text);
  state.topNote = `Exported ${out.fileName}`;
  drawWorkspace();
  const el = document.getElementById('export'); if (el) el.focus({ preventScroll: true });
}

// ---- M13: Makeover. A sample is shown in the chosen look in memory only; an own project saves the look through updateScene (so Undo, Redo and Export follow). ----
function setLook(lookId, selector) {
  if (isSampleId(route.project)) setSampleLook(route.project, route.room, lookId);
  else if (lookOf(scenes.getScene(route.project, route.room)) !== lookId) scenes.updateScene(route.project, route.room, (scene) => applyLook(scene, lookId));
  drawWorkspace();
  const el = document.querySelector(selector);
  if (el) el.focus({ preventScroll: true });
}

// ---- M14: Share. The share sheet first, then the clipboard, then the text shown selected in a box. Nothing is sent anywhere by the page. ----
function shareClick(event) {
  const el = event.target && event.target.closest ? event.target.closest('[data-action="share"]') : null;
  if (!el || route.name !== 'workspace') return false;
  const project = projectById(route.project) || { id: route.project, name: 'My project' };
  const size = scenes.getRoomSize(route.project, route.room);
  const text = shareText({ ...project, roomSizes: size ? { [route.room]: size } : {} }, route.room, shownScene(route.project, route.room));
  const shown = state;
  const step = el.dataset.step;
  shown.shareNote = ''; shown.shareManual = false;
  shareOut(text).then((result) => {
    if (state !== shown) return;
    shown.shareNote = SHARE_NOTES[result] || '';
    shown.shareManual = result === 'manual';
    drawWorkspace();
    const box = document.querySelector(`[data-outcome="${step}"] .share-manual`);
    if (box) { if (box.focus) box.focus({ preventScroll: true }); if (box.select) box.select(); return; }
    const again = document.querySelector(`[data-outcome="${step}"] [data-action="share"]`); if (again) again.focus({ preventScroll: true });
  });
  return true;
}

// Returns true when the click was a top bar button.
function topbarClick(event) {
  const el = event.target && event.target.closest ? event.target.closest('[data-action]') : null;
  if (!el || route.name !== 'workspace' || !el.closest('#topbar')) return false;
  const action = el.dataset.action;
  if (action === 'undo' || action === 'redo') { if (!el.disabled) doHistory(action); return true; }
  if (action === 'export') { doExport(); return true; }
  if (action === 'reset-sample') {
    if (!isSampleId(route.project)) return true;
    scenes.resetSample(route.project);
    for (const r of ['living', 'bedroom']) setSampleLook(route.project, r, null);
    state.selectedId = null; state.planChange = null; state.sizeForm = null; state.wallMode = false; state.wallStart = null; state.wallMessage = '';
    state.topNote = 'Sample restored to the original.';
    drawWorkspace();
    const next = document.getElementById('reset-sample'); if (next) next.focus({ preventScroll: true });
    return true;
  }
  if (action === 'makeover' && !el.disabled) { setLook(nextLook(currentLookId(route.project, route.room)), '#makeover'); return true; }
  if (action === 'look' && !el.disabled) { setLook(el.dataset.id, `[data-action="look"][data-id="${el.dataset.id}"]`); return true; }
  if (action === 'open-rename') {
    const own = projects.get(route.project); // a sample has no stored record, so it has no Rename
    if (!own) return true;
    state.renameDraft = own.name; dispatch(state, { type: 'open-rename' }, CONFIG); drawWorkspace();
    const box = document.getElementById('rename-input'); if (box) box.focus({ preventScroll: true });
    return true;
  }
  if (action === 'open-template' || action === 'cancel-template' || action === 'cancel-rename') {
    dispatch(state, { type: action }, CONFIG); drawWorkspace();
    const next = document.querySelector(action === 'open-template' ? '#template-name' : (action === 'cancel-rename' ? '#rename-open' : '#template-open'));
    if (next) next.focus({ preventScroll: true });
    return true;
  }
  return false;
}

// M2: Save size. Reads the three boxes, saves through the store, and draws the workspace again with the status or the inline errors.
function submitSize() {
  const read = (key) => { const el = document.getElementById(`size-${key}`); return el ? el.value : ''; };
  const values = { w: read('w'), l: read('l'), h: read('h') };
  const made = scenes.setRoomSize(route.project, route.room, values);
  state.sizeForm = made.ok ? null : { room: route.room, values, errors: made.errors };
  if (made.ok) state.planChange = null;
  drawWorkspace();
  const first = ['w', 'l', 'h'].find((k) => !made.ok && made.errors[k]);
  const target = made.ok ? document.getElementById('size-status') : document.getElementById(first ? `size-${first}` : 'size-save');
  if (target) target.focus({ preventScroll: true });
}

// ---- M3: stickers and items in the Plan step. Every change goes through projects.updateScene (the store checks it and saves it). ----
const PLAN_K = 40; // drawing units per metre in the plan svg, and the space left of and above the room (same numbers as views.js)
const PLAN_MARGIN = 10;
const MOVE_AFTER = 4; // pixels the pointer must travel before a press counts as a drag
let drag = null;
let suppressClick = false;

const roomSize = () => scenes.getRoomSize(route.project, route.room);
const planPoint = (event) => {
  const svg = document.getElementById('plan-svg');
  if (!svg) return null;
  const rect = svg.getBoundingClientRect();
  const point = { x: event.clientX, y: event.clientY };
  const inside = point.x >= rect.left && point.x <= rect.right && point.y >= rect.top && point.y <= rect.bottom;
  return { ...clientToMetres(point, rect, svg.getAttribute('viewBox'), PLAN_K, PLAN_MARGIN), inside };
};

function afterSceneChange(selectId, focusSelector) {
  state.selectedId = selectId;
  drawWorkspace();
  const el = document.querySelector(focusSelector || (selectId ? `[data-item="${selectId}"]` : '[data-sticker]'));
  if (el) el.focus({ preventScroll: true });
}

function addSticker(stickerId, x, y) {
  const size = roomSize();
  if (!size || (state.currentStep !== 'plan' && state.currentStep !== 'materials')) return;
  if (state.currentStep === 'materials') {
    // M4: the Furniture tab uses this same function. The new item is not selected; the focus stays on the button.
    if (materialsLock(route.project, route.room)) return;
    const done = scenes.updateScene(route.project, route.room, (scene) => addItem(scene, stickerId, roomCentre(size).x, roomCentre(size).y, size));
    if (done.ok && done.changed) afterSceneChange(state.selectedId, `[data-action="add-furniture"][data-id="${stickerId}"]`);
    return;
  }
  const at = x === undefined ? roomCentre(size) : { x, y };
  const made = scenes.updateScene(route.project, route.room, (scene) => addItem(scene, stickerId, at.x, at.y, size));
  if (made.ok && made.changed) afterSceneChange(made.scene.items[made.scene.items.length - 1].id);
}

function changeSelected(fn) {
  const size = roomSize();
  const id = state.selectedId;
  if (!size || !id) return false;
  const made = scenes.updateScene(route.project, route.room, (scene) => fn(scene, id, size));
  if (made.ok && made.changed) { afterSceneChange(made.scene.items.some((i) => i.id === id) ? id : null); return true; }
  return false;
}

// Returns true when the click was about stickers or items (so the generic buttons do not see it).
function sceneClick(event) {
  const target = event.target;
  if (!target || !target.closest || route.name !== 'workspace') return false;
  const sticker = target.closest('[data-sticker]');
  if (sticker) {
    if (suppressClick) { suppressClick = false; return true; }
    addSticker(sticker.dataset.sticker);
    return true;
  }
  const control = target.closest('[data-action="rotate-item"],[data-action="delete-item"]');
  if (control) { changeSelected(control.dataset.action === 'rotate-item' ? (sc, id, size) => rotateItem(sc, id, size) : (sc, id) => deleteItem(sc, id)); return true; }
  const item = target.closest('[data-item]');
  if (item) {
    if (state.selectedId !== item.dataset.item) afterSceneChange(item.dataset.item);
    return true;
  }
  // A click on empty floor puts the item down (nothing selected).
  if (target.closest('#plan-svg') && state.selectedId) { afterSceneChange(null); return true; }
  return false;
}

// ---- M4: the Materials step. Finishes go through projects.updateScene. Everything that edits stops when materialsLock gives a reason. ----
function finishChange(fn, focusSelector) {
  if (materialsLock(route.project, route.room)) return;
  const made = scenes.updateScene(route.project, route.room, fn);
  if (made.ok) { drawWorkspace(); const el = document.querySelector(focusSelector); if (el) el.focus({ preventScroll: true }); }
}

function copyPrompt(id) {
  const prompt = READY_PROMPTS.find((p) => p.id === id);
  if (!prompt) return;
  const board = typeof navigator !== 'undefined' && navigator ? navigator.clipboard : null;
  const manual = () => { state.copiedId = null; state.manualId = id; drawWorkspace(); const box = document.getElementById('prompt-manual'); if (box) { if (box.focus) box.focus({ preventScroll: true }); if (box.select) box.select(); } };
  if (!board || typeof board.writeText !== 'function') { manual(); return; }
  const shown = state;
  let pending;
  try { pending = Promise.resolve(board.writeText(prompt.text)); } catch { manual(); return; }
  pending.then(() => {
    if (state !== shown) return;
    state.copiedId = id; state.manualId = null; drawWorkspace();
    const el = document.querySelector(`[data-action="copy-prompt"][data-id="${id}"]`); if (el) el.focus({ preventScroll: true });
  }, () => { if (state === shown) manual(); });
}

// Returns true when the click was a Materials button.
function materialsClick(event) {
  const el = event.target && event.target.closest ? event.target.closest('[data-action="apply-finish"],[data-action="clear-finish"],[data-action="rate"],[data-action="add-furniture"],[data-action="copy-prompt"],[data-action="use-prompt"]') : null;
  if (!el || route.name !== 'workspace' || state.currentStep !== 'materials') return false;
  const d = el.dataset;
  if (el.dataset.action === 'apply-finish') finishChange((scene) => applyFinish(scene, d.id), `[data-action="apply-finish"][data-id="${d.id}"]`);
  else if (el.dataset.action === 'clear-finish') finishChange((scene) => clearFinish(scene, d.kind), `[data-action="select-step"][data-id="materials"]`);
  else if (el.dataset.action === 'rate') {
    if (!materialsLock(route.project, route.room) && projects.rateInspiration(route.project, d.card, d.rating).ok) {
      drawWorkspace();
      const next = document.querySelector(`[data-action="rate"][data-card="${d.card}"][data-rating="${d.rating}"]`); if (next) next.focus({ preventScroll: true });
    }
  } else if (el.dataset.action === 'add-furniture') addSticker(d.id);
  else if (el.dataset.action === 'use-prompt') { if (dispatch(state, { type: 'use-prompt', id: d.id }, CONFIG)) { drawWorkspace(); const box = document.getElementById('chat-input'); if (box) box.focus({ preventScroll: true }); } }
  else copyPrompt(d.id);
  return true;
}

function scenePointerDown(event) {
  if (tourTapped) { tourTapped = false; return; } // this press only stopped the walkthrough
  if (!state || route.name !== 'workspace' || !event.target || !event.target.closest) return;
  suppressClick = false;
  const sticker = event.target.closest('[data-sticker]');
  const item = event.target.closest('[data-item]');
  const turn = event.target.closest('#build-3d-svg');
  const base = { x0: event.clientX, y0: event.clientY, moved: false, pointerId: event.pointerId };
  if (sticker) drag = { ...base, kind: 'sticker', id: sticker.dataset.sticker, el: sticker };
  else if (item) {
    const scene = scenes.getScene(route.project, route.room);
    const found = scene && scene.items.find((i) => i.id === item.dataset.item);
    const start = planPoint(event);
    if (!found || !start) return;
    drag = { ...base, kind: 'item', id: found.id, el: item, item: found, start, size: roomSize() };
  } else if (turn) drag = { ...base, kind: 'turn', el: turn };
  else return;
  if (drag.el.setPointerCapture && event.pointerId !== undefined) { try { drag.el.setPointerCapture(event.pointerId); } catch { /* the pointer is already gone */ } }
}

function dragTarget(held, event) {
  const now = planPoint(event);
  if (!now || !held.size) return null;
  return clampCentre(held.item, held.size, held.item.x + (now.x - held.start.x), held.item.y + (now.y - held.start.y));
}

// M11: while a sticker is dragged over the plan, the plan area is highlighted (a class only; nothing is redrawn).
function setDropTarget(on) {
  const area = document.getElementById('plan2d-body');
  if (area && area.classList) { if (on) area.classList.add('drop-target'); else area.classList.remove('drop-target'); }
}

function scenePointerMove(event) {
  if (!drag) return;
  if (!drag.moved && Math.hypot(event.clientX - drag.x0, event.clientY - drag.y0) > MOVE_AFTER) drag.moved = true;
  if (drag.kind === 'sticker' && drag.moved) { const over = planPoint(event); setDropTarget(Boolean(over && over.inside)); }
  if (drag.kind === 'item' && drag.moved) {
    const at = dragTarget(drag, event);
    if (at) drag.el.setAttribute('transform', `translate(${Math.round((PLAN_MARGIN + at.x * PLAN_K) * 100) / 100} ${Math.round((PLAN_MARGIN + at.y * PLAN_K) * 100) / 100}) rotate(${drag.item.rotation})`);
  }
}

function scenePointerUp(event) {
  if (!drag) return;
  setDropTarget(false);
  const done = drag;
  drag = null;
  if (!done.moved) return;
  suppressClick = true; // the click that follows a drag must not also act
  if (done.kind === 'sticker') {
    const at = planPoint(event);
    if (at && at.inside) addSticker(done.id, at.x, at.y);
  } else if (done.kind === 'item') {
    const at = dragTarget(done, event);
    if (at) {
      scenes.updateScene(route.project, route.room, (scene) => moveItem(scene, done.id, at.x, at.y, done.size));
      afterSceneChange(done.id);
    }
  } else if (done.kind === 'turn') {
    const dx = event.clientX - done.x0;
    if (Math.abs(dx) >= 30) {
      state.viewTurn = wrapQuarter(state.viewTurn + Math.sign(dx) * Math.max(1, Math.round(Math.abs(dx) / 60)));
      drawWorkspace();
    }
  }
}

function scenePointerCancel() {
  setDropTarget(false);
  if (drag && drag.kind === 'item' && drag.moved) drawWorkspace();
  drag = null;
}

// Keys for the selected item (Plan step): arrows move 0.1 m (Shift: 0.5 m), R rotates, Delete removes. Not while typing in a box.
function sceneKey(event) {
  if (!state || route.name !== 'workspace' || state.currentStep !== 'plan' || !state.selectedId) return false;
  const tag = event.target && event.target.tagName ? String(event.target.tagName).toLowerCase() : '';
  if (tag === 'input' || tag === 'textarea' || tag === 'select') return false;
  const step = event.shiftKey ? 0.5 : 0.1;
  const moves = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
  let did = false;
  if (moves[event.key]) did = changeSelected((sc, id, size) => nudgeItem(sc, id, moves[event.key][0], moves[event.key][1], size)) || true;
  else if (event.key === 'r' || event.key === 'R') did = changeSelected((sc, id, size) => rotateItem(sc, id, size)) || true;
  else if (event.key === 'Delete' || event.key === 'Backspace') did = changeSelected((sc, id) => deleteItem(sc, id)) || true;
  if (did && event.preventDefault) event.preventDefault();
  return did;
}

// M7: the reply comes from the local rules, using the current room, its saved size and its scene. The messages are saved per project.
function chatContext() {
  return { room: route.room, size: scenes.getRoomSize(route.project, route.room), scene: scenes.getScene(route.project, route.room) };
}
// M15: a typed request that changes the room (cosier, brighter, more luxurious, add, remove, undo that). Local rules, not live AI. Every change goes through scenes.updateScene,
// so the 2D and 3D views, the total and the why-line follow at once. A sample changes in its in-memory copy only. Returns the reply text.
function chatEdit(edit) {
  const size = roomSize();
  if (!size) return 'Set the room size in Plan first.';
  if (edit.kind === 'undo') {
    const made = scenes.undo(route.project, route.room);
    if (!made.ok) return 'There is nothing to undo.';
    state.planChange = null; state.sizeForm = null;
    return 'Undid the last change.';
  }
  const sample = isSampleId(route.project);
  const base = sample ? shownScene(route.project, route.room) : scenes.getScene(route.project, route.room); // a sample is edited as it is shown (its viewing look included)
  const result = applyEdit(base, edit, size);
  if (!result.changed) return result.text;
  const saved = scenes.updateScene(route.project, route.room, () => result.scene);
  if (!saved.ok) return saved.errors.project || 'Nothing changed.';
  if (sample) setSampleLook(route.project, route.room, null); // the look is now part of the in-memory copy
  state.selectedId = state.selectedId && result.scene.items.some((i) => i.id === state.selectedId) ? state.selectedId : null;
  return result.text;
}

// M8: "build wall from 2,0 to 2,3" is checked first and uses the same creation as the Build wall button. Everything else goes to the local reply rules.
function chatReply(text) {
  const plan = parseChangePlan(text);
  if (plan) return plan.kind === 'usage' ? PLAN_USAGE : changePlanFromChat(plan);
  const command = parseBuildWall(text);
  if (!command) { const edit = parseEdit(text); return edit ? chatEdit(edit) : replyTo(text, chatContext()); }
  if (command.kind === 'usage') return USAGE;
  if (!roomSize()) return 'Set the room size in Plan first.';
  const made = createWall(command.start, command.end);
  return made.ok ? BUILT_REPLY : made.error;
}

function sendChat(text) {
  if (!state || route.name !== 'workspace') return;
  const clean = String(text ?? '').trim();
  if (!clean) return;
  act({ type: 'send', text: clean, reply: chatReply(clean) });
  saveChat(route.project, state.chat.messages);
}

// M11: Expand and Collapse of the 3D view are smooth. The new picture is drawn once at the old size (a class), then the class is taken away so the style sheet
// moves it to the new size (transform and opacity only). Rotating the view does not replay it. Reduced motion switches the transition off in the style sheet.
function redrawWithMotion(from) {
  state.build3dMotion = from;
  drawWorkspace();
  state.build3dMotion = null;
  const svg = document.getElementById('build-3d-svg');
  if (svg && svg.classList) { if (svg.getBoundingClientRect) svg.getBoundingClientRect(); svg.classList.remove(`motion-from-${from}`); }
}

function act(action) {
  if (state && dispatch(state, action, CONFIG)) { drawWorkspace(); focusAfter(action.type, action.id); }
}

// Typing is remembered as it happens, so the words survive a redraw (for example when Expand is pressed).
screen.addEventListener('input', (event) => {
  if (state && event.target.id === 'chat-input') state.chat.draft = event.target.value;
  if (state && route.name === 'workspace' && event.target.closest && event.target.closest('#change-plan-form')) {
    state.planChange = { room: route.room, values: { ...readPlanInputs(), [event.target.name]: event.target.value }, errors: {}, preview: null }; // a changed number needs a new preview
    const apply = document.getElementById('plan-apply'); if (apply) apply.setAttribute('disabled', '');
    const summary = document.getElementById('plan-preview'); if (summary) summary.replaceChildren();
  }
  if (state && event.target.id === 'rename-input') state.renameDraft = event.target.value;
  if (state && event.target.id === 'template-name') state.templateDraft = event.target.value;
  // M2: typed size values are remembered, so they survive a redraw (for example when a side panel is collapsed).
  if (state && route.name === 'workspace' && event.target.closest && event.target.closest('#room-form')) {
    const prior = state.sizeForm && state.sizeForm.room === route.room ? state.sizeForm : { room: route.room, values: { w: '', l: '', h: '' }, errors: {} };
    state.sizeForm = { ...prior, values: { ...prior.values, [event.target.name]: event.target.value } };
  }
});

screen.addEventListener('submit', (event) => {
  event.preventDefault();
  if (route.name === 'projects' && event.target.id === 'create-form') { submitCreate(); return; }
  if (route.name === 'profile' && event.target.id === 'profile-form') { submitProfile(); return; }
  if (state && route.name === 'workspace' && event.target.id === 'room-form') { submitSize(); return; }
  if (state && route.name === 'workspace' && event.target.id === 'rename-form') { submitRename(); return; }
  if (state && route.name === 'workspace' && event.target.id === 'template-form') { submitTemplate(); return; }
  if (state && event.target.id === 'chat-form') sendChat(document.getElementById('chat-input').value);
});

screen.addEventListener('pointerdown', tourTouch);
screen.addEventListener('touchstart', tourTouch);
screen.addEventListener('pointerdown', scenePointerDown);
screen.addEventListener('pointermove', scenePointerMove);
screen.addEventListener('pointerup', scenePointerUp);
screen.addEventListener('pointercancel', scenePointerCancel);

screen.addEventListener('click', (event) => {
  projectsClick(event);
  settingsClick(event);
  if (state && tourClick(event)) return;
  if (state && planChangeClick(event)) return;
  if (state && wallClick(event)) return;
  if (state && shareClick(event)) return;
  if (state && topbarClick(event)) return;
  if (state && materialsClick(event)) return;
  if (state && sceneClick(event)) return;
  const el = state && event.target.closest ? event.target.closest('[data-action]') : null;
  if (!el) return;
  const action = el.dataset.action;
  if (action === 'clear-chat') { if (!el.disabled && dispatch(state, { type: action }, CONFIG)) { saveChat(route.project, state.chat.messages); drawWorkspace(); focusAfter(action, el.dataset.id); } return; }
  if (dispatch(state, { type: action, id: el.dataset.id }, CONFIG)) { if (action === 'toggle-build-expand') redrawWithMotion(state.build3dExpanded ? 'expand' : 'collapse'); else drawWorkspace(); focusAfter(action, el.dataset.id); }
});

// M6: Ctrl or Cmd + Z is Undo; with Shift it is Redo. Ignored while typing in a box.
function historyKey(event) {
  if (!state || route.name !== 'workspace' || !(event.ctrlKey || event.metaKey) || event.altKey || String(event.key).toLowerCase() !== 'z') return false;
  const tag = event.target && event.target.tagName ? String(event.target.tagName).toLowerCase() : '';
  if (tag === 'input' || tag === 'textarea' || tag === 'select') return false;
  doHistory(event.shiftKey ? 'redo' : 'undo');
  if (event.preventDefault) event.preventDefault();
  return true;
}

document.addEventListener('keydown', (event) => {
  // M7: Enter in the chat box sends (the same as Send).
  if (state && route.name === 'workspace' && event.key === 'Enter' && !event.shiftKey && !event.isComposing && event.target && event.target.id === 'chat-input') {
    if (event.preventDefault) event.preventDefault();
    sendChat(event.target.value);
    return;
  }
  if (event.key === 'Escape' && state && state.tour) { stopTour(); return; } // M16: Esc stops the walkthrough
  if (historyKey(event)) return;
  if (sceneKey(event)) return;
  const wasBuildExpanded = Boolean(state && state.build3dExpanded);
  const wasWallMode = Boolean(state && state.wallMode);
  if (state && handleKey(state, event.key, CONFIG)) { if (wasBuildExpanded && !wasWallMode) redrawWithMotion('collapse'); else drawWorkspace(); if (wasWallMode) { const el = document.getElementById('build-wall'); if (el) el.focus({ preventScroll: true }); } else focusAfter(wasBuildExpanded ? 'toggle-build-expand' : 'collapse'); }
});

window.addEventListener('hashchange', render);
render();
