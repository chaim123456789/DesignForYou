// M10 (C14) Part C: the top nav (Profile / Projects / Settings) is spread evenly and centred in a max-width container, not all on the left.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadApp } from './helpers/stub-dom.js';

const css = readFileSync(new URL('../docs/app/app.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const body = (selector) => [...css.matchAll(/([^{}@]+)\{([^{}]*)\}/g)].filter((m) => m[1].split(',').map((x) => x.trim()).includes(selector)).map((m) => m[2]).join(' ');

test('the_nav_list_is_a_flex_row_spread_evenly', () => {
  const rule = body('.top-nav');
  assert.match(rule, /display:\s*flex/);
  assert.match(rule, /justify-content:\s*space-(evenly|between|around)/);
  assert.doesNotMatch(rule, /justify-content:\s*(flex-start|start|left)/);
});

test('it_is_centred_in_a_container_with_a_maximum_width_from_a_token', () => {
  for (const selector of ['#top-nav', '.top-nav']) {
    const rule = body(selector);
    assert.match(rule, /max-width:\s*var\(--[\w-]+\)/, `${selector} has a max width`);
    assert.match(rule, /margin:\s*[^;]*\bauto\b/, `${selector} is centred`);
  }
});

test('the_three_items_share_the_width_equally_and_their_text_is_centred', () => {
  const rule = body('.top-nav li');
  assert.match(rule, /flex:\s*1 1 0/);
  assert.match(rule, /text-align:\s*center/);
});

test('the_old_left_aligned_wrapping_nav_rule_is_gone', () => {
  assert.doesNotMatch(body('.top-nav'), /flex-wrap:\s*wrap/);
});

test('the_nav_markup_still_has_exactly_the_three_links_in_order', async () => {
  const app = await loadApp({ hash: '#/home' });
  assert.deepEqual(app.$$('#top-nav a').map((a) => [a.textContent, a.attrs.href]), [['Profile', '#/profile'], ['Projects', '#/projects'], ['Settings', '#/settings']]);
  assert.equal(app.$('#top-nav').attrs['aria-label'], 'Main');
  assert.equal(app.$('#top-nav ul').attrs.class, 'top-nav');
});
