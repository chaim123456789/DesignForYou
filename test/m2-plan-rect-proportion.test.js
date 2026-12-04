// M2 (C4): the plan2d area draws a plain rectangle in inline SVG, in the right proportion, labelled "W × L m".
import test from 'node:test';
import assert from 'node:assert/strict';
import * as store from '../docs/app/project-store.js?v=C10';
import { screenHtml } from '../docs/app/views.js?v=C10';
import { parseHash } from '../docs/app/routes.js?v=C10';

function draw(w, l) {
  const p = store.create({ name: 'R', rooms: ['living'] }).project;
  assert.equal(store.setRoomSize(p.id, 'living', { w: String(w), l: String(l), h: '3' }).ok, true);
  const html = screenHtml(parseHash(`#/workspace/${p.id}/living`));
  store.remove(p.id);
  return /<section data-region="plan2d"[\s\S]*?<\/section>/.exec(html)[0];
}

test('the_rectangle_has_the_proportion_of_width_to_length', () => {
  for (const [w, l] of [[5, 4], [4, 5], [20, 1.5], [1.5, 20], [7.25, 3.1], [3, 3]]) {
    const area = draw(w, l);
    const rect = /<rect id="plan-rect" x="10" y="10" width="([\d.]+)" height="([\d.]+)"/.exec(area);
    assert.ok(rect, `${w} x ${l}`);
    assert.ok(Math.abs(Number(rect[1]) / Number(rect[2]) - w / l) < 0.01, `${w} x ${l}: ${rect[1]} / ${rect[2]}`);
    const view = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(area);
    assert.ok(Number(view[1]) >= Number(rect[1]) + 20 && Number(view[2]) >= Number(rect[2]) + 20, 'the rectangle fits in the view');
  }
});

test('the_label_reads_W_x_L_m_and_the_svg_is_inline_and_plain', () => {
  const area = draw(5, 4.25);
  assert.match(area, /<text id="plan-label"[^>]*>5 × 4\.25 m<\/text>/);
  assert.match(area, /^<section[^>]*><div id="plan2d-body"><svg id="plan-svg"/);
  assert.equal((area.match(/<rect /g) || []).length, 1);
  assert.doesNotMatch(area, /<img|<image|<canvas|href=|<script|style=/);
});
