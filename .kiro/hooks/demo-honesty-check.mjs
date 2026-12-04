// Used by .kiro/hooks/demo-honesty-check.json. It flags text that the demo must not show, and likely secrets.
//
// Flagged words: "Placeholder", "built later", "No walls yet" (any letter case).
// Flagged secrets: well-known key shapes (AWS, GitHub, sk- keys, Slack, Google, private key blocks, JWTs, Bearer tokens)
// and a key/token/password/secret name followed by a long value that holds a digit.
// The full-repository secret search is test/no-secrets.test.js; this is the quick check for one file or one commit.
//
// Three ways to run it:
//   1. PostToolUse (a Kiro write tool saved a file): reads the event on STDIN and checks that file.
//   2. PreToolUse on the shell tool: if the command is a `git commit`, checks the lines being added in the staged changes.
//      If anything is found it answers "ask", so the person confirms before the commit runs. It never blocks on its own.
//   3. By hand: `node .kiro/hooks/demo-honesty-check.mjs --staged` or `node .kiro/hooks/demo-honesty-check.mjs <file> ...`.
// Files under .kiro/ are skipped: the steering and this hook name the flagged words on purpose.
// It only reads. No network, no installs.
import { readFileSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');

const WORDS = [/placeholder/i, /built later/i, /no walls yet/i];
const KEY_SHAPES = [
  /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/,
  /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{30,}\b/,
  /\bgithub_pat_[A-Za-z0-9_]{30,}\b/,
  /\bsk-[A-Za-z0-9_-]{20,}\b/,
  /\bxox[abprs]-[A-Za-z0-9-]{10,}\b/,
  /\bAIza[0-9A-Za-z_-]{35}\b/,
  /-----BEGIN (?:[A-Z]+ )?PRIVATE KEY-----/,
  /\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/,
  /\bBearer\s+[A-Za-z0-9._~+/-]{20,}/,
];
const NAMED_VALUE = /\b[\w.-]*(?:api[_-]?key|apikey|secret|token|passwd|password|access[_-]?key|private[_-]?key)[\w.-]*["']?\s*[:=]\s*["']?([A-Za-z0-9+/_=.-]{12,})["']?/i;
const HARMLESS_VALUE = /^(?:process\.env|import\.meta|[A-Za-z_.]+\(|[A-Za-z_]+(?:\.[A-Za-z_]+)+$|your[_-]|example|changeme|xxxx)/i;

export function findProblems(text) {
  const found = [];
  String(text).split('\n').forEach((line, i) => {
    for (const re of WORDS) if (re.test(line)) found.push({ line: i + 1, kind: `demo text "${re.source}"` });
    if (KEY_SHAPES.some((re) => re.test(line))) found.push({ line: i + 1, kind: 'likely API key or token' });
    const m = NAMED_VALUE.exec(line);
    if (m && /\d/.test(m[1]) && !HARMLESS_VALUE.test(m[1])) found.push({ line: i + 1, kind: 'a secret name with a value' });
  });
  return found;
}

const skipped = (rel) => rel.startsWith(`.kiro${sep}`) || rel.startsWith('.kiro/') || rel.startsWith('.git/') || rel.startsWith('node_modules/') || rel.startsWith('docs/vendor/');
const isText = (buf) => !buf.subarray(0, 4000).includes(0);

function checkFile(absolute) {
  const rel = relative(root, absolute);
  if (rel.startsWith('..') || skipped(rel) || !existsSync(absolute)) return [];
  const buf = readFileSync(absolute);
  if (!isText(buf)) return [];
  return findProblems(buf.toString('utf8')).map((f) => `${rel}:${f.line} ${f.kind}`);
}

// Only the lines a commit adds, so text that is already in the repository is not reported again on every commit.
function checkStaged() {
  const diff = spawnSync('git', ['diff', '--cached', '-U0', '--no-color'], { cwd: root, encoding: 'utf8' });
  if (diff.status !== 0) return [];
  const hits = [];
  let file = null; let line = 0;
  for (const row of diff.stdout.split('\n')) {
    if (row.startsWith('+++ ')) { file = row.slice(4).replace(/^b\//, ''); continue; }
    const at = /^@@ -\d+(?:,\d+)? \+(\d+)/.exec(row);
    if (at) { line = Number(at[1]); continue; }
    if (row.startsWith('+') && file && file !== '/dev/null') {
      if (!skipped(file)) for (const f of findProblems(row.slice(1))) hits.push(`${file}:${line} ${f.kind}`);
      line += 1;
    }
  }
  return hits;
}

function report(hits, where) {
  if (!hits.length) return;
  console.log(`demo-honesty-check: ${hits.length} finding(s) in ${where}:\n${hits.map((h) => `  ${h}`).join('\n')}`);
}

function readEvent() {
  try { const raw = readFileSync(0, 'utf8'); return raw.trim() ? JSON.parse(raw) : {}; } catch { return {}; }
}

const args = process.argv.slice(2);
if (args[0] === '--staged') {
  const hits = checkStaged(); report(hits, 'the staged changes'); process.exit(hits.length ? 1 : 0);
} else if (args[0] === '--save' || args[0] === '--commit') {
  const event = readEvent();
  const input = event.tool_input || {};
  if (args[0] === '--save') {
    const target = input.path || input.targetFile || input.file_path || '';
    if (typeof target !== 'string' || !target) process.exit(0);
    const hits = checkFile(resolve(event.cwd || root, target));
    report(hits, target);
    process.exit(hits.length ? 1 : 0);
  }
  const command = String(input.command || '');
  if (!/\bgit\b[^|;&]*\bcommit\b/.test(command)) process.exit(0);
  const hits = checkStaged();
  if (hits.length) {
    const reason = `demo-honesty-check found ${hits.length} item(s) in the staged changes: ${hits.slice(0, 10).join('; ')}`;
    console.log(JSON.stringify({ hookSpecificOutput: { permissionDecision: 'ask', permissionDecisionReason: reason } }));
  }
  process.exit(0);
} else if (args.length) {
  const hits = args.flatMap((a) => checkFile(resolve(process.cwd(), a)));
  report(hits, args.join(', ')); process.exit(hits.length ? 1 : 0);
}
