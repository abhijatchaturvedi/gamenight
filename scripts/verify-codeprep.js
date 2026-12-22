// Runs every Code Detective "output" and "runtime" snippet (Python and JavaScript)
// and checks that the stored answer matches what actually happens.
//   node scripts/verify-codeprep.js        (needs `python` and `node` on PATH)
const { spawnSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const bank = require('../codeprep-questions');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'codeprep-'));
const RUNNERS = { python: ['python', ['-I']], javascript: ['node', []] };
let ok = 0, failed = 0;

bank.forEach((q, i) => {
  if (q.kind === 'bug' || !RUNNERS[q.language]) return;
  const [cmd, args] = RUNNERS[q.language];
  const file = path.join(dir, `q${i}.${q.language === 'python' ? 'py' : 'js'}`);
  fs.writeFileSync(file, q.code);
  const r = spawnSync(cmd, [...args, file], { encoding: 'utf8', timeout: 10000 });
  const out = (r.stdout || '').replace(/\r/g, '').trim();
  const err = r.stderr || '';
  const runsFine = q.kind === 'raises' && q.answer.match(/^It (?:prints|logs) ([\s\S]*)$/);
  let pass;
  if (q.kind === 'output') pass = r.status === 0 && out === q.answer;
  else if (runsFine)       pass = r.status === 0 && out === runsFine[1];
  else                     pass = r.status !== 0 && err.split(/[^A-Za-z]/).includes(q.answer);
  if (pass) { ok++; return; }
  failed++;
  console.log(`FAIL #${i} [${q.topic}] expected ${JSON.stringify(q.answer)}; got stdout=${JSON.stringify(out)} exit=${r.status}`
    + ` ${err.trim().split('\n').filter(Boolean).slice(-1)[0] || ''}\n${q.code}\n`);
});

fs.rmSync(dir, { recursive: true, force: true });
console.log(`verified ${ok} snippets, ${failed} failed`);
process.exit(failed ? 1 : 0);
