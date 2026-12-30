---
number: 4076
name: "Longest Resilient Subarray II"
title: "LeetCode 4076: Longest Resilient Subarray II Solution"
description: "LeetCode 4076: all remainders must be equal, and gcd tells which lengths work. O(n) solution explained, with C++, Java and Python code."
level: "medium"
topics: ["Arrays", "Mathematics"]
sourceTopics: ["Array", "Math", "Number Theory"]
contest: "Biweekly Contest 193, Question 3"
leetcode: "https://leetcode.com/problems/longest-resilient-subarray-ii/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4076.png"
quick: {"ask": "A subarray is resilient if you can delete any one of its elements and the sum of the rest is always divisible by `k`. Find the longest resilient subarray and return its length.", "answer": "In a resilient subarray all elements have the same remainder `r` modulo `k`, and `(length - 1) × r` is divisible by `k`. So in each run of equal remainders, `length - 1` must be a multiple of `k / gcd(r, k)`.", "insight": "Let the subarray have sum `S`."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n + g log k)", "space": "O(1)"}, {"heading": "Brute Force: Delete Each Element", "name": "Brute Force: Delete Each Element", "time": "O(n³)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

A subarray is resilient if you can delete any one of its elements and the sum of the rest is always divisible by `k`.

Find the longest resilient subarray and return its length. One element is always resilient, because the empty sum is 0.

**Limits:** 1 ≤ n ≤ 10<sup>5</sup>, 1 ≤ nums\[i\], k ≤ 10<sup>5</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [4, 6, 1, 3, 5], k = 2`

**Output:** `3`

Deleting 1, 3 or 5 from \[1,3,5\] leaves 8, 6 or 4.

</div>

<div class="card">

### Example 2

**Input:** `nums = [7, 3], k = 5`

**Output:** `1`

The remainders 2 and 3 differ, so only single elements work.

</div>

<div class="card">

### Example 3

**Input:** `nums = [1, 1, 1, 1, 1, 1], k = 4`

**Output:** `5`

With five ones, deleting one leaves 4. Six ones would leave 5.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/longest-resilient-subarray-ii/)

</aside>

## Key Insight

Let the subarray have sum `S`. Deleting `x` leaves `S - x`, which must be divisible by `k`. So every element has the same remainder as `S`, and therefore all elements share one remainder `r`.

With `L` elements the remaining `L - 1` elements have a sum that behaves like `(L - 1) × r`. This is divisible by `k` exactly when `L - 1` is a multiple of `p = k / gcd(r, k)`.

<aside class="warning">

**Common mistake: taking the whole run of equal remainders** Equal remainders are necessary but not enough. Six ones with `k = 4` have equal remainders, but deleting one leaves 5. The length must also fit the period `p`.

</aside>

## Solution

### Steps

1. Split the array into runs of elements with equal remainder `r`.
2. For a run of length `m`, compute `p = k / gcd(r, k)`.
3. The best length in this run is `1 + ((m - 1) / p) * p` with integer division.
4. Return the largest value over all runs.

### Code

<!-- code: 1-solution -->

### Why It Works

Inside a run every subarray of length `L` has the same remainder pattern, so only `L` matters. The formula picks the largest `L` up to `m` where `L - 1` is a multiple of `p`. Subarrays that cross two runs contain different remainders and can never be resilient.

### Complexity

| Time | Space |
| --- | --- |
| O(n + g log k) | O(1) |

Here `g` is the number of runs, because each run needs one gcd. In total this is close to linear.

## Step-by-Step Example

Take `nums = [2,8,14,20,5,3]` and `k = 6`.

| Run | Remainder | Length m | p | Best length |
| --- | --- | --- | --- | --- |
| 2, 8, 14, 20 | 2 | 4 | 6 / 2 = 3 | 1 + 3 = 4 |
| 5 | 5 | 1 | 6 / 1 = 6 | 1 |
| 3 | 3 | 1 | 6 / 3 = 2 | 1 |
| Answer |  |  |  | 4 |

## Brute Force: Delete Each Element

For every subarray, delete each element once and test the remaining sum.

<!-- code: 2-python-version -->

**Time:** O(n³). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,138 small inputs and checked against a separate brute-force solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [5], k = 7` | `1` | One element is always resilient |
| `nums = [6, 12, 18], k = 6` | `3` | Remainder 0: every length works |
| `nums = [1, 2, 3], k = 1` | `3` | Everything is divisible by 1 |
| `nums = [3, 3, 3, 3], k = 6` | `3` | p = 2, so length 3 is the best |

## FAQs

<details>
<summary>What happens when the remainder is 0?</summary>

gcd(0, k) is k, so p is 1 and the whole run is valid. That matches the intuition: sums of multiples of k stay multiples of k.

</details>

<details>
<summary>How can I check the walkthrough by hand?</summary>

The sum of 2, 8, 14 and 20 is 44. Deleting one element leaves 42, 36, 30 or 24, and all are divisible by 6.

</details>

<details>
<summary>Why is a sliding window not enough?</summary>

Validity depends on the exact length, not only on the contents. A run can be valid at length 4, invalid at 5 and 6, and valid again at 7.

</details>

<details>
<summary>Is there an easier version?</summary>

Yes, LeetCode 4075 asks the same question with smaller limits, where checking subarrays directly is enough.

</details>

## Related Problems

- [4063. Longest Subarray Divisible by K with At Most One Negation I](/Leetcode/4063-longest-subarray-divisible-by-k-with-at-most-one-negation-i.html): uses remainders to test subarray sums.
- [4113. Game of Divisible Sums](/Leetcode/4113-game-of-divisible-sums.html): depends on sums divisible by a number.
- [3618. Split Array by Prime Indices](/Leetcode/3618-split-array-by-prime-indices.html): splits numbers with number theory.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
