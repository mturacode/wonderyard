// Throwing a frog, with real gravity. The yard is 16 metres wide and 9 high, the ground is at 0.
export const PLANETS = { moon: 1.62, earth: 9.81, jupiter: 24.79 };
export const W = 16, H = 9, R = 0.35, GOAL = 0.85, FAST = 14, DT = 1 / 120;
/** One throw. Returns the way it takes and whether it lands in the leaf. */
export function toss(level, angle, speed, g = PLANETS[level.planet] ?? PLANETS.earth, keep = true) {
  let [x, y] = level.from, vx = Math.cos(angle) * speed, vy = Math.sin(angle) * speed; const path = keep ? [[x, y]] : null, stars = new Set(), walls = level.walls ?? [], S = level.stars ?? []; let bounces = 0;
  for (let i = 1; i < 120 * 14; i++) {
    vy -= g * DT; x += vx * DT; y += vy * DT;
    for (const [a, b, w, h] of walls) { const cx = Math.max(a, Math.min(x, a + w)), cy = Math.max(b, Math.min(y, b + h)), dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy); if (d < R) { let nx, ny, push; if (d > 1e-6) { nx = dx / d; ny = dy / d; push = R - d; } else { const m = [[x - a, -1, 0], [a + w - x, 1, 0], [y - b, 0, -1], [b + h - y, 0, 1]].sort((p, q) => p[0] - q[0])[0]; nx = m[1]; ny = m[2]; push = m[0] + R; } x += nx * push; y += ny * push; const v = vx * nx + vy * ny; if (v < 0) { vx -= 1.5 * v * nx; vy -= 1.5 * v * ny; bounces++; } } }
    if (keep && i % 2 === 0) path.push([x, y]); S.forEach(([a, b], k) => { if (Math.hypot(x - a, y - b) < 0.75) stars.add(k); }); if (Math.hypot(x - level.goal[0], y - level.goal[1]) < GOAL) { if (keep) path.push([x, y]); return { hit: true, path, stars, time: i * DT, bounces }; }
    if (y < R) { y = R; if (Math.abs(vy) < 0.6 || bounces > 5) { if (keep) path.push([x, y]); break; } vy = -vy * 0.45; vx *= 0.7; bounces++; } if (x < -3 || x > W + 3) break;
  }
  return { hit: false, path, stars, bounces };
}
/** Tries a fan of throws, the way a patient child would. A level is fair when a few neighbours work too, not one lucky throw. */
export function solveToss(level) {
  const planets = level.planet === 'any' ? Object.keys(PLANETS) : [level.planet ?? 'earth'], out = { tried: 0, hits: 0, best: null, planets: {} };
  for (const p of planets) { let n = 0; for (let a = 3; a <= 177; a += 3) for (let v = 2; v <= FAST; v += 0.5) { out.tried++; const t = toss(level, (a * Math.PI) / 180, v, PLANETS[p], false); if (t.hit) { n++; const score = t.stars.size * 10 - t.bounces; if (!out.best || score > out.best.score) out.best = { angle: (a * Math.PI) / 180, speed: v, planet: p, score, stars: t.stars.size }; } } out.planets[p] = n; out.hits += n; } out.fair = out.hits >= 3; return out;
}
