// A small highlighter that runs at build time. Pages receive plain coloured text and no highlighting script.
const KW = new Set('class public private static final void const constexpr int long double float char bool boolean auto unsigned for while do if else return new delete function let var def in is not and or None True False true false null nullptr self this import from using namespace lambda with as pass break continue switch case default struct template typename sizeof extends implements throw try catch finally yield nonlocal global elif String vector string List'.split(' '));
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export function highlight(src: string, lang: string): string[] {
  const com = lang === 'py' ? '#.*|"""[\\s\\S]*?"""' : '\\/\\/.*|\\/\\*[\\s\\S]*?\\*\\/|^\\s*#include.*';
  const re = new RegExp(`(${com})|("(?:\\\\.|[^"\\\\\\n])*"|'(?:\\\\.|[^'\\\\\\n])*'|\`[^\`]*\`)|(\\b\\d[\\w.]*)|([A-Za-z_]\\w*)(?=(\\s*\\()?)`, 'gm');
  let out = '', at = 0;
  const put = (c: string, s: string) => { out += c ? s.split('\n').map((x) => (x ? `<span class="t-${c}">${esc(x)}</span>` : '')).join('\n') : esc(s); };
  for (const m of src.matchAll(re)) {
    put('', src.slice(at, m.index)); at = m.index! + m[0].length;
    put(m[1] ? 'c' : m[2] ? 's' : m[3] ? 'n' : KW.has(m[4]) ? 'k' : m[5] ? 'f' : '', m[0]);
  }
  put('', src.slice(at));
  return out.replace(/\n+$/, '').split('\n');
}
