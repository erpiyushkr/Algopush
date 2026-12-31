---
number: 4088
name: "Difference Between Peaks and Valleys"
title: "LeetCode 4088: Difference Between Peaks and Valleys"
description: "LeetCode 4088: add every value above both neighbours and subtract every value below both. O(n) one-pass solution in C++, Java and Python."
level: "easy"
topics: ["Arrays"]
sourceTopics: ["Array", "Simulation"]
contest: "Biweekly Contest 194, Question 1"
leetcode: "https://leetcode.com/problems/difference-between-peaks-and-valleys/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4088.png"
quick: {"ask": "A peak is larger than both neighbours, and a valley is smaller than both. Return the sum of all peaks minus the sum of all valleys.", "answer": "Look at every element except the first and the last. If it is above both neighbours, add it. If it is below both, subtract it. Everything else is ignored.", "insight": "One running number is enough: peaks go up, valleys go down."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Alternative: Two Separate Sums", "name": "Two Separate Sums", "note": "Alternative", "time": "O(n)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

Take an array `nums`. An element with a neighbour on both sides is a **peak** if it is strictly larger than both, and a **valley** if it is strictly smaller than both. The first and the last element are never one of them.

Return the sum of the peak values minus the sum of the valley values.

**Limits:** 3 ≤ length of nums ≤ 100, -100 ≤ nums\[i] ≤ 100.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [1, 4, 2, 6, 3]`

**Output:** `8`

The peaks are 4 and 6, the only valley is 2. 10 - 2 = 8.

</div>

<div class="card">

### Example 2

**Input:** `nums = [5, 5, 1, 5]`

**Output:** `-1`

There is no peak. The valley is 1.

</div>

<div class="card">

### Example 3

**Input:** `nums = [0, -3, 0]`

**Output:** `3`

The valley is -3, and 0 - (-3) = 3.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/difference-between-peaks-and-valleys/)

</aside>

## Key Insight

The two sums do not have to be stored separately. Since valleys are subtracted in the end, you can subtract each valley at the moment you find it.

An element cannot be a peak and a valley at the same time, so each element needs just one decision.

<aside class="warning">

**Common mistake: treating flat places as peaks** In 3, 7, 7, 3 there is no peak, because each 7 has an equal neighbour. The comparison must be strict on both sides.

</aside>

## Solution

### Steps

1. Start with a result of 0.
2. Go through the indexes from 1 to `n - 2`.
3. If the value is larger than both neighbours, add it.
4. If it is smaller than both neighbours, subtract it.
5. Return the result.

### Code

<!-- code: 1-solution -->

### Why It Works

Every inner element is tested exactly once with the definition from the statement. The final number is the sum of all added values minus the sum of all subtracted ones, and this is the requested difference.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

Each element is compared with two others.

## Step-by-Step Example

Take `nums = [2, 7, 3, 3, 8, 1, 4]`.

| Value | Neighbours | Kind | Result so far |
| --- | --- | --- | --- |
| 7 | 2 and 3 | peak | 7 |
| 3 | 7 and 3 | none | 7 |
| 3 | 3 and 8 | none | 7 |
| 8 | 3 and 1 | peak | 15 |
| 1 | 8 and 4 | valley | 14 |

The answer is 14.

## Alternative: Two Separate Sums

Collect the peaks in one list and the valleys in another. The code reads like the statement, but it needs memory for both lists.

<!-- code: 2-python-version -->

**Time:** O(n). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 905 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [1, 2, 3]` | `0` | A rising array has no peak and no valley |
| `nums = [-5, -1, -5]` | `-1` | A peak can be negative |
| `nums = [4, 4, 4]` | `0` | Equal neighbours never count |

## FAQs

<details>
<summary>Can the answer be negative?</summary>

Yes. It happens when the valleys add up to more than the peaks, or when all peaks are negative.

</details>

<details>
<summary>Why are the ends left out?</summary>

A peak or a valley needs a neighbour on both sides. The statement excludes the first and the last index.

</details>

<details>
<summary>Do peaks and valleys always alternate?</summary>

Between two peaks there is always a lower place, but it can be flat. A flat place is not a valley in this problem.

</details>

## Related Problems

- [4120. Count Dominant Elements](/Leetcode/4120-count-dominant-elements.html): also compares each element with its neighbours.
- [4118. Minimum Operations to Make Mountain Array I](/Leetcode/4118-minimum-operations-to-make-mountain-array-i.html): builds an array with exactly one peak.
- [3637. Trionic Array I](/Leetcode/3637-trionic-array.html): checks where an array rises and falls.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
