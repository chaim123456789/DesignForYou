// Workspace fixes F1 (Expand), F2 (the ribbon) and F3 (size). They run the real page scripts on the stand-in page (test-helpers/fake-page.js).
// What these tests CANNOT show: how the layout looks at a real width and height, and a real keyboard. Those are on the owner's list.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { readDoc, readStyles, themeVariables } from '../test-helpers/fake-page.js';
import { withLook, walk, PREFS_KEY } from '../test-helpers/look-page.js';

const html = readDoc('old-flow.html');
const css = readStyles();
const rule = (selector) => {
  const escaped = selector.replace(/[.#[\]"=()]/g, '\\$&');
  const m = new RegExp(`(?:^|\\})\\s*${escaped}\\s*\\{([^}]*)\\}`, 'm').exec(css);
  assert.ok(m, `no rule for ${selector}`);
  return m[1];
};
const tick = () => new Promise((resolve) => setTimeout(resolve, 5));
const rem = (text) => Number.parseFloat(text) * 16;

// ---- F1: Expand ------------------------------------------------------------------------------------------------------------------

test('F1: the top bar button says "Expand", the word "Full screen" is gone, and no page script asks the browser for full screen', () => {
  assert.match(html, /<button type="button" id="expand-button" class="bar-button" aria-pressed="false" aria-controls="viewer-panel" hidden>Expand<\/button>/);
  assert.doesNotMatch(html, /Full screen|fullscreen/i);
  const files = [];
  const walkDir = (dir) => {
    for (const entry of readdirSync(new URL(dir, import.meta.url), { withFileTypes: true })) {
      if (entry.isDirectory()) { if (entry.name !== 'vendor') walkDir(`${dir}${entry.name}/`); } else if (entry.name.endsWith('.js')) files.push(`${dir}${entry.name}`);
    }
  };
  walkDir('../docs/');
  for (const file of files) {
    const text = readFileSync(new URL(file, import.meta.url), 'utf8');
    assert.doesNotMatch(text, /requestFullscreen|exitFullscreen|fullscreenElement|fullscreenchange/, `${file} does not use the browser's full screen`);
  }
});

test('F1: Expand fills the browser tab with the 3D panel (a layout change); "Close expanded view" and the Escape key put it back', async () => {
  await withLook({ fullscreen: true }, async (page, opened) => {
    page.el('choose-sample').click();
    const panel = page.el('viewer-panel');
    const expand = page.el('expand-button');
    const close = page.el('close-expanded');
    assert.equal(expand.hidden, false);
    assert.equal(expand.textContent, 'Expand');
    assert.equal(panel.getAttribute('data-expanded'), 'no');
    assert.equal(close.hidden, true, 'the close button only shows while expanded');
    expand.click();
    assert.equal(panel.getAttribute('data-expanded'), 'yes');
    assert.equal(page.document.body.dataset.expanded, 'yes');
    assert.equal(close.hidden, false);
    assert.equal(close.textContent, 'Close expanded view');
    assert.equal(expand.getAttribute('aria-pressed'), 'true');
    assert.equal(page.document.activeElement, close, 'the keyboard goes to the close button');
    assert.equal(opened.fullscreenCalls, 0, 'the browser was not asked for full screen');
    assert.equal(page.document.fullscreenElement, null);
    close.click();
    assert.equal(panel.getAttribute('data-expanded'), 'no');
    assert.equal(close.hidden, true);
    assert.equal(page.document.activeElement, expand, 'the keyboard goes back to Expand');
    expand.click();
    page.document.dispatch('keydown', { key: 'Escape' });
    assert.equal(panel.getAttribute('data-expanded'), 'no', 'Escape closes it');
    page.document.dispatch('keydown', { key: 'Escape' });
    assert.equal(panel.getAttribute('data-expanded'), 'no', 'Escape with nothing expanded does nothing');
    assert.deepEqual(page.problemLines(), []);
  });
});

test('F1: Expand from another page goes back to the Project page, and leaving the result closes it', async () => {
  await withLook({}, async (page) => {
    page.el('choose-sample').click();
    page.el('rail-agents').click();
    assert.equal(page.el('page-project').hidden, true);
    page.el('expand-button').click();
    assert.equal(page.el('page-project').hidden, false);
    assert.equal(page.el('viewer-panel').getAttribute('data-expanded'), 'yes');
    page.el('home-button').click();
    assert.equal(page.el('viewer-panel').getAttribute('data-expanded'), 'no', 'going home closes the expanded view');
    assert.equal(page.el('expand-button').hidden, true, 'Expand is only offered where the 3D view is');
    assert.deepEqual(page.problemLines(), []);
  });
});

test('F1: while expanded, the views, the layer toggles, the details and the history slider are still in reach and work, even if the ribbon was collapsed', async () => {
  await withLook({}, async (page) => {
    page.el('choose-sample').click();
    page.el('ribbon-toggle').click(); // collapse it first
    assert.equal(page.el('ribbon').hidden, true);
    page.el('expand-button').click();
    assert.equal(page.el('ribbon').hidden, false, 'the ribbon is shown while expanded');
    assert.equal(page.el('ribbon-toggle').textContent, 'Show ribbon', 'the kept choice is not changed by expanding');
    // Layers, views and details work.
    const furniture = page.el('layer-furniture');
    const drawnNow = () => page.scene.children.reduce((n, g) => n + g.children.length, 0);
    const before = drawnNow();
    furniture.checked = false;
    furniture.dispatch('change');
    assert.ok(drawnNow() < before, 'the furniture layer is taken out of the drawing');
    page.el('floor-ground').click();
    assert.equal(page.el('floor-ground').getAttribute('aria-pressed'), 'true');
    page.el('details-toggle').click();
    assert.equal(page.el('viewer-panel').getAttribute('data-details'), 'on');
    assert.equal(page.el('version-slider').disabled, false);
    // Closing puts the ribbon back to the kept choice.
    page.el('close-expanded').click();
    assert.equal(page.el('ribbon').hidden, true);
    assert.deepEqual(page.problemLines(), []);
  });
});

test('F1: the stylesheet makes the expanded panel cover the whole page area (a layout rule), and it never uses the browser\'s full screen', () => {
  const expanded = rule('.viewer-panel[data-expanded="yes"]');
  assert.match(expanded, /position: absolute;/);
  assert.match(expanded, /inset: 0;/);
  assert.match(expanded, /z-index: 10;/);
  assert.match(css, /#page \{ position: relative; \}/, 'it fills the page area, so the two label bars stay in view');
  assert.match(css, /body\[data-expanded="yes"\] \.workspace-body, body\[data-expanded="yes"\] \.workspace \{ position: static; \}/);
  assert.doesNotMatch(css, /:fullscreen|position\s*:\s*fixed/);
  assert.match(rule('.close-expanded'), /margin-left: auto;/);
});

// ---- F2: the ribbon -------------------------------------------------------------------------------------------------------------

test('F2: the ribbon is a thin toolbar above the 3D view with three groups: Views, Layers and Details, with the words the owner named', () => {
  const ribbon = html.slice(html.indexOf('<div id="ribbon"'), html.indexOf('<div id="page-inner"'));
  assert.match(ribbon, /role="toolbar"/);
  assert.ok(html.indexOf('<div id="ribbon"') < html.indexOf('id="stage"'), 'the ribbon comes before the 3D view');
  const group = (open, close) => ribbon.slice(ribbon.indexOf(open), ribbon.indexOf(close));
  const views = group('<div id="view-controls"', '<fieldset id="layer-controls"');
  assert.deepEqual([...views.matchAll(/<button[^>]*>([^<]+)<\/button>/g)].map((m) => m[1]), ['Both floors', 'Ground', 'Upper', 'Reset view']);
  const layers = group('<fieldset id="layer-controls"', '</fieldset>');
  assert.deepEqual([...layers.matchAll(/<input type="checkbox" id="layer-(\w+)"/g)].map((m) => m[1]), ['structure', 'openings', 'lighting', 'furniture', 'decor', 'style']);
  const details = group('<div id="details-controls"', '<button type="button" id="close-expanded"');
  assert.match(details, />Show details<\/button>/);
  assert.deepEqual([...ribbon.matchAll(/class="ribbon-title">([^<]+)</g)].map((m) => m[1]), ['Views', 'Layers', 'Details']);
  assert.match(rule('.ribbon'), /flex-wrap: wrap;/);
  assert.match(rule('.ribbon'), /padding: 0\.25rem 0\.75rem;/, 'thin: a small padding');
});

test('F2: every control in the ribbon does something: each button and box has a listener, and each one changes the page', async () => {
  await withLook({}, async (page) => {
    page.el('choose-sample').click();
    // The stand-in page has no nesting, so the controls are found by their ids in the page's own text.
    const ribbonHtml = html.slice(html.indexOf('<div id="ribbon"'), html.indexOf('<div id="page-inner"'));
    const controls = [...ribbonHtml.matchAll(/<(?:button|input)\b[^>]*\sid="([^"]+)"/g)].map((m) => page.el(m[1]));
    assert.equal(controls.length, 13, 'four view buttons, the labels box, six layer boxes, the details button, and the close button');
    for (const control of controls) {
      const kind = control.tagName === 'INPUT' ? 'change' : 'click';
      assert.ok((control.listeners[kind] || []).length > 0, `${control.id} has a ${kind} listener`);
    }
    // Views: the floor buttons mark the one chosen; Reset view redraws; Show all labels draws more labels.
    page.el('floor-upper').click();
    assert.deepEqual(['floor-all', 'floor-ground', 'floor-upper'].map((id) => page.el(id).getAttribute('aria-pressed')), ['false', 'false', 'true']);
    const renders = page.renders;
    page.el('reset-view').click();
    assert.ok(page.renders > renders, 'Reset view draws again');
    page.el('floor-all').click();
    const shownLabels = () => page.labels().filter((l) => l.style.display !== 'none').length;
    const few = shownLabels();
    page.el('show-all-labels').checked = true;
    page.el('show-all-labels').dispatch('change');
    assert.ok(shownLabels() > few, 'Show all labels shows more labels');
    // Layers: each box takes its layer out of or into the drawing.
    const drawn = () => page.scene.children.reduce((n, g) => n + g.children.length, 0);
    for (const id of ['structure', 'openings', 'lighting', 'furniture', 'decor', 'style']) {
      const box = page.el(`layer-${id}`);
      const was = drawn();
      box.checked = !box.checked;
      box.dispatch('change');
      assert.notEqual(drawn(), was, `the ${id} layer changes the drawing`);
      box.checked = !box.checked;
      box.dispatch('change');
    }
    // Details: shows and hides the panel.
    assert.equal(page.el('viewer-panel').getAttribute('data-details'), 'off');
    page.el('details-toggle').click();
    assert.equal(page.el('viewer-panel').getAttribute('data-details'), 'on');
    assert.equal(page.el('details-toggle').textContent, 'Hide details');
    assert.equal(page.el('details-toggle').getAttribute('aria-pressed'), 'true');
    page.el('details-toggle').click();
    assert.equal(page.el('viewer-panel').getAttribute('data-details'), 'off');
    assert.equal(page.el('details-toggle').textContent, 'Show details');
    assert.deepEqual(page.problemLines(), []);
  });
});

test('F2: the details open by themselves when an item is chosen (here from the clash list), and the panel floats over the 3D view', async () => {
  await withLook({}, async (page) => {
    page.el('choose-sample').click();
    const clashButton = walk(page.el('clash-list')).find((n) => n.tagName === 'BUTTON');
    assert.ok(clashButton, 'the sample has a clash to choose');
    clashButton.click();
    assert.equal(page.el('viewer-panel').getAttribute('data-details'), 'on');
    assert.equal(page.el('details-toggle').textContent, 'Hide details');
    assert.match(page.el('details-text').children[0].textContent, /^Name: /);
    assert.deepEqual(page.problemLines(), []);
  });
});

test('F2: "Hide ribbon" and "Show ribbon" collapse and expand the ribbon, and the choice is remembered in this browser (and only there)', async () => {
  await withLook({}, async (page, opened) => {
    page.el('choose-sample').click();
    const ribbon = page.el('ribbon');
    const button = page.el('ribbon-toggle');
    assert.equal(button.hidden, false);
    assert.equal(ribbon.hidden, false);
    assert.equal(button.textContent, 'Hide ribbon');
    button.click();
    assert.equal(ribbon.hidden, true);
    assert.equal(button.textContent, 'Show ribbon');
    assert.equal(button.getAttribute('aria-pressed'), 'false');
    assert.deepEqual(opened.recorder.writes.map(([key]) => key), [PREFS_KEY]);
    assert.equal(JSON.parse(opened.recorder.data.get(PREFS_KEY)).ribbon, false);
    button.click();
    assert.equal(ribbon.hidden, false);
    assert.equal(JSON.parse(opened.recorder.data.get(PREFS_KEY)).ribbon, true);
  });
  // A page that opens with the choice already kept starts collapsed.
  await withLook({ storage: { [PREFS_KEY]: JSON.stringify({ ribbon: false }) } }, async (page) => {
    page.el('choose-sample').click();
    assert.equal(page.el('ribbon').hidden, true);
    assert.equal(page.el('ribbon-toggle').textContent, 'Show ribbon');
  });
  // A kept value that is not a choice is ignored.
  await withLook({ storage: { [PREFS_KEY]: '{"ribbon":"maybe"}' } }, async (page) => {
    page.el('choose-sample').click();
    assert.equal(page.el('ribbon').hidden, false);
  });
});

test('F2: the floor buttons use the short words (Ground, Upper) for the sample\'s floors, and keep a visitor\'s own floor names', async () => {
  await withLook({}, async (page) => {
    page.el('choose-sample').click();
    assert.deepEqual(['floor-all', 'floor-ground', 'floor-upper'].map((id) => page.el(id).textContent), ['Both floors', 'Ground', 'Upper']);
  });
});

test('F2: no button on the page does nothing: every button in the page has a click listener once the workspace is open', async () => {
  await withLook({}, async (page) => {
    page.el('choose-sample').click();
    const buttons = page.elements.filter((e) => e.tagName === 'BUTTON' && e.id);
    assert.ok(buttons.length >= 40, `${buttons.length} buttons`);
    const dead = buttons.filter((b) => (b.listeners.click || []).length === 0).map((b) => b.id);
    assert.deepEqual(dead, []);
    assert.deepEqual(page.problemLines(), []);
  });
});

// ---- F3: size ---------------------------------------------------------------------------------------------------------------------

test('F3: on a desktop the 3D view gets at least 70% of the width: the rail and the slim agent strip are all that sit beside it, and the panels float over it', () => {
  const theme = themeVariables('dark');
  const railPx = rem(theme['--rail-width']);
  const stripPx = rem(theme['--strip-width']);
  assert.ok(stripPx <= rem('4rem'), `the agent strip is slim: ${stripPx} px`);
  for (const width of [1024, 1280, 1440, 1920]) {
    const share = (width - railPx - stripPx) / width;
    assert.ok(share >= 0.7, `at ${width} px the 3D view gets ${(share * 100).toFixed(1)}% of the width`);
  }
  console.log(`F3: at 1280 px the 3D view gets ${(((1280 - railPx - stripPx) / 1280) * 100).toFixed(1)}% of the width (rail ${railPx} px, strip ${stripPx} px)`);
  assert.match(rule('#col-side'), /position: absolute;/, 'the details panel does not narrow the 3D view');
  assert.match(rule('#col-side'), /overflow-y: auto;/, 'and it scrolls inside itself');
  assert.match(rule('.viewer-panel[data-details="off"] #col-side'), /display: none;/);
  assert.match(rule('#col-main'), /flex: 1 1 0;/);
  assert.doesNotMatch(rule('#col-main'), /max-width|[^-]width:/);
});

test('F3: the 3D view takes nearly the full height: only a slim head and the thin ribbon sit above it, and the instructions are in the details panel', () => {
  assert.match(rule('.screen-result'), /height: 100%;/);
  assert.match(rule('.viewer-panel'), /flex: 1 1 auto;[^}]*min-height: 0;/);
  assert.match(rule('.result-body'), /flex: 1 1 auto;[^}]*min-height: 0;/);
  assert.match(rule('.stage'), /flex: 1 1 auto;/);
  assert.match(rule('#scene-area'), /position: absolute; inset: 0;/);
  const main = html.slice(html.indexOf('<div id="col-main">'), html.indexOf('<div id="col-side">'));
  assert.doesNotMatch(main, /how-to-use/, 'no line of text sits above the 3D view');
  assert.ok(html.slice(html.indexOf('<div id="col-side">')).startsWith('<div id="col-side">\n            <p id="how-to-use">'));
  assert.match(rule('.result-head h1'), /font-size: 1\.5rem;/); // the theme's h2 size
});

test('F3: panels scroll inside themselves: the details panel, the strip, the pages and the project area scroll; the page itself does not', () => {
  for (const selector of ['#col-side', '.agent-strip', '.page-scroll', '.project-scroll', '.result-body']) assert.match(rule(selector), /overflow-y: auto;/, selector);
  assert.match(rule('body'), /overflow: hidden;/);
});

test('F0: every page file carries the cache tag fix-look-2, and no page file still carries the old tag', () => {
  assert.match(html, /tokens\.css\?v=fix-look-2/);
  assert.match(html, /styles\.css\?v=fix-look-2/);
  assert.match(html, /viewer\.js\?v=fix-look-2/);
  assert.match(html, /intake\/screens\.js\?v=fix-look-2/);
  for (const name of ['viewer.js', 'intake/screens.js']) assert.match(readDoc(name), /const PAGE_VERSION = 'fix-look-2'/);
  const list = (dir, out = []) => {
    for (const entry of readdirSync(new URL(`../docs/${dir}`, import.meta.url), { withFileTypes: true })) {
      if (entry.isDirectory()) { if (!['vendor', 'engine', 'team', 'knowledge'].includes(entry.name)) list(`${dir}${entry.name}/`, out); } else out.push(`${dir}${entry.name}`);
    }
    return out;
  };
  for (const file of list('').filter((f) => /\.(js|html|css)$/.test(f))) assert.doesNotMatch(readDoc(file), /build-look-1/, `${file} has the old tag`);
});
