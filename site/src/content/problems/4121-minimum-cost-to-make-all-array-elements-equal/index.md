---
number: 4121
name: "Minimum Cost to Make All Array Elements Equal"
title: "LeetCode 4121: Minimum Cost to Make All Array Elements Equal"
description: "LeetCode 4121 in O(n): test each run of equal values and pay only for what lies outside it. Clear proof with tested C++, Java and Python code."
level: "medium"
topics: ["Arrays", "Greedy"]
sourceTopics: ["Array", "Greedy"]
contest: "Weekly Contest 529, Question 2"
leetcode: "https://leetcode.com/problems/minimum-cost-to-make-all-array-elements-equal/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4121.png"
quick: {"ask": "You may pick an index `i` that is not the first or last one and copy `nums[i]` over everything to its left, or over everything to its right. Return the smallest total cost that makes the whole array equal.", "answer": "Pick a run of equal values `v` from index `l` to `r`. Spreading it over the whole array costs `v * (l + n - 1 - r)`. Try every run and keep the cheapest.", "insight": "Suppose the final value is `v`."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Brute Force: Cheapest Path Between Arrays", "name": "Brute Force: Cheapest Path Between Arrays", "time": "", "space": ""}]
player: "table"
---

## The Problem in Brief

You may pick an index `i` that is not the first or last one and copy `nums[i]` over everything to its left, or over everything to its right. The cost is `nums[i]` times the number of positions covered, even if some already had that value.

Return the smallest total cost that makes the whole array equal.

**Limits:** 3 ≤ n ≤ 10<sup>5</sup>, 1 ≤ nums\[i\] ≤ 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [5, 2, 2, 9]`

**Output:** `4`

The run of 2s covers one position on each side: 2 + 2 = 4.

</div>

<div class="card">

### Example 2

**Input:** `nums = [1, 8, 7]`

**Output:** `16`

Only the middle element may be copied. It covers one position on each side: 8 + 8 = 16.

</div>

<div class="card">

### Example 3

**Input:** `nums = [4, 4, 4]`

**Output:** `0`

Everything is already equal.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimum-cost-to-make-all-array-elements-equal/)

</aside>

## Key Insight

Suppose the final value is `v`. Every position that is not `v` must be covered by a copy of `v` coming from its right (a prefix operation) or its left (a suffix operation).

If you copy left from one place and copy right from another, everything between them must already be `v`. So the two operations start from the two ends of one run of equal values.

<aside class="warning">

**Common mistake: testing each index on its own** Treating every index separately gives `nums[i] * (n - 1)`. In \[5, 2, 2, 9\] that is 6 instead of 4. The equal neighbour does not need to be paid for if you copy from the correct end of the run.

</aside>

## Solution

### Steps

1. Split the array into runs of equal values.
2. Skip a run that is only the first element or only the last element. It cannot be the source of a copy.
3. For the rest, calculate `v * (l + n - 1 - r)`.
4. Return the smallest cost. A run covering the whole array costs 0.

### Code

<!-- code: 1-solution -->

### Why It Works

Copying left from index `l` costs `v * l`. Copying right from index `r` costs `v * (n - 1 - r)`. Both use the fewest positions possible for that run.

Writing another value first cannot help. Each position outside the run must still be covered by a copy of `v`, and that cost does not depend on what was there before.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

Two pointers visit each element once. The cost can reach about 10<sup>14</sup>, so use 64-bit integers.

## Step-by-Step Example

Take `nums = [1,6,3,3,8,2]`, so `n = 6`.

| Run | Positions | Outside | Cost |
| --- | --- | --- | --- |
| 1 | 0 | Skipped, first element only | - |
| 6 | 1 | 5 | 30 |
| 3, 3 | 2 to 3 | 4 | 12 |
| 8 | 4 | 5 | 40 |
| 2 | 5 | Skipped, last element only | - |
| Best |  |  | 12 |

## Brute Force: Cheapest Path Between Arrays

Treat each array as a state and each operation as a paid step, then use Dijkstra’s algorithm. It is only practical for about six elements, but it considers every sequence of operations.

<!-- code: 2-python-version -->

**Time:** Exponential. **Space:** Exponential.

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 266 small inputs and checked against a separate brute-force solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [1, 9, 1]` | `18` | Both cheap values are at the ends, so 9 must be used |
| `nums = [1, 1, 9]` | `1` | A run of two at the start is allowed, because index 1 is usable |
| `nums = [7, 7, 7, 7]` | `0` | One run covers everything |
| `nums = [1000000000, 1000000000, 1]` | `1000000000` | Cost for one position is 10<sup>9</sup> |

## FAQs

<details>
<summary>Why can a single element at the end not be used?</summary>

The rules only allow indices strictly between the first and last. A run touching the end is fine when it has at least two elements.

</details>

<details>
<summary>Can two runs of the same value be combined?</summary>

Not for free. The gap between them would have to be covered, and any copy that covers it also covers one whole side.

</details>

<details>
<summary>Does the order of the two copies matter?</summary>

No. The left copy and right copy touch different positions and the run keeps its value.

</details>

<details>
<summary>Is there always a valid run?</summary>

Yes. The array has at least three elements, so at least one run contains an inner index.

</details>

## Related Problems

- [3542. Minimum Operations to Convert All Elements to Zero](/Leetcode/3542-minimum-operations-to-convert-all-elements-to-zero.html): removes values in groups using a stack.
- [2348. Number of Zero-Filled Subarrays](/Leetcode/2348-number-of-zero-filled-subarrays.html): counts results from runs of equal values.
- [2918. Minimum Equal Sum of Two Arrays After Replacing Zeros](/Leetcode/2918-minimum-equal-sum-of-two-arrays-after-replacing-zeros.html): another minimum total with a simple bound.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
