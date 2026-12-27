// Capture Go: the first to catch wins. A stone breathes through the empty points next to it. 0 empty, 1 black, 2 white.
export const near = (i, s) => { const x = i % s, y = (i - x) / s, o = []; if (x) o.push(i - 1); if (x < s - 1) o.push(i + 1); if (y) o.push(i - s); if (y < s - 1) o.push(i + s); return o; };
export function group(b, s, i) { const c = b[i], st = [i], seen = new Set(st), air = new Set(); while (st.length) for (const j of near(st.pop(), s)) { if (!b[j]) air.add(j); else if (b[j] === c && !seen.has(j)) { seen.add(j); st.push(j); } } return { stones: [...seen], air: [...air] }; }
/** Puts a stone. Null when the point is taken or the stone could not breathe there. */
export function put(b, s, i, c) { if (b[i]) return null; const n = b.slice(); n[i] = c; const taken = []; for (const j of near(i, s)) if (n[j] === 3 - c) { const g = group(n, s, j); if (!g.air.length) { taken.push(...g.stones); for (const k of g.stones) n[k] = 0; } } if (!taken.length && !group(n, s, i).air.length) return null; return { b: n, taken }; }
export const groups = (b, s, c) => { const seen = new Set(), o = []; for (let i = 0; i < b.length; i++) if (b[i] === c && !seen.has(i)) { const g = group(b, s, i); g.stones.forEach((x) => seen.add(x)); o.push(g); } return o; };
export const boardOf = (p) => { const b = Array(p.size * p.size).fill(0); for (const [x, y] of p.black ?? []) b[y * p.size + x] = 1; for (const [x, y] of p.white ?? []) b[y * p.size + x] = 2; return b; };

/** Can `c` catch something within k of its own moves, whatever the other side does? Returns the first moves that force it. */
export function force(b, s, c, k, memo = new Map(), all = true) {
  const key = `${b.join('')}${c}${k}`; if (!all && memo.has(key)) return memo.get(key); const foe = groups(b, s, 3 - c), now = [...new Set(foe.filter((g) => g.air.length === 1).map((g) => g.air[0]))].filter((i) => put(b, s, i, c)); let win = now;
  if (k > 1 && (all || !now.length) && !(all && now.length)) {
    const cand = new Set(); for (const g of foe) if (g.air.length <= k + 1) for (const i of g.air) { cand.add(i); for (const j of near(i, s)) if (!b[j]) cand.add(j); } win = [];
    for (const i of cand) { const p = put(b, s, i, c); if (!p) continue; let ok = true; const pass = force(p.b, s, c, k - 1, memo, false); if (!pass.length) continue; if (groups(p.b, s, c).some((g) => g.air.length === 1 && put(p.b, s, g.air[0], 3 - c))) continue; for (let j = 0; j < p.b.length && ok; j++) { const q = put(p.b, s, j, 3 - c); if (q && (q.taken.length || !force(q.b, s, c, k - 1, memo, false).length)) ok = false; } if (ok) { win.push(i); if (!all) break; } }
  }
  memo.set(key, win); return win;
}
/** For the workshop: the fewest moves, and which first moves work. */
export function solveGo(p) { const b = boardOf(p), s = p.size; for (const c of [1, 2]) for (const g of groups(b, s, c)) if (!g.air.length) return { ok: false, why: 'breath' }; if (!b.includes(2)) return { ok: false, why: 'empty' }; for (let k = 1; k <= 3; k++) { const w = force(b, s, 1, k); if (w.length) return { ok: true, moves: k, first: w }; } return { ok: false, why: 'none' }; }

/** The other player. 1 dreams a little, 2 looks at what is in danger, 3 looks ahead. */
export function bot(b, s, c, level = 2, rand = Math.random) {
  const free = []; for (let i = 0; i < b.length; i++) if (!b[i]) free.push(i); const legal = free.map((i) => [i, put(b, s, i, c)]).filter(([, p]) => p); if (!legal.length) return null; const pick = (l) => l[Math.floor(rand() * l.length)]; const kill = legal.filter(([, p]) => p.taken.length); if (kill.length && (level > 1 || rand() < 0.6)) return pick(kill)[0];
  const safe = legal.filter(([i, p]) => group(p.b, s, i).air.length > 1 && !groups(p.b, s, c).some((g) => g.air.length === 1)); if (level === 1) return pick(safe.length && rand() < 0.55 ? safe : legal)[0]; const from = safe.length ? safe : legal;
  if (level > 2) { const f = force(b, s, c, 2).filter((i) => from.some(([j]) => j === i)); if (f.length) return pick(f); }
  const mid = (s - 1) / 2, sc = from.map(([i, p]) => { const me = groups(p.b, s, c), he = groups(p.b, s, 3 - c), x = i % s, y = (i - x) / s; let v = me.reduce((a, g) => a + Math.min(5, g.air.length), 0) / Math.max(1, me.length) - me.length * 0.25 - Math.hypot(x - mid, y - mid) * 0.18 + rand() * 0.5; for (const g of he) v += g.air.length === 1 ? 1.4 : g.air.length === 2 ? 0.7 : 0; if (!he.some((g) => g.air.some((a) => near(a, s).includes(i))) && he.length) v -= 0.8; if (level > 2 && force(p.b, s, 3 - c, 2, new Map(), false).length) v -= 9; return [v, i]; }).sort((a, b2) => b2[0] - a[0]); return sc[0][1];
}
