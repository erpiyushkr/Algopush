// Draws rows of values that appear, light up and settle step by step.
export interface TableCell { v: string; show: number; mark: number; focus: number[]; tone?: string }
export interface TableData { label: string; rows: { label: string; cells: TableCell[] }[]; steps: string[] }
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
export function draw(p: TableData, step: number): string {
  const w = Math.max(...p.rows.flatMap((r) => r.cells.map((c) => c.v.length)));
  const cols = Math.max(...p.rows.map((r) => r.cells.length));
  return `<div class="tb n${cols}"${w > 2 && w < 7 ? ` style="--w:${w}"` : ''} role="img" aria-label="${esc(p.label).replace(/"/g, '&quot;')}">${p.rows.map((r) => `<div class="tr"><span class="tl">${esc(r.label)}</span><div class="tc">${r.cells.map((c) => `<span class="cell ${c.v.length > 6 ? 'long' : ''} ${step < c.show ? 'wait' : ''} ${step >= c.mark ? c.tone ?? 'mark' : ''} ${c.focus.includes(step) ? 'cur' : ''}"><b>${esc(c.v)}</b></span>`).join('')}</div></div>`).join('')}</div>`;
}
