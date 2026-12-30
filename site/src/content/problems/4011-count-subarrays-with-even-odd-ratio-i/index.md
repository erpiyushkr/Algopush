---
number: 4011
name: "Count Subarrays With Even Odd Ratio I"
title: "LeetCode 4011: Count Subarrays With Even Odd Ratio I Solution"
description: "LeetCode 4011: replace the ratio with a balance. Even adds b, odd subtracts a, and valid subarrays have sum ≤ 0. C++, Java and Python."
level: "medium"
topics: ["Arrays", "Prefix Sum", "Mathematics"]
sourceTopics: ["Array", "Prefix Sum", "Math"]
contest: "Weekly Contest 513, Question 2"
leetcode: "https://leetcode.com/problems/count-subarrays-with-even-odd-ratio-i/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4011.png"
quick: {"ask": "Count the elements of a subarray: `x` of them are even and `y` are odd.", "answer": "The condition `x / y ≤ a / b` is the same as `x × b - y × a ≤ 0`. Let an even number add `b` and an odd number subtract `a`. A subarray is valid exactly when its balance is at most 0.", "insight": "Fractions are awkward: they need a division, and `y` can be 0."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n²)", "space": "O(1)"}, {"heading": "Brute Force: Compare Exact Fractions", "name": "Brute Force: Compare Exact Fractions", "time": "O(n³)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

Count the elements of a subarray: `x` of them are even and `y` are odd. It is valid if `y > 0` and `x / y` is at most `a / b`.

Return the number of valid subarrays.

**Limits:** 1 ≤ n ≤ 1000, 1 ≤ nums\[i\], a, b ≤ 1000.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [2, 1], a = 1, b = 1`

**Output:** `2`

\[1\] has the ratio 0, and \[2,1\] has the ratio 1.

</div>

<div class="card">

### Example 2

**Input:** `nums = [3, 5], a = 1, b = 5`

**Output:** `3`

Without even numbers the ratio is always 0.

</div>

<div class="card">

### Example 3

**Input:** `nums = [4, 1, 6], a = 1, b = 2`

**Output:** `1`

Only \[1\] is valid. One even number already gives the ratio 1.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/count-subarrays-with-even-odd-ratio-i/)

</aside>

## Key Insight

Fractions are awkward: they need a division, and `y` can be 0. Multiply both sides by `y × b` instead. Both are positive for valid subarrays, so the direction of the inequality stays the same.

The new form is a sum: every even element contributes `+b` and every odd one `-a`. While the right end moves, the balance changes by one number.

<aside class="warning">

**Common mistake: testing y \> 0 separately and forgetting a case** With the balance, no extra test is needed. If a subarray has no odd element, its balance is `x × b`, which is positive. It is rejected automatically.

</aside>

## Solution

### Steps

1. For every left end, set `balance = 0`.
2. Move the right end. Add `b` for an even element, subtract `a` for an odd one.
3. If `balance ≤ 0`, count the subarray.
4. Return the count.

### Code

<!-- code: 1-solution -->

### Why It Works

Multiplying by the positive number `y × b` turns `x / y ≤ a / b` into `x × b ≤ y × a`. The balance is exactly `x × b - y × a`, so the test is the same condition, only without division.

### Complexity

| Time | Space |
| --- | --- |
| O(n²) | O(1) |

For n = 1000 there are 500,500 subarrays. All values stay below 10<sup>6</sup>.

## Step-by-Step Example

Take `nums = [1,4,2,3]` with `a = 1` and `b = 1`. Odd numbers count -1 and even numbers +1.

| Left end | Balances while extending | Valid |
| --- | --- | --- |
| 0 | -1, 0, 1, 0 | 3 |
| 1 | 1, 2, 1 | 0 |
| 2 | 1, 0 | 1 |
| 3 | -1 | 1 |
| Answer |  | 5 |

## Brute Force: Compare Exact Fractions

Count even and odd elements for each subarray and compare real fractions. `Fraction` avoids rounding errors.

<!-- code: 2-python-version -->

**Time:** O(n³). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,162 small inputs and checked against a separate brute-force solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [2, 4], a = 5, b = 1` | `0` | No odd element, so nothing is valid |
| `nums = [7], a = 1, b = 1000` | `1` | One odd element has the ratio 0 |
| `nums = [2, 1], a = 1, b = 2` | `1` | The ratio 1 is larger than 1/2 |
| `nums = [1, 2, 2], a = 2, b = 1` | `3` | The ratio is exactly the limit |

## FAQs

<details>
<summary>Why does the Python code look different?</summary>

It uses prefix balances. A subarray is valid if the balance before it is at least the balance at its end. Keeping the prefixes sorted makes each count a binary search.

</details>

<details>
<summary>Which version suits larger inputs?</summary>

The sorted-prefix idea. With a Fenwick tree it runs in O(n log n) in every language. LeetCode 4013 asks for this with larger limits.

</details>

<details>
<summary>Can I compare floating-point ratios?</summary>

Better not. Two different fractions can be very close, and rounding could give the wrong result. Integers are exact.

</details>

<details>
<summary>Does it matter if a / b can be reduced?</summary>

No. Multiplying a and b by the same factor scales the balance but does not change its sign.

</details>

## Related Problems

- [4089. Count Subarrays With Loose Bounds](/Leetcode/4089-count-subarrays-with-loose-bounds.html): counts valid subarrays with a running value.
- [4111. Count Consistent Subarrays I](/Leetcode/4111-count-consistent-subarrays-i.html): extends subarrays with constant work.
- [4044. Count Good Cyclic Rotations](/Leetcode/4044-count-good-cyclic-rotations.html): compares window sums.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
