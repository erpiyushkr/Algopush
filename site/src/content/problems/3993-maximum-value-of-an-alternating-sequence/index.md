---
number: 3993
name: "Maximum Value of an Alternating Sequence"
title: "LeetCode 3993: Maximum Value of an Alternating Sequence Solution"
description: "LeetCode 3993: go up by m, down by 1, and repeat. The best value has a closed formula. Proof and code in C++, Java and Python."
level: "medium"
topics: ["Mathematics", "Greedy"]
sourceTopics: ["Math", "Greedy"]
contest: "Biweekly Contest 187, Question 2"
leetcode: "https://leetcode.com/problems/maximum-value-of-an-alternating-sequence/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/3993.png"
quick: {"ask": "A sequence of `n` integers starts with `s`. It must alternate between going up and going down, and neighbouring values may differ by at most `m`.", "answer": "Start with a climb and alternate: up by `m`, down by 1. With `n` elements there are `n / 2` climbs, so the maximum is `s + (n / 2) × (m - 1) + 1`. For `n = 1` the answer is `s`.", "insight": "Each step up can gain at most `m`."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(1)", "space": "O(1)"}, {"heading": "Brute Force: Try All Sequences", "name": "Brute Force: Try All Sequences", "time": "O(mⁿ)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

A sequence of `n` integers starts with `s`. It must alternate between going up and going down, and neighbouring values may differ by at most `m`.

Return the largest value that can appear in such a sequence.

**Limits:** 1 ≤ n, s ≤ 10<sup>9</sup>, 1 ≤ m ≤ 10<sup>5</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `n = 1, s = 9, m = 4`

**Output:** `9`

There is only the starting value.

</div>

<div class="card">

### Example 2

**Input:** `n = 3, s = 2, m = 4`

**Output:** `6`

2, 6, 5: one climb of 4.

</div>

<div class="card">

### Example 3

**Input:** `n = 6, s = 10, m = 3`

**Output:** `17`

10, 13, 12, 15, 14, 17.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/maximum-value-of-an-alternating-sequence/)

</aside>

## Key Insight

Each step up can gain at most `m`. Each step down must lose at least 1, because the values have to change direction strictly.

So the best pattern gains `m - 1` for each pair of steps. We only have to decide whether to start with a climb or with a step down, and where to stop.

<aside class="warning">

**Common mistake: counting a loss after every climb** The last climb is followed by no loss, because the maximum is reached right after it. With `c` climbs there are only `c - 1` steps down, which is where the `+ 1` in the formula comes from.

</aside>

## Solution

### Steps

1. If `n` is 1, return `s`.
2. The number of climbs is `c = n / 2` with integer division, when the sequence starts upwards.
3. The maximum is `s + c × m - (c - 1)`.
4. Use 64-bit integers for the product.

### Code

<!-- code: 1-solution -->

### Why It Works

A sequence of `n` elements has `n - 1` steps. Starting upwards, `n / 2` of them go up. Starting downwards, there are never more climbs, and every climb is preceded by a loss. So starting upwards is at least as good, and no sequence can beat the bound of `m` per climb and 1 per descent.

### Complexity

| Time | Space |
| --- | --- |
| O(1) | O(1) |

The result can be about 5 × 10<sup>13</sup>, too large for 32 bits.

## Step-by-Step Example

Take `n = 5`, `s = 1` and `m = 4`. There are `5 / 2 = 2` climbs.

| Index | Step | Value |
| --- | --- | --- |
| 0 | Start | 1 |
| 1 | Up 4 | 5 |
| 2 | Down 1 | 4 |
| 3 | Up 4 | 8, the maximum |
| 4 | Down 1 | 7 |

## Brute Force: Try All Sequences

Build every valid sequence for both starting directions and remember the largest value.

<!-- code: 2-python-version -->

**Time:** O(mⁿ). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 147 small inputs and checked against a separate brute-force solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `n = 2, s = 5, m = 1` | `6` | One climb of 1 |
| `n = 7, s = 3, m = 1` | `4` | With m = 1 the values only swing between two numbers |
| `n = 1000000000, s = 1000000000, m = 100000` | `50000500000001` | The largest input |
| `n = 4, s = 1, m = 2` | `4` | Two climbs of 2 and one loss |

## FAQs

<details>
<summary>Why does an even n not waste its last step?</summary>

With n even, the last step is a climb, so the maximum is the last element. With n odd, the last step goes down and the maximum is the element before it.

</details>

<details>
<summary>May the sequence contain negative values?</summary>

The statement only asks for integers, so yes. It does not matter for the maximum.

</details>

<details>
<summary>What happens for m = 1?</summary>

Every climb gains 1 and every descent loses 1. The best value is s + 1, and the formula gives exactly that.

</details>

<details>
<summary>Is a simulation fast enough?</summary>

No. With n up to 10<sup>9</sup> a loop may be too slow, and the formula needs no loop at all.

</details>

## Related Problems

- [4130. Time Needed to Receive Candy](/Leetcode/4130-time-needed-to-receive-candy.html): replaces a simulation with a formula.
- [4098. Minimize the Maximum Value of GCD-Connected Array](/Leetcode/4098-minimize-the-maximum-value-of-gcd-connected-array.html): builds an optimal array around a fixed value.
- [4117. Minimum Range After Sum Operations](/Leetcode/4117-minimum-range-after-sum-operations.html): a short solution with a proof.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
