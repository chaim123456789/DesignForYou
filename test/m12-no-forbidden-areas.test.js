// M12 (C16): nothing changed in Knowledge/, src/construction/, Language, Maths or src/ui/; only docs/app, docs/config, the two logs and tests changed; no new dependency in package.json.
// The changed-file check compares with main (or origin/main). If git or both refs are missing, that part says so and is skipped, not passed silently.
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';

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

test('only_docs_app_docs_config_html_tags_tests_and_the_two_logs_changed', (t) => {
  const files = changedFiles();
  if (!files) { t.skip('git or the main ref is not available here'); return; }
  const allowed = (p) => p === 'docs/tokens.css' /* M10: the warm theme is added to the token file */ || p.startsWith('docs/app/') || p.startsWith('docs/config/') || p === 'docs/app.html' || p === 'docs/index.html' || p.startsWith('test/') || p === 'STATUS.md' || p === 'KIRO_LOG.md'
    || p === 'README.md' || p === 'LICENSE' || p === 'package.json' || p.startsWith('.kiro/'); // demo-polish packaging pass: README, MIT LICENSE, package.json license field and .kiro files (owner request, 2026-12-04)
  assert.deepEqual(files.filter((p) => !allowed(p)), []);
});

test('no_new_shell_no_src_ui_and_no_new_css_or_image_file', () => {
  assert.equal(existsSync(new URL('src/ui', root)), false);
  const docs = readdirSync(new URL('docs/', root)).filter((f) => f.endsWith('.html'));
  assert.deepEqual(docs.sort(), ['app.html', 'index.html', 'old-flow.html']);
  assert.deepEqual(readdirSync(new URL('docs/app/', root)).filter((f) => f.endsWith('.css')), ['app.css']);
  assert.deepEqual(readdirSync(new URL('docs/config/', root)).filter((f) => !f.endsWith('.json')), []);
  assert.deepEqual(readdirSync(new URL('docs/app/', root)).filter((f) => !/\.(js|css)$/.test(f)), []);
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

test('the_router_is_unchanged_apart_from_the_cache_tag', (t) => {
  const norm = (text) => text.replace(/\?v=C\d+/g, '');
  const now = readFileSync(new URL('docs/app/routes.js', root), 'utf8');
  assert.match(now, /first === 'profile' \|\| first === 'settings'/);
  let before = null;
  for (const ref of ['main', 'origin/main']) { try { before = git('show', `${ref}:docs/app/routes.js`); break; } catch { /* next */ } }
  if (!before) { t.skip('main is not available here'); return; }
  assert.equal(norm(now).trim(), norm(before).trim());
});

test('the_scene_schema_is_untouched', () => {
  assert.match(readFileSync(new URL('docs/app/scene.js', root), 'utf8'), /export const VERSION = 1;/);
});

// The Skills Brain is untouched: its three files are the same as on main, and nothing in docs/ imports it.
test('the_skills_brain_is_untouched_and_not_used_by_the_page', (t) => {
  const brain = ['src/agents/skillsBrain.js', 'agents/skills-brain.md'];
  for (const f of brain) assert.ok(existsSync(new URL(f, root)), `${f} is still there`);
  const files = changedFiles();
  if (!files) { t.skip('git or the main ref is not available here'); return; }
  assert.deepEqual(files.filter((p) => brain.includes(p) || p.startsWith('Knowledge/') || p.startsWith('src/construction/')), []);
  for (const f of brain) {
    let before = null;
    for (const ref of ['main', 'origin/main']) { try { before = git('show', `${ref}:${f}`); break; } catch { /* next */ } }
    if (before === null) continue;
    const sha = (x) => createHash('sha256').update(x.trim()).digest('hex');
    assert.equal(sha(readFileSync(new URL(f, root), 'utf8')), sha(before), `${f} is the same as on main`);
  }
  for (const f of readdirSync(new URL('docs/app/', root)).filter((n) => n.endsWith('.js'))) {
    assert.doesNotMatch(readFileSync(new URL(`docs/app/${f}`, root), 'utf8').replace(/\/\/.*$/gm, ''), /skillsBrain|skills-brain/, f);
  }
});
