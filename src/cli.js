import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import { checkPack, full, KINDS, PACK, text } from './pack.js';
import { shapes } from './numbers.js';
import { page } from './page.js';

const HELP = `wonderyard: a yard of toys that turn into maths, physics and Go

  wonderyard build [pack.json] [-o yard.html]   one HTML file, works offline
  wonderyard check <pack.json>                  play every level first, say which cannot be won
  wonderyard new [pack.json]                    write a small pack to start from

A pack holds levels for up to three toys: numbers, toss, go. See PACK.md.`;
const read = (f) => { let t; try { t = readFileSync(f, 'utf8'); } catch { throw new Error(`I can't read ${f}`); } try { return JSON.parse(t); } catch (e) { throw new Error(`${f} is not valid JSON: ${e.message}`); } };
const line = (f, l) => ({ numbers: () => `${l.n} apples, ${shapes(l.n).length} shape${shapes(l.n).length > 1 ? 's' : ''}`, toss: () => `${f.hits} of ${f.tried} test throws reach the leaf`, go: () => `won in ${f.moves} move${f.moves > 1 ? 's' : ''}, whatever White plays` })[f.k]();
export function main(argv, log = console.log, err = console.error) {
  const oi = argv.findIndex((a) => a === '-o' || a === '--out'), out = oi >= 0 ? argv[oi + 1] : null, rest = oi >= 0 ? argv.filter((_, i) => i !== oi && i !== oi + 1) : argv, [cmd, file] = rest;
  try {
    if (!cmd || cmd === 'help' || cmd === '--help' || cmd === '-h') { log(HELP); return 0; }
    if (oi >= 0 && !out) throw new Error('-o needs a file name');
    if (cmd === 'new') { const f = file ?? 'yard.json'; if (existsSync(f)) throw new Error(`${f} is already there, I left it alone`); writeFileSync(f, JSON.stringify({ title: 'Our yard', lang: 'en', hero: { name: 'Moss', color: '#58b368' }, numbers: PACK.numbers.slice(0, 2).map((l) => ({ ...l, story: text(l.story, 'en') })), toss: PACK.toss.slice(1, 3).map((l) => ({ ...l, story: text(l.story, 'en') })), go: PACK.go.slice(0, 2).map((l) => ({ ...l, story: text(l.story, 'en') })) }, null, 2) + '\n'); log(`Wrote ${f}. Change it, then: wonderyard check ${f}`); return 0; }
    if (cmd === 'check' || cmd === 'build') {
      const p = file ? read(file) : null; if (cmd === 'check' && !p) throw new Error('Which pack? wonderyard check pack.json');
      if (p) { const r = checkPack(p); for (const f of r.found) if (cmd === 'check') log(`  ok   ${f.k} ${f.i + 1}: ${line(f, p[f.k][f.i])}`); for (const b of r.bad) (cmd === 'check' ? log : err)(`  fix  ${b}`); if (!r.ok) { (cmd === 'check' ? log : err)(cmd === 'build' ? 'Nothing was built: a child should never meet a level that cannot be won.' : `${r.bad.length} to fix.`); return 1; } if (cmd === 'check') { log(`All ${r.found.length} levels can be won.`); return 0; } }
      const f = out ?? 'yard.html'; writeFileSync(f, page(p)); const q = p ? full(p) : PACK; log(`Built ${basename(f)} with ${KINDS.reduce((a, k) => a + q[k].length, 0)} levels: ${resolve(f)}`); return 0;
    }
    throw new Error(`I don't know "${cmd}". Try: wonderyard help`);
  } catch (e) { err(e.message); return 2; }
}
