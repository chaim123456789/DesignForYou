// A picture of everything that decides where boxes go, taken from a copy of the app (a folder that has docs/ inside).
// The design-tokens task must change only how things look, so the test compares this picture of the working tree with a picture taken from main.
// What is in the picture:
//   html:    the <body> of the three pages, with the cache tag taken off (so the order of the elements and the ids and classes are checked)
//   screens: the markup of every route of the shell (Home, Projects, each Project, each Workspace), and the breadcrumb of each
//   rules:   every declaration that moves or sizes a box, per selector and per @media block, with var(--name) resolved to the real value
//            (so swapping "1rem" for var(--space-4) is not a change, but a different size is)
// What is NOT in the picture: colour, font, weight, letter spacing, line height, shadow, filter, animation and transition. Those do not move boxes
// by themselves; the effect of a letter-spacing or weight change on text width is listed in KIRO_LOG.md and has to be looked at in a browser.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const strip = (text) => text.replace(/\/\*[\s\S]*?\*\//g, '');
const normaliseTag = (text) => text.replace(/\?v=[\w-]+/g, '');

const LAYOUT = /^(display|position|top|right|bottom|left|inset(-[a-z]+)?|z-index|float|order|visibility|box-sizing|overflow(-[xy])?|columns?|column-[a-z]+|row-gap|gap|grid(-[a-z]+)*|flex(-[a-z]+)*|align-[a-z]+|justify-[a-z]+|place-[a-z]+|width|height|min-width|min-height|max-width|max-height|aspect-ratio|padding(-[a-z]+)*|margin(-[a-z]+)*|border(-(top|right|bottom|left))?(-width)?|content|white-space|text-align|vertical-align|--(?!font|text|weight|tracking|leading|ease|dur|stagger|reveal|hover|img|space|radius|line|shadow)[\w-]+)$/;

// The shared (non-colour) names of the token file, so var(--space-4) can be turned into 1rem.
export function sharedTokens(root) {
  const file = ['docs/tokens.css', 'docs/tokens.css'].find((f) => { try { readFileSync(join(root, f)); return true; } catch { return false; } });
  const css = strip(readFileSync(join(root, file), 'utf8'));
  const block = /:root\s*\{([^}]*)\}/.exec(css);
  return Object.fromEntries([...(block ? block[1] : '').matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));
}

function resolve(value, tokens) {
  let out = value;
  for (let i = 0; i < 5; i += 1) out = out.replace(/var\((--[\w-]+)\)/g, (whole, name) => (Object.hasOwn(tokens, name) ? tokens[name] : whole));
  return out.replace(/\s+/g, ' ').trim();
}

// A border takes up room only through its width: keep the width, drop the colour and the line style.
function borderWidth(value) {
  const m = /(\d*\.?\d+(?:px|rem|em)|\bthin\b|\bmedium\b|\bthick\b)/.exec(value);
  if (m) return m[1];
  return /^(0|none)\b/.test(value) ? '0' : value.replace(/var\(--[\w-]+\)/g, '').trim() || 'medium';
}

export function layoutRules(css, tokens) {
  const text = strip(css);
  const out = [];
  const stack = [];
  let buffer = '';
  for (const ch of text) {
    if (ch === '{') {
      stack.push(buffer.trim());
      buffer = '';
    } else if (ch === '}') {
      const selector = stack[stack.length - 1];
      const context = stack.slice(0, -1).join(' > ');
      const skip = stack.some((s) => /^@(keyframes|supports|font-face)/.test(s)) || /^@/.test(selector);
      if (!skip) {
        for (const d of buffer.split(';')) {
          const at = d.indexOf(':');
          if (at < 1) continue;
          const property = d.slice(0, at).trim();
          if (!LAYOUT.test(property)) continue;
          let value = resolve(d.slice(at + 1), tokens);
          if (/^border/.test(property) && !/width$/.test(property)) value = borderWidth(value);
          out.push(`${context ? `${context} | ` : ''}${selector.replace(/\s+/g, ' ')} { ${property}: ${value} }`);
        }
      }
      stack.pop();
      buffer = '';
    } else {
      buffer += ch;
    }
  }
  return out;
}

const bodyOf = (html) => normaliseTag(html.slice(html.indexOf('<body')));

export async function takeSnapshot(root) {
  const read = (rel) => readFileSync(join(root, rel), 'utf8');
  const tokens = sharedTokens(root);
  const views = await import(`${pathToFileURL(join(root, 'docs/app/views.js')).href}?snapshot=${Math.random()}`);
  const data = await import(`${pathToFileURL(join(root, 'docs/app/data.js')).href}?snapshot=${Math.random()}`);
  const routes = [{ name: 'home' }, { name: 'projects' }, { name: 'nowhere' }];
  for (const p of data.PROJECTS) {
    routes.push({ name: 'project', project: p.id });
    for (const r of data.ROOMS) routes.push({ name: 'workspace', project: p.id, room: r.id });
  }
  const screens = {};
  for (const route of routes) {
    const key = [route.name, route.project, route.room].filter(Boolean).join('/');
    screens[key] = { screen: normaliseTag(views.screenHtml(route)), breadcrumb: views.breadcrumbHtml(route) };
  }
  return {
    html: Object.fromEntries(['docs/index.html', 'docs/app.html', 'docs/old-flow.html'].map((f) => [f, bodyOf(read(f))])),
    screens,
    rules: {
      'docs/app/app.css': layoutRules(read('docs/app/app.css'), tokens),
      'docs/styles.css': layoutRules(read('docs/styles.css'), tokens),
    },
  };
}
