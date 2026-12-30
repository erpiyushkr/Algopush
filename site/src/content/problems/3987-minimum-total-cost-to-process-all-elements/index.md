---
number: 3987
name: "Minimum Total Cost to Process All Elements"
title: "LeetCode 3987: Minimum Total Cost to Process All Elements"
description: "LeetCode 3987: only the total matters. Count the refills with one division and add 1 + 2 + ... + c. C++, Java and Python with overflow notes."
level: "medium"
topics: ["Arrays", "Mathematics", "Simulation"]
sourceTopics: ["Array", "Math", "Simulation"]
contest: "Weekly Contest 510, Question 2"
leetcode: "https://leetcode.com/problems/minimum-total-cost-to-process-all-elements/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/3987.png"
quick: {"ask": "You start with `k` units and process the elements in order. Return the smallest total cost modulo 10<sup>9</sup> + 7.", "answer": "Refills never get lost, so only the sum of `nums` matters. You need `c = ceil(sum / k) - 1` refills, and they cost `1 + 2 + ... + c = c(c + 1) / 2`.", "insight": "Units that are left over stay available for the next element."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Alternative: Simulate the Process", "name": "Simulate the Process", "note": "Alternative", "time": "O(n + c)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

You start with `k` units and process the elements in order. Element `i` uses `nums[i]` units. Whenever you like, you can refill `k` units. The first refill costs 1, the second costs 2, and so on.

Return the smallest total cost modulo 10<sup>9</sup> + 7.

**Limits:** 1 ≤ n ≤ 10<sup>5</sup>, 1 ≤ nums\[i\], k ≤ 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [5, 5], k = 5`

**Output:** `1`

One refill is needed for the second element.

</div>

<div class="card">

### Example 2

**Input:** `nums = [2], k = 9`

**Output:** `0`

The starting units are enough.

</div>

<div class="card">

### Example 3

**Input:** `nums = [7, 3, 6], k = 4`

**Output:** `6`

16 units are needed. 4 are there, and three refills cost 1 + 2 + 3.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimum-total-cost-to-process-all-elements/)

</aside>

## Key Insight

Units that are left over stay available for the next element. So it makes no difference which element a refill is used for.

In the end all units come from the start and from `c` refills: `k × (c + 1)` in total. This must be at least the sum of all elements.

<aside class="warning">

**Common mistake: reducing c modulo 10<sup>9</sup> + 7 before halving** `c(c + 1) / 2` needs an exact division by 2. After a modulo operation the product may be odd. Divide the even one of the two factors first, then reduce.

</aside>

## Solution

### Steps

1. Add up all elements in a 64-bit integer.
2. Compute `c = (sum + k - 1) / k - 1`. It is never negative.
3. Let `a = c` and `b = c + 1`. Halve the even one.
4. Return `(a % MOD) × (b % MOD) % MOD`.

### Code

<!-- code: 1-solution -->

### Why It Works

Fewer than `c` refills cannot cover the sum, so at least `c` are needed. Refilling only when necessary uses exactly `c`. The price of a refill depends only on its number, so every plan with `c` refills costs the same.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

With 10<sup>5</sup> elements of 10<sup>9</sup> and k = 1, `c` is about 10<sup>14</sup>. Its square would not fit into 64 bits, so reduce both factors first.

## Step-by-Step Example

Take `nums = [3,6,2,9]` and `k = 5`. The sum is 20, so `c = 4 - 1 = 3`.

| Element | Units before | Refills | Units after |
| --- | --- | --- | --- |
| 3 | 5 | - | 2 |
| 6 | 2 | 1st, cost 1 | 1 |
| 2 | 1 | 2nd, cost 2 | 4 |
| 9 | 4 | 3rd, cost 3 | 0 |
| Total |  | 1 + 2 + 3 = 6 |  |

## Alternative: Simulate the Process

Refill one by one whenever the units run short. This shows the rule clearly, but it may need 10<sup>14</sup> steps.

<!-- code: 2-python-version -->

**Time:** O(n + c). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,138 small inputs and checked against a separate brute-force solution. They were also run on 4 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [4], k = 4` | `0` | The starting units are exactly enough |
| `nums = [5], k = 4` | `1` | One unit is missing, so one refill is needed |
| `nums = [1, 1, 1], k = 1` | `3` | Two refills for three elements |
| `nums = [1000000000, 1000000000], k = 1` | `105` | About 2 × 10<sup>9</sup> refills |

## FAQs

<details>
<summary>Why is there a -1 in the formula for c?</summary>

ceil(sum / k) is the number of portions needed. The first portion is free, because you start with k units.

</details>

<details>
<summary>Does the order of the elements matter?</summary>

No. The sum is the same for every order. Only the moments of the refills change.

</details>

<details>
<summary>Can one element need several refills?</summary>

Yes. If an element is much larger than k, several refills happen in a row, each more expensive than the last.

</details>

<details>
<summary>Why does Python not need the halving trick?</summary>

Python integers have no size limit, so the exact product can be divided by 2 before the modulo.

</details>

## Related Problems

- [4012. Count of Unfinished Tasks After Each Shift](/Leetcode/4012-count-of-unfinished-tasks-after-each-shift.html): time that carries over from step to step.
- [4130. Time Needed to Receive Candy](/Leetcode/4130-time-needed-to-receive-candy.html): another process with a closed formula.
- [3914. Minimum Operations to Make Array Non Decreasing](/Leetcode/3914-minimum-operations-to-make-array-non-decreasing.html): adds up necessary costs.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
