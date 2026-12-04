// M10 (C14): app.css writes no colour, font, spacing, radius, type size or shadow of its own: every one comes from a token.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../docs/app/app.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const NAMED = /\b(white|black|red|green|blue|yellow|orange|purple|pink|brown|grey|gray|silver|gold|navy|teal|maroon|olive|lime|aqua|fuchsia|cyan|magenta|beige|ivory|tan|coral|salmon|crimson)\b/;

// Every declaration as { selector, property, value }, including those inside @media and @supports.
function declarations(text) {
  const out = [];
  for (const rule of text.matchAll(/([^{}@]+)\{([^{}]*)\}/g)) for (const d of rule[2].split(';')) {
    const at = d.indexOf(':');
    if (at > 0) out.push({ selector: rule[1].trim(), property: d.slice(0, at).trim(), value: d.slice(at + 1).trim() });
  }
  return out;
}
const decls = declarations(css);

test('no_hex_rgb_hsl_or_named_colour_anywhere', () => {
  assert.doesNotMatch(css, /#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(|\bhwb\(|\blab\(|\blch\(|\bcolor\(/);
  for (const d of decls.filter((x) => /^(color|background|background-color|border|border-color|border-top|border-bottom|outline|fill|stroke|accent-color|box-shadow|text-decoration-color)$/.test(x.property))) {
    assert.doesNotMatch(d.value.replace(/var\(--[\w-]+\)/g, ''), NAMED, `${d.selector} { ${d.property}: ${d.value} }`);
  }
});

test('every_colour_property_takes_a_token_or_a_plain_keyword', () => {
  const COLOUR = /^(color|background|background-color|border|border-color|border-top|border-bottom|outline|accent-color)$/;
  for (const d of decls.filter((x) => COLOUR.test(x.property))) {
    const rest = d.value.replace(/var\(--[\w-]+\)/g, '').replace(/\b(none|transparent|currentColor|inherit|solid|dashed|auto|0)\b/g, '').replace(/[()]/g, '').replace(/[\s,]/g, '');
    assert.equal(rest, '', `${d.selector} { ${d.property}: ${d.value} } writes a colour or a size of its own`);
  }
});

test('spacing_radius_type_size_and_shadow_come_from_tokens', () => {
  const THEME_ONLY = /^(padding|padding-[a-z]+|margin|margin-[a-z]+|gap|row-gap|column-gap|border-radius|font-size|letter-spacing|box-shadow|transition|transition-duration|animation-delay|animation-duration)$/;
  for (const d of decls.filter((x) => THEME_ONLY.test(x.property))) {
    const without = d.value.replace(/var\(--[\w-]+\)/g, '').replace(/calc\(/g, '(');
    assert.doesNotMatch(without, /\d*\.?\d+(px|rem|em|ms)\b/, `${d.selector} { ${d.property}: ${d.value} } writes a size of its own`);
  }
});

test('fonts_come_from_the_token_and_there_is_no_font_rule_or_heavy_weight', () => {
  for (const d of decls.filter((x) => x.property === 'font-family')) assert.match(d.value, /^var\(--font-[a-z]+\)$/, d.selector);
  for (const d of decls.filter((x) => x.property === 'font')) assert.equal(d.value, 'inherit', d.selector);
  assert.doesNotMatch(css, /@font-face|@import|font-weight:\s*(bold|[6-9]00)/);
});

test('the_new_global_rules_exist_buttons_inputs_radios_checkboxes_links_cards_headings_and_focus', () => {
  for (const re of [/\nbutton \{/, /input\[type="text"\], select, textarea \{/, /input\[type="radio"\], input\[type="checkbox"\] \{/, /\na \{ color: var\(--accent\)/, /\n\.app-card \{/, /\nh1 \{/, /\n:focus-visible \{[^}]*var\(--focus\)/, /button:disabled, input:disabled/, /fieldset \{/]) assert.match(`\n${css}`, re, String(re));
});
