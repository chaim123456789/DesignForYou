// C1: no lowercase knowledge/ at the repo root, and this branch changed nothing under Knowledge/, src/construction/, the Skills Brain, Language or Maths.
// The changed-file check compares with main (or origin/main). If git or both refs are missing, that part says so and is skipped, not passed silently.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const root = new URL('../', import.meta.url);

test('no_lowercase_knowledge_folder_at_the_repo_root', () => {
  const names = readdirSync(root);
  assert.ok(names.includes('Knowledge'), 'the capital-K Knowledge/ folder is there');
  assert.ok(!names.includes('knowledge'), 'no lowercase knowledge/ at the root (src/knowledge and docs/knowledge are older and are ignored)');
});

function changedFiles() {
  const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  for (const ref of ['main', 'origin/main']) {
    try {
      const base = git('merge-base', 'HEAD', ref);
      const committed = git('diff', '--name-only', base, 'HEAD');
      const working = git('status', '--porcelain', '--untracked-files=all').split('\n').filter(Boolean).map((l) => l.slice(3).replace(/^.* -> /, ''));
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
    return p.startsWith('Knowledge/') || p.startsWith('src/construction/') || p === 'src/agents/skillsBrain.js' || p === 'agents/skills-brain.md'
      || parts.some((s) => /^(language|maths)([-_ .]|$)/.test(s));
  };
  assert.deepEqual(files.filter(protectedPath), []);
});
