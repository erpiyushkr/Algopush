// Draws one recorded step of a matrix. Used at build time for the first step and in the browser for the rest.
export interface GridFrame { say: string; code: string; m: number[][]; mk: Record<string, string>; will: string[]; cur?: number[]; src?: number[][]; line?: [string, number]; ask?: number[][]; second?: number[][]; rows?: number[]; cols?: number[]; vars?: Record<string, unknown> }
export function draw(f: GridFrame): string {
  const has = (l: number[][] | undefined, i: number, j: number) => l?.some(([a, b]) => a === i && b === j);
  const cell = (v: number, i: number, j: number) => {
    const k = `${i},${j}`, on = f.cur?.[0] === i && f.cur[1] === j, inl = f.line && f.line[1] === (f.line[0] === 'r' ? i : j), plan = f.will.includes(k);
    const c = ['cell', f.mk[k], on && 'cur', has(f.src, i, j) && 'src', plan && 'plan', inl && 'inl'].filter(Boolean).join(' ');
    // Cells are buttons only on the steps that ask the reader to pick one.
    return f.ask ? `<button type="button" class="${c}" data-at="${k}" aria-label="Row ${i + 1}, column ${j + 1}, value ${v}">${v}</button>` : `<span class="${c}">${v}</span>`;
  };
  const top = f.cols ? `<div class="r">${f.cols.map((c, j) => `<span class="nt ${c ? 'on' : ''}">${c ? 'yes' : 'no'}</span>`).join('')}<span class="nt gap"></span></div>` : '';
  const main = `<div class="mx">${top}${f.m.map((r, i) => `<div class="r">${r.map((v, j) => cell(v, i, j)).join('')}${f.rows ? `<span class="nt side ${f.rows[i] ? 'on' : ''}">${f.rows[i] ? 'yes' : 'no'}</span>` : ''}</div>`).join('')}</div>`;
  const second = f.second ? `<div class="two"><p>Copy</p><div class="mx">${f.second.map((r, i) => `<div class="r">${r.map((v, j) => `<span class="cell mk ${v ? 'note' : ''} ${f.line && f.code !== 'apply' && f.line[1] === (f.line[0] === 'r' ? i : j) ? 'inl' : ''}">${v ? '✓' : ''}</span>`).join('')}</div>`).join('')}</div></div>` : '';
  const vars = f.vars ? `<p class="vars">${Object.entries(f.vars).map(([k, v]) => `<code>${k} = <b class="${v ? 'on' : ''}">${v}</b></code>`).join('')}</p>` : '';
  return `<div class="grids">${second ? `<div class="two"><p>Matrix</p>${main}</div>${second}` : main}</div>${vars}`;
}
export const legend = [['zero', 'zero at the start'], ['plan', 'will become 0'], ['note', 'marker'], ['clear', 'cleared']];
