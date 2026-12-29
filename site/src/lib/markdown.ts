import { Marked } from 'marked';
import { slugify } from './site';
const md = new Marked({ gfm: true });
/** Markdown to HTML. Tables scroll inside their own box, outside links are safe, every heading can be linked. "## Title {#old-id}" keeps an address from the old site. */
export function toHtml(src: string, used = new Set<string>()): string {
  return (md.parse(src) as string)
    .replace(/<h([2-4])>(.*?)<\/h\1>/g, (_, l, t) => { const own = /\s*\{#([\w-]+)\}$/.exec(t); if (own) { used.add(own[1]); return `<h${l} id="${own[1]}">${t.slice(0, own.index)}</h${l}>`; } let id = slugify(t); const b = id; for (let i = 2; used.has(id); i++) id = `${b}-${i}`; used.add(id); return `<h${l} id="${id}">${t}</h${l}>`; })
    .replace(/<table/g, '<div class="scroll" tabindex="0" role="region" aria-label="Table"><table').replace(/<\/table>/g, '</table></div>')
    .replace(/<th>/g, '<th scope="col">')
    .replace(/<pre>/g, '<pre tabindex="0">')
    .replace(/<a href="(https?:\/\/)/g, '<a rel="noopener" href="$1');
}
export const inline = (src: string) => md.parseInline(src) as string;
export const plain = (src: string) => inline(src).replace(/<sup>(.*?)<\/sup>/g, '^$1').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
