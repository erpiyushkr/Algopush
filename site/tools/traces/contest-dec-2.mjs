// Step animations of the contest problems added on 31 December 2026, second set. Each lesson runs the algorithm and checks its own answer.
import { lesson, nul, sum, list, pl } from './table.mjs';
export default {
  // Total Character Score
  4148(a = {"word": "banana", "chars": "anx", "limits": [2, 3, 1]}, want = 4) {
    const { word, chars, limits } = a, W = [...word], C = [...chars], cnt = C.map((c) => W.filter((x) => x === c).length), t = lesson({ word: W, chars: C, 'in word': nul(3), limit: limits, points: nul(3) }); let s = 0;
    t.step('Three letters have a limit: a, n and x. The letter b has none, so it earns nothing.', { chars: [0, 1, 2], limit: [0, 1, 2] });
    C.forEach((c, i) => { const p = Math.min(cnt[i], limits[i]); s += p; t.step(cnt[i] ? `${c} appears ${cnt[i]} times and the limit is ${limits[i]}. ${cnt[i] > limits[i] ? `Only the first ${limits[i]} count` : 'All of them count'}, so it earns ${p} points.` : `${c} is not in the word. It earns 0 points.`, { word: W.flatMap((x, k) => (x === c ? [k] : [])), chars: i }, { 'in word': { [i]: cnt[i] }, points: { [i]: p } }, p ? 'good' : undefined); });
    t.step(`The points add up to ${s}.`, { points: [0, 1, 2] }); return t.done(s, want);
  },
  // Sum of Subarray Extremum Ratios I
  4144(a = {"nums": [2, 4, 1]}, want = 13.0) {
    const { nums } = a, S = []; for (let l = 0; l < 3; l++) for (let r = l; r < 3; r++) S.push([l, r]); const t = lesson({ nums, 'left end': S.map((s) => s[0]), 'right end': S.map((s) => s[1]), largest: nul(6), smallest: nul(6), ratio: nul(6) }); let mx, mn, tot = 0;
    S.forEach(([l, r], i) => { const x = nums[r]; if (l === r) mx = mn = x; const o = [mx, mn]; mx = Math.max(mx, x); mn = Math.min(mn, x); tot += mx / mn; const same = [l === r ? 1 : 0]; t.step(l === r ? `New left end at index ${l}. One value alone always has the ratio 1. Sum so far: ${tot}.` : `The value ${x} comes in. ${mx !== o[0] ? 'It is the new maximum' : mn !== o[1] ? 'It is the new minimum' : 'Nothing changes'}. ${mx} / ${mn} = ${mx / mn}. Sum so far: ${tot}.`, { nums: [...Array(r - l + 1)].map((_, k) => l + k) }, { largest: { [i]: mx }, smallest: { [i]: mn }, ratio: { [i]: mx / mn } }); });
    t.step(`All six subarrays are done. The sum is ${tot}.`, { ratio: [0, 1, 2, 3, 4, 5] }); return t.done(tot, want);
  },
  // Count Dominant Elements
  4120(a = {"nums": [3, 5, 5, 1, 4]}, want = 3) {
    const { nums } = a, n = nums.length, t = lesson({ nums, 'value side': nul(n), 'neighbour side': nul(n), dominant: nul(n) }); let c = 0; t.step('An inner element is compared with two neighbours, so we double it. The ends have only one neighbour.', { nums: [0, 4] });
    nums.forEach((x, i) => { const N = [i - 1, i + 1].filter((j) => j >= 0 && j < n), s = sum(N.map((j) => nums[j])), v = x * N.length, ok = v >= s; c += ok; t.step(`${N.length > 1 ? `2 × ${x} = ${v}, and the neighbours add up to ${s}` : `${x} has only the neighbour ${s}`}. ${ok ? 'That is enough. The element is dominant.' : 'That is too small.'}`, { nums: N }, { 'value side': { [i]: v }, 'neighbour side': { [i]: s }, dominant: { [i]: ok ? 'yes' : 'no' } }, ok ? 'good' : undefined); });
    t.step(`${c} elements are dominant.`, { dominant: [1, 2, 4] }); return t.done(c, want);
  },
  // Find Mismatched Segments Between Two Strings
  4106(a = {"s1": "stream", "s2": "scrubs"}, want = [["t", "c"], ["eam", "ubs"]]) {
    const { s1, s2 } = a, n = s1.length, t = lesson({ s1: [...s1], s2: [...s2], differs: nul(n), segment: nul(n) }), R = []; t.step('Write one string above the other and compare them column by column.', { s1: 0, s2: 0 });
    for (let i = 0; i < n;) { if (s1[i] === s2[i]) { t.step(`Position ${i}: both strings have ${s1[i]}. Go on.`, { s1: i, s2: i }, { differs: { [i]: 'no' } }); i++; continue; } let j = i; while (j < n && s1[j] !== s2[j]) j++; const ix = [...Array(j - i)].map((_, k) => i + k); R.push([s1.slice(i, j), s2.slice(i, j)]); t.step(`${j - i > 1 ? `Positions ${i} to ${j - 1} all differ` : `Position ${i} differs`}. ${j < n ? `At position ${j} the letters are equal again` : 'Here the strings end'}, so the segment is ${s1.slice(i, j)} and ${s2.slice(i, j)}.`, { s1: ix, s2: ix }, { differs: Object.fromEntries(ix.map((k) => [k, 'yes'])), segment: Object.fromEntries(ix.map((k) => [k, R.length])) }, 'good'); i = j; }
    t.step('Two segments were found: t with c, and eam with ubs.', { segment: [1, 3, 4, 5] }); return t.done(R, want);
  },
  // Count Valid Substrings I
  4102(a = {"s": "aabcab"}, want = 15) {
    const { s } = a, n = s.length, t = lesson({ s: [...s], 'last abc': nul(n), 'valid starts': nul(n), total: nul(n) }); let last = -1, tot = 0; t.step('Each position is a right end once. We ask how many starts are valid for it.', { s: 0 });
    for (let i = 0; i < n; i++) { const hit = s.slice(Math.max(0, i - 2), i + 1) === 'abc'; if (hit) last = i - 2; tot += i - last; t.step(hit ? `Here abc is complete. It started at index ${last}, so only the ${i - last} starts after it are valid. Total ${tot}.` : last < 0 ? `Right end ${i}: no abc so far. All ${pl(i - last, 'start')} ${i ? 'are' : 'is'} valid. Total ${tot}.`.replace('All 1 start is', 'The only start is') : `Right end ${i}: the last abc still starts at index ${last}. ${i - last} starts are valid. Total ${tot}.`, { s: hit ? [i - 2, i - 1, i] : i }, { 'last abc': { [i]: last < 0 ? '–' : last }, 'valid starts': { [i]: i - last }, total: { [i]: tot } }, hit ? 'good' : undefined); }
    t.step(`All right ends are done. ${tot} substrings do not contain abc.`, { total: n - 1 }); return t.done(tot, want);
  },
  // Minimum Value of Merged Integers
  4097(a = {"nums": [12, 5, 7, 300, 4, 90]}, want = 125) {
    const { nums } = a, t = lesson({ pair: [1, 2, 3], first: [0, 2, 4].map((i) => nums[i]), second: [1, 3, 5].map((i) => nums[i]), shift: nul(3), merged: nul(3), smallest: nul(3) }); let best = 1 / 0; t.step('The six numbers form three pairs. Each pair becomes one number.', { first: [0, 1, 2], second: [0, 1, 2] });
    for (let i = 0; i < 3; i++) { const x = nums[2 * i], y = nums[2 * i + 1]; let s = 1; while (s <= y) s *= 10; const m = x * s + y, nw = m < best; if (nw) best = m; t.step(`${y} has ${pl(String(y).length, 'digit')}, so ${x} moves by a factor of ${s}. ${x} × ${s} + ${y} = ${m}. ${nw ? 'This is the smallest so far.' : `The smallest is still ${best}.`}`, { first: i, second: i }, { shift: { [i]: s }, merged: { [i]: m }, smallest: { [i]: best } }, nw ? 'good' : undefined); }
    t.step(`All pairs are merged. The smallest number is ${best}.`, { merged: 0 }); return t.done(best, want);
  },
  // Difference Between Peaks and Valleys
  4088(a = {"nums": [2, 7, 3, 3, 8, 1, 4]}, want = 14) {
    const { nums } = a, n = nums.length, t = lesson({ nums, kind: nul(n), result: nul(n) }); let r = 0; t.step('The first and the last element have only one neighbour. They are left out.', { nums: [0, n - 1] }, { kind: { 0: '–', [n - 1]: '–' } });
    for (let i = 1; i < n - 1; i++) { const [l, x, q] = nums.slice(i - 1, i + 2), up = x > l && x > q, dn = x < l && x < q; r += up ? x : dn ? -x : 0; t.step(`${x} stands between ${l} and ${q}. ${up ? `It is above both, so it is a peak. Add ${x}: the result is ${r}.` : dn ? `It is below both, so it is a valley. Subtract ${x}: the result is ${r}.` : 'One neighbour is equal, so it is neither a peak nor a valley.'}`, { nums: [i - 1, i, i + 1] }, { kind: { [i]: up ? 'P' : dn ? 'V' : '–' }, result: { [i]: r } }, up || dn ? 'good' : undefined); }
    t.step(`All inner elements are checked. The result is ${r}.`, { result: n - 2 }); return t.done(r, want);
  },
  // Minimum Deletions to Make Array Sharp
  4083(a = {"nums": [5, 5, 5, 2, 7, 7]}, want = 3) {
    const { nums } = a, n = nums.length, t = lesson({ nums, 'XOR with left': nul(n), stays: nul(n), deletions: nul(n) }); let d = 0; t.step(`The first element has no left neighbour. It stays.`, { nums: 0 }, { stays: { 0: 'yes' }, deletions: { 0: 0 } }, 'good');
    for (let i = 1; i < n; i++) { const x = nums[i] ^ nums[i - 1]; if (!x) d++; t.step(x ? `${nums[i - 1]} XOR ${nums[i]} = ${x}. That is not 0, so the numbers differ and ${nums[i]} stays.` : `${nums[i - 1]} XOR ${nums[i]} = 0. Two equal neighbours, so one of them must go. Deletions: ${d}.`, { nums: [i - 1, i] }, { 'XOR with left': { [i]: x }, stays: { [i]: x ? 'yes' : 'no' }, deletions: { [i]: d } }, x ? 'good' : 'bad'); }
    t.step(`${list(nums.filter((x, i) => !i || x !== nums[i - 1]))} are left. We needed ${d} deletions.`, { stays: [0, 3, 4] }); return t.done(d, want);
  },
  // Maximum Product Pair With Target Sum
  4074(a = {"nums": [6, -1, 3, 2, 8, 5], "target": 7}, want = [5, 3]) {
    const { nums, target } = a, n = nums.length, t = lesson({ nums, 'above half': nul(n), partner: nul(n), found: nul(n) }); let best = 1 / 0, ans = [-1, -1]; t.step(`The target is ${target}. The larger number of a pair must be above 3.5.`, { nums: [0, 1, 2, 3, 4, 5] });
    const lo = nums.flatMap((x, i) => (2 * x <= target ? [i] : [])); t.step(`${list(lo.map((i) => nums[i]))} are too small for the first place. They can only be partners.`, { nums: lo }, { 'above half': Object.fromEntries(lo.map((i) => [i, 'no'])) });
    nums.forEach((x, i) => { if (2 * x <= target) return; const j = nums.indexOf(target - x), w = { 'above half': { [i]: 'yes' }, partner: { [i]: target - x }, found: { [i]: j < 0 ? 'no' : 'yes' } }; if (j < 0) return t.step(`${x} needs the partner ${target} - ${x} = ${target - x}. It is not in the array.`, { nums: i }, w); const b = x < best; if (b) { best = x; ans = [i, j]; } t.step(`${x} needs ${target - x}, and it is there at index ${j}. ${ans[0] === i && i === 4 ? 'First pair found.' : `${x} is smaller than 8, so this pair is closer together and better.`}`, { nums: [i, j] }, w, 'good'); });
    t.step(`The best pair is ${nums[ans[0]]} and ${nums[ans[1]]}, with the product ${nums[ans[0]] * nums[ans[1]]}.`, { nums: ans }); return t.done(ans, want);
  },
  // Minimum Queen Moves to Reach Target
  4061(a = {"source": [2, 3], "target": [7, 5]}, want = 2) {
    const { source: S, target: T } = a, r = Math.abs(S[0] - T[0]), c = Math.abs(S[1] - T[1]), t = lesson({ '': ['row', 'column'], source: S, target: T, distance: nul(2), 'after move 1': nul(2), 'after move 2': nul(2) });
    t.step(`The queen stands at row ${S[0]}, column ${S[1]}. She wants to reach row ${T[0]}, column ${T[1]}.`, { source: [0, 1], target: [0, 1] }).step(`The rows are ${r} apart and the columns ${c}. No distance is 0, so there is no common row or column.`, { source: [0, 1], target: [0, 1] }, { distance: { 0: r, 1: c } }).step(`${r} and ${c} are different, so the squares do not share a diagonal. One move is not enough.`, { distance: [0, 1] });
    t.step(`First move: along row ${S[0]} to column ${T[1]}.`, { target: 1 }, { 'after move 1': { 0: S[0], 1: T[1] } }, 'good').step(`Second move: along column ${T[1]} to row ${T[0]}. The target is reached with 2 moves.`, { target: 0 }, { 'after move 2': { 0: T[0], 1: T[1] } }, 'good'); return t.done(!r && !c ? 0 : !r || !c || r === c ? 1 : 2, want);
  },
  // Count Rotations With Exactly K Equal Adjacent Pairs
  4043(a = {"s": "aabba", "k": 2}, want = 3) {
    const { s, k } = a, n = s.length, S = [...s], t = lesson({ s: S, 'next in ring': S.map((_, i) => S[(i + 1) % n]), equal: nul(n), 'score if cut': nul(n) }); let c = 0; const E = []; t.step(`The letters form a ring. After the last letter comes the first one again.`, { s: [0, n - 1] });
    S.forEach((x, i) => { const y = S[(i + 1) % n], e = x === y; c += e; E.push(e); t.step(`${i === n - 1 ? 'The last and the first letter' : `Letters ${i} and ${i + 1}`} are ${x} and ${y}. ${e ? `They are equal: ${c} so far.` : 'They are different.'}`, { s: [i, (i + 1) % n] }, { equal: { [i]: e ? 'yes' : 'no' } }, e ? 'good' : undefined); });
    const eq = E.flatMap((e, i) => (e ? [i] : [])), ne = E.flatMap((e, i) => (e ? [] : [i])); t.step(`A cut between equal letters loses one of the ${c} equal places. The score is ${c - 1}.`, { 'score if cut': eq }, { 'score if cut': Object.fromEntries(eq.map((i) => [i, c - 1])) }).step(`Every other cut loses nothing. The score stays ${c}.`, { 'score if cut': ne }, { 'score if cut': Object.fromEntries(ne.map((i) => [i, c])) });
    const r = k === c ? n - c : k === c - 1 ? c : 0; t.step(`We look for the score ${k}. ${r} rotations have it.`, { 'score if cut': eq }); return t.done(r, want);
  },
  // Nearest Available Drone
  4024(a = {"drones": [[2, 2, 1], [4, 4, 6], [1, 3, 9], [3, 1, 4]], "target": [3, 3]}, want = 1) {
    const { drones: D, target: T } = a, n = D.length, t = lesson({ drone: D.map((_, i) => i), x: D.map((d) => d[0]), y: D.map((d) => d[1]), range: D.map((d) => d[2]), distance: nul(n), nearest: nul(n) }); let b = 1 / 0, r = -1; t.step(`The target is at (${T.join(', ')}). For each drone we need its distance and its range.`, { x: [0, 1, 2, 3], y: [0, 1, 2, 3] });
    D.forEach(([x, y, g], i) => { const d = Math.abs(x - T[0]) + Math.abs(y - T[1]), ok = d <= g, nw = ok && d < b; if (nw) { b = d; r = i; } t.step(`Drone ${i}: |${x} - ${T[0]}| + |${y} - ${T[1]}| = ${d}. ${!ok ? `The range is only ${g}, so it cannot get there.` : nw ? `The range ${g} is enough. It is the nearest so far.` : `The range is enough, but it is not closer than drone ${r}.`}`, { drone: i, x: i, y: i }, { distance: { [i]: d }, nearest: { [i]: r < 0 ? '–' : r } }, nw ? 'good' : ok ? undefined : 'bad'); });
    t.step(`All drones are checked. Drone ${r} is the nearest one that can reach the target.`, { drone: r }); return t.done(r, want);
  },
  // Minimum Total Price After Applying Discounts
  4014(a = {"prices": [30, 80, 50], "discounts": [20, 60]}, want = 102.0) {
    const P = [...a.prices].sort((x, y) => y - x), D = [...a.discounts].sort((x, y) => y - x), n = P.length, t = lesson({ 'given prices': a.prices, sorted: nul(n), 'discount %': nul(n), 'price left': nul(n) }); t.step('Sort the prices from large to small.', { sorted: [0, 1, 2] }, { sorted: Object.fromEntries(P.map((x, i) => [i, x])) }).step('Sort the discounts the same way and write them below. The third item gets nothing.', { 'discount %': [0, 1, 2] }, { 'discount %': { 0: D[0], 1: D[1], 2: 0 } }); let s = 0;
    P.forEach((p, i) => { const d = D[i] ?? 0, v = (p * (100 - d)) / 100; s += v; t.step(d ? `${d}% off ${p}: ${p} × ${100 - d} / 100 = ${v}.` : `No discount is left for ${p}. It stays ${p}.`, { sorted: i, 'discount %': i }, { 'price left': { [i]: v } }, d ? 'good' : undefined); });
    t.step(`The total is ${list(P.map((p, i) => (p * (100 - (D[i] ?? 0))) / 100)).replace(', ', ' + ').replace(' and ', ' + ')} = ${s}.`, { 'price left': [0, 1, 2] }); return t.done(s, want);
  },
  // Maximum Area of Two Non-Overlapping Square Submatrices
  4016(a = {"mat": [[1, 1, 0, 0], [1, 1, 1, 1], [0, 0, 1, 1]]}, want = 4) {
    const { mat } = a, m = 3, n = 4, t = lesson({ 'mat row 0': mat[0], 'mat row 1': mat[1], 'mat row 2': mat[2], 'side row 0': nul(4), 'side row 1': nul(4), 'side row 2': nul(4) }), S = mat.map((r) => r.map(() => 0)), g = (r, c) => (r < 0 || c < 0 ? 0 : S[r][c]);
    t.step('For each cell we look for the largest square of 1s that has its lower right corner there.', { 'mat row 0': [0, 1], 'mat row 1': [0, 1] }); for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) if (mat[r][c]) S[r][c] = 1 + Math.min(g(r - 1, c), g(r, c - 1), g(r - 1, c - 1));
    const o = (r) => Object.fromEntries(S[r].map((v, i) => [i, v])); t.step('In the top row there is no room above, so every 1 gives a square of side 1.', { 'side row 0': [0, 1] }, { 'side row 0': o(0) });
    t.step('Row 1, column 1: the cells above, left and diagonal all have the value 1. The side is 1 + 1 = 2. The others stay 1, because one of their neighbours is 0.', { 'side row 1': 1, 'side row 0': [0, 1] }, { 'side row 1': o(1) }, 'good').step('Row 2, column 3: again all three neighbours have the value 1. A second square of side 2 ends here.', { 'side row 2': 3, 'side row 1': [2, 3] }, { 'side row 2': o(2) }, 'good');
    t.step('For side 2 there are two corners: row 1, column 1 and row 2, column 3.', { 'side row 1': 1, 'side row 2': 3 }).step('The rows are 1 apart, which is too close. The columns are 2 apart, and that is enough. The squares do not overlap.', { 'mat row 0': [0, 1], 'mat row 1': [0, 1, 2, 3], 'mat row 2': [2, 3] }, undefined, 'good');
    let ans = 0; for (let k = 3; k && !ans; k--) { const C = []; S.forEach((r, i) => r.forEach((v, j) => v >= k && C.push([i, j]))); if (C.some((p) => C.some((q) => Math.abs(p[0] - q[0]) >= k || Math.abs(p[1] - q[1]) >= k))) ans = k * k; } return t.done(ans, want);
  },
  // Maximize Pair Strength Using GCD
  4010(a = {"nums": [12, 18, 7, 24]}, want = 168) {
    const { nums } = a, G = (x, y) => (y ? G(y, x % y) : x), P = []; nums.forEach((x, i) => nums.forEach((y, j) => i < j && P.push([x, y]))); const t = lesson({ first: P.map((p) => p[0]), second: P.map((p) => p[1]), gcd: nul(6), strength: nul(6) }); let b = 0, bi = 0; t.step('Four numbers form six pairs. We test each one.', { first: [0, 1, 2, 3, 4, 5], second: [0, 1, 2, 3, 4, 5] });
    P.forEach(([x, y], i) => { const g = G(x, y), s = (x / g) * (y / g), nw = s > b; if (nw) { b = s; bi = i; } t.step(`${g === 1 ? `${x} and ${y} have no common divisor above 1. The strength is the full product ${s}.` : `${x} and ${y} can both be divided by ${g}. What is left is ${x / g} × ${y / g} = ${s}.`}${nw ? ' Best so far.' : ''}`, { first: i, second: i }, { gcd: { [i]: g }, strength: { [i]: s } }, nw ? 'good' : undefined); });
    t.step(`The strongest pair is ${P[bi][0]} and ${P[bi][1]} with ${b}.`, { strength: bi }); return t.done(b, want);
  },
  // Count Valid Prefixes
  4006(a = {"s": "1110001"}, want = 4) {
    const S = [...a.s], n = S.length, t = lesson({ s: S, balance: nul(n), valid: nul(n) }); let b = 0, c = 0; t.step('A 1 adds one to the balance, a 0 takes one away. We start at 0.', { s: 0 });
    S.forEach((x, i) => { b += x === '1' ? 1 : -1; const ok = Math.abs(b) <= 1; c += ok; t.step(`Read ${x}: the balance is ${b}. ${ok ? `Zeros and ones differ by at most 1, so this prefix is valid. Count: ${c}.` : `There are ${b} more ones than zeros. Two equal ones would have to touch.`}`, { s: [...Array(i + 1).keys()] }, { balance: { [i]: b }, valid: { [i]: ok ? 'yes' : 'no' } }, ok ? 'good' : 'bad'); });
    t.step(`${c} prefixes are valid.`, { valid: [0, 4, 5, 6] }); return t.done(c, want);
  },
  // Largest Integer With Given Digit Sum
  4000(a = {"n": 4, "s": 21}, want = 9930) {
    const { n } = a; let s = a.s, x = 0; const t = lesson({ place: [1, 2, 3, 4], 'sum left': nul(4), digit: nul(4), number: nul(4) }); t.step(`Four places can hold at most 4 × 9 = 36. We need ${s}, so an answer exists.`, { place: [0, 1, 2, 3] });
    for (let i = 0; i < n; i++) { const d = Math.min(9, s); x = x * 10 + d; t.step(`Place ${i + 1}: ${pl(s, 'point')} left. ${d === 9 ? 'Take a 9, the largest digit.' : d ? `Take the whole rest, ${d}.` : 'Nothing is left, so this place gets 0.'} The number is now ${x}.`, { place: i }, { 'sum left': { [i]: s }, digit: { [i]: d }, number: { [i]: x } }, 'good'); s -= d; }
    t.step(`The digits 9 + 9 + 3 + 0 add up to ${a.s}.`, { digit: [0, 1, 2, 3] }); return t.done(x, want);
  },
  // Even Number of Knight Moves
  3996(a = {"start": [1, 6], "target": [4, 3]}, want = true) {
    const { start: S, target: T } = a, c = (p) => (sum(p) % 2 ? 'odd' : 'even'), t = lesson({ square: ['start', 'target'], x: [S[0], T[0]], y: [S[1], T[1]], 'x + y': nul(2), parity: nul(2) });
    t.step('A knight goes 2 squares one way and 1 square to the side. That changes x + y by 3 or by 1, always an odd number.', { x: 0, y: 0 }).step('So each move switches between an even and an odd sum. After an even number of moves the parity is the same as before.', { square: 0 }).step(`The start gives ${S[0]} + ${S[1]} = ${sum(S)}. This is ${c(S)}.`, { x: 0, y: 0 }, { 'x + y': { 0: sum(S) }, parity: { 0: c(S) } }).step(`The target gives ${T[0]} + ${T[1]} = ${sum(T)}. This is ${c(T)} too.`, { x: 1, y: 1 }, { 'x + y': { 1: sum(T) }, parity: { 1: c(T) } });
    t.step('The parity is the same, so an even number of moves works. One way is (1, 6), (2, 4), (4, 3).', { parity: [0, 1] }, undefined, 'good'); return t.done(c(S) === c(T), want);
  },
  // Transform Binary String Using Subsequence Sort
  3998(a = {"s": "110100", "strs": ["?1?0?0"]}, want = [true]) {
    const { s, strs } = a, p = strs[0], n = s.length, S = [...s], P = [...p], O = S.filter((c) => c === '1').length, f = P.filter((c) => c === '1').length, q = P.filter((c) => c === '?').length, t = lesson({ s: S, pattern: P, filled: nul(n), 'ones in s': nul(n), 'ones filled': nul(n) }), Q = P.flatMap((c, i) => (c === '?' ? [i] : [])), z = q - (O - f);
    t.step(`s has ${O} ones. The pattern has ${pl(f, 'fixed one')} and ${q} question marks, so ${O - f} of them must become ones.`, { pattern: Q }); const F = P.map((c, i) => (c === '?' ? (Q.indexOf(i) < z ? '0' : '1') : c)); t.step('Sorting moves ones only to the right. So the first question mark becomes 0 and the last two become 1.', { filled: Q }, { filled: Object.fromEntries(F.map((c, i) => [i, c])) }, 'good');
    let x = 0, y = 0, ok = true; S.forEach((c, i) => { x += +c; y += +F[i]; ok &&= y <= x; t.step(`Up to position ${i}: s has ${x}, the filled pattern has ${y}. ${y <= x ? (y === x ? 'Equal is fine.' : 'That is fine.') : 'Too many.'}`, { s: [...Array(i + 1).keys()], filled: [...Array(i + 1).keys()] }, { 'ones in s': { [i]: x }, 'ones filled': { [i]: y } }); });
    t.step('No prefix needs more ones than s has. This pattern can be reached.', { 'ones filled': [0, 1, 2, 3, 4, 5] }, undefined, 'good'); return t.done([ok], want);
  },
  // Minimum Adjacent Swaps to Partition Array
  3994(a = {"nums": [6, 9, 2, 5, 1], "a": 4, "b": 7}, want = 6) {
    const { nums, a: A, b: B } = a, n = nums.length, g = nums.map((x) => (x < A ? 1 : x <= B ? 2 : 3)), t = lesson({ nums, group: nul(n), 'must pass': nul(n), swaps: nul(n) }); let s = 0; t.step(`Below ${A} is group 1, from ${A} to ${B} is group 2, above ${B} is group 3.`, { group: [0, 1, 2, 3, 4] }, { group: Object.fromEntries(g.map((x, i) => [i, x])) });
    nums.forEach((x, i) => { const W = g.flatMap((y, j) => (j < i && y > g[i] ? [j] : [])); s += W.length; t.step(W.length ? `${x} has to pass ${list(W.map((j) => nums[j]))}. ${W.length > 1 ? 'They belong' : 'It belongs'} further right. That is ${pl(W.length, 'swap')}, ${s} in total.` : i ? `Nothing before ${x} has a higher group. No swap.` : `${x} is the first value. Nothing stands before it.`, { nums: i, group: W }, { 'must pass': { [i]: W.length }, swaps: { [i]: s } }, W.length ? undefined : 'good'); });
    t.step(`${s} wrong pairs, and each swap repairs one of them. So ${s} swaps are needed.`, { swaps: n - 1 }); return t.done(s, want);
  },
  // Number of Elapsed Seconds Between Two Times
  3986(a = {"startTime": "09:50:20", "endTime": "11:05:05"}, want = 4485) {
    const P = (x) => x.split(':').map(Number), A = P(a.startTime), B = P(a.endTime), F = [3600, 60, 1], W = ['hours', 'minutes', 'seconds'], t = lesson({ part: W, start: A, end: B, 'start in s': nul(3), 'end in s': nul(3) }); t.step('Split both times into hours, minutes and seconds.', { start: [0, 1, 2], end: [0, 1, 2] });
    W.forEach((w, i) => t.step(i < 2 ? `One ${w.slice(0, -1)} has ${F[i]} seconds. ${A[i]} × ${F[i]} = ${A[i] * F[i]} and ${B[i]} × ${F[i]} = ${B[i] * F[i]}.` : `The seconds stay as they are: ${A[i]} and ${B[i]}.`, { start: i, end: i }, { 'start in s': { [i]: A[i] * F[i] }, 'end in s': { [i]: B[i] * F[i] } }));
    const S = (X) => sum(X.map((x, i) => x * F[i])), s = S(A), e = S(B); t.step(`The start is ${A.map((x, i) => x * F[i]).join(' + ')} = ${s} seconds after midnight.`, { 'start in s': [0, 1, 2] }).step(`The end is ${B.map((x, i) => x * F[i]).join(' + ')} = ${e} seconds after midnight.`, { 'end in s': [0, 1, 2] }).step(`The difference is ${e} - ${s} = ${e - s} seconds.`, { 'start in s': [0, 1, 2], 'end in s': [0, 1, 2] }, undefined, 'good'); return t.done(e - s, want);
  },
  // Sum of Integers with Maximum Digit Range
  3982(a = {"nums": [35, 204, 111, 480, 59]}, want = 480) {
    const { nums } = a, n = nums.length, t = lesson({ nums, largest: nul(n), smallest: nul(n), range: nul(n), sum: nul(n) }); let b = -1, s = 0; t.step('For each number we need its largest and its smallest digit.', { nums: [0, 1, 2, 3, 4] });
    nums.forEach((x, i) => { const D = [...String(x)].map(Number), M = Math.max(...D), m = Math.min(...D), r = M - m, nw = r > b; if (nw) { b = r; s = 0; } if (r === b) s += x; t.step(`${x}: ${M} - ${m} = ${r}. ${nw ? (i ? `This is a new best range, so the sum starts again with ${x}.` : `It is the first number, so the sum is ${x}.`) : r === b ? `The best range again. The sum is ${s}.` : `The best range is ${b}, so this number is skipped.`}`, { nums: i }, { largest: { [i]: M }, smallest: { [i]: m }, range: { [i]: r }, sum: { [i]: s } }, nw ? 'good' : undefined); });
    t.step(`The largest range is ${b}. The numbers that have it add up to ${s}.`, { range: 3, sum: 4 }); return t.done(s, want);
  },
  // Minimum Operations to Transform Binary String
  3980(a = {"s1": "1110010", "s2": "0000110"}, want = 4) {
    const { s1, s2 } = a, n = s1.length, t = lesson({ s1: [...s1], s2: [...s2], cost: nul(n), total: nul(n) }); let c = 0; t.step('Compare both strings position by position. A 0 is set alone, but ones are cleared in pairs.', { s1: [...Array(n).keys()], s2: [...Array(n).keys()] });
    const cl = (i) => i < n && s1[i] === '1' && s2[i] === '0'; for (let i = 0; i < n; i++) { if (s1[i] === s2[i]) { t.step(`Position ${i}: both have ${s1[i]}. Nothing to do.`, { s1: i, s2: i }, { cost: { [i]: 0 }, total: { [i]: c } }); continue; } if (s1[i] === '0') { c++; t.step(`Position ${i}: 0 must become 1. That is one operation, ${c} in total.`, { s1: i, s2: i }, { cost: { [i]: 1 }, total: { [i]: c } }, 'good'); } else if (cl(i + 1)) { c++; t.step(`Positions ${i} and ${i + 1}: two neighbouring ones must go. One operation clears both.`, { s1: [i, i + 1], s2: [i, i + 1] }, { cost: { [i]: 1, [i + 1]: 0 }, total: { [i]: c, [i + 1]: c } }, 'good'); i++; } else { c += 2; t.step(`Position ${i}: this 1 has no partner. Set the 0 next to it, then clear both. That costs 2, ${c} in total.`, { s1: i, s2: i }, { cost: { [i]: 2 }, total: { [i]: c } }, 'bad'); } }
    return t.done(c, want);
  },
  // Maximum Total Sum of K Selected Elements
  3974(a = {"nums": [4, 9, 3, 6, 5], "k": 4, "mul": 3}, want = 48) {
    const { nums, k, mul } = a, S = [...nums].sort((x, y) => y - x), n = S.length, t = lesson({ nums, sorted: nul(n), factor: nul(n), used: nul(n), total: nul(n) }); let s = 0; t.step(`Sort the values from large to small. We take the first ${k}.`, { sorted: [0, 1, 2, 3] }, { sorted: Object.fromEntries(S.map((x, i) => [i, x])) });
    for (let i = 0; i < k; i++) { const f = mul - i, u = Math.max(f, 1); s += S[i] * u; t.step(`${f > 0 ? `The factor is ${f}. ${S[i]} × ${f} = ${S[i] * f}.` : `The factor is ${f}. Multiplying would give nothing, so ${S[i]} is simply added.`} The total is ${s}.`, { sorted: i }, { factor: { [i]: f }, used: { [i]: u }, total: { [i]: s } }, f > 0 ? 'good' : undefined); }
    t.step(`${k} elements are used. The value ${S[k]} is not needed.`, { sorted: 4 }); return t.done(s, want);
  },
  // Maximum Manhattan Distance After All Moves
  3968(a = {"moves": "LU_RUL_"}, want = 5) {
    const M = [...a.moves], n = M.length, t = lesson({ moves: M, x: nul(n), y: nul(n), blanks: nul(n) }); let x = 0, y = 0, b = 0; t.step('We start at (0, 0). x grows to the right and y grows upwards.', { moves: 0 });
    const N = { L: 'left', R: 'right', U: 'up', D: 'down' }; M.forEach((c, i) => { if (c === 'L') x--; if (c === 'R') x++; if (c === 'U') y++; if (c === 'D') y--; if (c === '_') b++; t.step(c === '_' ? `A blank. We do not decide yet and only count it: ${b}.` : `${c} means ${N[c]}. We are at (${x}, ${y}).`, { moves: i }, { x: { [i]: x }, y: { [i]: y }, blanks: { [i]: b } }, c === '_' ? 'good' : undefined); });
    const d = Math.abs(x) + Math.abs(y); t.step(`The fixed moves end at (${x}, ${y}), and the distance is ${Math.abs(x)} + ${Math.abs(y)} = ${d}. Each of the ${b} blanks goes one step further away: ${d} + ${b} = ${d + b}.`, { x: n - 1, y: n - 1, blanks: n - 1 }, undefined, 'good'); return t.done(d + b, want);
  },
  // Valid Subarrays With Matching Sum Digits I
  3969(a = {"nums": [3, 10, 20, 33], "x": 3}, want = 3) {
    const { nums, x } = a, L = []; for (let l = 0; l < 4; l++) for (let r = l; r < 4; r++) { const s = sum(nums.slice(l, r + 1)); L.push([l, r, s]); } const t = lesson({ nums, 'ends at 0': nul(4), 'ends at 1': nul(4), 'ends at 2': nul(4), 'ends at 3': nul(4) }); let c = 0; t.step(`We look for sums that start and end with ${x}. Column 0 holds the sums that begin at index 0, and so on.`, { nums: 0 });
    for (let l = 0; l < 4; l++) { const R = L.filter((q) => q[0] === l), G = R.filter((q) => { const u = String(q[2]); return +u[0] === x && +u.at(-1) === x; }); c += G.length; const put = {}; R.forEach(([, r, s]) => { put[`ends at ${r}`] = { [l]: s }; }); t.step(`${R.length > 1 ? `Start at index ${l}: the sums are ${list(R.map((q) => q[2]))}` : `Start at index ${l}: the only sum is ${R[0][2]}`}. ${G.length ? `${list(G.map((q) => q[2]))} ${G.length > 1 ? 'fit' : 'fits'}.` : 'None of them fits.'} Count: ${c}.`, { nums: [...Array(4 - l)].map((_, i) => l + i), ...Object.fromEntries(G.map((q) => [`ends at ${q[1]}`, l])) }, put, G.length ? 'good' : undefined); }
    t.step('30 starts with 3 but ends with 0. 63 ends with 3 but starts with 6. Both digits must fit.', { 'ends at 2': 1, 'ends at 3': 1 }, undefined, 'bad'); return t.done(c, want);
  },
  // Create Grid With Exactly One Path
  3963(a = {"m": 4, "n": 4}, want = ["....", "###.", "###.", "###."]) {
    const { m, n } = a, rows = [...Array(m).keys()], K = rows.map((r) => 'row ' + r), t = lesson({ column: [...Array(n).keys()], ...Object.fromEntries(K.map((k) => [k, nul(n)])) }), g = rows.map((r) => (r ? '#'.repeat(n - 1) + '.' : '.'.repeat(n))), o = (r) => Object.fromEntries([...g[r]].map((c, i) => [i, c]));
    t.step(`The grid has ${m} rows and ${n} columns. We start with row 0 and leave all its cells free.`, { 'row 0': [0, 1, 2, 3] }, { 'row 0': o(0) }, 'good'); for (let r = 1; r < m; r++) t.step(`Row ${r}: walls everywhere, only the last cell is free.`, { ['row ' + r]: [0, 1, 2, 3] }, { ['row ' + r]: o(r) });
    t.step('Start at the top left. A step down would hit a wall, so the way goes right to the last column.', { 'row 0': [0, 1, 2, 3] }).step('From there a step to the right leaves the grid. The way goes down to the last row.', Object.fromEntries(K.map((k) => [k, 3])), undefined, 'good').step('There was never a choice, so there is exactly one way.', { 'row 0': [0, 1, 2, 3], 'row 1': 3, 'row 2': 3, 'row 3': 3 }); return t.done(g, want, false);
  },
  // Valid Binary Strings With Cost Limit
  3955(a = {"n": 4, "k": 2}, want = ["0000", "0010", "0100", "1000", "1010"]) {
    const { n, k } = a, R = []; const go = (s, b) => { const i = s.length; if (i === n) return R.push(s); go(s + '0', b); if (i <= b && !s.endsWith('1')) go(s + '1', b - i); }; go('', k); const m = R.length, t = lesson({ result: R.map((_, i) => i + 1), string: nul(m), cost: nul(m) }), C = (s) => sum([...s].map((x, i) => (x === '1' ? i : 0))), put = (i) => ({ string: { [i]: R[i] }, cost: { [i]: C(R[i]) } });
    t.step(`We build strings of length ${n}. A 1 at position i costs i, and the budget is ${k}.`, { result: 0 }).step('Always trying 0 first gives 0000. It costs nothing.', { string: 0 }, put(0), 'good').step('Go back to position 3. A 1 there costs 3, but only 2 are left. This branch is closed.', { string: 0 }, undefined, 'bad').step('Go back to position 2. A 1 costs 2, and that fits. The result is 0010.', { string: 1 }, put(1), 'good').step('Go back to position 1. A 1 costs 1. Its neighbour, position 2, must be a 0. The result is 0100.', { string: 2 }, put(2), 'good').step('Go back to position 0. A 1 there is free. With zeros behind it we get 1000.', { string: 3 }, put(3), 'good').step('The full budget is still there, so position 2 can be a 1 as well: 1010.', { string: 4 }, put(4), 'good').step(`All branches are done. There are ${m} valid strings.`, { string: R.map((_, i) => i) }); return t.done(R, want, false);
  },
  // Minimum Energy to Maintain Brightness
  3951(a = {"n": 8, "brightness": 7, "intervals": [[4, 6], [1, 3], [5, 9], [12, 12]]}, want = 30) {
    const { brightness: B } = a, I = [...a.intervals].sort((x, y) => x[0] - y[0]), n = I.length, b = Math.ceil(B / 3), t = lesson({ start: I.map((x) => x[0]), end: I.map((x) => x[1]), 'new moments': nul(n), 'time total': nul(n) }); let L = -1, T = 0;
    t.step(`One bulb lights 3 positions. For ${B} positions we need ${b} bulbs, because ${b - 1} light only ${3 * (b - 1)}.`, { start: 0 }).step('Now the time. The intervals are sorted by their start.', { start: [0, 1, 2, 3] });
    I.forEach(([s, e], i) => { const f = Math.max(s, L + 1), c = Math.max(0, e - f + 1); T += c; t.step(`${s === e ? `Moment ${s}` : `${s} to ${e}`}: ${f > s ? `everything up to ${L} is already counted, so only ${f} to ${e} is new. ` : i ? `nothing here was counted before. ` : 'the first interval. '}That adds ${pl(c, 'moment')}. Total ${T}.`, { start: i, end: i }, { 'new moments': { [i]: c }, 'time total': { [i]: T } }, f > s ? undefined : 'good'); L = Math.max(L, e); });
    t.step(`${T} moments with ${b} bulbs each need ${T * b} units of energy.`, { 'time total': 3 }); return t.done(T * b, want);
  },
  // Maximum Total Value of Covered Indices
  3952(a = {"nums": [4, 6, 2, 5, 3, 8], "s": "010011"}, want = 19) {
    const { nums, s } = a, n = nums.length, t = lesson({ nums, tokens: [...s], group: nul(n), covered: nul(n) }); let tot = 0, g = 0; t.step(`Tokens stand where the string has a 1. Each of them may move one step to the left.`, { tokens: [...s].flatMap((c, i) => (c === '1' ? [i] : [])) });
    for (let i = 0; i < n; i++) { if (s[i] === '0') continue; let j = i; while (j + 1 < n && s[j + 1] === '1') j++; const l = i ? i - 1 : i, C = [...Array(j - l + 1)].map((_, k) => l + k), v = C.map((k) => nums[k]), m = i ? Math.min(...v) : 0, x = l + v.indexOf(m), G = String.fromCharCode(65 + g++), p = sum(v) - m; tot += p; t.step(`Group ${G} has ${pl(j - i + 1, 'token')}. With the free cell on the left it can use the values ${list(v)}.`, { nums: C, tokens: C }, { group: Object.fromEntries(C.map((k) => [k, G])) }); t.step(`One cell must stay empty. We leave out the ${m}, the smallest. Group ${G} covers ${p}, and the total is ${tot}.`, { nums: C.filter((k) => k !== x) }, { covered: Object.fromEntries(C.map((k) => [k, k === x ? 'no' : 'yes'])) }, 'good'); i = j; }
    t.step(`Index 2 cannot be reached by any token. The covered values add up to ${tot}.`, { nums: 2 }); return t.done(tot, want);
  },
  // Elevator Requests I
  4020(a = {"n": 8, "requests": [3, 7, 6, 6, 1]}, want = 13) {
    const Q = a.requests, n = Q.length, t = lesson({ requests: Q, from: nul(n), seconds: nul(n), total: nul(n) }); let f = 0, s = 0; t.step('The elevator waits at floor 0. The requests are served from left to right.', { requests: [0, 1, 2, 3, 4] });
    Q.forEach((q, i) => { const d = Math.abs(q - f); s += d; t.step(d ? `From floor ${f} ${q > f ? 'up' : 'down'} to floor ${q}: ${pl(d, 'second')}. Total ${s}.` : `The elevator is already at floor ${q}. No time is needed.`, { requests: i }, { from: { [i]: f }, seconds: { [i]: d }, total: { [i]: s } }, d ? undefined : 'good'); f = q; });
    t.step(`All requests are served after ${s} seconds.`, { total: n - 1 }); return t.done(s, want);
  },
  // Maximum Number of Items From Sale I
  3946(a = {"items": [[1, 5], [2, 3], [6, 2]], "budget": 8}, want = 5) {
    const { items, budget: B } = a, n = items.length, F = items.map((x) => x[0]), P = items.map((x) => x[1]), G = F.map((f, i) => F.filter((g, j) => j !== i && g % f === 0)), t = lesson({ factor: F, price: P, gifts: nul(n), 'first copy brings': nul(n) });
    t.step(`The budget is ${B}. First we count which gifts each item brings.`, { factor: [0, 1, 2] }); F.forEach((f, i) => t.step(G[i].length ? `${f} divides ${list(G[i])}, so the first copy brings ${pl(G[i].length, 'gift')}. It counts as ${1 + G[i].length}.` : `${f} divides no other factor. The first copy counts as 1.`, { factor: [i, ...G[i].map((g) => F.indexOf(g))] }, { gifts: { [i]: G[i].length }, 'first copy brings': { [i]: 1 + G[i].length } }, G[i].length ? 'good' : undefined));
    const c = Math.min(...P); t.step(`Extra copies count as 1 each, so we only buy the cheapest item for them. It costs ${c}.`, { price: P.indexOf(c) }); let best = 0; const V = [];
    for (let m = 0; m < 1 << n; m++) { const S = F.flatMap((_, i) => ((m >> i) & 1 ? [i] : [])), p = sum(S.map((i) => P[i])); if (p <= B) { const v = sum(S.map((i) => 1 + G[i].length)) + Math.floor((B - p) / c); V.push([S.join(), v]); best = Math.max(best, v); } } const val = (s) => V.find((x) => x[0] === s)[1];
    [[0, 1], [0, 2], [1, 2]].forEach((S) => { const p = P[S[0]] + P[S[1]], l = B - p, e = Math.floor(l / c), v = val(S.join()); t.step(`Take the first copies of ${F[S[0]]} and ${F[S[1]]} for ${p} coins. ${l ? (e ? `The other ${l} coins buy ${e} more ${F[2]}.` : `${pl(l, 'coin')} left is not enough for anything.`) : 'The budget is used up.'} That gives ${v} copies.`, { price: S, 'first copy brings': S }, undefined, v === best ? 'good' : undefined); });
    t.step(`The knapsack table checks all such choices. The best result is ${best}.`, { 'first copy brings': [0, 1] }); return t.done(best, want);
  },
  // Limit Occurrences in Sorted Array
  3940(a = {"nums": [2, 2, 2, 5, 5, 7, 7, 7], "k": 2}, want = [2, 2, 5, 5, 7, 7]) {
    const { nums, k } = a, n = nums.length, R = [], t = lesson({ nums, result: nul(n) }); t.step(`Each value may stay at most ${k} times. We write the kept values below, from left to right.`, { nums: 0 });
    nums.forEach((x, i) => { const w = R.length, ok = w < k || R[w - k] !== x; if (w < k) t.step(`Fewer than ${k} values are written so far. Keep the ${x}.`, { nums: i }, { result: { [w]: x } }, 'good'); else t.step(`Read ${x}. In the result, ${k} places back, stands a ${R[w - k]}. ${ok ? `It is different, so keep the ${x}.` : `So ${k} copies are already there. Skip it.`}`, { nums: i, result: w - k }, ok ? { result: { [w]: x } } : undefined, ok ? 'good' : 'bad'); if (ok) R.push(x); });
    t.step(`${R.length} values are kept.`, { result: R.map((_, i) => i) }); return t.done(R, want);
  },
  // Password Strength
  3941(a = {"password": "Banana7#7"}, want = 12) {
    const P = [...a.password], U = [...new Set(P)], K = (c) => (/[a-z]/.test(c) ? ['lowercase letter', 1, 'lower'] : /[A-Z]/.test(c) ? ['uppercase letter', 2, 'upper'] : /\d/.test(c) ? ['digit', 3, 'digit'] : ['special character', 5, 'special']), n = U.length, t = lesson({ character: nul(n), 'how often': nul(n), points: nul(n) }); let s = 0; t.step(`The password is ${a.password}. First we collect the different characters.`, { character: 0 });
    t.step(`${n} different characters appear. The repeated ones are counted only once.`, { character: U.map((_, i) => i) }, { character: Object.fromEntries(U.map((c, i) => [i, c])), 'how often': Object.fromEntries(U.map((c, i) => [i, P.filter((x) => x === c).length])) }); U.forEach((c, i) => { const [w, p] = K(c); s += p; t.step(`${c} is ${/^[aeiou]/.test(w) ? 'an' : 'a'} ${w}: ${pl(p, 'point')}. Sum ${s}.`, { character: i }, { points: { [i]: p } }, 'good'); }); t.step(`The strength of the password is ${s}.`, { points: U.map((_, i) => i) }); return t.done(s, want);
  },
  // Minimum Swaps to Move Zeros to End
  3936(a = {"nums": [0, 8, 0, 0, 5, 1, 0]}, want = 2) {
    const { nums } = a, n = nums.length, m = nums.filter(Boolean).length, all = nums.map((_, i) => i), t = lesson({ place: all, nums, part: nul(n), 'wrong zero': nul(n) }); t.step(`${m} numbers are not zero: ${list(nums.filter(Boolean))}.`, { nums: all.filter((i) => nums[i]) });
    t.step(`In the finished array they fill the first ${m} places. We mark these places with F, for front.`, { place: all.slice(0, m) }, { part: Object.fromEntries(all.map((i) => [i, i < m ? 'F' : '–'])) }); let w = 0; for (let i = 0; i < m; i++) { const z = !nums[i]; w += z; t.step(z ? `Place ${i} holds a 0. It is in the way: ${pl(w, 'wrong zero')} so far.` : `Place ${i} holds ${nums[i]}. That is fine.`, { nums: i, part: i }, { 'wrong zero': { [i]: z ? 'yes' : 'no' } }, z ? 'bad' : 'good'); }
    const B = all.filter((i) => i >= m && nums[i]); t.step(`Exactly as many numbers stand too far back: ${list(B.map((i) => nums[i]))}. Each one changes places with a wrong zero.`, { nums: B }).step(`${w} wrong zeros need ${w} swaps.`, { 'wrong zero': [0, 2] }); return t.done(w, want);
  },
  // Maximum Path Intersection Sum in a Grid
  3938(a = {"grid": [[2, -1, 3], [-4, 5, -2], [1, 4, -6]]}, want = 9) {
    const { grid: g } = a, L = [], T3 = [0, 1, 2]; g.forEach((r, i) => L.push([`row ${i}`, r])); T3.forEach((c) => L.push([`column ${c}`, g.map((r) => r[c])])); const t = lesson({ 'grid row 0': g[0], 'grid row 1': g[1], 'grid row 2': g[2], 'best in row': nul(3), 'best in column': nul(3) }); let best = -1 / 0;
    const kd = (v) => { let b = -1 / 0, w = []; for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) { const s = sum(v.slice(i, j + 1)); if (s > b) { b = s; w = [i, j]; } } return [b, w]; }; t.step('The shared cells form one straight line in a row or a column. We look for the best line with at least two cells.', { 'grid row 0': T3, 'grid row 1': T3, 'grid row 2': T3 });
    L.forEach(([name, v], i) => { const [b, [x, y]] = kd(v), ix = T3.filter((k) => k >= x && k <= y), up = b > best; best = Math.max(best, b); const h = i < 3 ? { [`grid row ${i}`]: ix } : Object.fromEntries(ix.map((r) => [`grid row ${r}`, i - 3])); t.step(`Best line in ${name}: ${list(ix.map((k) => v[k]))}, with the sum ${b}.${up ? ' Best so far.' : ''}`, h, { [i < 3 ? 'best in row' : 'best in column']: { [i % 3]: b } }, up ? 'good' : undefined); });
    best = Math.max(best, g[1][1]); t.step(`A single shared cell is possible only inside the grid. The middle cell gives ${g[1][1]}, which is less.`, { 'grid row 1': 1 }).step(`The best line is 5 and 4 in column 1. The two players pass each other there.`, { 'grid row 1': 1, 'grid row 2': 1 }, undefined, 'good'); return t.done(best, want);
  },
  // Count Valid Word Occurrences
  3926(a = {"chunks": ["on-", "off on", " - off"], "queries": ["on-off", "on", "of"]}, want = [1, 1, 0]) {
    const { chunks, queries } = a, s = chunks.join(''), W = s.match(/[a-z]+(-[a-z]+)*/g), n = queries.length, t = lesson({ query: queries, count: nul(n) }), C = (q) => W.filter((w) => w === q).length; t.step(`Join the chunks first. The text is: ${s}`, { query: [0, 1, 2] }).step('The first hyphen stands between n and o. It belongs to the word on-off.', { query: 0 }).step('The second on has spaces around it. It is a word of its own.', { query: 1 }).step('The next hyphen has a space on both sides. It only separates.', { query: 2 }, undefined, 'bad').step(`The words are ${list(W)}. Now we look up the queries.`, { query: [0, 1, 2] });
    queries.forEach((q, i) => t.step(`${q} appears ${C(q) === 1 ? 'once' : C(q) + ' times'} as a complete word.`, { query: i }, { count: { [i]: C(q) } }, 'good')); return t.done(queries.map(C), want);
  },
  // Minimize Array Sum Using Divisible Replacements
  3927(a = {"nums": [6, 4, 9, 12, 3]}, want = 16) {
    const { nums } = a, n = nums.length, S = [...new Set(nums)].sort((x, y) => x - y), t = lesson({ nums, 'smallest divisor': nul(n) }), m = {}; t.step(`We go through the numbers from small to large: ${list(S)}. Each one marks its multiples.`, { nums: nums.map((_, i) => i) });
    S.forEach((d) => { if (m[d]) return t.step(`${d} already has the mark ${m[d]}. Its multiples are multiples of ${m[d]} too, so skip it.`, { nums: nums.indexOf(d), 'smallest divisor': nums.indexOf(d) }); const ix = nums.flatMap((x, i) => (x % d === 0 && !m[x] ? [i] : [])); ix.forEach((i) => { m[nums[i]] = d; }); t.step(ix.length > 1 ? `${d} divides ${list(ix.map((i) => nums[i]))}. All of them get the mark ${d}.` : `${d} has no mark yet and stays ${d}. No other unmarked number is a multiple of it.`, { nums: ix }, { 'smallest divisor': Object.fromEntries(ix.map((i) => [i, d])) }, 'good'); });
    const r = nums.map((x) => m[x]); t.step(`Replace each number by its mark: ${r.join(' + ')} = ${sum(r)}.`, { 'smallest divisor': nums.map((_, i) => i) }); return t.done(sum(r), want);
  },
  // Minimum Cost Path With Even XOR Parity
  4100(a = {"edges": [[0, 1, 7], [1, 2, 4], [1, 3, 5], [3, 4, 12]], "values": [3, 1, 6, 5, 2]}, want = 17) {
    const { edges: E, values: V } = a, n = V.length, b = (x) => x.toString(2), odd = V.map((x) => b(x).replace(/0/g, '').length % 2), t = lesson({ node: V.map((_, i) => i), binary: V.map(b), '1 bits': nul(n), kind: nul(n) }); let best = 1 / 0;
    t.step('Write the values in binary and count the 1 bits.', { binary: [0, 1, 2, 3, 4] }, { '1 bits': Object.fromEntries(V.map((x, i) => [i, b(x).replace(/0/g, '').length])) }).step('Only the parity matters. The nodes with one 1 bit are odd, the others are even.', { '1 bits': [0, 1, 2, 3, 4] }, { kind: Object.fromEntries(odd.map((o, i) => [i, o ? 'odd' : 'even'])) });
    const cheap = V.map(() => []); E.forEach(([u, v, c]) => { if (odd[u] === odd[v]) best = Math.min(best, c); else cheap[odd[u] ? v : u].push([c, odd[u] ? u : v]); t.step(`The edge from ${u} to ${v} costs ${c}. ${odd[u] === odd[v] ? 'Both nodes are of the same kind, so it is balanced.' : `One node is odd and one is even, so this edge alone is not balanced. Even node ${odd[u] ? v : u} remembers it.`}`, { node: [u, v], kind: [u, v] }, undefined, odd[u] === odd[v] ? 'good' : undefined); });
    cheap.forEach((L, v) => { if (L.length < 2) return; L.sort((x, y) => x[0] - y[0]); const s = L[0][0] + L[1][0]; best = Math.min(best, s); t.step(`Even node ${v} has two odd neighbours, ${L[0][1]} and ${L[1][1]}. The path odd, even, odd costs ${L[0][0]} + ${L[1][0]} = ${s}.`, { node: [v, L[0][1], L[1][1]], kind: [v, L[0][1], L[1][1]] }, undefined, 'good'); }); t.step('No other even node has two odd neighbours, and longer paths always cost more.', { node: [0, 2] }); return t.done(best, want);
  },
  // Minimum Cost Path With At Most K Turns
  4046(a = {"grid": [[1, 5, 5], [1, 1, 5], [9, 1, 1]], "k": 3}, want = 5) {
    const { grid: g, k } = a, I = 1 / 0, m = 3, n = 3, t = lesson({ 'grid row 0': g[0], 'grid row 1': g[1], 'grid row 2': g[2], turns: [0, 1, 2, 3], 'best cost': nul(4) }); let S = { '0,0,-1': g[0][0] }; const D = [[0, 1], [1, 0], [0, -1], [-1, 0]], B = []; let best = I; const mem = [];
    { let cur = g.map((r) => r.map(() => [I, I])); cur[0][0] = [g[0][0], g[0][0]]; for (let q = 0; q <= k; q++) { const nx = g.map((r) => r.map(() => [I, I])); for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) D.forEach(([x, y], d) => { let s = cur[r][c][d % 2 ? 0 : 1], u = r + x, v = c + y; while (u >= 0 && v >= 0 && u < m && v < n) { s += g[u][v]; const h = d % 2 ? 1 : 0; nx[u][v][h] = Math.min(nx[u][v][h], s); u += x; v += y; } }); cur = nx; best = Math.min(best, ...cur[2][2]); mem.push(best); } }
    t.step(`The path is built from straight pieces. With ${k} turns there are at most ${k + 1} pieces.`, { 'grid row 0': 0 }).step('No turn: one straight piece reaches only the top row or the first column. The goal is not there.', { 'grid row 0': [0, 1, 2], 'grid row 1': 0, 'grid row 2': 0 }, { 'best cost': { 0: 'none' } }, 'bad');
    t.step(`One turn: down, then right along the bottom. This costs 1 + 1 + 9 + 1 + 1 = ${mem[1]}.`, { 'grid row 0': 0, 'grid row 1': 0, 'grid row 2': [0, 1, 2] }, { 'best cost': { 1: mem[1] } }).step('The other way with one turn follows the top row and costs 17. That is worse.', { 'grid row 0': [0, 1, 2], 'grid row 1': 2, 'grid row 2': 2 }).step(`Two turns: down, right along the middle row, then down. This costs 1 + 1 + 1 + 5 + 1 = ${mem[2]}.`, { 'grid row 0': 0, 'grid row 1': [0, 1, 2], 'grid row 2': 2 }, { 'best cost': { 2: mem[2] } }, 'good').step(`Three turns: down, right, down, right. Now the path stays on the cells with a 1. The cost is ${mem[3]}.`, { 'grid row 0': 0, 'grid row 1': [0, 1], 'grid row 2': [1, 2] }, { 'best cost': { 3: mem[3] } }, 'good'); return t.done(mem.at(-1), want);
  },
};
