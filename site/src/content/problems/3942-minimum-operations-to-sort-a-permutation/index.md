---
number: 3942
name: "Minimum Operations to Sort a Permutation"
title: "LeetCode 3942: Minimum Operations to Sort a Permutation Solution"
description: "LeetCode 3942: a permutation can be sorted only if it is a circle in order. Compare four short plans. C++, Java and Python code, O(n)."
level: "medium"
topics: ["Arrays", "Mathematics"]
sourceTopics: ["Array", "Math"]
contest: "Weekly Contest 503, Question 3"
leetcode: "https://leetcode.com/problems/minimum-operations-to-sort-a-permutation/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/3942.png"
quick: {"ask": "An array contains each number from 0 to `n - 1` once. Return the smallest number of operations that sorts it in increasing order, or -1 if this is impossible.", "answer": "Rotations and reversals never change who is next to whom on the circle. So the array must run 0, 1, 2, ... around the circle, either forwards or backwards. With `p` as the index of 0, only a few plans have to be compared.", "insight": "Imagine the array as a circle."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Brute Force: Breadth-First Search", "name": "Brute Force: Breadth-First Search", "time": "O(n²)", "space": "O(n²)"}]
player: "table"
---

## The Problem in Brief

An array contains each number from 0 to `n - 1` once. You may reverse the whole array or rotate it left by one position.

Return the smallest number of operations that sorts it in increasing order, or -1 if this is impossible.

**Limits:** 1 ≤ n ≤ 10<sup>5</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [2, 3, 0, 1]`

**Output:** `2`

Two rotations are enough.

</div>

<div class="card">

### Example 2

**Input:** `nums = [3, 2, 1, 0]`

**Output:** `1`

One reversal sorts it.

</div>

<div class="card">

### Example 3

**Input:** `nums = [1, 3, 0, 2]`

**Output:** `-1`

0 and 1 are not neighbours on the circle.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimum-operations-to-sort-a-permutation/)

</aside>

## Key Insight

Imagine the array as a circle. A rotation only changes the starting point, and a reversal only changes the reading direction. The order around the circle stays the same.

For a circle in rising order you can rotate until 0 is in front. You can also reverse, rotate and reverse again, which works like rotating to the right. For a falling circle exactly one reversal is needed, before or after the rotations.

<aside class="warning">

**Common mistake: only counting left rotations** If 0 is near the end, many left rotations are needed. For `[1,2,3,4,5,0]` that is 5. Reversing twice with one rotation in between takes only 3 operations.

</aside>

## Solution

### Steps

1. Find `p`, the index of 0.
2. If each element is followed by the next larger one around the circle, consider `p` and `n - p + 2`.
3. If each element is followed by the next smaller one around the circle, consider `n - p` and `(p + 1) % n + 1`.
4. Return the smallest candidate, or -1 if neither case applies.

### Code

<!-- code: 1-solution -->

### Why It Works

In the rising case the number of reversals must be even. With none, `p` rotations are needed. With two, the rotations in between act to the right, so `n - p` of them are needed. In the falling case one reversal is needed. Reversing first puts 0 at index `n - 1 - p`. Rotating first must bring 0 to the end. More reversals never help.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

For n ≤ 2 the circle is rising and falling at the same time, so both cases are checked.

## Step-by-Step Example

Take `nums = [1,2,3,4,5,0]`. The circle is rising, and 0 is at `p = 5`.

| Plan | Operations |
| --- | --- |
| Rotate left 5 times | 5 |
| Reverse, rotate 6 - 5 = 1 time, reverse | 1 + 1 + 1 = 3 |
| Answer | 3 |

## Brute Force: Breadth-First Search

Apply both operations step by step and stop at the sorted array. Only `2n` arrays can be reached, so this is fine for short inputs.

<!-- code: 2-python-version -->

**Time:** O(n²). **Space:** O(n²).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 279 small inputs and checked against a separate brute-force solution. They were also run on 4 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [0]` | `0` | One element is sorted |
| `nums = [1, 0]` | `1` | One rotation or one reversal |
| `nums = [0, 1, 2, 3]` | `0` | Already sorted |
| `nums = [0, 3, 2, 1]` | `2` | Falling circle with 0 in front |

## FAQs

<details>
<summary>What are the arrays in the walkthrough?</summary>

\[1,2,3,4,5,0\] becomes \[0,5,4,3,2,1\], then \[5,4,3,2,1,0\], then \[0,1,2,3,4,5\].

</details>

<details>
<summary>Why does the modulo n appear in the falling case?</summary>

If 0 is already at the end, no rotation is needed before the reversal. Then (p + 1) % n is 0.

</details>

<details>
<summary>How many arrays can be reached?</summary>

At most 2n: every rotation of the original and every rotation of its reverse.

</details>

<details>
<summary>Could three reversals be useful?</summary>

No. Two reversals cancel each other except for the direction of the rotations between them. One reversal can be placed before or after the rotations, which already covers both directions.

</details>

## Related Problems

- [4044. Count Good Cyclic Rotations](/Leetcode/4044-count-good-cyclic-rotations.html): counts good rotations of an array.
- [4071. Minimum Rotations to Dial a Number II](/Leetcode/4071-minimum-rotations-to-dial-a-number-ii.html): reverses a suffix to save steps.
- [4099. Minimum Operations to Sort With Locked Indices](/Leetcode/4099-minimum-operations-to-sort-with-locked-indices.html): sorts a permutation with swaps.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
