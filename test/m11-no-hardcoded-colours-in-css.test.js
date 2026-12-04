// M11 (C15): the workspace look writes no colour, size, radius or shadow of its own: every one is a token. This looks at the whole of app.css and, closely, at the M11 block.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const raw = readFileSync(new URL('../docs/app/app.css', import.meta.url), 'utf8');
const css = raw.replace(/\/\*[\s\S]*?\*\//g, '');
const m11 = raw.slice(raw.indexOf('/* ------------------------------------------------------------------ M11 styling B'), raw.indexOf('/* M4: the three Materials regions')).replace(/\/\*[\s\S]*?\*\//g, '');
const tokens = readFileSync(new URL('../docs/tokens.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const NAMED = /\b(white|black|red|green|blue|yellow|orange|purple|pink|brown|grey|gray|silver|gold|navy|teal|maroon|olive|lime|aqua|fuchsia|cyan|magenta|beige|ivory|tan|coral|salmon|crimson)\b/;

function declarations(text) {
  const out = [];
  for (const rule of text.matchAll(/([^{}@]+)\{([^{}]*)\}/g)) for (const d of rule[2].split(';')) {
    const at = d.indexOf(':');
    if (at > 0) out.push({ selector: rule[1].trim(), property: d.slice(0, at).trim(), value: d.slice(at + 1).trim() });
  }
  return out;
}

test('the_m11_block_exists_and_is_big', () => assert.ok(m11.length > 6000));

test('no_hex_rgb_hsl_or_named_colour_in_the_style_sheet_or_in_the_m11_block', () => {
  for (const text of [css, m11]) assert.doesNotMatch(text, /#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(|\bhwb\(|\blab\(|\blch\(|\bcolor\(/);
  for (const d of declarations(m11).filter((x) => /^(color|background|background-color|border|border-color|border-top|border-bottom|outline|fill|stroke|accent-color|box-shadow|filter)$/.test(x.property))) {
    assert.doesNotMatch(d.value.replace(/var\(--[\w-]+\)/g, ''), NAMED, `${d.selector} { ${d.property}: ${d.value} }`);
  }
});

test('every_colour_property_in_the_m11_block_takes_a_token_or_a_plain_keyword', () => {
  const COLOUR = /^(color|background|background-color|border|border-color|border-top|border-bottom|outline|fill|stroke|accent-color)$/;
  for (const d of declarations(m11).filter((x) => COLOUR.test(x.property))) {
    const rest = d.value.replace(/var\(--[\w-]+(?:, var\(--[\w-]+\))?\)/g, '').replace(/\b(none|transparent|currentColor|inherit|solid|dashed|auto|0)\b/g, '').replace(/[()]/g, '').replace(/[\s,]/g, '');
    assert.equal(rest, '', `${d.selector} { ${d.property}: ${d.value} }`);
  }
});

test('spacing_radius_type_size_shadow_and_time_come_from_tokens_in_the_whole_style_sheet', () => {
  const THEME_ONLY = /^(padding|padding-[a-z]+|margin|margin-[a-z]+|gap|row-gap|column-gap|border-radius|font-size|letter-spacing|box-shadow|transition|transition-duration|animation-delay|animation-duration|outline-offset)$/;
  for (const d of declarations(css).filter((x) => THEME_ONLY.test(x.property))) {
    const without = d.value.replace(/var\(--[\w-]+\)/g, '').replace(/calc\(/g, '(');
    assert.doesNotMatch(without, /\d*\.?\d+(px|rem|em|ms)\b/, `${d.selector} { ${d.property}: ${d.value} }`);
  }
});

test('the_only_new_colour_token_is_in_the_token_file_in_every_theme', () => {
  assert.equal([...tokens.matchAll(/--shade-ink:\s*#[0-9a-fA-F]{6};/g)].length, 3, 'dark, light and warm each define it');
  for (const re of [/\.b3-shadow \{ fill: var\(--shade-ink\)/, /\.b3-shade \{ fill: var\(--shade-ink\)/]) assert.match(css, re);
});

test('the_style_sheet_has_no_font_rule_and_the_pages_have_no_inline_style', () => {
  assert.doesNotMatch(css, /@font-face|@import|font-family:\s*(?!var\()\S/);
  for (const page of ['app.html', 'index.html']) assert.doesNotMatch(readFileSync(new URL(`../docs/${page}`, import.meta.url), 'utf8'), /\sstyle=|<style/);
  for (const f of ['views.js', 'app.js']) assert.doesNotMatch(readFileSync(new URL(`../docs/app/${f}`, import.meta.url), 'utf8').replace(/\/\/.*$/gm, ''), /\.style\.|setAttribute\('style'|\sstyle="/, f);
});

test('the_look_still_has_the_parts_the_prompt_names', () => {
  for (const re of [/#topbar \{/, /\.agent-badge \{/, /\.step\.current \{/, /\.room-switch a\[aria-current="page"\]/, /\.sticker \{/, /\.swatch\[aria-pressed="true"\] \{[^}]*box-shadow: 0 0 0 var\(--focus-width\) var\(--focus\)/,
    /\[data-rating="love"\]\[aria-pressed="true"\]/, /\[data-rating="like"\]\[aria-pressed="true"\]/, /\[data-rating="not-for-me"\]\[aria-pressed="true"\]/, /\.msg-you \{/, /\.msg-chat \{/, /#chat-banner \{/, /\.chat-mic \{/, /#plan-waiting, #build-waiting/]) assert.match(css, re, String(re));
});
