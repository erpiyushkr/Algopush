// Step animations of the contest problems added on 31 December 2026. Each lesson runs the algorithm and checks its own answer.
import { lesson, nul, sum, list, pl } from './table.mjs';
export default {
  // Maximum Reachable Level
  4153(a = {"x": 66, "fastRate": 2, "slowRate": 6, "t": 22}, want = 72) {
    const { x, fastRate: f, slowRate: s, t: T } = a, lv = [66, 67, 68, 69, 70, 71, 72], t = lesson({ level: lv, price: nul(7), 'time left': nul(7) }); let left = T;
    t.step(`Start at level ${x} with ${T} minutes. Below level 70 one step costs ${f} minutes, from 70 on it costs ${s}.`, {}, { 'time left': { 0: T } });
    let i = 0; while (lv[i] < 70) { left -= f; t.step(`Level ${lv[i]} is below 70. Pay ${f} minutes, ${left} are left.`, { level: i + 1 }, { price: { [i]: f }, 'time left': { [i + 1]: left } }, 'good'); i++; }
    while (left >= s) { left -= s; t.step(`Level ${lv[i]} costs the slow price. Pay ${s} minutes, ${left} are left.`, { level: i + 1 }, { price: { [i]: s }, 'time left': { [i + 1]: left } }, 'good'); i++; }
    t.step(`${left} minutes cannot pay ${s} more. The climb stops at level ${lv[i]}.`, { level: i }, { price: { [i]: s } }); return t.done(lv[i], want);
  },
  // Permutation Difference Between Two Strings II
  4154(a = {"s": "abcab", "t": "cabba"}, want = 6) {
    const { s, t: u } = a, n = s.length, t = lesson({ s: s.split(''), t: u.split(''), waiting: nul(n), total: nul(n) }), d = {}; let sum0 = 0;
    t.step('Walk along both strings together. A letter waits until its partner appears in the other string.', { s: [0, 1, 2, 3, 4], t: [0, 1, 2, 3, 4] });
    for (let i = 0; i < n; i++) { d[s[i]] = (d[s[i]] ?? 0) + 1; d[u[i]] = (d[u[i]] ?? 0) - 1; const w = Object.keys(d).filter((c) => d[c]), k = w.reduce((x, c) => x + Math.abs(d[c]), 0); sum0 += k; t.step(k ? `After position ${i}, ${list(w)} ${w.length > 1 ? 'are' : 'is'} waiting. That adds ${k}, so the total is ${sum0}.` : `At position ${i} every letter finds a partner. Nothing is added and the total stays ${sum0}.`, { s: i, t: i }, { waiting: { [i]: k }, total: { [i]: sum0 } }, k ? undefined : 'good'); }
    return t.done(sum0, want);
  },
  // Number of Subarrays With Bitwise AND Equal to GCD I
  4155(a = {"nums": [6, 10, 2, 8]}, want = 7) {
    const { nums } = a, n = nums.length, t = lesson({ nums, groups: nul(n), 'AND = GCD': nul(n), total: nul(n) }), g = (x, y) => (y ? g(y, x % y) : x); let G = [], T = 0;
    t.step('For each element, look at all subarrays that end there. Those with the same AND and the same GCD form one group.', { nums: [0, 1, 2, 3] });
    nums.forEach((x, i) => { G.push([x, x, 1]); const N = []; for (const [p, q, c] of G) { const A = p & x, B = g(q, x), l = N.at(-1); if (l && l[0] === A && l[1] === B) l[2] += c; else N.push([A, B, c]); } G = N; const k = sum(G.filter((e) => e[0] === e[1]).map((e) => e[2])); T += k; t.step(`At ${x}: ${G.map((e) => `AND ${e[0]} and GCD ${e[1]} in ${pl(e[2], 'subarray')}`).join('; ')}. AND equals GCD in ${k} of ${pl(i + 1, 'subarray')}, so the total is ${T}.`, { nums: i }, { groups: { [i]: G.length }, 'AND = GCD': { [i]: k }, total: { [i]: T } }, 'good'); });
    return t.done(T, want);
  },
  // Sum of Subarray Extremum Ratios III
  4149(a = {"nums": [2, 2, 2, 5, 5, 2]}, want = 10) {
    const { nums } = a, n = nums.length, t = lesson({ nums, run: nul(n), total: nul(n) }); let r = 0, T = 0;
    t.step('The minimum is never above the maximum. Rounded down, a ratio is 1 only when all elements are equal.', { nums: [0, 1, 2] });
    nums.forEach((x, i) => { const e = nums[i - 1] === x; r = e ? r + 1 : 1; T += r; t.step(e ? `${x} again. The run grows to ${r}, so ${r} equal subarrays end here. The total is ${T}.` : `${x} starts a new run of length 1. The total is ${T}.`, { nums: e ? [i - 1, i] : i }, { run: { [i]: r }, total: { [i]: T } }, 'good'); }); return t.done(T, want);
  },
  // Count Good Arrays
  4150(a = {"nums": [2, 3, 2]}, want = 9) {
    const { nums } = a, t = lesson({ limit: nums, 'ends with 1': nul(3), 'ends with 2': nul(3), 'ends with 3': nul(3) }); let w = [0, 1, 1, 0, 0]; const put = (i) => Object.fromEntries([1, 2, 3].map((v) => [`ends with ${v}`, { [i]: w[v] }]));
    t.step(`The first limit is ${nums[0]}. The array can end with 1 or with 2, one way each.`, { limit: 0 }, put(0));
    for (let i = 1; i < 3; i++) { const o = w; w = [0, 1, 2, 3].map((v) => (v && v <= nums[i] ? o[v - 1] + o[v] + o[v + 1] : 0)).concat(0); t.step(`Limit ${nums[i]}: each count is the sum of the old counts next to it. For the value 2 that is ${o[1]} + ${o[2]} + ${o[3]} = ${w[2]}.${nums[i] < 3 ? ' The value 3 is above the limit, so it gets 0.' : ''}`, { limit: i, 'ends with 1': i - 1, 'ends with 2': i - 1, 'ends with 3': i - 1 }, put(i)); }
    t.step(`Add the last column: ${w[1]} + ${w[2]} = ${w[1] + w[2]}.`, {}, { 'ends with 1': { 2: true }, 'ends with 2': { 2: true } }, 'good'); return t.done(w[1] + w[2], want);
  },
  // Count Subarrays With Exactly Two Equal Endpoints
  4145(a = {"nums": [3, 1, 3, 3, 1, 6]}, want = 3) {
    const { nums } = a, n = nums.length, t = lesson({ nums, 'last copy at': nul(n), count: nul(n) }), at = {}; let c = 0;
    t.step('Take each element as the right end. The left end can only be the closest equal element before it.', { nums: [0, 1, 2, 3, 4, 5] });
    nums.forEach((x, i) => { if (x in at) { const p = at[x]; c++; t.step(`${x} was last seen at index ${p}. The part from ${p} to ${i} is valid, so the count is ${c}.`, { nums: [p, i] }, { 'last copy at': { [i]: p }, count: { [i]: c } }, 'good'); } else t.step(`${x} appears for the first time. No valid subarray ends here.`, { nums: i }, { 'last copy at': { [i]: 'none' }, count: { [i]: c } }); at[x] = i; });
    t.step(`Short check: ${n} elements minus ${new Set(nums).size} different values is ${c}.`, { count: n - 1 }); return t.done(c, want);
  },
  // Maximum Score With Switching and Decay Penalties I
  4146(a = {"events": [[6, 1, 1], [6, 1, 1], [6, 5, 1]], "transitionCost": [[0, 1, 9], [1, 0, 9], [9, 9, 0]], "decay": [3, 1, 1]}, want = 13) {
    const { events: E, transitionCost: C, decay: D } = a, t = lesson({ 'points in 0': E.map((e) => e[0]), 'points in 1': E.map((e) => e[1]), 'best in 0': nul(3), 'best in 1': nul(3), 'best state': nul(3) }), bs = []; let run = E[0].map((v) => [v]), b = E[0].slice(); const pick = () => { const m = Math.max(...b); return b.indexOf(m); };
    t.step(`Step 0 is free. State 0 scores ${b[0]} and state 1 scores ${b[1]}. State 2 is never useful here.`, { 'points in 0': 0, 'points in 1': 0 }, { 'best in 0': { 0: b[0] }, 'best in 1': { 0: b[1] }, 'best state': { 0: pick() } });
    for (let i = 1; i < 3; i++) { const o = b, info = []; run = [0, 1, 2].map((s) => { const en = Math.max(...[0, 1, 2].filter((p) => p !== s).map((p) => o[p] - C[p][s])), st = Math.max(...run[s].map((v, r) => v - D[s] * (r + 1))); info[s] = [en, st]; return [en + E[i][s], ...run[s].map((v, r) => v - D[s] * (r + 1) + E[i][s])]; }); b = run.map((r) => Math.max(...r)); const say = (s) => `State ${s}: ${info[s][1] >= info[s][0] ? `staying leaves ${info[s][1]}` : `switching leaves ${info[s][0]}`}, plus ${E[i][s]} points is ${b[s]}.`; t.step(`Step ${i}. ${say(0)} ${say(1)}`, { 'points in 0': i, 'points in 1': i }, { 'best in 0': { [i]: b[0] }, 'best in 1': { [i]: b[1] }, 'best state': { [i]: pick() } }); }
    t.step(`The best score after the last step is ${Math.max(...b)}, in state ${pick()}.`, {}, { [`best in ${pick()}`]: { 2: true } }, 'good'); return t.done(Math.max(...b), want);
  },
  // K-Step Array Simulation
  4134(a = {"nums": [2, 4, 4, 1], "k": 2}, want = [0, 4, 4, 1]) {
    const { nums, k } = a, n = nums.length, t = lesson({ start: nums, 'after step 1': nul(n), 'after step 2': nul(n) }), name = ['start', 'after step 1', 'after step 2']; let c = nums;
    t.step('Every element looks at its old neighbours. Larger than the left one: plus 1. Not larger than the right one: minus 1.', { start: [0, 1, 2, 3] });
    for (let s = 1; s <= k; s++) { const o = c; c = o.map((x, i) => { const u = i > 0 && x > o[i - 1] ? 1 : 0, d = i < n - 1 && x <= o[i + 1] ? 1 : 0, y = x + u - d; t.step(`Step ${s}, index ${i}: ${x} ${u && d ? 'gets plus 1 and minus 1, so it stays' : u ? 'is larger than its left neighbour and becomes' : d ? 'is not larger than its right neighbour and becomes' : 'meets no rule and stays'} ${y}.`, { [name[s - 1]]: [i - 1, i, i + 1].filter((j) => j >= 0 && j < n) }, { [name[s]]: { [i]: y } }, y === x ? undefined : 'good'); return y; }); }
    return t.done(c, want);
  },
  // Earliest Signal Activation Times
  4122(a = {"n": 4, "edges": [[0, 1, 4], [0, 2, 1], [2, 1, 1], [1, 3, 2], [2, 3, 8]], "requiredSignals": [1, 2, 1, 1]}, want = [0, 4, 1, 6]) {
    const { n, edges, requiredSignals: q } = a, need = q.slice(), time = Array(n).fill(-1), t = lesson({ node: [0, 1, 2, 3], needs: ['–', ...q.slice(1)], 'first signal': nul(4), 'active at': nul(4) }), H = []; const got = {}; const act = (u, now) => { time[u] = now; for (const [x, v, d] of edges) if (x === u) H.push([now + d, v]); };
    act(0, 0); t.step('Node 0 is active at time 0 and sends its signals. We always handle the earliest arrival first.', { node: 0 }, { 'active at': { 0: 0 } }, 'good');
    while (H.length) { H.sort((x, y) => x[0] - y[0]); const [now, v] = H.shift(), w = got[v] ? {} : { 'first signal': { [v]: now } }; got[v] = 1; if (time[v] !== -1) { t.step(`Time ${now}: a late signal reaches node ${v}. It is already active, so nothing happens.`, { node: v, 'active at': v }); continue; } need[v]--; if (need[v]) t.step(`Time ${now}: a signal reaches node ${v}. It still needs ${need[v]} more and keeps waiting.`, { node: v, needs: v }, w); else { act(v, now); const out = edges.filter((e) => e[0] === v).map((e) => e[1]); t.step(`Time ${now}: a signal reaches node ${v}. That is enough, so it becomes active${out.length ? ` and sends to ${list(out.map((o) => 'node ' + o))}` : ''}.`, { node: v, needs: v }, { ...w, 'active at': { [v]: now } }, 'good'); } }
    return t.done(time, want);
  },
  // Assign Umbrella on Rainy Days
  4116(a = {"rain": [1, 1, 1, 0, 1, 1]}, want = ["Alice", "Bob", "Bob", "None", "Alice", "Bob"]) {
    const { rain } = a, n = rain.length, t = lesson({ rain, umbrella: nul(n), 'Alice has': nul(n), 'Bob has': nul(n) }), out = []; let A = 0, B = 0;
    t.step('Bob needs the umbrella on each rainy day. Alice needs it only if tomorrow is rainy too.', { rain: [0, 1, 2, 3, 4, 5] });
    rain.forEach((r, i) => { const both = r && rain[i + 1]; let who, say; if (!r) { who = 'None'; say = 'It is dry. Nobody needs the umbrella.'; } else if (both && A <= B) { say = `Both need it. ${A === B ? `It is a tie at ${A}` : `Alice has had it less often, ${A} against ${B}`}, so Alice gets it.`; who = 'Alice'; A++; } else if (both) { say = `Both need it. Bob has had it less often, ${B} against ${A}, so Bob gets it.`; who = 'Bob'; B++; } else { say = `${i === n - 1 ? 'There is no next day' : 'Tomorrow is dry'}, so only Bob needs it.`; who = 'Bob'; B++; } out.push(who); t.step(`Day ${i}. ${say}`, { rain: i < n - 1 ? [i, i + 1] : i }, { umbrella: { [i]: who }, 'Alice has': { [i]: A }, 'Bob has': { [i]: B } }, r ? 'good' : undefined); });
    return t.done(out, want);
  },
  // Minimum Operations to Make Mountain Array I
  4118(a = {"nums": [2, 2, 2, 1]}, want = 1) {
    const { nums } = a, V = 4, n = 4, t = lesson({ nums, height: [1, 2, 3, 4], 'left, peak 1': nul(4), 'right of it': nul(4), 'sum, peak 1': nul(4), 'sum, peak 2': nul(4) }), INF = 1e9, L = [], Rr = [];
    for (let i = 0; i < n; i++) L[i] = [1, 2, 3, 4].map((v) => { const b = i ? Math.min(INF, ...L[i - 1].slice(0, v - 1)) : 0; return b >= INF ? INF : b + Math.abs(nums[i] - v); }); for (let i = n - 1; i >= 0; i--) Rr[i] = [1, 2, 3, 4].map((v) => { const b = i < n - 1 ? Math.min(INF, ...Rr[i + 1].slice(0, v - 1)) : 0; return b >= INF ? INF : b + Math.abs(nums[i] - v); });
    const obj = (l) => Object.fromEntries(l.map((v, i) => [i, v >= INF ? '✗' : v])), low = (i) => [1, 2, 3, 4].map((v) => Math.min(INF, ...Rr[i + 1].slice(0, v - 1))), s1 = L[1].map((v, k) => v + low(1)[k]), s2 = L[2].map((v, k) => v + low(2)[k]), best = Math.min(...s1, ...s2);
    t.step('Try index 1 as the peak, with each height from 1 to 4.', { nums: 1, height: [0, 1, 2, 3] }).step('What does a rising left part cost if it ends at this height? The peak itself is included. ✗ means impossible.', { nums: [0, 1] }, { 'left, peak 1': obj(L[1]) }).step('What does a falling right part cost if it starts below this height?', { nums: [2, 3] }, { 'right of it': obj(low(1)) });
    t.step(`Add both sides. With height ${s1.indexOf(Math.min(...s1)) + 1} the cost is ${Math.min(...s1)}.`, { height: s1.indexOf(Math.min(...s1)) }, { 'sum, peak 1': obj(s1) }, 'good').step(`Do the same with index 2 as the peak. The best sum there is ${Math.min(...s2)}.`, { nums: 2 }, { 'sum, peak 2': obj(s2) }).step(`The smallest sum of all is ${best}.`, { 'sum, peak 1': s1.indexOf(best) }); return t.done(best, want);
  },
  // Minimum Set Bits in a Valid Integer
  4119(a = {"nums": [3, 7, 6, 5], "k": 2}, want = 2) {
    const { nums, k } = a, X = [], b3 = (v) => v.toString(2).padStart(3, '0'), t = lesson({ nums: nums.map(b3), 'window AND': nul(3), y: ['001', '010', '100', '101'], missing: nul(4), valid: nul(4) });
    t.step(`All values in binary. The windows have length ${k}.`, { nums: [0, 1, 2, 3] }); for (let i = 0; i < 3; i++) X.push(nums[i] & nums[i + 1]); t.step(`The three windows give ${list(X.map(b3))}. The number y must share a 1 with each of them.`, { nums: [0, 1, 2, 3] }, { 'window AND': Object.fromEntries(X.map((v, i) => [i, b3(v)])) });
    let best = 9; [1, 2, 4, 5].forEach((y, i) => { const m = 7 ^ y, hit = X.filter((x) => (x & m) === x), c = b3(y).split('1').length - 1; if (!hit.length) best = Math.min(best, c); t.step(hit.length ? `y = ${b3(y)} is missing the bits ${b3(m)}. The result ${b3(hit[0])} fits completely into them, so y does not touch it.` : `y = ${b3(y)} is missing only ${b3(m)}. No window result fits into that, so y is valid with ${c} bits.`, { y: i, 'window AND': hit.length ? X.indexOf(hit[0]) : [0, 1, 2] }, { missing: { [i]: b3(m) }, valid: { [i]: hit.length ? 'no' : 'yes' } }, hit.length ? undefined : 'good'); });
    return t.done(best, want);
  },
  // Minimum Cost to Make Red Nodes Connected
  4108(a = {"n": 6, "colors": "RBRRRB", "edges": [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5]]}, want = 2) {
    const { n, colors, edges } = a, par = Array(n).fill(-1), sz = Array(n).fill(1), g = Array(n).fill(0); for (const [u, v] of edges) par[v] = u;
    const t = lesson({ node: [0, 1, 2, 3, 4, 5], parent: par.map((p) => (p < 0 ? '–' : p)), colour: colors.split(''), 'flip cost': nul(n), gain: nul(n) }); let red = 0, best = 0;
    t.step('Start with the leaves. A red node in the final group saves its flip cost, a blue one adds it.', { colour: [3, 4, 5] });
    for (let u = n - 1; u >= 0; u--) { const R = colors[u] === 'R', kids = []; edges.forEach(([p, v]) => p === u && g[v] > 0 && kids.push(v)); if (R) red += sz[u]; g[u] += R ? sz[u] : -sz[u]; best = Math.max(best, g[u]); if (u) { sz[par[u]] += sz[u]; g[par[u]] += Math.max(0, g[u]); } t.step(`Node ${u} is ${R ? 'red' : 'blue'} with ${pl(sz[u], 'node')} in its subtree: ${R ? '+' : '−'}${sz[u]}.${kids.length ? ` Add the useful ${kids.length > 1 ? 'branches' : 'branch'} at ${list(kids)}.` : ''} The gain is ${String(g[u]).replace('-', '−')}.`, { node: [u, ...kids] }, { 'flip cost': { [u]: sz[u] }, gain: { [u]: String(g[u]).replace('-', '−') } }, g[u] > 0 ? 'good' : undefined); }
    t.step(`Flipping all red nodes costs ${red}. The best group saves ${best}, so ${red} − ${best} = ${red - best} is the lowest cost.`, { gain: g.indexOf(best) }); return t.done(red - best, want);
  },
  // Remove Elements by Type and Color
  4103(a = {"types": [0, 1, 1, 0, 0, 1], "colors": [2, 5, 5, 2, 2, 5], "groupSize": [3, 2]}, want = false) {
    const { types: T, colors: C, groupSize: G } = a, n = T.length, t = lesson({ type: T, color: C, 'stack after': nul(n), removed: nul(n) }), S = [];
    t.step(`Type 0 needs groups of ${G[0]}, type 1 needs groups of ${G[1]}. Waiting blocks are kept on a stack.`, { type: [0, 1, 2, 3, 4, 5], color: [0, 1, 2, 3, 4, 5] });
    T.forEach((x, i) => { const top = S.at(-1); let say; if (top && top[0] === x && top[1] === C[i]) { top[2]++; say = `The same type and color as the block on top. It now has ${top[2]}.`; } else { S.push([x, C[i], 1]); say = `A new block starts: type ${x}, color ${C[i]}.`; } let r = ''; if (S.at(-1)[2] === G[x]) { S.pop(); r = `${G[x]} × type ${x}`; say += ` That is a full group, so it is removed.`; } t.step(say, { type: i, color: i }, { 'stack after': { [i]: S.length ? S.map((b) => `${b[2]}×${b[0]}`).join(' ') : 'empty' }, removed: { [i]: r ? 'yes' : 'no' } }, r ? 'good' : undefined); });
    t.step(`${S.length ? 'A block is still waiting at the end' : 'The stack is empty'}. The answer is ${!S.length}.`, { 'stack after': n - 1 }); return t.done(!S.length, want);
  },
  // Count Valid Substrings II
  4104(a = {"s": "abacbc"}, want = 16) {
    const { s } = a, n = s.length, t = lesson({ letter: s.split(''), position: s.split('').map((_, i) => i + 1), 'latest abc starts': nul(n), 'valid starts': nul(n), total: nul(n) }); let A = 0, B = 0, D = 0, T = 0;
    t.step('Take each position as the right end. Find the latest start from which a, b and c can be picked in order.', { letter: [0, 1, 2, 3, 4, 5] });
    for (let i = 1; i <= n; i++) { const c = s[i - 1]; let say; if (c === 'a') { A = i; say = `An a. A new piece can start at ${i}.`; } else if (c === 'b') { B = A; say = `A b. With the latest a, the piece ab starts at ${B}.`; } else { const o = D; D = B; say = D > o ? `A c. It completes abc with the start ${D}.` : `A c. The latest abc still starts at ${D}.`; } T += i - D; t.step(`${say} ${D ? `The starts after ${D} are valid` : 'All starts are valid'}, which adds ${i - D}. The total is ${T}.`, { letter: i - 1, position: D ? D - 1 : i - 1 }, { 'latest abc starts': { [i - 1]: D || 'none' }, 'valid starts': { [i - 1]: i - D }, total: { [i - 1]: T } }, 'good'); }
    return t.done(T, want);
  },
  // Maximum Alternating Subarray Sum With One Deletion
  4072(a = {"nums": [8, 1, 3, 9]}, want = 16) {
    const { nums } = a, n = nums.length, N = -Infinity, sh = (v) => (v === N ? 'none' : String(v).replace('-', '−')), t = lesson({ nums, 'plus here': nul(n), 'minus here': nul(n), 'plus, one deleted': nul(n), 'minus, one deleted': nul(n) }); let s = [N, N, N, N], o = [N, N], best = N, at;
    t.step('Every number can count plus or minus, with or without a deletion before it. We keep the best sum for each case.', { nums: [0, 1, 2, 3, 4].slice(0, n) });
    nums.forEach((x, i) => { const q = [x + Math.max(0, s[1]), s[0] - x, x + Math.max(s[3], o[1]), Math.max(s[2], o[0]) - x]; const skip = o[1] > s[3] && q[2] > N; o = [s[0], s[1]]; s = q; const m = Math.max(...q); let extra = ''; if (m > best) { best = m; at = [q.indexOf(m), i]; extra = ` The best sum so far is ${sh(best)}.`; } t.step(`${x}: as a plus it reaches ${sh(q[0])}${q[1] > N ? `, as a minus ${sh(q[1])}` : ' and starts the subarray'}.${q[2] > q[0] ? ` With ${skip ? `the ${nums[i - 1]} before it deleted` : 'the earlier deletion'}, plus reaches ${sh(q[2])}.` : ''}${extra}`, { nums: i }, { 'plus here': { [i]: sh(q[0]) }, 'minus here': { [i]: sh(q[1]) }, 'plus, one deleted': { [i]: sh(q[2]) }, 'minus, one deleted': { [i]: sh(q[3]) } }); });
    t.step(`The largest value in the table is ${sh(best)}.`, {}, { [['plus here', 'minus here', 'plus, one deleted', 'minus, one deleted'][at[0]]]: { [at[1]]: true } }, 'good'); return t.done(best, want);
  },
  // Maximum Pulse Value After One Subarray Rotation
  4058(a = {"nums": [4, 9, 2, 6, 5]}, want = 14) {
    const { nums } = a, n = nums.length, m = (v) => String(v).replace('-', '−'), t = lesson({ position: [0, 1, 2, 3, 4, 5], 'element before': ['–', ...nums], 'prefix sum': nul(n + 1), 'best earlier': nul(n + 1), gain: nul(n + 1) }), top = [0, -Infinity], P = [0]; let p = 0, g = 0, at = [];
    t.step('One rotation flips the signs of an even block. We look for the even block with the smallest signed sum.', { 'element before': [1, 2, 3, 4, 5] }, { 'prefix sum': { 0: 0 }, 'best earlier': { 0: 'none' }, gain: { 0: 'none' } });
    for (let i = 1; i <= n; i++) { p += i % 2 ? nums[i - 1] : -nums[i - 1]; P.push(p); const o = top[i % 2]; if (o === -Infinity) t.step(`${i % 2 ? 'Add' : 'Subtract'} ${nums[i - 1]}. The prefix sum is ${m(p)}. No earlier position is an even distance away.`, { 'element before': i }, { 'prefix sum': { [i]: m(p) }, 'best earlier': { [i]: 'none' }, gain: { [i]: 'none' } }); else { const k = o - p, j = P.indexOf(o), b = k > g; if (b) { g = k; at = [j, i]; } t.step(`${i % 2 ? 'Add' : 'Subtract'} ${nums[i - 1]}. The prefix sum is ${m(p)}. The best earlier one at an even distance is ${m(o)}, so the gain is ${m(k)}.`, { 'element before': i, 'prefix sum': j }, { 'prefix sum': { [i]: m(p) }, 'best earlier': { [i]: m(o) }, gain: { [i]: m(k) } }); } top[i % 2] = Math.max(o, p); }
    t.step(`The best gain is ${g}. Flip the elements ${list(nums.slice(at[0], at[1]))}. The pulse goes from ${m(p)} to ${m(p)} + 2 × ${g} = ${m(p + 2 * g)}.`, { 'element before': Array.from({ length: at[1] - at[0] }, (_, k) => at[0] + k + 1) }, { gain: { [at[1]]: true } }, 'good'); return t.done(p + 2 * g, want);
  },
  // Rearrange Array by Removing Distinct Values
  4065(a = {"nums": [4, 2, 4, 9, 2, 4]}, want = [2, 4, 9, 2, 4, 4]) {
    const { nums } = a, n = nums.length, t = lesson({ nums, round: nul(n), result: nul(n) }), c = {}, rd = nums.map((x) => (c[x] = (c[x] ?? 0) + 1)), out = [];
    t.step('For each element, count how many copies of it have come so far. That is the round in which it leaves.', { nums: [0, 1, 2, 3, 4, 5] }, { round: Object.fromEntries(rd.map((r, i) => [i, r])) });
    for (let r = 1; r <= Math.max(...rd); r++) { const ix = nums.map((x, i) => [x, i]).filter(([, i]) => rd[i] === r).sort((p, q) => p[0] - q[0]), w = {}; for (const [x] of ix) { w[out.length] = x; out.push(x); } t.step(`Round ${r}: ${ix.length > 1 ? `take ${list(ix.map((e) => e[0]))} in rising order` : `only ${ix[0][0]} is left`}.`, { nums: ix.map((e) => e[1]), round: ix.map((e) => e[1]) }, { result: w }, 'good'); }
    return t.done(out, want);
  },
  // Minimum Bishop Moves to Reach Target
  4034(a = {"source": [2, 3], "target": [7, 4]}, want = 2) {
    const { source: S, target: T } = a, r = Math.abs(S[0] - T[0]), c = Math.abs(S[1] - T[1]), t = lesson({ '': ['row', 'column'], source: S, target: T, distance: nul(2), check: nul(2) });
    t.step(`The bishop is at row ${S[0]}, column ${S[1]}. It wants to reach row ${T[0]}, column ${T[1]}.`, { source: [0, 1], target: [0, 1] }).step(`The rows are ${r} apart, the columns ${c}.`, { source: [0, 1], target: [0, 1] }, { distance: { 0: r, 1: c } }).step(`${r} + ${c} = ${r + c} is even, so both squares have the same colour. The target can be reached.`, { distance: [0, 1] }, { check: { 0: 'same colour' } }, 'good').step(`${r} and ${c} are different, so the squares do not share a diagonal. One move is not enough.`, { distance: [0, 1] }, { check: { 1: 'no diagonal' } });
    t.step('Two moves always work: go to (5, 6), where the diagonals cross, and then to the target. The answer is 2.', { source: [0, 1], target: [0, 1] }); if (Math.abs(5 - S[0]) !== Math.abs(6 - S[1]) || Math.abs(5 - T[0]) !== Math.abs(6 - T[1])) throw new Error('bad stop'); return t.done((r + c) % 2 ? -1 : r === c ? 1 : 2, want);
  },
  // Cyclically Shift Rows and Columns
  4052(a = {"n": 3, "grid": [[1, 2, 3], [4, 5, 6], [7, 8, 9]], "rowShift": [1, 0, 2], "colShift": [0, 1, 1]}, want = [[2, 5, 6], [4, 7, 8], [9, 3, 1]]) {
    const { n, grid: G, rowShift: P, colShift: Q } = a, t = lesson({ 'row 0': G[0], 'row 1': G[1], 'row 2': G[2], 'result 0': nul(3), 'result 1': nul(3), 'result 2': nul(3) }), out = [[], [], []];
    t.step(`Row shifts to the left: ${list(P)}. Column shifts up: ${list(Q)}. For each cell of the result, we ask where its value came from.`, { 'row 0': [0, 1, 2], 'row 1': [0, 1, 2], 'row 2': [0, 1, 2] });
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const r = (i + Q[j]) % n, c = (j + P[r]) % n; out[i][j] = G[r][c]; t.step(`Result row ${i}, column ${j}: column ${j} moved up by ${Q[j]}, so the value was in row ${r}. That row moved left by ${P[r]}, so it was in column ${c}. Copy ${G[r][c]}.`, { [`row ${r}`]: c }, { [`result ${i}`]: { [j]: G[r][c] } }, 'good'); }
    return t.done(out, want);
  },
  // Minimum Days to Score Exactly N Points
  4050(a = {"n": 12}, want = 7) {
    const { n } = a, D = [0]; for (let s = 1; s <= n; s++) { D[s] = 1e9; for (let k = 1; (k * (k + 1)) / 2 <= s; k++) D[s] = Math.min(D[s], D[s - (k * (k + 1)) / 2] + k + 1); }
    const t = lesson({ points: Array.from({ length: n + 1 }, (_, i) => i), 'days + rest': nul(n + 1) });
    t.step('A streak of 1, 2, 3 or 4 days earns 1, 3, 6 or 10 points. Every streak also pays for one rest day.', { points: [1, 3, 6, 10] }, { 'days + rest': { 0: 0, 1: 2, 3: 3, 6: 4, 10: 5 } }, 'good');
    t.step(`2 points need two streaks of one day: 2 + 2 = ${D[2]}.`, { points: 1 }, { 'days + rest': { 2: D[2] } }).step(`4 = 3 + 1 costs 3 + 2 = ${D[4]}, and 5 = 3 + 1 + 1 costs ${D[5]}.`, { points: [1, 3] }, { 'days + rest': { 4: D[4], 5: D[5] } }).step(`7 = 6 + 1 costs ${D[7]}, 8 = 6 + 1 + 1 costs ${D[8]}, and 9 = 6 + 3 costs ${D[9]}.`, { points: [1, 3, 6] }, { 'days + rest': { 7: D[7], 8: D[8], 9: D[9] } }).step(`11 = 10 + 1 costs 5 + 2 = ${D[11]}.`, { points: [1, 10] }, { 'days + rest': { 11: D[11] } });
    t.step(`For 12 there are two good ways. 10 + 2 costs 5 + ${D[2]} = ${5 + D[2]}, and 6 + 6 costs 4 + 4 = 8. We keep ${D[12]}.`, { points: [2, 6, 10] }, { 'days + rest': { 12: D[12] } }, 'good').step(`No rest is needed after the last streak, so take one day away: ${D[12]} − 1 = ${D[12] - 1}.`, { 'days + rest': 12 }); return t.done(D[n] - 1, want);
  },
  // Count Robot Groups
  4045(a = {"position": [2, 9, 11, 20, 30], "speed": [6, 8, 3, 7, 5], "distance": 2}, want = 2) {
    const { position: P, speed: V, distance: D } = a, n = P.length, t = lesson({ position: P, speed: V, 'gap ahead': nul(n), result: nul(n) }); let c = 1, low = V[n - 1];
    t.step(`Start with the robot in front. It leads the first group with the speed ${low}.`, { position: n - 1 }, { 'gap ahead': { [n - 1]: 'none' }, result: { [n - 1]: 'group 1' } }, 'good');
    for (let i = n - 2; i >= 0; i--) { const g = P[i + 1] - P[i]; if (g <= D) t.step(`Robot at ${P[i]}: the gap is ${g}, which is not more than ${D}. It merges at once.`, { position: [i, i + 1] }, { 'gap ahead': { [i]: g }, result: { [i]: 'merges' } }); else if (V[i] <= low) { low = V[i]; c++; t.step(`Robot at ${P[i]}: speed ${V[i]} is not faster than the group ahead. It stays separate and leads group ${c}.`, { position: i, speed: i }, { 'gap ahead': { [i]: g }, result: { [i]: `group ${c}` } }, 'good'); } else t.step(`Robot at ${P[i]}: speed ${V[i]} is faster than ${low}, the speed of the group ahead. It catches up later.`, { position: i, speed: i }, { 'gap ahead': { [i]: g }, result: { [i]: 'merges' } }); }
    t.step(`All robots are checked. ${c} groups are left.`, { result: [0, 1, 2, 3, 4] }); return t.done(c, want);
  },
  // Count Integers Appearing in a Single Block
  4038(a = {"nums": [3, 3, 8, 5, 5, 3, 9]}, want = 3) {
    const { nums } = a, n = nums.length, t = lesson({ nums, 'new block?': nul(n), 'blocks of it': nul(n) }), c = {};
    t.step('A block starts wherever an element differs from the one before it. We count the blocks of each value.', { nums: [0, 1, 2, 3, 4, 5, 6] });
    nums.forEach((x, i) => { const s = x !== nums[i - 1]; if (s) c[x] = (c[x] ?? 0) + 1; t.step(!s ? `${x} is the same as before. The block goes on.` : c[x] > 1 ? `${x} starts a block again. It now has ${c[x]} blocks, so it is not special.` : `${x} starts a new block, its first one.`, { nums: i && !s ? [i - 1, i] : i }, { 'new block?': { [i]: s ? 'yes' : 'no' }, 'blocks of it': { [i]: c[x] } }); });
    const sp = Object.keys(c).filter((k) => c[k] === 1), w = {}; nums.forEach((x, i) => { if (c[x] === 1) w[i] = true; }); t.step(`${list(sp)} have exactly one block. The answer is ${sp.length}.`, {}, { nums: w }, 'good'); return t.done(sp.length, want);
  },
  // Check ASCII Palindromic
  4030(a = {"s": "vfn"}, want = true) {
    const { s } = a, n = s.length, bits = (c) => c.charCodeAt(0).toString(2).padStart(8, '0'), rev = (c) => String.fromCharCode(parseInt([...bits(c)].reverse().join(''), 2)), t = lesson({ letter: s.split(''), bits: nul(n), 'bits reversed': nul(n), 'partner needed': nul(n) }); let ok = true; const all = (f) => Object.fromEntries(s.split('').map((c, i) => [i, f(c)]));
    t.step('Write each letter as the 8 bits of its ASCII value.', { letter: [0, 1, 2] }, { bits: all(bits) }).step('Read from the end, every letter shows its bits in reverse.', { bits: [0, 1, 2] }, { 'bits reversed': all((c) => [...bits(c)].reverse().join('')) });
    for (let i = 0, j = n - 1; i <= j; i++, j--) { ok &&= rev(s[i]) === s[j]; t.step(i === j ? `The middle letter ${s[i]} must be its own partner. Reversed it is ${rev(s[i])}, so it fits. The bits are the same from both ends, so the answer is true.` : `Reversed, ${s[i]} becomes ${rev(s[i])}. The letter at the other end is ${s[j]}, so this pair fits.`, { letter: [i, j] }, { 'partner needed': i === j ? { [i]: rev(s[i]) } : { [i]: rev(s[i]), [j]: rev(s[j]) } }, 'good'); }
    return t.done(ok, want);
  },
  // Three Fibonacci Sum
  4078(a = {"n": 42}, want = true) {
    const { n } = a, h = n / 2, F = [0, 1, 1, 2, 3, 5, 8, 13, 21], i = F.indexOf(h), t = lesson({ Fibonacci: F, 'compare with half': nul(9) });
    t.step('Three terms in a row are a, b and a + b. Together that is two times the last one.', { Fibonacci: [2, 3, 4] }).step(`${n} is even, so half of it is ${h}. Is ${h} in the sequence?`, { Fibonacci: [0, 1, 2, 3, 4, 5, 6, 7, 8] });
    for (const [p, q] of [[2, 4], [5, 7]]) { const w = {}; for (let k = p; k <= q; k++) w[k] = 'smaller'; t.step(`${list(F.slice(p, q + 1))} are smaller than ${h}. Go on.`, { Fibonacci: [2, 3, 4].map((x) => x - 2 + p) }, { 'compare with half': w }); }
    t.step(`${F[i]} is equal to ${h}. So ${F[i - 2]} + ${F[i - 1]} + ${F[i]} = ${n}. The answer is true.`, { Fibonacci: [i - 2, i - 1, i] }, { 'compare with half': { [i]: 'equal' } }, 'good'); return t.done(F[i - 2] + F[i - 1] + F[i] === n, want);
  },
};
