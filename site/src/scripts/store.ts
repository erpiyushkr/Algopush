// Saved problems live in this browser. The shape has a version, so an account could sync it later.
export interface Saved { id: string; title: string; url: string; level: string; at: number }
const KEY = 'algopush:saved';
export const read = (): Saved[] => { try { const d = JSON.parse(localStorage.getItem(KEY) || '{}'); return d.v === 1 && Array.isArray(d.items) ? d.items : []; } catch { return []; } };
export function write(items: Saved[]): boolean { try { localStorage.setItem(KEY, JSON.stringify({ v: 1, items })); badge(); return true; } catch { return false; } }
export const toggle = (s: Omit<Saved, 'at'>) => { const a = read(), had = a.some((x) => x.id === s.id); return { ok: write(had ? a.filter((x) => x.id !== s.id) : [{ ...s, at: Date.now() }, ...a]), saved: !had }; };
export const badge = () => { const n = read().length; document.querySelectorAll('.savedn').forEach((e) => (e.textContent = n ? `(${n})` : '')); };
