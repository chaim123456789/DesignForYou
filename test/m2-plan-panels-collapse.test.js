// M2 (C3): the left and right panels each have a collapse / expand button. The regions stay in the page.
import test from 'node:test';
import assert from 'node:assert/strict';
import { CONFIG } from '../docs/app/config.js?v=C17';
import { createState, dispatch } from '../docs/app/workspace-state.js?v=C17';
import { workspaceHtml } from '../docs/app/views.js?v=C17';
import { projectById } from '../docs/app/routes.js?v=C17';

const plan = { project: projectById('apartment'), room: 'living' };
const draw = (state) => workspaceHtml(state, CONFIG, plan);
const body = (html, region) => new RegExp(`<div id="${region}-body"([^>]*)>`).exec(html)[1];

test('both_panels_start_open_with_a_button_each', () => {
  const html = draw(createState(CONFIG));
  assert.match(html, /<button type="button" data-action="toggle-panel" data-id="left" aria-expanded="true" aria-controls="stickers-body">Collapse<\/button>/);
  assert.match(html, /<button type="button" data-action="toggle-panel" data-id="right" aria-expanded="true" aria-controls="properties-body">Collapse<\/button>/);
  assert.equal(body(html, 'stickers'), '');
  assert.equal(body(html, 'properties'), '');
});

test('left_collapses_and_expands_alone', () => {
  const state = createState(CONFIG);
  assert.equal(dispatch(state, { type: 'toggle-panel', id: 'left' }, CONFIG), true);
  let html = draw(state);
  assert.equal(body(html, 'stickers'), ' hidden');
  assert.equal(body(html, 'properties'), '');
  assert.match(html, /data-id="left" aria-expanded="false"[^>]*>Expand<\/button>/);
  dispatch(state, { type: 'toggle-panel', id: 'left' }, CONFIG);
  html = draw(state);
  assert.equal(body(html, 'stickers'), '');
});

test('right_collapses_and_expands_alone_and_keeps_the_regions', () => {
  const state = createState(CONFIG);
  dispatch(state, { type: 'toggle-panel', id: 'right' }, CONFIG);
  const html = draw(state);
  assert.equal(body(html, 'properties'), ' hidden');
  assert.equal(body(html, 'stickers'), '');
  assert.deepEqual([...html.matchAll(/<section data-region="([^"]+)"/g)].map((m) => m[1]), ['stickers', 'plan2d', 'properties']);
  assert.match(html, /data-id="right" aria-expanded="false"[^>]*>Expand<\/button>/);
});

test('an_unknown_panel_changes_nothing', () => {
  const state = createState(CONFIG);
  assert.equal(dispatch(state, { type: 'toggle-panel', id: 'centre' }, CONFIG), false);
  assert.deepEqual(state.panels, { left: true, right: true });
});

test('the_centre_region_has_no_collapse_button', () => {
  const html = draw(createState(CONFIG));
  const centre = /<section data-region="plan2d"[\s\S]*?<\/section>/.exec(html)[0];
  assert.doesNotMatch(centre, /toggle-panel/);
});
