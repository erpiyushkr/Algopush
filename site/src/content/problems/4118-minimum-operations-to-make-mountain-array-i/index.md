---
number: 4118
name: "Minimum Operations to Make Mountain Array I"
title: "LeetCode 4118: Minimum Operations to Make Mountain Array I"
description: "LeetCode 4118: compute the cheapest rising left part and falling right part for every peak height, then join them. O(n × V) DP in C++, Java and Python."
level: "medium"
topics: ["Arrays", "Dynamic Programming", "Prefix Sum"]
sourceTopics: ["Array", "Dynamic Programming"]
contest: "Biweekly Contest 196, Question 3"
leetcode: "https://leetcode.com/problems/minimum-operations-to-make-mountain-array-i/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4118.png"
quick: {"ask": "Adding or subtracting 1 costs one operation, and all values must stay at least 1. Return the smallest cost to make the array rise strictly to a peak inside it and then fall strictly, or -1.", "answer": "For every index and every value `v`, compute the cheapest way to make the left part rise and end with `v`. Do the same from the right for the falling part. Then try each peak position and each peak height.", "insight": "Fix the height of the peak and the two sides no longer depend on each other."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n × V)", "space": "O(n × V)"}, {"heading": "Brute Force: Try Every Mountain", "name": "Try Every Mountain", "note": "Brute force", "time": "O(V<sup>n</sup>)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

In one operation you add 1 to an element or subtract 1 from it. No element may drop below 1. A mountain has a peak that is not at either end: the values rise strictly before it and fall strictly after it.

Return the fewest operations that turn `nums` into a mountain. If the array is too short, return -1.

**Limits:** 1 ≤ n ≤ 1000, 1 ≤ nums\[i\] ≤ 1000.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [1, 1, 1]`

**Output:** `1`

Raise the middle to 2.

</div>

<div class="card">

### Example 2

**Input:** `nums = [3, 2, 1]`

**Output:** `2`

Raise the middle to 4 to get 3, 4, 1. Lowering the 3 to 1 would cost the same.

</div>

<div class="card">

### Example 3

**Input:** `nums = [8, 8]`

**Output:** `-1`

There is no inside position for a peak.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimum-operations-to-make-mountain-array-i/)

</aside>

## Key Insight

The left side has to rise and the right side has to fall. They meet only at the peak. If you know the height of the peak, the two sides are separate problems.

A side can be solved value by value. The cheapest rising part that ends with `v` costs `|nums[i] - v|` plus the cheapest shorter part that ends below `v`. A running minimum gives that second number without another loop.

<aside class="warning">

**Common mistake: solving the two sides and joining the results** The best rising part and the best falling part may end at heights that do not fit together, for example 4 and 4. You need the cost for every possible height, not just the best one.

</aside>

## Solution

### Steps

1. Return -1 if the array has fewer than 3 elements.
2. Let `V` be the largest value plus `n`. No useful height is above it.
3. Fill `up[i][v]`: the cost of a rising part that ends at index `i` with value `v`.
4. Go from right to left and keep the same costs for the falling part.
5. At each inside index, add `up[i][v]` and the cheapest falling part that starts below `v`. Keep the smallest sum.

### Code

<!-- code: 1-solution -->

### Why It Works

In a mountain with peak `i` and height `v`, the part up to `i` is strictly rising and ends with `v`, and the part after `i` starts below `v` and falls. Each table contains the cheapest option for its side. The two costs share no element, so their sum is the cost of the whole array.

### Complexity

| Time | Space |
| --- | --- |
| O(n × V) | O(n × V) |

V is the largest value plus n, at most 2000. That is 2 million table cells for each side.

## Step-by-Step Example

Take `nums = [2, 2, 2, 1]`.

Heights above 4 are never better here, so the table stops there.

| Peak index | Best height | Left part | Right part | Cost |
| --- | --- | --- | --- | --- |
| 1 | 3 | 2, 3 costs 1 | 2, 1 costs 0 | 1 |
| 2 | 3 | 1, 2, 3 costs 2 | 1 costs 0 | 2 |

The best result is `[2, 3, 2, 1]` for one operation.

## Brute Force: Try Every Mountain

Go through all arrays with values from 1 to `V`, keep the mountains and compare their costs. It only works for a handful of elements, but it is easy to trust.

<!-- code: 2-python-version -->

**Time:** O(V<sup>n</sup>). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 82 small inputs and checked against a separate simple solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [1]` | `-1` | Too short |
| `nums = [1, 2, 1]` | `0` | Already a mountain |
| `nums = [1000, 1000, 1000]` | `1` | The peak may go above 1000 |

## FAQs

<details>
<summary>Why is V the largest value plus n?</summary>

Raising the peak above its neighbours needs at most one extra step per element. A higher mountain only costs more.

</details>

<details>
<summary>Why must values stay positive?</summary>

The statement says so. In the table this just means that heights start at 1. A rising part of length 5 can therefore never end below 5.

</details>

<details>
<summary>Is there a faster method?</summary>

Yes. Subtract the index from each value and the strict rule becomes a simple "not smaller than". Then a heap finds the cost of all left parts in O(n log n). The peak needs extra care, so the table is easier here.

</details>

## Related Problems

- [3914. Minimum Operations to Make Array Non Decreasing](/Leetcode/3914-minimum-operations-to-make-array-non-decreasing.html): also pays for turning an array into a sorted one.
- [3637. Trionic Array I](/Leetcode/3637-trionic-array.html): checks an array that rises, falls and rises again.
- [4136. Minimum Operations to Make Array Palindromic](/Leetcode/4136-minimum-operations-to-make-array-palindromic.html): another cheapest change of a whole array.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
