// The README names the real Kiro files and the real npm scripts, explains how to publish the page,
// and says that opening the file from a folder does not work. Whether the published link opens for
// a stranger is a pending owner check (it needs GitHub Pages switched on).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
const section = readme.slice(readme.indexOf('### Publish the page (GitHub Pages)'));
const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

test('README: every .kiro path in "Built with Kiro" exists', () => {
  const built = readme.slice(readme.indexOf('## Built with Kiro'), readme.indexOf('## Setup'));
  assert.ok(built.length > 200);
  for (const m of built.matchAll(/`(\.kiro\/[^`]+)`/g)) assert.ok(existsSync(new URL(`../${m[1]}`, import.meta.url)), m[1]);
  for (const f of ['coordinator', 'construction', 'services', 'interior', 'structure', 'lighting', 'budget', 'reviewer']) assert.ok(built.includes(`${f}.json`), f);
});

test('README: the five publishing steps (Settings, Pages, branch, main, /docs)', () => {
  assert.match(section, /1\. On the GitHub page for the project, click \*\*Settings\*\*\./);
  assert.match(section, /2\. In the left list, click \*\*Pages\*\*\./);
  assert.match(section, /3\. Under "Build and deployment", set \*\*Source\*\* to "Deploy from a branch"\./);
  assert.match(section, /4\. Set \*\*Branch\*\* to `main` and the folder to `\/docs`\. Click \*\*Save\*\*\./);
  assert.match(section, /5\. Wait about a minute/);
});

test('README: gives the expected link and says double-clicking the file does not work', () => {
  assert.match(section, /https:\/\/chaim123456789\.github\.io\/DesignForYou\//);
  assert.match(readme, /Double-clicking `docs\/app\.html` on your computer does not work/);
});

test('README: every npm command it names is a real script in package.json', () => {
  const named = [...readme.matchAll(/`npm (?:run )?([\w-]+)`/g)].map((m) => m[1]);
  assert.ok(named.includes('test'));
  for (const n of named) assert.ok(n === 'test' ? Boolean(pkg.scripts.test) : Boolean(pkg.scripts[n]), n);
  assert.equal(pkg.license, 'MIT');
  assert.match(readFileSync(new URL('../LICENSE', import.meta.url), 'utf8'), /^MIT License\n\nCopyright \(c\) 2026 chaim123456789\n/);
});
