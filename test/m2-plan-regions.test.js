// M2 (C3): the Plan step shows three regions side by side, each with a stable data-region: stickers, plan2d, properties.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as store from '../docs/app/project-store.js?v=C15';
import { screenHtml } from '../docs/app/views.js?v=C15';
import { parseHash } from '../docs/app/routes.js?v=C15';


test('three_regions_in_order_inside_the_plan_step', () => {
  const p = store.create({ name: 'Flat', rooms: ['living', 'bedroom'] }).project;
  const html = screenHtml(parseHash(`#/workspace/${p.id}/living`));
  const plan = html.slice(html.indexOf('data-step="plan"'), html.indexOf('data-step="build"'));
  assert.deepEqual([...plan.matchAll(/<section data-region="([^"]+)"/g)].map((m) => m[1]), ['stickers', 'plan2d', 'properties']);
  assert.match(plan, /<section data-region="stickers"[^>]*><h4>Stickers<\/h4>/);
  assert.match(plan, /<section data-region="properties"[^>]*><h4>Room properties<\/h4>/);
  assert.match(plan, /<div id="stickers-empty" data-placeholder="empty"><\/div>/);
  assert.match(plan, /<div class="plan-regions" id="plan-regions">/);
  store.remove(p.id);
});

test('the_plan_step_is_the_one_shown', () => {
  const html = screenHtml(parseHash('#/workspace/apartment/living'));
  assert.match(html, /<div class="step-frame" data-step="plan">/);
  assert.match(html, /<div class="step-frame" data-step="build" hidden>/);
  assert.match(html, /<div class="step-frame" data-step="materials" hidden>/);
});

test('build_and_materials_stay_empty_frames', () => {
  const html = screenHtml(parseHash('#/workspace/apartment/living'));
  for (const [step, label] of [['build', 'Build'], ['materials', 'Materials']]) {
    assert.ok(html.includes(`<div class="step-frame" data-step="${step}" hidden><h3>${label}</h3><p class="step-note">${label}: placeholder, built later</p></div>`), step);
  }
});

test('regions_sit_side_by_side_with_only_minimum_layout_css', () => {
  const css = readFileSync(new URL('../docs/app/app.css', import.meta.url), 'utf8');
  const block = css.slice(css.indexOf('/* M2'));
  assert.match(block, /\.plan-regions \{ display: flex;/);
  assert.equal((block.match(/\{/g) || []).length, 3, 'three small rules');
  assert.doesNotMatch(block, /color|background|font|shadow|border|radius|animation|transition/);
});

test('no_new_css_file_and_tokens_untouched', () => {
  const html = readFileSync(new URL('../docs/app.html', import.meta.url), 'utf8');
  assert.deepEqual(html.match(/href="[^"]*\.css[^"]*"/g), ['href="tokens.css?v=C15"', 'href="app/app.css?v=C15"']);
});
