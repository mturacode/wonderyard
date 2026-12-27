/** Every full rectangle that n apples can make, thinnest first. */
export const shapes = (n) => { const o = []; for (let r = 1; r * r <= n; r++) if (n % r === 0) o.push([r, n / r]); return o; };
export const loner = (n) => n > 1 && shapes(n).length === 1;
export const square = (n) => Number.isInteger(Math.sqrt(n));
