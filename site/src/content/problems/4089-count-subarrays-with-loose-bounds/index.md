---
number: 4089
name: "Count Subarrays With Loose Bounds"
title: "LeetCode 4089: Count Subarrays With Loose Bounds Solution"
description: "LeetCode 4089: count subarrays whose elements all lie between minK and maxK with one running length. O(n) code in C++, Java and Python."
level: "medium"
topics: ["Arrays", "Hashing", "Two Pointers"]
sourceTopics: ["Array", "Counting", "Two Pointers"]
contest: "Biweekly Contest 194, Question 2"
leetcode: "https://leetcode.com/problems/count-subarrays-with-loose-bounds/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4089.png"
quick: {"ask": "A subarray is valid when every element is at least `minK` and at most `maxK`. Return the number of valid subarrays.", "answer": "Keep the number of allowed elements in a row ending at the current index. That number is also the count of valid subarrays ending there. Add it up.", "insight": "A single forbidden element spoils every subarray that contains it."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Brute Force: Track Minimum and Maximum", "name": "Brute Force: Track Minimum and Maximum", "time": "O(n²)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

A subarray is valid when every element is at least `minK` and at most `maxK`.

Return the number of valid subarrays. The bounds do not have to appear in the subarray.

**Limits:** 2 ≤ n ≤ 10<sup>5</sup>, all values from 1 to 10<sup>6</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [3, 9, 4, 5, 2], minK = 3, maxK = 5`

**Output:** `4`

\[3\], \[4\], \[5\] and \[4,5\] are valid. 9 and 2 are outside the range.

</div>

<div class="card">

### Example 2

**Input:** `nums = [6, 6, 6], minK = 6, maxK = 6`

**Output:** `6`

Every subarray is valid: 3 + 2 + 1.

</div>

<div class="card">

### Example 3

**Input:** `nums = [1, 2, 3], minK = 5, maxK = 2`

**Output:** `0`

The range is empty, so nothing is allowed.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/count-subarrays-with-loose-bounds/)

</aside>

## Key Insight

A single forbidden element spoils every subarray that contains it. So valid subarrays live completely inside runs of allowed elements.

If the current run has length `r`, a valid subarray ending here can start at any of these `r` positions. That gives exactly `r` new subarrays.

<aside class="warning">

**Common mistake: requiring minK and maxK to appear** A well-known similar problem counts subarrays whose minimum equals `minK` and whose maximum equals `maxK`. Here the values are only limits. A subarray such as `[4]` is fine for the range 3 to 5.

</aside>

## Solution

### Steps

1. Set `run = 0` and `answer = 0`.
2. If the current element is in the range, increase `run`. Otherwise set it to 0.
3. Add `run` to the answer.
4. Return the answer after the last element.

### Code

<!-- code: 1-solution -->

### Why It Works

Every valid subarray has exactly one right end. At that right end it is counted once, as one of the `run` possible starting points. No invalid subarray is counted, because no start lies before the last forbidden element.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

For 100,000 allowed elements the answer is about 5 × 10<sup>9</sup>. That needs a 64-bit integer.

## Step-by-Step Example

Take `nums = [2,6,3,8,5,4,7,1]` with the range 3 to 7.

| Element | Allowed? | run | Answer so far |
| --- | --- | --- | --- |
| 2 | No | 0 | 0 |
| 6 | Yes | 1 | 1 |
| 3 | Yes | 2 | 3 |
| 8 | No | 0 | 3 |
| 5 | Yes | 1 | 4 |
| 4 | Yes | 2 | 6 |
| 7 | Yes | 3 | 9 |
| 1 | No | 0 | 9 |

## Brute Force: Track Minimum and Maximum

Extend every subarray and keep its smallest and largest element. This follows the statement, but takes quadratic time.

<!-- code: 2-python-version -->

**Time:** O(n²). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,206 small inputs and checked against a separate brute-force solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [1, 9], minK = 3, maxK = 7` | `0` | No allowed element at all |
| `nums = [5, 5], minK = 5, maxK = 5` | `3` | Both limits are inclusive |
| `nums = [4, 4, 4], minK = 1, maxK = 9` | `6` | One run covers the whole array |
| `nums = [2, 8], minK = 8, maxK = 2` | `0` | minK larger than maxK allows nothing |

## FAQs

<details>
<summary>Is there a formula per run?</summary>

Yes. A run of length r contributes r(r + 1) / 2 subarrays. Adding `run` at each step gives the same sum without finding the ends of the runs.

</details>

<details>
<summary>Do I need a sliding window?</summary>

A window works too, but its left end only ever jumps past the last forbidden element. The running length stores the same information.

</details>

<details>
<summary>What if minK is greater than maxK?</summary>

The statement does not rule this out. No value fits, so the answer is 0 and the code needs no special case.

</details>

<details>
<summary>How does this differ from "fixed bound" subarrays?</summary>

That version needs both limits to occur in the subarray. It must also remember the last positions of minK and maxK.

</details>

## Related Problems

- [4044. Count Good Cyclic Rotations](/Leetcode/4044-count-good-cyclic-rotations.html): counts positions with one running sum.
- [4111. Count Consistent Subarrays I](/Leetcode/4111-count-consistent-subarrays-i.html): counts subarrays by fixing one end.
- [2799. Count Complete Subarrays in an Array](/Leetcode/2799-count-complete-subarrays-in-an-array.html): counts subarrays with a different condition.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
