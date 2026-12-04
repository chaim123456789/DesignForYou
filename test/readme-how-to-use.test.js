// The README has a "How to use the app" section for the demo (docs/app.html) and says nothing out of date or untrue.
// This test proves the section exists and covers the demo flow; whether it reads clearly to a person is for the owner.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');

const sectionOf = (text) => {
  const start = text.search(/^## How to use the app\s*$/m);
  if (start === -1) return null;
  const rest = text.slice(start + 1);
  const next = rest.search(/^## /m);
  return rest.slice(0, next === -1 ? undefined : next);
};

const OUT_OF_DATE = [
  [/in progress/i, 'says something is in progress'],
  [/quiz/i, 'mentions quizzes'],
  [/agents? (?:are|is) live|live (?:AI )?agents/i, 'claims live agents'],
  [/Mic\b|microphone/i, 'mentions the removed Mic'],
  [/Show ribbon|Hide ribbon/, 'mentions the removed ribbon toggle'],
];
const outOfDate = (text) => OUT_OF_DATE.filter(([re]) => re.test(text)).map(([, why]) => why);

test('README: the "How to use the app" section covers open, board, edit, Undo, copy, 2D/3D, Walkthrough and Chat', () => {
  const section = sectionOf(readme);
  assert.ok(section, 'the heading "## How to use the app" exists');
  for (const n of [1, 2, 3, 4, 5, 6, 7, 8]) assert.match(section, new RegExp(`^${n}\\. `, 'm'), `step ${n} is listed`);
  for (const word of ['Open sample Living project', 'Undo', 'Redo', '2D', '3D', 'Walkthrough', 'Chat', 'Make my own copy', 'Open my copy', 'Save as Template', 'Reset demo data']) {
    assert.ok(section.includes(word), `"${word}" is named`);
  }
  assert.match(readme, /^# DesignForYou — "Picture it, we build it\."$/m);
  assert.match(readme, /Live AI is off for judging/);
  assert.match(readme, /defined in the repo, in `\.kiro\/agents\/`\. \*\*They are not live in the demo\.\*\*/);
  assert.match(readme, /Apartment \| 5 × 4 m \| 7 \| £1,820 \| Warm/);
  assert.match(readme, /Villa \| 7\.5 × 5\.5 m \| 7 \| £2,070 \| Dark luxury/);
  assert.match(readme, /^## License\s+MIT\./m);
});

test('README: says nothing out of date (no "in progress", quizzes, live agents, Mic or ribbon toggle)', () => {
  assert.deepEqual(outOfDate(readme), []);
});

test('README: the checks fail when the section is missing or an untrue sentence comes back (planted changes in copies)', () => {
  assert.equal(sectionOf(readme.replace('## How to use the app', '## Using it')), null);
  assert.deepEqual(outOfDate(`${readme}\nThe quizzes are in progress.\n`), ['says something is in progress', 'mentions quizzes']);
  assert.deepEqual(outOfDate(`${readme}\nEight live agents design your room.\n`), ['claims live agents']);
  assert.deepEqual(outOfDate(`${readme}\nPress Mic to talk.\n`), ['mentions the removed Mic']);
});
