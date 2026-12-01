// Workspace fixes F5 (the Settings page) and F6 (the Project page). They run the real page scripts on the stand-in page.
// What these tests CANNOT show: how the pages look, a real file dialog, a real download, a real keyboard. Those are on the owner's list.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readDoc, readStyles } from '../test-helpers/fake-page.js';
import { withLook, walk, fillOwnProject, stepButton, runToEnd, PREFS_KEY, THEME_KEY, SETTINGS_KEY, savedSettings } from '../test-helpers/look-page.js';
import { DEFAULT_PREFS, normalisePrefs, TEXT_SIZES, UNITS, REGIONS } from '../docs/workspace/store.js';
import { lengthText, sizeText, regionWords, dateText, applyAppearance } from '../docs/workspace/preferences.js';
import { writeProjectFile, readProjectFile, summaryOfState, PROJECT_FORMAT, FILE_NAME, MAX_FILE_BYTES } from '../docs/workspace/project-file.js';
import * as stateApi from '../docs/intake/state.js';

const html = readDoc('index.html');
const css = readStyles();
const theme = readDoc('theme.css');
const tick = (ms = 10) => new Promise((resolve) => setTimeout(resolve, ms));
const kept = (opened) => JSON.parse(opened.recorder.data.get(PREFS_KEY));

// ---- F5: Settings -----------------------------------------------------------------------------------------------------------------

test('F5: the Settings page has five groups in this order: Appearance, Units, Region, Agents and Data', () => {
  const settings = html.slice(html.indexOf('<section id="page-settings"'), html.indexOf('<aside id="agent-strip"'));
  assert.deepEqual([...settings.matchAll(/<h2 id="settings-\w+-heading">([^<]+)<\/h2>/g)].map((m) => m[1]), ['Appearance', 'Units', 'Region', 'Agents', 'Data']);
  const appearance = settings.slice(settings.indexOf('id="settings-appearance"'), settings.indexOf('id="settings-units"'));
  assert.deepEqual([...appearance.matchAll(/<button[^>]*id="(settings-[\w-]+)"/g)].map((m) => m[1]), ['settings-theme-dark', 'settings-theme-light', 'settings-text-small', 'settings-text-medium', 'settings-text-large']);
  assert.match(appearance, /<input type="checkbox" id="settings-reduce-motion">/);
  assert.match(appearance, /Theme/);
  assert.match(appearance, /Text size/);
  assert.match(settings, /id="settings-units-metric"[^>]*>Metric \(metres\)</);
  assert.match(settings, /id="settings-units-imperial"[^>]*>Imperial \(feet and inches\)</);
  assert.match(settings, /id="settings-region-uk"/);
  assert.match(settings, /id="settings-region-us"/);
  assert.match(settings, /id="settings-reset" class="action-button">Reset everything</);
  // The existing agent levels are in the Agents group, with the same ids, and are no longer on the Agents page.
  const agents = settings.slice(settings.indexOf('id="settings-agents"'), settings.indexOf('id="settings-data"'));
  for (const id of ['settings-level-ask', 'settings-level-recommended', 'settings-level-auto', 'settings-doors-follow']) assert.ok(agents.includes(`id="${id}"`), id);
  const agentsPage = html.slice(html.indexOf('<section id="page-agents"'), html.indexOf('<section id="page-materials"'));
  assert.ok(!agentsPage.includes('id="settings-level-ask"'));
  assert.ok(agentsPage.includes('id="agents-open-settings"'));
});

test('F5: the Agents page points to Settings, and its button opens the Settings page', async () => {
  await withLook({}, async (page) => {
    page.el('choose-sample').click();
    page.el('rail-agents').click();
    assert.equal(page.el('page-agents').hidden, false);
    page.el('agents-open-settings').click();
    assert.equal(page.el('page-settings').hidden, false);
    assert.equal(page.el('page-agents').hidden, true);
    assert.equal(page.document.activeElement, page.el('heading-settings'));
    assert.deepEqual(page.problemLines(), []);
  });
});

test('F5: the agent levels still work from the Settings page, and are kept in this browser only', async () => {
  await withLook({}, async (page, opened) => {
    page.el('rail-settings').click();
    page.el('settings-level-recommended').checked = true;
    page.el('settings-level-recommended').dispatch('change');
    assert.equal(page.el('settings-saved').textContent, 'Saved in this browser.');
    assert.deepEqual(opened.recorder.writes.map(([k]) => k), [SETTINGS_KEY]);
    assert.equal(JSON.parse(opened.recorder.data.get(SETTINGS_KEY)).global, 'recommended');
  });
});

test('F5: text size: three choices, the page root says which, the choice is kept and applied when the page opens', async () => {
  assert.deepEqual(TEXT_SIZES, ['small', 'medium', 'large']);
  await withLook({}, async (page, opened) => {
    const root = page.document.documentElement;
    assert.equal(root.getAttribute('data-text-size'), 'medium', 'the default is the browser\'s own size');
    page.el('rail-settings').click();
    page.el('settings-text-large').click();
    assert.equal(root.getAttribute('data-text-size'), 'large');
    assert.deepEqual(['small', 'medium', 'large'].map((s) => page.el(`settings-text-${s}`).getAttribute('aria-pressed')), ['false', 'false', 'true']);
    assert.equal(kept(opened).textSize, 'large');
    page.el('settings-text-small').click();
    assert.equal(root.getAttribute('data-text-size'), 'small');
  });
  await withLook({ storage: { [PREFS_KEY]: JSON.stringify({ textSize: 'large' }) } }, async (page) => {
    assert.equal(page.document.documentElement.getAttribute('data-text-size'), 'large');
    assert.equal(page.el('settings-text-large').getAttribute('aria-pressed'), 'true');
  });
  await withLook({ storage: { [PREFS_KEY]: JSON.stringify({ textSize: 'huge' }) } }, async (page) => {
    assert.equal(page.document.documentElement.getAttribute('data-text-size'), 'medium', 'a value that is not a size is ignored');
  });
  // The theme turns the choice into one number on the page root, and the stylesheet uses it.
  assert.match(theme, /:root\[data-text-size="small"\] \{ --root-size: 87\.5%; \}/);
  assert.match(theme, /:root\[data-text-size="large"\] \{ --root-size: 118\.75%; \}/);
  assert.match(readDoc('styles.css'), /html \{ font-size: var\(--root-size\);/);
});

test('F5: reduce motion: a check box that switches animation off, kept in this browser and applied when the page opens', async () => {
  await withLook({}, async (page, opened) => {
    const root = page.document.documentElement;
    assert.equal(root.getAttribute('data-reduce-motion'), 'no');
    page.el('rail-settings').click();
    const box = page.el('settings-reduce-motion');
    box.checked = true;
    box.dispatch('change');
    assert.equal(root.getAttribute('data-reduce-motion'), 'yes');
    assert.equal(kept(opened).reduceMotion, true);
    box.checked = false;
    box.dispatch('change');
    assert.equal(root.getAttribute('data-reduce-motion'), 'no');
  });
  await withLook({ storage: { [PREFS_KEY]: JSON.stringify({ reduceMotion: true }) } }, async (page) => {
    assert.equal(page.document.documentElement.getAttribute('data-reduce-motion'), 'yes');
    assert.equal(page.el('settings-reduce-motion').checked, true);
  });
  assert.match(theme, /:root\[data-reduce-motion="yes"\] \{[^}]*--dur: 0\.01ms;/);
  assert.match(css, /:root\[data-reduce-motion="yes"\] \*, :root\[data-reduce-motion="yes"\] \*::before, :root\[data-reduce-motion="yes"\] \*::after \{ animation: none !important; transition: none !important;/);
});

test('F5: the theme choice is in Appearance and works as before', async () => {
  await withLook({}, async (page, opened) => {
    page.el('rail-settings').click();
    page.el('settings-theme-light').click();
    assert.equal(page.document.documentElement.getAttribute('data-theme'), 'light');
    assert.equal(opened.recorder.data.get(THEME_KEY), 'light');
  });
});

test('F5: units and region: two choices each, kept in this browser, ignored when they are not a choice', async () => {
  assert.deepEqual(UNITS, ['metric', 'imperial']);
  assert.deepEqual(REGIONS, ['uk', 'us']);
  await withLook({}, async (page, opened) => {
    page.el('rail-settings').click();
    assert.deepEqual(['settings-units-metric', 'settings-units-imperial', 'settings-region-uk', 'settings-region-us'].map((id) => page.el(id).getAttribute('aria-pressed')), ['true', 'false', 'true', 'false']);
    page.el('settings-units-imperial').click();
    page.el('settings-region-us').click();
    assert.deepEqual(['settings-units-metric', 'settings-units-imperial', 'settings-region-uk', 'settings-region-us'].map((id) => page.el(id).getAttribute('aria-pressed')), ['false', 'true', 'false', 'true']);
    assert.deepEqual([kept(opened).units, kept(opened).region], ['imperial', 'us']);
  });
  await withLook({ storage: { [PREFS_KEY]: JSON.stringify({ units: 'furlongs', region: 'mars' }) } }, async (page) => {
    assert.equal(page.el('settings-units-metric').getAttribute('aria-pressed'), 'true');
    assert.equal(page.el('settings-region-uk').getAttribute('aria-pressed'), 'true');
  });
  assert.deepEqual(normalisePrefs(null), DEFAULT_PREFS);
  assert.deepEqual(normalisePrefs('x'), DEFAULT_PREFS);
  assert.deepEqual(normalisePrefs({ units: 'imperial', ribbon: 3 }), { ...DEFAULT_PREFS, units: 'imperial' });
});

test('F5: units and region change what the page shows: lengths, spellings and the date order', () => {
  assert.equal(lengthText(4, 'metric'), '4 m');
  assert.equal(lengthText(5.2, 'metric'), '5.2 m');
  assert.equal(lengthText(3.0, 'imperial'), '9 ft 10 in');
  assert.equal(lengthText(4, 'imperial'), '13 ft 1 in');
  assert.equal(lengthText(0.3048, 'imperial'), '1 ft');
  assert.equal(lengthText(0.1, 'imperial'), '4 in');
  assert.equal(sizeText(4, 3, 'imperial'), '13 ft 1 in by 9 ft 10 in');
  assert.equal(sizeText(4, 3, 'metric'), '4 m by 3 m');
  assert.equal(lengthText('x', 'metric'), '');
  assert.deepEqual(regionWords('uk'), { metre: 'metre', metres: 'metres', colour: 'colour', colours: 'colours' });
  assert.equal(regionWords('us').metres, 'meters');
  assert.equal(regionWords('us').colour, 'color');
  const day = new Date('2026-12-01T10:00:00Z');
  assert.equal(dateText(day, 'uk'), '01/12/2026');
  assert.equal(dateText(day, 'us'), '12/01/2026');
  assert.equal(dateText('nonsense', 'uk'), '');
  const attributes = {};
  applyAppearance({ setAttribute: (k, v) => { attributes[k] = v; } }, { textSize: 'large', reduceMotion: true });
  assert.deepEqual(attributes, { 'data-text-size': 'large', 'data-reduce-motion': 'yes' });
});

test('F5: "Reset everything" forgets every choice this browser kept and puts the page back to its start; the project is untouched', async () => {
  const storage = { [THEME_KEY]: 'light', [PREFS_KEY]: JSON.stringify({ ribbon: false, textSize: 'large', reduceMotion: true, units: 'imperial', region: 'us' }), ...savedSettings('auto') };
  await withLook({ storage }, async (page, opened) => {
    page.el('rail-settings').click();
    assert.equal(page.document.documentElement.getAttribute('data-text-size'), 'large');
    assert.equal(page.el('settings-level-auto').checked, true);
    page.el('settings-reset').click();
    for (const key of [THEME_KEY, PREFS_KEY, SETTINGS_KEY]) assert.equal(opened.recorder.data.has(key), false, `${key} is forgotten`);
    const root = page.document.documentElement;
    assert.equal(root.getAttribute('data-theme'), 'dark');
    assert.equal(root.getAttribute('data-text-size'), 'medium');
    assert.equal(root.getAttribute('data-reduce-motion'), 'no');
    assert.equal(page.el('settings-reduce-motion').checked, false);
    assert.equal(page.el('settings-units-metric').getAttribute('aria-pressed'), 'true');
    assert.equal(page.el('settings-region-uk').getAttribute('aria-pressed'), 'true');
    assert.equal(page.el('settings-level-ask').checked, true);
    assert.equal(page.el('ribbon-toggle').textContent, 'Hide ribbon');
    assert.match(page.el('settings-reset-done').textContent, /^Everything this browser kept was cleared/);
    assert.deepEqual(page.problemLines(), []);
  });
});

test('F5: the settings keep nothing about a project: with a project entered, only the three named keys are ever written', async () => {
  await withLook({}, async (page, opened) => {
    fillOwnProject(page);
    page.el('rail-settings').click();
    page.el('settings-units-imperial').click();
    page.el('settings-text-large').click();
    const keys = new Set(opened.recorder.writes.map(([k]) => k));
    assert.deepEqual([...keys].sort(), [PREFS_KEY]);
    for (const [, value] of opened.recorder.writes) assert.doesNotMatch(String(value), /My home|Living|Bedroom|warm oak/);
  });
});

// ---- F6: the Project page ---------------------------------------------------------------------------------------------------------

const fileOf = (text, name = 'my-project.json') => ({ name, size: text.length, text: async () => text });
async function chooseFile(page, file) {
  const input = page.el('project-file');
  input.files = [file];
  input.dispatch('change');
  await tick(20);
}
// The text of each floor name (in bold), room line and paragraph. A floor's own list item holds its rooms too, so it is not counted twice.
const textsIn = (node) => walk(node).filter((n) => (n.tagName === 'LI' && n.className !== 'summary-floor') || n.tagName === 'P' || n.tagName === 'STRONG').map((n) => n.textContent);
const openSummary = (page) => { page.el('rail-project').click(); page.el('project-view-summary').click(); };

test('F6: the Project page has a "Project summary" view beside the steps, with the name, the floors and rooms, the agents, the history and the file buttons', () => {
  const summary = html.slice(html.indexOf('<div id="project-summary"'), html.indexOf('<section id="page-agents"'));
  assert.deepEqual([...summary.matchAll(/<h2 id="summary-\w+-heading">([^<]+)<\/h2>/g)].map((m) => m[1]), ['Name', 'Floors and rooms', 'The agents', 'Version history', 'Project file']);
  assert.match(summary, /<button type="button" id="project-download" class="action-button"[^>]*>Download project as a file<\/button>/);
  assert.match(summary, /<button type="button" id="project-open" class="action-button"[^>]*>Open a project file<\/button>/);
  assert.match(summary, /Plans are concept designs, not construction documents\./);
  assert.match(summary, /never leaves it/);
  assert.match(html, /<button type="button" id="project-view-summary" class="tab-button" aria-pressed="false">Project summary<\/button>/);
  assert.match(css, /\.page-project\[data-view="summary"\] > :not\(\.project-views\):not\(\.project-summary\) \{ display: none; \}/);
});

test('F6: for the sample the summary shows its name, both floors with every room and its size, the eight agents done, and the 40-step history', async () => {
  const sample = JSON.parse(readDoc('sample-run.json'));
  await withLook({}, async (page) => {
    page.el('choose-sample').click();
    openSummary(page);
    assert.equal(page.el('page-project').getAttribute('data-view'), 'summary');
    assert.equal(page.el('project-view-summary').getAttribute('aria-pressed'), 'true');
    assert.equal(page.el('summary-name').textContent, 'Sample two-storey home');
    assert.match(page.el('summary-source').textContent, /^This is the sample project/);
    const lines = textsIn(page.el('summary-floors'));
    for (const floor of sample.floors) {
      assert.ok(lines.includes(floor.name), floor.name);
      for (const room of floor.rooms) assert.ok(lines.includes(`${room.name}: ${room.width} m by ${room.depth} m`), room.name);
    }
    const agents = walk(page.el('summary-agents')).filter((n) => n.className === 'summary-agent');
    assert.equal(agents.length, 8);
    assert.ok(agents.every((a) => /: Done/.test(a.textContent)), agents.map((a) => a.textContent).join(' | '));
    const versions = page.el('summary-versions').children;
    assert.equal(versions.length, sample.versions.length);
    assert.equal(versions[0].textContent, `Version 1: ${sample.versions[0].sentence}`);
    assert.equal(page.el('summary-versions-empty').textContent, `${sample.versions.length} changes, oldest first.`);
    // The sample is not the visitor's project, so it cannot be downloaded.
    assert.equal(page.el('project-download').disabled, true);
    assert.match(page.el('project-file-status').textContent, /^Start your own project to download it/);
    assert.deepEqual(page.problemLines(), []);
  });
});

test('F6: the summary follows Units and Region: feet and inches when imperial is chosen', async () => {
  await withLook({ storage: { [PREFS_KEY]: JSON.stringify({ units: 'imperial', region: 'us' }) } }, async (page) => {
    page.el('choose-sample').click();
    openSummary(page);
    const lines = textsIn(page.el('summary-floors'));
    assert.ok(lines.includes('Kitchen: 17 ft 1 in by 13 ft 1 in'), lines.join(' | '));
    assert.equal(page.el('summary-floors-empty').textContent, 'Sizes are shown in feet and inches. Change this in Settings.');
    page.el('rail-settings').click();
    page.el('settings-units-metric').click();
    page.el('settings-region-us').click();
    page.el('rail-project').click();
    page.el('project-view-summary').click();
    assert.ok(textsIn(page.el('summary-floors')).includes('Kitchen: 5.2 m by 4 m'));
    assert.equal(page.el('summary-floors-empty').textContent, 'Sizes are shown in meters. Change this in Settings.');
  });
});

test('F6: an own project is summarised as it is entered; after the run the history lists every change; the agents say what they did', async () => {
  await withLook({ storage: savedSettings('auto') }, async (page) => {
    page.el('rail-project').click();
    page.el('project-view-summary').click();
    assert.equal(page.el('summary-name').textContent, 'No project yet.');
    assert.equal(page.el('project-download').disabled, true);
    fillOwnProject(page);
    assert.equal(page.el('page-project').getAttribute('data-view'), 'work', 'a new screen shows the steps');
    page.el('project-view-summary').click();
    assert.equal(page.el('summary-name').textContent, 'My home');
    assert.match(page.el('summary-source').textContent, /^This is your project/);
    assert.deepEqual(textsIn(page.el('summary-floors')), ['Ground floor', 'Living: 4 m by 4 m', 'Bedroom: 4 m by 4 m']);
    assert.equal(page.el('summary-versions').children.length, 0);
    assert.match(page.el('summary-versions-empty').textContent, /starts when the design team has run/);
    assert.equal(page.el('project-download').disabled, false);
    page.el('project-view-work').click();
    stepButton(page).click();
    await runToEnd(page);
    openSummary(page);
    assert.ok(page.el('summary-versions').children.length > 0, 'the history lists the changes');
    assert.match(page.el('summary-versions').children[0].textContent, /^Version 1: /);
    const agents = walk(page.el('summary-agents')).filter((n) => n.className === 'summary-agent').map((n) => n.textContent);
    assert.equal(agents.length, 8);
    assert.ok(agents.every((a) => /: (Done|Switched off)/.test(a)), agents.join(' | '));
    assert.deepEqual(page.problemLines(), []);
  });
});

test('F6: "Download project as a file" makes a JSON file in the browser (a Blob and a download link), with no network call', async () => {
  await withLook({}, async (page) => {
    fillOwnProject(page, { placed: [{ type: 'sofa', name: 'Sofa', status: 'Locked', x: 20, y: 20, width: 200, depth: 90, room: 'Living' }] });
    openSummary(page);
    const anchors = [];
    const blobs = [];
    const makeElement = page.document.createElement.bind(page.document);
    page.document.createElement = (tag) => { const n = makeElement(tag); if (tag === 'a') anchors.push(n); return n; };
    const realCreate = URL.createObjectURL;
    const realRevoke = URL.revokeObjectURL;
    const revoked = [];
    URL.createObjectURL = (blob) => { blobs.push(blob); return realCreate(blob); };
    URL.revokeObjectURL = (address) => { revoked.push(address); realRevoke(address); };
    try {
      const fetchesBefore = page.log.filter((l) => l.startsWith('fetch:')).length;
      page.el('project-download').click();
      assert.equal(anchors.length, 1);
      assert.equal(anchors[0].getAttribute('download'), FILE_NAME);
      assert.match(anchors[0].getAttribute('href'), /^blob:/);
      assert.equal(blobs.length, 1);
      assert.equal(blobs[0].type, 'application/json');
      const file = JSON.parse(await blobs[0].text());
      assert.equal(file.format, PROJECT_FORMAT);
      assert.equal(file.version, 1);
      assert.equal(file.project.name, 'My home');
      assert.deepEqual(file.project.floors.map((f) => [f.name, f.rooms.map((r) => r.name)]), [['Ground floor', ['Living', 'Bedroom']]]);
      assert.deepEqual(file.project.overall, { notes: ['warm oak'], images: [] });
      assert.equal(file.project.placed.length, 1);
      assert.equal(file.project.placed[0].type, 'sofa');
      assert.match(file.savedAt, /^\d{4}-\d\d-\d\dT/);
      assert.match(file.note, /concept designs, not construction documents/);
      assert.match(page.el('project-file-status').textContent, /^Saved designforyou-project\.json on \d\d\/\d\d\/\d{4}\. It is a file on your own device and was not sent anywhere\./);
      await tick(5);
      assert.equal(revoked.length, 1, 'the temporary address is let go');
      assert.equal(page.log.filter((l) => l.startsWith('fetch:')).length, fetchesBefore, 'no web request was made');
      assert.deepEqual(page.problemLines(), []);
    } finally { URL.createObjectURL = realCreate; URL.revokeObjectURL = realRevoke; page.document.createElement = makeElement; }
  });
});

test('F6: a project file never holds images, and writing then reading gives the same project back (ids aside)', () => {
  const s = stateApi.createState();
  stateApi.setProjectName(s, 'Round trip');
  const floor = stateApi.addFloor(s, 'Ground floor').id;
  const a = stateApi.addRoom(s, floor, 'Living', 5, 4).id;
  stateApi.addRoom(s, floor, 'Kitchen', 3.5, 3);
  stateApi.addNote(s, 'overall', 'warm oak');
  stateApi.addNote(s, a, 'linen');
  stateApi.addImage(s, 'overall', { name: 'a.png', size: 5, type: 'image/png' }, 'blob:secret-preview');
  stateApi.setBrief(s, 'A calm home.');
  stateApi.addItem(s, { text: 'Oak floor', room: a, status: 'Locked', tag: 'warm oak' });
  const sofa = stateApi.addPlaced(s, { type: 'sofa', name: 'Sofa', room: a, status: 'Unsure', x: 10, y: 20 });
  stateApi.turnPlaced(s, sofa.id);
  stateApi.addPlaced(s, { type: 'dining table', name: 'Table', room: a, status: 'Locked', x: 200, y: 100 });
  s.tasteAnswers = { q1: 'a' };
  s.removedTags = ['linen'];
  const text = writeProjectFile(s, '2026-12-01T00:00:00.000Z');
  assert.doesNotMatch(text, /blob:secret-preview|a\.png/, 'no image is in the file');
  const result = readProjectFile(text, stateApi);
  assert.equal(result.ok, true, result.message);
  const back = result.state;
  assert.equal(result.savedAt, '2026-12-01T00:00:00.000Z');
  assert.deepEqual(summaryOfState(back), summaryOfState(s));
  assert.deepEqual(back.overall, { notes: ['warm oak'], images: [] });
  assert.deepEqual(Object.values(back.overrides).map((o) => o.notes), [['linen']]);
  assert.equal(back.brief, 'A calm home.');
  assert.deepEqual(back.items.map((i) => [i.text, i.status, i.tag]), [['Oak floor', 'Locked', 'warm oak']]);
  assert.deepEqual(back.placed.map((p) => [p.type, p.name, p.status, p.x, p.y, p.width, p.depth, p.turn]), s.placed.map((p) => [p.type, p.name, p.status, p.x, p.y, p.width, p.depth, p.turn]));
  assert.deepEqual(back.tasteAnswers, { q1: 'a' });
  assert.deepEqual(back.removedTags, ['linen']);
  assert.equal(writeProjectFile(back, '2026-12-01T00:00:00.000Z'), text, 'writing it again gives the same file');
});

test('F6: a file that is not a project, or that breaks a limit, is refused with a plain sentence and changes nothing', () => {
  const good = JSON.parse(writeProjectFile((() => { const s = stateApi.createState(); stateApi.setProjectName(s, 'Ok'); const f = stateApi.addFloor(s, 'G').id; stateApi.addRoom(s, f, 'Room', 4, 4); return s; })(), '2026-12-01T00:00:00.000Z'));
  const refuse = (value, pattern, label) => {
    const result = readProjectFile(typeof value === 'string' ? value : JSON.stringify(value), stateApi);
    assert.equal(result.ok, false, label);
    assert.match(result.message, pattern, label);
    assert.equal('state' in result, false, `${label}: no state is returned`);
  };
  refuse('', /empty/, 'empty');
  refuse('not json at all', /not a DesignForYou project file/, 'text');
  refuse('[1,2,3]', /not a DesignForYou project file/, 'a list');
  refuse({ format: 'something-else', version: 1, project: {} }, /not a DesignForYou project file/, 'wrong format');
  refuse({ ...good, version: 2 }, /different version/, 'wrong version');
  refuse({ ...good, project: { ...good.project, floors: 'no' } }, /no floors list/, 'floors not a list');
  refuse({ ...good, project: { ...good.project, name: 'x'.repeat(200) } }, /project name/, 'name too long');
  refuse({ ...good, project: { ...good.project, floors: [{ name: 'G', rooms: [{ name: 'R', width: -4, depth: 4 }] }] } }, /room in the file cannot be used/, 'negative room size');
  refuse({ ...good, project: { ...good.project, items: [{ text: 'x', room: 'nope', status: 'Locked', tag: '' }] } }, /item in the file cannot be used/, 'item in a room that is not there');
  refuse({ ...good, project: { ...good.project, placed: [{ type: 'spaceship', name: 'x', room: 'room-1', status: 'Locked' }] } }, /placed object in the file cannot be used/, 'a type that does not exist');
  refuse({ ...good, project: { ...good.project, tasteAnswers: { a: 5 } } }, /taste answer/, 'taste answer not text');
  refuse('x'.repeat(MAX_FILE_BYTES + 1), /too big/, 'too big');
  // A hostile key cannot change the shape of the project.
  const hostile = readProjectFile('{"format":"designforyou-project","version":1,"project":{"name":"A","floors":[],"tasteAnswers":{"__proto__":"x"}}}', stateApi);
  assert.equal(hostile.ok, false);
  assert.equal({}.polluted, undefined);
});

test('F6: "Open a project file" replaces the project with the file\'s, shows the first step, and says images are not in the file', async () => {
  const s = stateApi.createState();
  stateApi.setProjectName(s, 'Opened home');
  const floor = stateApi.addFloor(s, 'Level one').id;
  const room = stateApi.addRoom(s, floor, 'Studio', 6, 5).id;
  stateApi.addNote(s, 'overall', 'cold steel');
  stateApi.addItem(s, { text: 'Steel table', room, status: 'Unsure', tag: 'cold steel' });
  const text = writeProjectFile(s, '2026-12-01T00:00:00.000Z');
  await withLook({}, async (page) => {
    fillOwnProject(page);
    openSummary(page);
    // The button asks the file box to open its dialog.
    let dialogs = 0;
    const input = page.el('project-file');
    const realClick = input.click.bind(input);
    input.click = () => { dialogs += 1; realClick(); };
    page.el('project-open').click();
    assert.equal(dialogs, 1);
    page.document.defaultConfirms = [];
    globalThis.confirm = () => false;
    await chooseFile(page, fileOf(text));
    assert.equal(page.el('summary-name').textContent, 'My home', 'declined: nothing was replaced');
    assert.match(page.el('project-file-status').textContent, /^Nothing was changed\. Your project is as it was\./);
    globalThis.confirm = () => true;
    await chooseFile(page, fileOf(text, 'opened.json'));
    assert.equal(page.el('screen-setup').hidden, false, 'the first step is shown');
    assert.equal(page.el('project-name').value, 'Opened home');
    assert.ok(walk(page.el('floor-list')).some((n) => n._text === 'Level one'));
    assert.ok(walk(page.el('floor-list')).some((n) => /Studio/.test(n._text)));
    assert.equal(page.el('page-project').getAttribute('data-view'), 'work');
    page.el('project-view-summary').click();
    assert.equal(page.el('summary-name').textContent, 'Opened home');
    assert.deepEqual(textsIn(page.el('summary-floors')), ['Level one', 'Studio: 6 m by 5 m']);
    assert.match(page.el('project-file-status').textContent, /^Opened opened\.json\. Your images are not in the file/);
    assert.equal(page.el('project-file').value, '', 'the same file can be chosen again');
    assert.deepEqual(page.problemLines(), []);
  });
});

test('F6: a bad file leaves the project exactly as it was and says why, in the page (not only in the console)', async () => {
  await withLook({}, async (page) => {
    fillOwnProject(page);
    openSummary(page);
    globalThis.confirm = () => true;
    for (const [text, pattern] of [['nonsense', /not a DesignForYou project file/], ['{"format":"designforyou-project","version":9}', /different version/], ['', /empty/]]) {
      await chooseFile(page, fileOf(text));
      assert.match(page.el('project-file-status').textContent, pattern);
      assert.match(page.el('project-file-status').textContent, /Nothing was changed\.$/);
      assert.equal(page.el('project-file-status').className, 'hint file-status-bad');
      assert.equal(page.el('summary-name').textContent, 'My home');
    }
    await chooseFile(page, { name: 'big.json', size: MAX_FILE_BYTES + 1, text: async () => { throw new Error('must not be read'); } });
    assert.match(page.el('project-file-status').textContent, /too big/);
    await chooseFile(page, { name: 'locked.json', size: 5, text: async () => { throw new Error('denied'); } });
    assert.match(page.el('project-file-status').textContent, /could not be read/);
    assert.deepEqual(page.problemLines(), []);
  });
});

test('F6: the project file code never sends anything: no fetch, no address, no storage; the only web request of the page is the sample file', async () => {
  for (const name of ['workspace/project-file.js', 'workspace/project-page.js', 'workspace/preferences.js', 'workspace/settings-page.js']) {
    const code = readDoc(name).replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');
    assert.doesNotMatch(code, /\bfetch\s*\(|XMLHttpRequest|WebSocket|sendBeacon|https?:\/\/|localStorage|sessionStorage|indexedDB|FileReader|\.arrayBuffer\(|innerHTML/, name);
  }
  await withLook({}, async (page) => {
    fillOwnProject(page);
    openSummary(page);
    await chooseFile(page, fileOf(writeProjectFile(summaryStateForTest(), '2026-12-01T00:00:00.000Z')));
    assert.deepEqual(page.log.filter((l) => l.startsWith('fetch:')), ['fetch:sample-run.json']);
  });
});
function summaryStateForTest() {
  const s = stateApi.createState();
  stateApi.setProjectName(s, 'Elsewhere');
  stateApi.addRoom(s, stateApi.addFloor(s, 'Floor').id, 'Hall', 3, 3);
  return s;
}
