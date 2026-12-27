import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const at = (f) => readFileSync(fileURLToPath(new URL(f, import.meta.url)), 'utf8');
/** One file with everything in it. A pack given here becomes the yard. */
export function page(pack = null) {
  const code = ['numbers', 'toss', 'go', 'pack', 'words', 'ask'].map((f) => at(`./${f}.js`).replace(/^import .*$/gm, '').replace(/\bexport (?=const|function)/g, '')).join('\n');
  return at('./page.html').replace('/*ENGINE*/', () => code).replace('id="pack">null<', () => `id="pack">${JSON.stringify(pack).replace(/</g, '\\u003c')}<`);
}
