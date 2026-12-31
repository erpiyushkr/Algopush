---
number: 4149
name: "Sum of Subarray Extremum Ratios III"
title: "LeetCode 4149: Sum of Subarray Extremum Ratios III Solution"
description: "LeetCode 4149: the rounded ratio min / max is 1 only when all elements are equal, so just add up run lengths. O(n) time, O(1) space in C++, Java and Python."
level: "medium"
topics: ["Arrays", "Mathematics"]
sourceTopics: ["Array", "Math", "Counting"]
contest: "Weekly Contest 533, Question 2"
leetcode: "https://leetcode.com/problems/sum-of-subarray-extremum-ratios-iii/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4149.png"
quick: {"ask": "For every subarray, divide its minimum by its maximum and round down. Return the sum over all subarrays.", "answer": "The minimum is never larger than the maximum, so the rounded result is 1 if all elements are equal and 0 otherwise. Count the subarrays made of one repeated value: add the length of the current run at every position.", "insight": "Rounding down turns a hard sum into a count of equal runs."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Brute Force: Follow the Definition", "name": "Follow the Definition", "note": "Brute force", "time": "O(n²)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

Every subarray has a smallest element `mn` and a largest element `mx`. Its ratio is `mn / mx`, rounded down to a whole number.

Return the sum of the ratios of all subarrays.

**Limits:** 1 ≤ n ≤ 10<sup>5</sup>, 1 ≤ nums\[i\] ≤ 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [7, 7, 7]`

**Output:** `6`

All six subarrays have the ratio 1.

</div>

<div class="card">

### Example 2

**Input:** `nums = [3, 4, 3]`

**Output:** `3`

Only the single elements count, because every longer subarray mixes 3 and 4.

</div>

<div class="card">

### Example 3

**Input:** `nums = [9, 1]`

**Output:** `2`

1 / 9 is rounded down to 0.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/sum-of-subarray-extremum-ratios-iii/)

</aside>

## Key Insight

Look at the size of the fraction before you start calculating. Since `mn ≤ mx`, the value lies between 0 and 1. Rounded down, only two results are possible: 1 when `mn = mx`, and 0 in all other cases.

The minimum equals the maximum only if all elements are the same. So the question is really: how many subarrays contain a single repeated value?

<aside class="warning">

**Common mistake: starting with a monotonic stack** Sums over subarray minimums and maximums often need one, so it is tempting to build it here too. Rounding makes all of that work useless.

</aside>

## Solution

### Steps

1. Keep `run`, the number of equal elements that end at the current position.
2. If the element equals the one before it, increase `run`. Otherwise set it to 1.
3. Add `run` to the answer.
4. Return the answer after the last element.

### Code

<!-- code: 1-solution -->

### Why It Works

A subarray that ends at position `i` contains one repeated value exactly when it starts inside the current run. There are `run` such starting points. Adding this number for every position counts each good subarray once, at its right end.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

With 100,000 equal elements the answer is 5,000,050,000. It needs 64 bits.

## Step-by-Step Example

Take `nums = [2, 2, 2, 5, 5, 2]`.

| Element | run | Answer so far |
| --- | --- | --- |
| 2 | 1 | 1 |
| 2 | 2 | 3 |
| 2 | 3 | 6 |
| 5 | 1 | 7 |
| 5 | 2 | 9 |
| 2 | 1 | 10 |

The last 2 starts a new run. It is not connected to the first three.

## Brute Force: Follow the Definition

Fix the left end, extend to the right and keep the minimum and the maximum. It is slow, but it needs no idea at all, so it is useful for checking.

<!-- code: 2-python-version -->

**Time:** O(n²). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 604 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [1]` | `1` | The smallest possible input |
| `nums = [1, 1000000000]` | `2` | The ratio is far below 1 |
| `nums = [4, 4, 1, 4, 4]` | `7` | Two runs of the same value stay separate |

## FAQs

<details>
<summary>What would change if the ratio were max / min?</summary>

Then results larger than 1 are possible and the trick no longer works. Sum of Subarray Extremum Ratios I and II ask exactly that, without rounding.

</details>

<details>
<summary>Can I use run × (run + 1) / 2 instead?</summary>

Yes. Find each complete run and add that value. It is the same sum, only added in one go.

</details>

<details>
<summary>Do I need to divide anything?</summary>

No. The code never divides, because the only thing that matters is whether two neighbours are equal.

</details>

## Related Problems

- [2348. Number of Zero-Filled Subarrays](/Leetcode/2348-number-of-zero-filled-subarrays.html): counts the subarrays of zeros with the same running number.
- [2110. Number of Smooth Descent Periods of a Stock](/Leetcode/2110-smooth-descent-periods.html): adds run lengths for falling prices.
- [2419. Longest Subarray With Maximum Bitwise AND](/Leetcode/2419-longest-subarray-with-maximum-bitwise-and.html): another problem where the runs are the whole answer.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
