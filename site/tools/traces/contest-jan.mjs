// Step animations of the contest problems added on 1 January 2027. Each lesson runs the algorithm and checks its own answer.
import { lesson, nul, sum, list, pl } from './table.mjs';
export default {
  // Longest Subsequence With Prime Differences I
  4139(a = {"nums": [12, 5, 30, 8, 8, 21, 4]}, want = 4) {
    const { nums } = a, n = nums.length, t = lesson({ index: [...nums.keys()], nums, picked: nul(n) }); let c = 0;
    t.step('The rule looks at the distance of the indexes. The values do not matter.', { index: [0, 1, 2, 3, 4, 5, 6] }).step('Neighbours have the distance 1, and 1 is not prime. The smallest prime is 2.', { index: [0, 1] });
    for (let i = 0; i < n; i += 2) { c++; t.step(i ? `Index ${i} is 2 after index ${i - 2}. This is pick number ${c}.` : 'Take index 0 as the first pick.', { index: i ? [i - 2, i] : 0 }, { picked: { [i]: c } }, 'good'); }
    t.step(`No pick can come sooner than 2 places after the last one, so ${c} is the maximum.`, { picked: [0, 2, 4, 6] }); return t.done(c, want);
  },
  // Binary Digit Score
  4092(a = {"a": 20, "b": 47}, want = 2) {
    const { a: x, b: y } = a, B = (v) => v.toString(2).padStart(6, '0').split(''), c = (v) => B(v).filter((q) => q === '1').length, on = (v) => B(v).flatMap((q, i) => (q === '1' ? [i] : [])), s1 = c(x), s2 = c(y), r = s1 >= s2 ? s1 * s2 : Math.floor(s2 / s1), t = lesson({ 'place value': [32, 16, 8, 4, 2, 1], [`a = ${x}`]: B(x), [`b = ${y}`]: B(y), 'number of ones': nul(2) });
    t.step(`Write both numbers in binary. ${x} is 16 + 4.`, { 'place value': [1, 3], [`a = ${x}`]: [1, 3] }).step(`${y} is 32 + 8 + 4 + 2 + 1.`, { 'place value': [0, 2, 3, 4, 5], [`b = ${y}`]: on(y) }).step(`${x} has ${s1} ones, so s1 = ${s1}.`, { [`a = ${x}`]: on(x) }, { 'number of ones': { 0: s1 } }, 'good').step(`${y} has ${s2} ones, so s2 = ${s2}.`, { [`b = ${y}`]: on(y) }, { 'number of ones': { 1: s2 } }, 'good').step(`${s1} is smaller than ${s2}, so we divide instead of multiplying.`, { 'number of ones': [0, 1] }).step(`${s2} / ${s1} without the fraction is ${r}. The score is ${r}.`, { 'number of ones': [0, 1] }); return t.done(r, want);
  },
  // Longest Resilient Subarray I
  4075(a = {"nums": [7, 2, 12, 22, 5], "k": 10}, want = 1) {
    const { nums, k } = a, n = nums.length, R = nums.map((x) => x % k), t = lesson({ nums, remainder: nul(n), length: nul(n), resilient: nul(n) }); let best = 1;
    t.step(`Divide every element by ${k} and write down the remainder.`, { nums: [0, 1, 2, 3, 4] }, { remainder: Object.fromEntries(R.entries()) }).step('A resilient subarray needs one common remainder. The 2s in the middle are the only group.', { remainder: [1, 2, 3] });
    for (const i of [1, 2, 3]) { const L = i, ok = ((L - 1) * R[i]) % k === 0; t.step(L === 1 ? 'Length 1: after a deletion nothing is left. The sum 0 is divisible by 10.' : `Length ${L}: after a deletion ${pl(L - 1, 'element')} with the remainder 2 ${L === 2 ? 'is' : 'are'} left. ${L - 1} × 2 = ${(L - 1) * 2} is not divisible by 10.`, { remainder: [1, 2, 3].slice(0, L) }, { length: { [i]: L }, resilient: { [i]: ok ? 'yes' : 'no' } }, ok ? 'good' : 'bad'); if (ok) best = Math.max(best, L); }
    t.step('The next length that works would be 6, because 5 × 2 = 10. There are not enough elements.', { remainder: [0, 4] }).step(`So only single elements are resilient. The longest length is ${best}.`, { resilient: 1 }); return t.done(best, want);
  },
  // Minimum Rotations to Dial a Number I
  4070(a = {"s": "9018273645"}, want = 25) {
    const S = [...a.s].map(Number), n = S.length, t = lesson({ from: nul(n), to: S, d: nul(n), '10 - d': nul(n), rotations: nul(n) }); let at = 0, tot = 0; t.step('The pointer starts at 0. The digits stand in a circle, so 9 is next to 0.', { to: 0 });
    S.forEach((x, i) => { const d = Math.abs(x - at), m = Math.min(d, 10 - d); tot += m; t.step(`From ${at} to ${x}: ${pl(d, 'step')} one way, ${10 - d} the other way. Take ${m}. Total ${tot}.`, { to: i }, { from: { [i]: at }, d: { [i]: d }, '10 - d': { [i]: 10 - d }, rotations: { [i]: m } }, m < d ? 'good' : undefined); at = x; });
    t.step(`All ten digits are dialled with ${tot} rotations.`, { rotations: [...S.keys()] }); return t.done(tot, want);
  },
  // Number of Intersecting Interval Pairs I
  4056(a = {"intervals": [[1, 5], [4, 7], [6, 9], [2, 3]]}, want = 3) {
    const I = a.intervals, P = []; I.forEach((_, i) => I.forEach((_, j) => j > i && P.push([i, j]))); const n = P.length, t = lesson({ interval: I.map(([x, y]) => `${x}–${y}`), pair: P.map(([i, j]) => `${i}, ${j}`), 'later start': nul(n), 'earlier end': nul(n), 'common point': nul(n) }); let c = 0; t.step('Four intervals, numbered 0 to 3, form six pairs.', { interval: [0, 1, 2, 3] });
    P.forEach(([i, j], k) => { const f = Math.max(I[i][0], I[j][0]), e = Math.min(I[i][1], I[j][1]), ok = f <= e; c += ok; t.step(`Pair ${i} and ${j}: the later start is ${f}, the earlier end is ${e}. ${ok ? `They share the point ${f}.` : 'One is over before the other begins.'}`, { interval: [i, j], pair: k }, { 'later start': { [k]: f }, 'earlier end': { [k]: e }, 'common point': { [k]: ok ? 'yes' : 'no' } }, ok ? 'good' : 'bad'); });
    t.step(`${c} pairs have a common point.`, { 'common point': [0, 2, 3] }); return t.done(c, want);
  },
  // Count Shadow Pairs I
  4054(a = {"nums": [3, 5, 5, 2, 4, 6]}, want = 5) {
    const { nums } = a, n = nums.length, t = lesson({ nums, 'open before': nul(n), 'new pairs': nul(n), total: nul(n) }); let S = [], tot = 0; t.step('We go from left to right and remember the elements that no smaller value has followed yet. We call them open.', { nums: 0 });
    nums.forEach((x, i) => { const gone = S.filter((j) => nums[j] > x), old = S.length; S = S.filter((j) => nums[j] <= x); const L = S.filter((j) => nums[j] < x), eq = S.length - L.length; tot += L.length; t.step(i === 0 ? `${x} is the first element. It has no partner on the left and is open now.` : gone.length ? `${x} is smaller than ${list(gone.map((j) => nums[j]))}. These are closed from now on. No new pair.` : `${x} forms a pair with ${list(L.map((j) => `the open ${nums[j]}`))}.${eq ? ` The equal ${x} stays open, but it is no pair.` : ''}`, { nums: gone.length ? gone : L }, { 'open before': { [i]: old }, 'new pairs': { [i]: L.length }, total: { [i]: tot } }, L.length ? 'good' : gone.length ? 'bad' : undefined); S.push(i); });
    t.step(`There are ${tot} shadow pairs.`, { 'new pairs': [1, 2, 4, 5] }); return t.done(tot, want);
  },
  // Count Values With Equally Spaced Occurrences I
  4048(a = {"nums": [5, 2, 7, 5, 7, 2, 5, 7]}, want = 1) {
    const { nums } = a, n = nums.length, V = [...new Set(nums)], P = V.map((v) => nums.flatMap((x, i) => (x === v ? [i] : []))), t = lesson({ index: [...nums.keys()], nums, value: V, positions: nul(3), gaps: nul(3), special: nul(3) }); let c = 0; t.step(`The array has ${V.length} different values. Collect the positions of each one.`, { value: [0, 1, 2] });
    V.forEach((v, k) => { const p = P[k], g = p.slice(1).map((x, i) => x - p[i]), ok = p.length === 3 && g[0] === g[1]; c += ok; t.step(`The value ${v} stands at the indexes ${list(p)}. ${p.length !== 3 ? 'That is not exactly three times.' : ok ? `Both gaps are ${g[0]}, so it is special.` : `The gaps ${g[0]} and ${g[1]} are different.`}`, { index: p, nums: p, value: k }, { positions: { [k]: p.join(' ') }, gaps: { [k]: g.join(' ') }, special: { [k]: ok ? 'yes' : 'no' } }, ok ? 'good' : 'bad'); });
    t.step(`Only ${c} value is special.`, { special: 0 }); return t.done(c, want);
  },
  // Minimum Operations to Form Subset Sum I
  4040(a = {"nums": [6, 5], "sum": 7}, want = 2) {
    const { nums, sum: S } = a, T = [...Array(S + 1).keys()], I = 1 / 0, t = lesson({ sum: T, 'no element': T.map((s) => (s ? '–' : 0)), 'after 6': nul(S + 1), 'after 5': nul(S + 1) }); let C = T.map((s) => (s ? I : 0));
    t.step('The table shows the fewest operations for every sum up to 7. Without any element only the sum 0 is possible.', { 'no element': 0 });
    nums.forEach((x) => { const M = [], row = `after ${x}`; for (let v = x, p = 0; v > 0; v >>= 1, p++) M.push([v, p]); for (let v = 2 * x, p = 1; v <= S; v *= 2, p++) M.push([v, p]); const N = [...C]; M.forEach(([v, p]) => { for (let s = v; s <= S; s++) N[s] = Math.min(N[s], C[s - v] + p); }); C = N; t.step(`The element ${x} can be ${list(M.map(([v, p]) => `${v} for ${p}`))}. Its double ${2 * x} is too large. Fill in all sums that are possible now.`, { sum: M.map((m) => m[0]) }, { [row]: Object.fromEntries(N.map((c, s) => [s, c === I ? '–' : c])) }); });
    t.step('Look at the sum 7. Use 6 for 0 operations, then 1 is missing.', { sum: 7, 'after 6': 6 }).step(`The 5 becomes 1 after two halvings: 5, 2, 1. The sum 7 needs ${C[S]} operations.`, { 'after 5': 7 }); return t.done(C[S], want);
  },
  // Rearrange String to Avoid Character Pair
  3992(a = {"s": "cabcab", "x": "a", "y": "b"}, want = "bbccaa") {
    const { s, x, y } = a, S = [...s], n = S.length, F = [], M = [], L = [], t = lesson({ s: S, part: nul(n), result: nul(n) }); t.step(`Every ${y} must stand before every ${x}. The letter c has no rule.`, { s: [0, 1, 2] });
    S.forEach((c, i) => { const p = c === y ? 'first' : c === x ? 'last' : 'mid'; (c === y ? F : c === x ? L : M).push(c); t.step(`${c} goes into the ${p === 'mid' ? 'middle' : p} part.`, { s: i }, { part: { [i]: p } }, p === 'first' ? 'good' : p === 'last' ? 'bad' : undefined); });
    const r = [...F, ...M, ...L], pos = (k, A) => Object.fromEntries(A.map((c, i) => [k + i, c])); t.step(`Now join the parts. The first part has ${F.length} letters: ${F.join('')}.`, { part: [2, 5] }, { result: pos(0, F) }, 'good').step(`The middle part follows: ${M.join('')}.`, { part: [0, 3] }, { result: pos(F.length, M) }).step(`The last part comes at the end: ${L.join('')}. The answer is ${r.join('')}.`, { part: [1, 4] }, { result: pos(F.length + M.length, L) }, 'bad'); return t.done(r.join(''), want);
  },
  // Divisible Game
  3984(a = {"nums": [6, 5, 10, 3, 9]}, want = 75) {
    const { nums } = a, n = nums.length, t = lesson({ nums, 'k = 2': nul(n), 'k = 3': nul(n), 'k = 5': nul(n), k: [2, 3, 5], difference: nul(3) }); let best = -1 / 0, K = 2; t.step('The prime factors of these numbers are 2, 3 and 5. No other k has to be tested.', { k: [0, 1, 2] });
    [2, 3, 5].forEach((p, q) => { const V = nums.map((x) => (x % p ? -x : x)); t.step(`k = ${p}: ${list(nums.filter((x) => x % p === 0))} count for Alice. The others get a minus.`, { nums: nums.flatMap((x, i) => (x % p ? [] : [i])) }, { [`k = ${p}`]: Object.fromEntries(V.entries()) }); let b = -1 / 0, w; for (let i = 0; i < n; i++) for (let j = i, s = 0; j < n; j++) { s += V[j]; if (s > b) { b = s; w = [i, j]; } } const ix = [...Array(n).keys()].filter((i) => i >= w[0] && i <= w[1]), up = b > best; if (up) { best = b; K = p; } t.step(`The best subarray is ${list(ix.map((i) => V[i]))}. The difference is ${b}.${up && q ? ' That is a new best.' : ''}`, { [`k = ${p}`]: ix }, { difference: { [q]: b } }, up ? 'good' : undefined); });
    t.step(`The best difference is ${best} with k = ${K}. The result is ${best} × ${K} = ${best * K}.`, { k: 2, difference: 2 }); return t.done(best * K, want);
  },
  // Check Good Integer
  3959(a = {"n": 6352}, want = true) {
    const D = [...String(a.n)].map(Number).reverse(), n = D.length, t = lesson({ digit: D, square: nul(n), adds: nul(n), total: nul(n) }); let s = 0; t.step(`Take the digits of ${a.n} from the back: ${list(D)}.`, { digit: [0, 1, 2, 3] });
    D.forEach((d, i) => { s += d * d - d; t.step(`${d} × ${d} = ${d * d}. Minus the digit itself, this adds ${d * d - d}. Total ${s}.`, { digit: i }, { square: { [i]: d * d }, adds: { [i]: d * d - d }, total: { [i]: s } }, s >= 50 ? 'good' : undefined); });
    t.step(`${s} is at least 50, so the number is good.`, { total: n - 1 }); return t.done(s >= 50, want);
  },
  // Sum of Compatible Numbers in Range I
  3954(a = {"n": 5, "k": 4}, want = 10) {
    const { n, k } = a, X = [...Array(2 * k + 1).keys()].map((i) => n - k + i).filter((x) => x > 0), m = X.length, bin = (v) => v.toString(2).padStart(4, '0'), t = lesson({ x: X, binary: X.map(bin), [`${n} & x`]: nul(m), added: nul(m) }); let s = 0;
    t.step(`${n} is ${bin(n)} in binary. The numbers from ${X[0]} to ${X.at(-1)} are at most ${k} away.`, { x: X.indexOf(n) }).step('A number fits if it has a 0 at both places where 5 has a 1: the last one and the third from the right.', { binary: X.indexOf(n) });
    for (let i = 0; i < m; i += 3) { const ix = [i, i + 1, i + 2], g = ix.filter((j) => !(n & X[j])); g.forEach((j) => (s += X[j])); t.step(`${list(ix.map((j) => X[j]))}: ${g.length ? `only ${X[g[0]]} has no common bit with ${n}. The sum is now ${s}.` : `all of them share a bit with ${n}.`}`, { x: ix }, { [`${n} & x`]: Object.fromEntries(ix.map((j) => [j, n & X[j]])), added: Object.fromEntries(ix.map((j) => [j, n & X[j] ? 'no' : 'yes'])) }); g.forEach((j) => t.tone('added', j, 'good')); }
    t.step(`The compatible numbers are 2 and 8. The sum is ${s}.`, { x: [1, 7] }); return t.done(s, want);
  },
  // Exactly One Consecutive Set Bits Pair
  3950(a = {"n": 45}, want = true) {
    const { n } = a, B = (v) => v.toString(2).padStart(6, '0').split(''), m = n >> 1, p = n & m, c = B(p).filter((x) => x === '1').length, t = lesson({ 'place value': [32, 16, 8, 4, 2, 1], n: B(n), 'n >> 1': nul(6), AND: nul(6) });
    t.step(`${n} is ${B(n).join('')} in binary.`, { n: [0, 1, 2, 3, 4, 5] }).step('Move all bits one place to the right. The last bit falls off, and a 0 comes in on the left.', { n: [0, 1, 2, 3, 4] }, { 'n >> 1': Object.fromEntries(B(m).entries()) });
    [[0, 1], [2, 3], [4, 5]].forEach((ix) => { const h = ix.filter((i) => B(p)[i] === '1'); t.step(h.length ? `Column ${[32, 16, 8, 4, 2, 1][h[0]]} has a 1 in both rows. Here two ones of n are neighbours.` : `No column with two ones here.`, { n: ix, 'n >> 1': ix }, { AND: Object.fromEntries(ix.map((i) => [i, B(p)[i]])) }); h.forEach((i) => t.tone('AND', i, 'good')); });
    t.step('The result has a single 1, so there is exactly one pair.', { AND: 3 }); return t.done(c === 1, want);
  },
  // Digit Frequency Score
  3945(a = {"n": 72272}, want = 20) {
    const D = [...String(a.n)].map(Number), n = D.length, U = [...new Set(D)], t = lesson({ digits: D, score: nul(n), 'different digit': U, 'how often': nul(2), product: nul(2) }); let s = 0; t.step(`Read the digits of ${a.n} from the back and add them.`, { digits: n - 1 });
    for (let i = n - 1; i >= 0; i--) { s += D[i]; t.step(`Add ${D[i]}. The score is ${s}.`, { digits: i }, { score: { [i]: s } }, i ? undefined : 'good'); }
    U.forEach((d, k) => { const f = D.filter((x) => x === d).length; t.step(`${k ? 'And' : 'Check with the frequencies:'} ${d} appears ${f} times. ${d} × ${f} = ${d * f}.`, { digits: D.flatMap((x, i) => (x === d ? [i] : [])), 'different digit': k }, { 'how often': { [k]: f }, product: { [k]: d * f } }); });
    t.step(`14 + 6 = ${s}. Both ways give ${s}.`, { product: [0, 1], score: 0 }); return t.done(s, want);
  },
  // Maximum Number of Items From Sale II
  3947(a = {"items": [[1, 6], [2, 4], [4, 9], [3, 3]], "budget": 20}, want = 7) {
    const { items, budget } = a, S = items.map(([f, p], i) => ({ f, p, i, g: items.filter((o, j) => j !== i && o[0] % f === 0).length })).sort((x, y) => x.p - y.p), low = S[0].p, t = lesson({ price: S.map((s) => s.p), factor: S.map((s) => s.f), gifts: nul(4), 'copies with gift': nul(4), 'money left': nul(4) }); let L = budget, tot = 0;
    t.step(`The four items are sorted by price. The budget is ${budget}.`, { price: [0, 1, 2, 3] }).step('Count the gifts. Factor 1 divides the three others, and factor 2 divides 4. The factors 3 and 4 divide no other factor.', { factor: [0, 1, 2, 3] }, { gifts: Object.fromEntries(S.map((s, i) => [i, s.g])) });
    t.step(`The lowest price is ${low}. A copy with a gift is worth it up to a price of ${2 * low}.`, { price: 0 });
    S.forEach((s, i) => { if (s.p > 2 * low) { t.step(`The price ${s.p} is more than ${2 * low}. This item is not bought.`, { price: i }, { 'copies with gift': { [i]: 0 }, 'money left': { [i]: L } }, 'bad'); return; } const b = Math.min(s.g, Math.floor(L / s.p)); L -= b * s.p; tot += 2 * b; t.step(b ? `Price ${s.p}: ${b < s.g ? `${s.g} gifts are possible, but the money is enough for ${b}` : 'one copy brings its gift'}. Buy ${pl(b, 'copy').replace('copys', 'copies')} and own ${tot} copies now.` : `Price ${s.p}: this item brings no gifts. We come back to it at the end.`, { price: i, gifts: i }, { 'copies with gift': { [i]: b }, 'money left': { [i]: L } }, b ? 'good' : undefined); });
    const r = Math.floor(L / low); tot += r; t.step(`${L} is left. That pays for ${r} more copy of the cheapest item. Together there are ${tot} copies.`, { price: 0, 'money left': 3 }); return t.done(tot, want);
  },
  // Check Adjacent Digit Differences
  3931(a = {"s": "5764236"}, want = false) {
    const S = [...a.s].map(Number), n = S.length, t = lesson({ s: S, difference: nul(n), allowed: nul(n) }); let ok = true; t.step('Compare each digit with the one before it. A difference of at most 2 is allowed.', { s: [0, 1] });
    for (let i = 1; i < n && ok; i++) { const d = Math.abs(S[i] - S[i - 1]); ok = d <= 2; t.step(`${S[i - 1]} and ${S[i]} differ by ${d}. ${ok ? 'That is allowed.' : 'That is too much.'}`, { s: [i - 1, i] }, { difference: { [i]: d }, allowed: { [i]: ok ? 'yes' : 'no' } }, ok ? 'good' : 'bad'); }
    t.step('One bad pair is enough. The answer is false.', { allowed: n - 1 }); return t.done(ok, want);
  },
  // Largest Local Values in a Matrix II
  3933(a = {"matrix": [[2, 0, 1], [0, 1, 0], [0, 1, 3]]}, want = 4) {
    const { matrix: g } = a, C = []; g.forEach((r, i) => r.forEach((x, j) => x && C.push([i, j, x]))); const n = C.length, t = lesson({ 'row 0': g[0], 'row 1': g[1], 'row 2': g[2], cell: C.map(([r, c]) => `${r}, ${c}`), 'greater cells': nul(n), 'local max': nul(n) }); let cnt = 0; t.step('Five cells are not 0. Each one looks as far as its own value, but ignores the outer corners.', { cell: [0, 1, 2, 3, 4] });
    C.forEach(([r, c, x], k) => { const see = [], cor = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const p = Math.abs(i - r), q = Math.abs(j - c); if (p <= x && q <= x && (p || q)) (p === x && q === x ? cor : see).push([i, j]); } const G = see.filter(([i, j]) => g[i][j] > x).length, bc = cor.filter(([i, j]) => g[i][j] > x).map(([i, j]) => g[i][j]), ok = !G; cnt += ok; const h = {}; [[r, c], ...see].forEach(([i, j]) => (h['row ' + i] ??= []).push(j)); t.step(`The ${x} at row ${r}, column ${c} ${see.length === 8 ? 'sees the whole matrix' : `sees ${see.length} cells`}. ${G ? `${G} of them ${G > 1 ? 'are' : 'is'} greater.` : 'None of them is greater.'}${bc.length ? ` The ${list(bc)} ${bc.length > 1 ? 'are' : 'is'} at a corner and ${bc.length > 1 ? 'do' : 'does'} not count.` : ''}`, { ...h, cell: k }, { 'greater cells': { [k]: G }, 'local max': { [k]: ok ? 'yes' : 'no' } }, ok ? 'good' : 'bad'); });
    t.step(`${cnt} cells are local maximums.`, { 'local max': [0, 1, 2, 4] }); return t.done(cnt, want);
  },
  // Minimum Flips to Make Binary String Coherent
  3922(a = {"s": "1010111"}, want = 2) {
    const { s } = a, S = [...s], n = S.length, F = ['1'.repeat(n), '1' + '0'.repeat(n - 1), '1' + '0'.repeat(n - 2) + '1'], diff = (f) => S.flatMap((c, i) => (c !== f[i] ? [i] : [])), N = ['only ones', 'one 1', 'two ends'], t = lesson({ s: S, [N[0]]: nul(n), [N[1]]: nul(n), [N[2]]: nul(n), flips: nul(3) }), c = F.map((f) => diff(f).length);
    t.step('A zero may have at most one 1 on each side. Here the first zero has three ones and more on its right, so the string is not coherent.', { s: [1, 2, 4, 5, 6] }).step('Only three forms are possible. We compare the string with each of them.', { s: 0 });
    F.forEach((f, k) => { const d = diff(f); t.step([`Only ones: flip the ${d.length} zeros.`, `At most one 1: keep one of the ones and flip the other ${d.length}.`, `Ones at both ends and zeros between: flip the ${d.length} ones in the middle.`][k], { s: d }, { [N[k]]: Object.fromEntries([...f].entries()), flips: { [k]: d.length } }); t.tone(N[k], d, 'bad'); });
    const r = Math.min(...c); t.step(`The smallest number is ${r}. Flip the two zeros.`, { flips: c.indexOf(r), 'only ones': [1, 3] }); return t.done(r, want);
  },
  // Minimum Generations to Target Point
  3923(a = {"points": [[0, 0, 0], [6, 2, 0]], "target": [1, 0, 0]}, want = 2) {
    const { points: P, target: T } = a, s = (p) => p.join(' '), mid = (p, q) => p.map((x, i) => (x + q[i]) >> 1), n = 5, t = lesson({ point: [s(P[0]), s(P[1]), null, null, null], generation: [0, 0, null, null, null] }); let K = [...P], g = 0;
    t.step(`We start with two points. The target is ${s(T)}.`, { point: [0, 1] }); while (!K.some((p) => s(p) === s(T))) { g++; const end = K.length, N = []; for (let i = 0; i < end; i++) for (let j = i + 1; j < end; j++) { const c = mid(K[i], K[j]); if ([...K, ...N].some((p) => s(p) === s(c))) { if (g > 1) t.step(`Generation ${g}: ${s(K[i])} with ${s(K[j])} gives ${s(c)} again. This point is known.`, { point: [i, j] }); continue; } const k = end + N.length; N.push(c); t.step(`Generation ${g}: the middle of ${s(K[i])} and ${s(K[j])}, rounded down, is ${s(c)}.`, { point: [i, j] }, { point: { [k]: s(c) }, generation: { [k]: g } }, s(c) === s(T) ? 'good' : undefined); } K.push(...N); }
    const k = K.findIndex((p) => s(p) === s(T)); t.step(`The target ${s(T)} first appears in generation ${g}.`, { point: k, generation: k }); return t.done(g, want);
  },
  // Count Indices With Opposite Parity
  3917(a = {"nums": [4, 9, 6, 1, 3, 8]}, want = [3, 2, 2, 1, 1, 0]) {
    const { nums } = a, n = nums.length, r = Array(n), c = [0, 0], t = lesson({ nums, 'even right': nul(n), 'odd right': nul(n), score: nul(n) }); t.step('Start at the right end, so that all later elements are already counted.', { nums: n - 1 });
    for (let i = n - 1; i >= 0; i--) { const p = nums[i] % 2; r[i] = c[1 - p]; t.step(i === n - 1 ? `Nothing comes after ${nums[i]}, so its score is 0.` : `${nums[i]} is ${p ? 'odd' : 'even'}. To its right ${c[1 - p] === 1 ? 'is' : 'are'} ${pl(c[1 - p], (p ? 'even' : 'odd') + ' value')}, so the score is ${r[i]}.`, { nums: [i, ...[...nums.keys()].filter((j) => j > i && nums[j] % 2 !== p)] }, { 'even right': { [i]: c[0] }, 'odd right': { [i]: c[1] }, score: { [i]: r[i] } }); c[p]++; }
    t.step(`All scores are known. The answer is [${r.join(', ')}].`, { score: [...nums.keys()] }); return t.done(r, want);
  },
  // Sum of Primes Between Number and Its Reverse
  3918(a = {"n": 31}, want = 132) {
    const { n } = a, r = Number([...String(n)].reverse().join('')), lo = Math.min(n, r), hi = Math.max(n, r), pr = (x) => { for (let d = 2; d * d <= x; d++) if (x % d === 0) return false; return x > 1; }, P = [...Array(hi - lo + 1).keys()].map((i) => lo + i).filter(pr), m = P.length, t = lesson({ end: ['n', 'reversed'], number: [n, null], prime: nul(m), sum: nul(m) }); let s = 0;
    t.step(`Write the digits of ${n} backwards. This gives ${r}.`, { number: 0 }, { number: { 1: r } }).step(`${r} is smaller, so the range goes from ${lo} to ${hi}.`, { number: [0, 1] });
    P.forEach((p, i) => { s += p; const skip = i ? p - P[i - 1] - 1 : 0; t.step(i ? `The numbers between ${P[i - 1]} and ${p} have divisors. ${p} is prime. The sum is ${s}.` : `${p} is prime. It is the first number of the range. The sum is ${s}.`, {}, { prime: { [i]: p }, sum: { [i]: s } }); }); t.step(`The end of the range is reached. The primes add up to ${s}.`, { prime: [...P.keys()], sum: m - 1 }); return t.done(s, want);
  },
  // Valid Elements in an Array
  3912(a = {"nums": [3, 7, 2, 5, 5, 4]}, want = [3, 7, 5, 4]) {
    const { nums } = a, n = nums.length, t = lesson({ nums, 'from the left': nul(n), 'from the right': nul(n), result: nul(n) }), ok = nums.map(() => false); t.step('Look from the left end. An element is visible if it is greater than everything before it.', { nums: 0 });
    const pass = (I, row, side) => { let top = 0, hid = []; const flush = () => { if (hid.length) { t.step(`${hid.length > 1 ? `${list(hid.map((j) => nums[j]))} are` : `${nums[hid[0]]} is`} not greater than ${top}. Hidden from this side.`, { nums: hid }, { [row]: Object.fromEntries(hid.map((j) => [j, 'no'])) }); hid = []; } }; I.forEach((i) => { if (nums[i] > top) { flush(); t.step(top ? `${nums[i]} is greater than ${top}. It is visible.` : `${nums[i]} stands at the end, so nothing hides it.`, { nums: i }, { [row]: { [i]: 'yes' } }, 'good'); top = nums[i]; ok[i] = true; } else hid.push(i); }); flush(); };
    const X = [...nums.keys()]; pass(X, 'from the left'); t.step('Now look from the right end in the same way.', { nums: n - 1 }); pass([...X].reverse(), 'from the right'); const r = nums.filter((_, i) => ok[i]); t.step(`Keep every element that is visible from at least one side. The answer is [${r.join(', ')}].`, {}, { result: Object.fromEntries(r.entries()) }, 'good'); return t.done(r, want);
  },
  // Sort Vowels by Frequency
  3913(a = {"s": "potatoes"}, want = "pototaes") {
    const { s } = a, S = [...s], n = S.length, V = S.flatMap((c, i) => ('aeiou'.includes(c) ? [i] : [])), U = [...new Set(V.map((i) => S[i]))], cnt = (c) => S.filter((x) => x === c).length, K = [...U].sort((x, y) => cnt(y) - cnt(x) || S.indexOf(x) - S.indexOf(y)), O = K.flatMap((c) => Array(cnt(c)).fill(c)), R = [...S]; V.forEach((i, k) => (R[i] = O[k]));
    const t = lesson({ s: S, vowel: U, 'how often': nul(U.length), rank: nul(U.length), result: nul(n) }); t.step(`The vowels stand at the places ${list(V)}. Everything else stays.`, { s: V }); U.forEach((c, k) => t.step(`${c} appears ${cnt(c) === 1 ? 'once' : 'twice'}.`, { s: S.flatMap((x, i) => (x === c ? [i] : [])), vowel: k }, { 'how often': { [k]: cnt(c) } }));
    t.step('o is the most frequent vowel. a and e appear equally often, and a comes first in the string.', { 'how often': [0, 1, 2] }, { rank: Object.fromEntries(U.map((c, k) => [k, K.indexOf(c) + 1])) }).step('Copy all other letters to the same places.', { s: S.flatMap((_, i) => (V.includes(i) ? [] : [i])) }, { result: Object.fromEntries(S.flatMap((c, i) => (V.includes(i) ? [] : [[i, c]]))) });
    K.forEach((c) => { const P = V.filter((i) => R[i] === c); t.step(P.length > 1 ? `Fill the first ${P.length} vowel places with ${c}.` : `The next vowel place gets ${c}.`, { s: P }, { result: Object.fromEntries(P.map((i) => [i, c])) }, 'good'); }); t.step(`The answer is ${R.join('')}.`, { result: V }); return t.done(R.join(''), want);
  },
  // Compare Sums of Bitonic Parts
  3909(a = {"nums": [2, 6, 9, 7, 4, 1]}, want = 1) {
    const { nums } = a, n = nums.length, t = lesson({ nums, direction: nul(n), change: nul(n), balance: nul(n) }), pk = nums.indexOf(Math.max(...nums)); let s = 0; t.step(`The peak ${nums[pk]} is in both parts, so it does not decide anything. We leave it out.`, { nums: pk });
    for (let i = 1; i < n; i++) { const up = nums[i] > nums[i - 1], d = up ? nums[i - 1] : -nums[i]; s += d; t.step(`From ${nums[i - 1]} to ${nums[i]} the array ${up ? `rises. ${nums[i - 1]} stands before the peak, so add it` : `falls. ${nums[i]} stands after the peak, so subtract it`}. Balance ${s}.`, { nums: [i - 1, i] }, { direction: { [i]: up ? 'up' : 'down' }, change: { [i]: d > 0 ? `+${d}` : d }, balance: { [i]: s } }, up ? 'good' : 'bad'); }
    const r = s > 0 ? 0 : s < 0 ? 1 : -1; t.step(`The balance is negative. The falling part has the larger sum, so the answer is ${r}.`, { balance: n - 1 }); return t.done(r, want);
  },
  // Smallest Stable Index II
  3904(a = {"nums": [6, 2, 5, 9, 7, 8], "k": 1}, want = 2) {
    const { nums, k } = a, n = nums.length, L = [...nums], t = lesson({ nums, 'smallest from here': nul(n), 'largest so far': nul(n), score: nul(n) }); t.step('First go from right to left and store the smallest value from each index to the end.', { nums: n - 1 }, { 'smallest from here': { [n - 1]: nums[n - 1] } });
    for (let i = n - 2; i >= 0; i--) { L[i] = Math.min(nums[i], L[i + 1]); t.step(nums[i] < L[i + 1] ? `${nums[i]} is smaller than ${L[i + 1]}. Store ${L[i]}.` : `${nums[i]} is not smaller than ${L[i + 1]}. The smallest value stays ${L[i]}.`, { nums: i }, { 'smallest from here': { [i]: L[i] } }); }
    let h = 0, r = -1; for (let i = 0; i < n && r < 0; i++) { h = Math.max(h, nums[i]); const s = h - L[i]; if (s <= k) r = i; t.step(`Index ${i}: ${h} - ${L[i]} = ${s}. ${s <= k ? `That is at most ${k}. We can stop.` : `That is more than ${k}.`}`, { nums: i, 'smallest from here': i }, { 'largest so far': { [i]: h }, score: { [i]: s } }, s <= k ? 'good' : 'bad'); }
    t.step(`The first stable index is ${r}.`, { score: r }); return t.done(r, want);
  },
  // Multi Source Flood Fill
  3905(a = {"n": 3, "m": 4, "sources": [[0, 0, 3], [2, 3, 5], [2, 0, 1]]}, want = [[3, 3, 3, 5], [3, 3, 5, 5], [1, 1, 5, 5]]) {
    const { n, m, sources } = a, g = [...Array(n)].map(() => Array(m).fill(0)), S = [...sources].sort((x, y) => y[2] - x[2]), t = lesson({ 'column': [...Array(m).keys()], ...Object.fromEntries(g.map((_, i) => ['row ' + i, nul(m)])) }); let q = []; const W = (L) => { const o = {}; L.forEach(([r, c]) => ((o['row ' + r] ??= {})[c] = g[r][c])); return o; }, H = (L) => { const o = {}; L.forEach(([r, c]) => (o['row ' + r] ??= []).push(c)); return o; };
    S.forEach(([r, c, v]) => { g[r][c] = v; q.push([r, c]); }); t.step(`Sort the sources by color: ${list(S.map((s) => s[2]))}. Color their cells.`, {}, W(q)); let time = 0;
    while (q.length) { time++; const nx = [], by = {}; let tie = 0; const reach = {}; q.forEach(([r, c]) => [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([x, y]) => { const u = r + x, v = c + y; if (u < 0 || v < 0 || u >= n || v >= m) return; const key = u + ',' + v; if (g[u][v] && !reach[key]) return; if (!reach[key]) { reach[key] = new Set([g[r][c]]); g[u][v] = g[r][c]; nx.push([u, v]); (by[g[r][c]] ??= []).push([u, v]); } else reach[key].add(g[r][c]); })); if (!nx.length) break; Object.keys(by).map(Number).sort((x, y) => y - x).forEach((col) => { const L = by[col], T = L.filter(([u, v]) => reach[u + ',' + v].size > 1); t.step(`Time ${time}: color ${col} spreads to ${pl(L.length, 'cell')}.${T.length ? ` ${T.length === 1 ? 'One of them is' : `${T.length} of them are`} also reached by a smaller color, but ${col} comes first.`.replace(L.length === 1 ? 'One of them is' : '\u0000', 'It is') : ''}`, H(q.filter(([r, c]) => g[r][c] === col)), W(L), T.length ? 'good' : undefined); }); q = nx; }
    t.step('No empty cell is left. The grid is complete.', H(g.flatMap((r, i) => r.map((_, j) => [i, j])))); return t.done(g, want, false);
  },
  // Longest Balanced Substring After One Swap
  3900(a = {"s": "1110110"}, want = 4) {
    const { s } = a, S = [...s], n = S.length, z = S.filter((c) => c === '0').length, lim = 2 * Math.min(z, n - z), t = lesson({ s: S, 'prefix sum': nul(n), 'best length': nul(n) }), F = { 0: [0] }; let p = 0, best = 0; t.step(`There are ${n - z} ones and ${z} zeros. With ${z} zeros a balanced part has at most ${lim} characters.`, { s: S.flatMap((c, i) => (c === '0' ? [i] : [])) }).step('Now add 1 for every 1 and subtract 1 for every 0. For each end we look for the best start.', { s: 0 });
    for (let i = 1; i <= n; i++) { p += S[i - 1] === '1' ? 1 : -1; let L = 0, f = 0, d = 0; for (const q of [p, p - 2, p + 2]) for (const b of F[q] ?? []) if (i - b <= lim) { if (i - b > L) { L = i - b; f = b; d = p - q; } break; } best = Math.max(best, L); (F[p] ??= []).length < 2 && F[p].push(i); t.step(L ? `Prefix sum ${p}. The part ${s.slice(f, i)} has the sum ${d}. ${d ? `One swap with a ${d > 0 ? '0' : '1'} outside repairs it.` : 'It is balanced already.'} Length ${L}.` : `Prefix sum ${p}. A single character can never be balanced.`, { s: [...Array(L || 1).keys()].map((x) => (L ? f : i - 1) + x) }, { 'prefix sum': { [i - 1]: p }, 'best length': { [i - 1]: L } }, L === lim && best === L ? 'good' : undefined); }
    t.step(`No part can be longer than ${lim}, so the answer is ${best}.`, { 'best length': [3, 4, 5, 6] }); return t.done(best, want);
  },
  // Minimum Increase to Maximize Special Indices
  3891(a = {"nums": [2, 5, 4, 6, 7, 3]}, want = 0) {
    const { nums } = a, n = nums.length, cost = (i) => Math.max(0, Math.max(nums[i - 1], nums[i + 1]) + 1 - nums[i]), t = lesson({ index: [...nums.keys()], nums, cost: nul(n), 'peaks at': nul(3), sum: nul(3) }); t.step(`Only the four inner places can become peaks. Two peaks fit, because peaks are never neighbours.`, { index: [1, 2, 3, 4] });
    for (let i = 1; i < n - 1; i++) { const h = Math.max(nums[i - 1], nums[i + 1]), c = cost(i); t.step(`Index ${i}: the higher neighbour of ${nums[i]} is ${h}. ${c ? `It must become ${h + 1}, which costs ${c}.` : 'It is a peak already and costs 0.'}`, { nums: [i - 1, i, i + 1] }, { cost: { [i]: c } }, c ? undefined : 'good'); }
    let P = [1, 3], s = cost(1) + cost(3), best = s; t.step(`Start with the peaks at 1 and 3. The sum is ${cost(1)} + ${cost(3)} = ${s}.`, { cost: [1, 3] }, { 'peaks at': { 0: '1, 3' }, sum: { 0: s } }); [3, 1].forEach((i, k) => { s += cost(i + 1) - cost(i); P = P.map((x) => (x === i ? i + 1 : x)); const nb = s < best; best = Math.min(best, s); t.step(`Move the peak from ${i} to ${i + 1}. The peaks at ${P[0]} and ${P[1]} cost ${s}.`, { cost: P }, { 'peaks at': { [k + 1]: P.join(', ') }, sum: { [k + 1]: s } }, nb ? 'good' : undefined); });
    t.step(`The smallest sum is ${best}.`, { sum: 1 }); return t.done(best, want);
  },
  // Integers With Multiple Sum of Two Cubes
  3890(a = {"n": 4200}, want = [1729, 4104]) {
    const { n } = a, W = new Map(); for (let x = 1; 2 * x ** 3 <= n; x++) for (let y = x; x ** 3 + y ** 3 <= n; y++) { const s = x ** 3 + y ** 3; W.set(s, [...(W.get(s) ?? []), [x, y]]); } const tot = sum([...W.values()].map((v) => v.length)), G = [...W].filter(([, v]) => v.length > 1).sort((p, q) => p[0] - q[0]), X = G.flatMap(([s, v]) => v.map((p) => [...p, s])), m = X.length, t = lesson({ a: X.map((p) => p[0]), b: X.map((p) => p[1]), 'a cubed': nul(m), 'b cubed': nul(m), sum: nul(m) });
    t.step(`Up to ${n} there are ${tot} pairs of cubes. Only the sums of four of them appear more than once. We look at these.`, { a: [0, 1, 2, 3], b: [0, 1, 2, 3] });
    X.forEach(([p, q, s], i) => t.step(`${p} and ${q}: ${p ** 3} + ${q ** 3} = ${s}. ${i % 2 ? `${s} was there before, so it is a good number.` : 'Remember this sum.'}`, { a: i, b: i }, { 'a cubed': { [i]: p ** 3 }, 'b cubed': { [i]: q ** 3 }, sum: { [i]: s } }, i % 2 ? 'good' : undefined)); const r = G.map((g) => g[0]); t.step(`Sort the good numbers. The answer is [${r.join(', ')}].`, { sum: [1, 3] }); return t.done(r, want);
  },
  // Mirror Frequency Distance
  3889(a = {"s": "maze2na77"}, want = 3) {
    const { s } = a, S = [...s], mir = (c) => { const d = /\d/.test(c), x = d ? 57 : 219; return String.fromCharCode((d ? 48 : 0) + x - c.charCodeAt(0)); }, P = [...new Set(S.map((c) => [c, mir(c)].sort().join('')))].sort((x, y) => (/\d/.test(x) - /\d/.test(y)) || (x < y ? -1 : 1)), n = P.length, cnt = (c) => S.filter((x) => x === c).length, t = lesson({ s: S, pair: P.map((p) => p[0] + ' ' + p[1]), 'first count': nul(n), 'second count': nul(n), difference: nul(n) }); let tot = 0; t.step('The characters belong to four mirror pairs. All other pairs have the difference 0.', { pair: [...P.keys()] });
    P.forEach((p, k) => { const x = cnt(p[0]), y = cnt(p[1]), d = Math.abs(x - y); tot += d; t.step(`${p[0]} appears ${pl(x, 'time')} and its mirror ${p[1]} ${pl(y, 'time')}. The difference is ${d}.`, { s: S.flatMap((c, i) => (p.includes(c) ? [i] : [])), pair: k }, { 'first count': { [k]: x }, 'second count': { [k]: y }, difference: { [k]: d } }, d ? undefined : 'good'); });
    t.step(`Add the differences: 1 + 1 + 0 + 1 = ${tot}.`, { difference: [...P.keys()] }); return t.done(tot, want);
  },
};
