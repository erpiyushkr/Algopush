// Runs the three published algorithms on one matrix and records what happens at each step.
// The player only shows these recorded steps. Rebuild with: npm run traces
const START = [[1, 2, 0], [4, 0, 6], [7, 8, 9]];
const row = (i) => `row ${i + 1}`, col = (j) => `column ${j + 1}`;
export const lines = {
  0: { start: { c: [4], cpp: [6], java: [5], py: [4], js: [4] }, scan: { c: [9], cpp: [11], java: [10], py: [9], js: [9] }, row: { c: [10], cpp: [12], java: [11], py: [10], js: [10] }, col: { c: [11], cpp: [13], java: [12], py: [11], js: [11] }, apply: { c: [19], cpp: [21], java: [20], py: [16, 17], js: [19] } },
  1: { start: { c: [3, 4], cpp: [5], java: [4, 5], py: [4, 5], js: [3, 4] }, scan: { c: [9], cpp: [10], java: [10], py: [10], js: [9] }, note: { c: [10, 11], cpp: [11, 12], java: [11, 12], py: [11, 12], js: [10, 11] }, apply: { c: [19, 20], cpp: [20, 21], java: [20, 21], py: [17, 18], js: [19, 20] } },
  2: { start: { c: [3], cpp: [5], java: [4], py: [4], js: [3] }, scan: { c: [8], cpp: [10], java: [9], py: [9], js: [8] }, noteTop: { c: [9, 10], cpp: [11, 12], java: [10, 11], py: [10, 11, 12], js: [9, 10] }, note: { c: [9, 11], cpp: [11, 13], java: [10, 12], py: [10, 13, 14], js: [9, 11] }, inner: { c: [19], cpp: [21], java: [20], py: [19], js: [19] }, clear: { c: [20], cpp: [22], java: [21], py: [20], js: [20] }, firstCol: { c: [26, 27], cpp: [28, 29], java: [27, 28], py: [23, 24, 25], js: [26, 27] }, firstRow: { c: [31, 32], cpp: [33, 34], java: [32, 33], py: [28, 29, 30], js: [31, 32] } },
};
function recorder(m, extra = () => ({})) {
  const frames = [], mk = {}, will = new Set();
  const add = (say, code, o = {}) => frames.push({ say, code, m: m.map((r) => [...r]), mk: { ...mk }, will: [...will].filter((k) => { const [i, j] = k.split(','); return m[i][j] !== 0; }), ...extra(), ...o });
  const plan = (i, j) => { for (let k = 0; k < m[0].length; k++) will.add(`${i},${k}`); for (let k = 0; k < m.length; k++) will.add(`${k},${j}`); };
  return { frames, mk, add, plan };
}
function brute() {
  const m = START.map((r) => [...r]), copy = m.map((r) => r.map(() => 0)), { frames, mk, add, plan } = recorder(m, () => ({ second: copy.map((r) => [...r]) }));
  add('We start with the matrix and an empty copy of the same size. The copy will hold only marks.', 'start');
  m.forEach((r, i) => r.forEach((v, j) => {
    const at = { cur: [i, j] };
    if (v !== 0) return add(`Look at ${row(i)}, ${col(j)}. The value is ${v}, so nothing happens.`, 'scan', at);
    mk[`${i},${j}`] = 'zero'; add(`Zero found in ${row(i)}, ${col(j)}.`, 'scan', at); plan(i, j);
    copy[i].fill(1); add(`Mark all of ${row(i)} in the copy.`, 'row', { ...at, line: ['r', i] });
    copy.forEach((c) => (c[j] = 1)); add(`Mark all of ${col(j)} in the copy.`, 'col', { ...at, line: ['c', j] });
  }));
  m.forEach((r, i) => { const hit = copy[i].map((c, j) => (c ? j : -1)).filter((j) => j >= 0); hit.forEach((j) => { r[j] = 0; mk[`${i},${j}`] = 'clear'; }); add(`Apply the marks to ${row(i)}: ${hit.length === r.length ? 'every cell is marked, so all become 0' : `only ${hit.map(col).join(' and ')} ${hit.length > 1 ? 'are' : 'is'} marked`}.`, 'apply', { line: ['r', i] }); });
  add('Done. Only the 7 is left, because its row and its column had no zero.', '');
  return { frames, end: m };
}
function linear() {
  const m = START.map((r) => [...r]), rows = m.map(() => 0), cols = m[0].map(() => 0), { frames, mk, add, plan } = recorder(m, () => ({ rows: [...rows], cols: [...cols] }));
  add('We start with one yes-or-no note for each row and each column. All of them say no.', 'start');
  m.forEach((r, i) => r.forEach((v, j) => {
    const at = { cur: [i, j] };
    if (v !== 0) return add(`Look at ${row(i)}, ${col(j)}. The value is ${v}, so nothing happens.`, 'scan', at);
    mk[`${i},${j}`] = 'zero'; add(`Zero found in ${row(i)}, ${col(j)}.`, 'scan', at);
    rows[i] = cols[j] = 1; plan(i, j); add(`Note it: ${row(i)} and ${col(j)} must be cleared.`, 'note', at);
  }));
  m.forEach((r, i) => { const hit = r.map((_, j) => (rows[i] || cols[j] ? j : -1)).filter((j) => j >= 0); hit.forEach((j) => { r[j] = 0; mk[`${i},${j}`] = 'clear'; }); add(`Second pass, ${row(i)}: ${rows[i] ? 'its note says yes, so the whole row becomes 0' : `its note says no, so only the noted ${hit.map(col).join(' and ')} become${hit.length > 1 ? '' : 's'} 0`}.`, 'apply', { line: ['r', i] }); });
  add('Done. Two short lists did the work of a full copy.', '');
  return { frames, end: m };
}
function constant() {
  const m = START.map((r) => [...r]); let firstRow = false; const { frames, mk, add, plan } = recorder(m, () => ({ vars: { firstRow } }));
  add('We start with one extra variable. The first row and the first column will hold all other notes.', 'start');
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    const at = { cur: [i, j] }, v = m[i][j];
    if (v !== 0) { add(`Look at ${row(i)}, ${col(j)}. The value is ${v}, so nothing happens.`, 'scan', at); continue; }
    if (!mk[`${i},${j}`]) mk[`${i},${j}`] = 'zero';
    if (i === 0) { add(`Zero found in ${row(i)}, ${col(j)}. It is in the first row itself.`, 'scan', at); firstRow = true; plan(i, j); add(`Its top cell is this same cell, so the marker is already there. Remember that the first row had a zero: firstRow is now true.`, 'noteTop', at); }
    else { add(`Zero found in ${row(i)}, ${col(j)}. Which two cells should remember it? Tap one, or go on.`, 'scan', { ...at, ask: [[i, 0], [0, j]] }); m[0][j] = 0; m[i][0] = 0; mk[`0,${j}`] = mk[`${i},0`] = 'note'; plan(i, j); add(`Write 0 at the top of ${col(j)} and at the start of ${row(i)}. These are the two markers.`, 'note', { ...at, src: [[0, j], [i, 0]] }); }
  }
  for (let i = 1; i < 3; i++) for (let j = 1; j < 3; j++) {
    const src = [[i, 0], [0, j]].filter(([a, b]) => m[a][b] === 0), was = m[i][j], at = { cur: [i, j], src };
    if (!src.length) { add(`Inner cell in ${row(i)}, ${col(j)}: neither marker is 0, so it stays ${was}.`, 'inner', at); continue; }
    m[i][j] = 0; mk[`${i},${j}`] = 'clear';
    add(`Inner cell in ${row(i)}, ${col(j)}: ${src.length > 1 ? 'both markers are' : src[0][1] === 0 ? 'the marker of its row is' : 'the marker of its column is'} 0, so ${was === 0 ? 'it stays 0' : `${was} becomes 0`}.`, 'clear', at);
  }
  add(m[0][0] === 0 ? 'The corner is 0, so clear the first column.' : 'The corner is not 0, so the first column has no zero of its own. Leave it.', 'firstCol', { src: [[0, 0]], line: ['c', 0] });
  if (m[0][0] === 0) m.forEach((r) => (r[0] = 0));
  if (firstRow) { m[0].fill(0); m[0].forEach((_, j) => (mk[`0,${j}`] = 'clear')); }
  add(firstRow ? 'firstRow is true, so clear the first row. This comes last, because the row was still holding markers.' : 'firstRow is false, so the first row stays.', 'firstRow', { line: ['r', 0] });
  add('Done. Only the 7 is left, because its row and its column had no zero.', '');
  return { frames, end: m };
}
export default function trace() {
  const want = START.map((r, i) => r.map((v, j) => (r.includes(0) || START.some((x) => x[j] === 0) ? 0 : v)));
  return { engine: 'grid', approaches: [brute, linear, constant].map((f, i) => { const { frames, end } = f(); if (JSON.stringify(end) !== JSON.stringify(want)) throw new Error('Problem 73: trace ends in a wrong matrix'); return { lines: lines[i], frames }; }) };
}
