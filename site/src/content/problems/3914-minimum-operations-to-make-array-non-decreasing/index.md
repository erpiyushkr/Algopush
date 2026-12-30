---
number: 3914
name: "Minimum Operations to Make Array Non Decreasing"
title: "LeetCode 3914: Minimum Operations to Make Array Non Decreasing"
description: "LeetCode 3914: each drop between neighbours must be repaired once, so the answer is the sum of all drops. Proof, C++, Java and Python."
level: "medium"
topics: ["Arrays", "Greedy"]
sourceTopics: ["Array", "Greedy"]
contest: "Weekly Contest 499, Question 3"
leetcode: "https://leetcode.com/problems/minimum-operations-to-make-array-non-decreasing/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/3914.png"
quick: {"ask": "One operation raises all elements of a chosen subarray by a positive integer `x`. Return the smallest possible sum of all `x` used.", "answer": "Add up all drops: for every `i` with `nums[i - 1] > nums[i]`, add the difference. Each drop is repaired by raising everything from `i` to the end, which creates no new drop.", "insight": "Look at the differences between neighbours instead of the values."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Brute Force: Dijkstra on Arrays", "name": "Brute Force: Dijkstra on Arrays", "time": "", "space": ""}]
player: "table"
---

## The Problem in Brief

One operation raises all elements of a chosen subarray by a positive integer `x`.

Make the array non-decreasing. Return the smallest possible sum of all `x` used.

**Limits:** 1 ≤ n ≤ 10<sup>5</sup>, 1 ≤ nums\[i\] ≤ 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [4, 2, 5, 1]`

**Output:** `6`

The drops are 2 and 4.

</div>

<div class="card">

### Example 2

**Input:** `nums = [1, 2]`

**Output:** `0`

The array is already non-decreasing.

</div>

<div class="card">

### Example 3

**Input:** `nums = [9, 1]`

**Output:** `8`

Raise the 1 by 8.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimum-operations-to-make-array-non-decreasing/)

</aside>

## Key Insight

Look at the differences between neighbours instead of the values. The array is non-decreasing exactly when no difference is negative.

Raising the subarray from `l` to `r` by `x` changes only two differences: the one before `l` grows by `x`, and the one after `r` shrinks by `x`. So one operation repairs at most one drop, by at most `x`.

<aside class="warning">

**Common mistake: raising each element to the previous maximum** For `[4,2,3]` you might raise 2 by 2 and then 3 by 1, which costs 3. Raising both elements together by 2 costs only 2.

</aside>

## Solution

### Steps

1. Set `answer = 0`.
2. For each index `i` from 1 on, calculate `nums[i - 1] - nums[i]`.
3. If it is positive, add it to the answer.
4. Return the answer.

### Code

<!-- code: 1-solution -->

### Why It Works

Lower bound: every drop of size `d` must grow by at least `d`, and an operation with `x` adds at most `x` to all negative differences together. So the sum of all `x` is at least the sum of the drops.

Upper bound: for each drop at `i`, raise the part from `i` to the end by the size of the drop. No difference gets smaller, because the subarray ends at the end of the array.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

The sum of the drops can be about 5 × 10<sup>13</sup>, so use a 64-bit integer.

## Step-by-Step Example

Take `nums = [6,4,7,3,5]`.

| i | Neighbours | Drop | Array after the repair |
| --- | --- | --- | --- |
| 1 | 6, 4 | 2 | \[6, 6, 9, 5, 7\] |
| 2 | 6, 9 | 0 | - |
| 3 | 9, 5 | 4 | \[6, 6, 9, 9, 11\] |
| 4 | 9, 11 | 0 | - |
| Total |  | 6 |  |

## Brute Force: Dijkstra on Arrays

Treat every array as a node. Each operation leads to a new array and costs `x`. Take the cheapest array until one is sorted.

<!-- code: 2-python-version -->

**Time:** Exponential. **Space:** Exponential.

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 80 small inputs and checked against a separate brute-force solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [5]` | `0` | One element has no neighbour |
| `nums = [5, 5, 5]` | `0` | Equal neighbours are allowed |
| `nums = [5, 4, 3, 2, 1]` | `4` | Every step is a drop of 1 |
| `nums = [1, 1000000000, 1]` | `999999999` | One very large drop |

## FAQs

<details>
<summary>Do the original values give the right drops?</summary>

Yes. Raising everything from i to the end does not change the later differences. So all drops can be read from the original array.

</details>

<details>
<summary>Why is it allowed to raise the rest of the array?</summary>

Any subarray may be chosen, and higher values at the end never break the order.

</details>

<details>
<summary>What if elements could also be lowered?</summary>

Then the problem would be different, because a drop could also be repaired from the left side.

</details>

<details>
<summary>Is this related to difference arrays?</summary>

Yes. An operation on a range changes only two entries of the difference array. That is the core of the proof.

</details>

## Related Problems

- [3919. Minimum Cost to Move Between Indices](/Leetcode/3919-minimum-cost-to-move-between-indices.html): uses the gaps between neighbours.
- [4062. Transform Array Using Pair Operations](/Leetcode/4062-transform-array-using-pair-operations.html): reasons about what an operation can change.
- [4121. Minimum Cost to Make All Array Elements Equal](/Leetcode/4121-minimum-cost-to-make-all-array-elements-equal.html): finds the cheapest way to copy values.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
