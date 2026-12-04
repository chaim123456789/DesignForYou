// M3: nothing changed in Knowledge/, src/construction/, Language, Maths or the Skills Brain; no new dependency in package.json.
// The changed-file check compares with main (or origin/main). If git or both refs are missing, that part says so and is skipped, not passed silently.
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { loadApp } from './helpers/stub-dom.js';

const root = new URL('../', import.meta.url);
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();

function changedFiles() {
  for (const ref of ['main', 'origin/main']) {
    try {
      const base = git('merge-base', 'HEAD', ref);
      const committed = git('diff', '--name-only', base, 'HEAD');
      const working = execFileSync('git', ['status', '--porcelain', '--untracked-files=all'], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).split('\n').filter(Boolean).map((l) => l.slice(3).replace(/^.* -> /, ''));
      return [...committed.split('\n'), ...working].filter(Boolean);
    } catch { /* try the next ref */ }
  }
  return null;
}

test('nothing_changed_under_the_protected_paths', (t) => {
  const files = changedFiles();
  if (!files) { t.skip('git or the main ref is not available here'); return; }
  const protectedPath = (p) => {
    const parts = p.split('/').map((s) => s.toLowerCase());
    return p.startsWith('Knowledge/') || p.startsWith('src/construction/') || p.startsWith('src/ui/') || p === 'src/agents/skillsBrain.js' || p === 'agents/skills-brain.md'
      || parts.some((s) => /^(language|maths)([-_ .]|$)/.test(s));
  };
  assert.deepEqual(files.filter(protectedPath), []);
});

test('only_docs_app_docs_config_tests_and_the_two_logs_changed', (t) => {
  const files = changedFiles();
  if (!files) { t.skip('git or the main ref is not available here'); return; }
  const allowed = (p) => p === 'docs/tokens.css' /* M10: the warm theme is added to the token file */ || p.startsWith('docs/app/') || p.startsWith('docs/config/') || p === 'docs/app.html' || p === 'docs/index.html' || p.startsWith('test/') || p === 'STATUS.md' || p === 'KIRO_LOG.md'
    || p === 'README.md' || p === 'LICENSE' || p === 'package.json' || p.startsWith('.kiro/'); // demo-polish packaging pass: README, MIT LICENSE, package.json license field and .kiro files (owner request, 2026-12-04)
  assert.deepEqual(files.filter((p) => !allowed(p)), []);
});

test('materials_step_is_now_built_in_m4', async () => {
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  app.click('[data-action="select-step"][data-id="materials"]');
  const frame = app.$('[data-step="materials"]');
  assert.equal(frame.hidden, false);
  // M4: the frame is no longer empty. It still has its heading, and the other two step frames are unchanged placeholders.
  assert.equal(frame.children[0].tagName, 'h3');
  assert.equal(frame.querySelectorAll('[data-action="materials-tab"]').length, 4);
  assert.equal(app.$('[data-step="build"]').textContent, 'BuildBuild: placeholder, built later');
});

test('the_later_features_are_not_built_yet', () => {
  const views = readFileSync(new URL('docs/app/views.js', root), 'utf8').replace(/\/\/.*$/gm, '');
  // M6: the top bar (Undo, Redo, Save as Template, Export) is built now, so it is no longer forbidden here.
  // M8: Build wall is built now. Doors and windows are still not.
  assert.doesNotMatch(views, /Add wall|\bdoor\b|\bwindow\b/i, 'no door or window actions');
  const stickers = readFileSync(new URL('docs/config/stickers.json', root), 'utf8');
  assert.doesNotMatch(stickers, /wall|door|window/i);
});

test('no_new_dependency_in_package_json', (t) => {
  const now = JSON.parse(readFileSync(new URL('package.json', root), 'utf8'));
  for (const key of ['dependencies', 'devDependencies', 'peerDependencies', 'optionalDependencies']) assert.equal(key in now, false, key);
  let before = null;
  for (const ref of ['main', 'origin/main']) { try { before = JSON.parse(git('show', `${ref}:package.json`)); break; } catch { /* next */ } }
  if (!before) { t.diagnostic('main is not available: only the "no dependency keys" check ran'); return; }
  // demo-polish packaging pass: the only allowed change is the "license": "MIT" field (owner request, 2026-12-04).
  const { license, ...rest } = now;
  assert.ok(license === undefined || license === 'MIT', 'license is MIT');
  const { license: _old, ...restBefore } = before;
  assert.deepEqual(rest, restBefore, 'package.json is the same as on main apart from the license field');
});
