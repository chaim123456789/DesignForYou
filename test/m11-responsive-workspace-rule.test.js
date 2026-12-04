// M11 (C15) Part H: at 390 px wide the workspace panels stack, the top bar and the build header wrap, and nothing scrolls sideways. This checks the rules (no browser was run).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../docs/app/app.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const mediaBlocks = [...css.matchAll(/@media \(max-width: ([\d.]+)rem\) \{([\s\S]*?)\n\}/g)].map((m) => ({ rem: Number(m[1]), body: m[2] }));

test('there_are_narrow_screen_blocks_that_reach_390_px', () => {
  assert.ok(mediaBlocks.length >= 2, 'one from M10 and one from M11');
  for (const b of mediaBlocks) assert.ok(b.rem * 16 >= 390, `${b.rem}rem`);
});

test('the_plan_and_materials_panels_stack_and_the_top_bar_becomes_a_column', () => {
  const all = mediaBlocks.map((b) => b.body).join('\n');
  assert.match(all, /\.plan-regions, \.materials-regions \{ flex-direction: column; align-items: stretch; \}/);
  assert.match(all, /#topbar \{ flex-direction: column; align-items: stretch; \}/);
  assert.match(all, /\.step \{ min-width: 0; flex: 1 1 auto; \}/);
});

test('rows_that_hold_buttons_wrap_instead_of_overflowing', () => {
  for (const re of [/#topbar \{ display: flex; flex-wrap: wrap;/, /#topbar-buttons \{ display: flex; flex-wrap: wrap;/, /\.build-header \{ display: flex; flex-wrap: wrap;/, /\.build-3d-tools \{ display: flex; flex-wrap: wrap;/, /\.materials-tabs \{ display: flex; flex-wrap: wrap;/, /\.rate-group \{ display: flex; flex-wrap: wrap;/, /\.room-switch ul \{ display: flex; flex-wrap: wrap;/, /#agent-badges \{ display: flex; flex-wrap: wrap;/, /\.chat-form \{ flex-wrap: wrap;/]) assert.match(css, re, String(re));
});

test('grids_use_a_min_so_a_column_is_never_wider_than_the_screen', () => {
  for (const m of css.matchAll(/grid-template-columns:\s*repeat\((?:auto-fit|auto-fill), minmax\(([^;]+)\)\);/g)) assert.match(m[1], /^min\(100%, /, m[1]);
  assert.ok([...css.matchAll(/repeat\(auto-fill, minmax\(min\(100%, /g)].length >= 3);
});

test('wide_things_are_held_inside_their_box', () => {
  assert.match(css, /svg, img, textarea, select, input \{ max-width: 100%; \}/);
  assert.match(css, /#build-3d \{ overflow: hidden;/);
  assert.match(css, /#build-3d-svg \{ display: block; margin: 0 auto; max-width: 100%;/);
  assert.match(css, /\[data-region\] \{ box-sizing: border-box;/);
  assert.match(css, /\.msg \{ box-sizing: border-box; max-width: 85%;/);
  assert.doesNotMatch(css, /(^|[;{\s])(min-)?width:\s*\d+(\.\d+)?(px|rem)/, 'no fixed width on a rule');
});

test('the_wide_screen_workspace_grid_is_untouched', () => {
  assert.match(css, /@media \(min-width: 56rem\) \{\s*\.workspace-grid \{ height: calc\(100dvh - var\(--app-chrome\)\);/);
});
