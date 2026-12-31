// Small helper: a lesson is rows of values plus steps. Every lesson checks its own answer.
export function lesson(rows) {
  const R = Object.entries(rows).map(([label, vals]) => ({ label, cells: vals.map((v) => ({ v: v === null ? '' : String(v), show: v === null ? 0 : 1, mark: 999, focus: [] })) })), steps = [];
  const at = (r) => (typeof r === 'string' ? R.find((x) => x.label === r) : R[r]);
  const api = {
    /** say, {row: [indexes]} to look at, {row: {index: value}} to write, tone for what is written */
    step(say, look = {}, write = {}, tone) {
      const n = steps.push(say);
      for (const [r, l] of Object.entries(look)) for (const i of [l].flat()) at(r).cells[i].focus.push(n);
      for (const [r, m] of Object.entries(write)) for (const [i, v] of Object.entries(m)) { const c = at(r).cells[i]; if (v !== true) { if (c.show) throw new Error(`${r}[${i}] is already written`); c.v = String(v); c.show = n; } c.mark = n; if (tone) c.tone = tone; c.focus.push(n); }
      return api;
    },
    /** Changes the colour of cells written in the last step (or marks older ones from now on). */
    tone(r, ix, tone) { for (const i of [ix].flat()) { const c = at(r).cells[i]; if (c.mark === 999) c.mark = steps.length; c.tone = tone; } return api; },
    put(r, m) { for (const [i, v] of Object.entries(m)) { const c = at(r).cells[i]; c.v = String(v); c.show = steps.length; } return api; },
    /** tell = false: the answer is a check only and is not added to the last step. */
    done(got, want, tell = true) {
      if (JSON.stringify(got) !== JSON.stringify(want)) throw new Error(`answer ${JSON.stringify(got)}, expected ${JSON.stringify(want)}`);
      const say = got === true ? 'true' : Array.isArray(got) ? (Array.isArray(got[0]) ? '' : `[${got.join(', ')}]`) : String(got), last = steps.length - 1;
      if (tell && say && !new RegExp(`(^|[^\\w])${say.replace(/[^\w]/g, '\\$&')}($|[^\\w])`).test(steps[last].split(/(?<=[.?!]) /).at(-1))) steps[last] += ` The answer is ${say}.`;
      for (const r of R) for (const c of r.cells) { if (!c.show) { c.show = steps.length + 1; c.v = '–'; } c.focus = [...new Set(c.focus)]; }
      return { rows: R, steps };
    },
  };
  return api;
}
export const nul = (n) => Array(n).fill(null), sum = (a) => a.reduce((x, y) => x + y, 0), digits = (n) => String(n).split('').map(Number);
export const list = (a) => (a.length < 2 ? String(a[0]) : a.slice(0, -1).join(', ') + ' and ' + a.at(-1)), pl = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
export const prime = (n) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
export const subs = (a, ok) => { let c = 0; for (let i = 0; i < a.length; i++) for (let j = i; j < a.length; j++) if (ok(a.slice(i, j + 1))) c++; return c; };
