---
number: 4057
name: "Number of Intersecting Interval Pairs II"
title: "LeetCode 4057: Number of Intersecting Interval Pairs II Solution"
description: "LeetCode 4057: count pairs that do not intersect and subtract them from all pairs. Sorting solution in C++, Java and Python, O(n log n)."
level: "medium"
topics: ["Arrays", "Sorting", "Two Pointers"]
sourceTopics: ["Array", "Sorting", "Two Pointers"]
contest: "Weekly Contest 520, Question 2"
leetcode: "https://leetcode.com/problems/number-of-intersecting-interval-pairs-ii/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4057.png"
quick: {"ask": "You get closed intervals. Return the number of pairs that intersect.", "answer": "Two intervals miss each other only if one ends before the other starts. Sort all starts and all ends, count these pairs with two pointers, and subtract them from `n(n - 1) / 2`.", "insight": "Intersection can look complicated: partial overlap, one inside the other, or touching ends."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n log n)", "space": "O(n)"}, {"heading": "Brute Force: Compare All Pairs", "name": "Brute Force: Compare All Pairs", "time": "O(n²)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

You get closed intervals. Two intervals intersect if they share at least one point, so touching at an endpoint is enough.

Return the number of pairs that intersect.

**Limits:** 2 ≤ n ≤ 10<sup>5</sup>, 0 ≤ start ≤ end ≤ 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `intervals = [[1, 4], [6, 8], [4, 6]]`

**Output:** `2`

\[4,6\] touches both other intervals. \[1,4\] and \[6,8\] are apart.

</div>

<div class="card">

### Example 2

**Input:** `intervals = [[5, 5], [5, 5]]`

**Output:** `1`

Two equal points intersect.

</div>

<div class="card">

### Example 3

**Input:** `intervals = [[1, 10], [2, 3], [4, 5]]`

**Output:** `2`

The long interval meets both short ones.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/number-of-intersecting-interval-pairs-ii/)

</aside>

## Key Insight

Intersection can look complicated: partial overlap, one inside the other, or touching ends. The opposite is simple. Two intervals are apart exactly when one ends strictly before the other starts.

For each interval, count how many intervals end before it starts. This only depends on the set of ends, so starts and ends can be sorted separately.

<aside class="warning">

**Common mistake: treating touching intervals as separate** The intervals are closed, so `[1,2]` and `[2,3]` share the point 2. Count a pair as separate only if `end < start`, not `end <= start`.

</aside>

## Solution

### Steps

1. Copy all starts and all ends into two arrays and sort both.
2. Set `j = 0` and `apart = 0`.
3. For each start in order, move `j` forward while `ends[j] < start`.
4. Add `j` to `apart`: that many intervals end before this one starts.
5. Return `n(n - 1) / 2 - apart`.

### Code

<!-- code: 1-solution -->

### Why It Works

In a pair that is apart, exactly one interval lies completely before the other. The pair is counted once, at the start of the later interval. An interval never counts itself, because its own end is not smaller than its start.

### Complexity

| Time | Space |
| --- | --- |
| O(n log n) | O(n) |

The two pointers need linear time after sorting. The number of pairs can reach 5 × 10<sup>9</sup>, so use 64 bits.

## Step-by-Step Example

Take `intervals = [[1,3],[2,6],[5,9],[7,8]]`. The sorted ends are 3, 6, 8, 9. There are 6 pairs.

| Start | Ends before it | apart so far |
| --- | --- | --- |
| 1 | None | 0 |
| 2 | None | 0 |
| 5 | 3 | 1 |
| 7 | 3, 6 | 3 |
| Answer |  | 6 - 3 = 3 |

## Brute Force: Compare All Pairs

Two intervals intersect when the larger start is not beyond the smaller end.

<!-- code: 2-python-version -->

**Time:** O(n²). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,199 small inputs and checked against a separate brute-force solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `intervals = [[1, 1], [2, 2]]` | `0` | Two separate points |
| `intervals = [[0, 9], [0, 9], [0, 9]]` | `3` | All pairs intersect |
| `intervals = [[1, 2], [2, 3]]` | `1` | Touching counts as intersecting |
| `intervals = [[3, 4], [1, 2]]` | `0` | The input does not have to be sorted |

## FAQs

<details>
<summary>Why can starts and ends be sorted separately?</summary>

For each start we only need to know how many ends are smaller. It does not matter which interval an end belongs to.

</details>

<details>
<summary>Can the pointer j run past the end of the array?</summary>

No. The largest end is at least as large as every start, so the loop stops there at the latest.

</details>

<details>
<summary>Can I use binary search instead?</summary>

Yes. Search each start in the sorted list of ends. The time is also O(n log n).

</details>

<details>
<summary>Why count the opposite?</summary>

"Apart" is one simple comparison and each such pair has a clear order. Counting intersections directly risks missing cases or counting twice.

</details>

## Related Problems

- [3975. Filter Occupied Intervals](/Leetcode/3975-filter-occupied-intervals.html): merges and cuts intervals.
- [4031. Find All Numbers Disappeared in an Array II](/Leetcode/4031-find-all-numbers-disappeared-in-an-array-ii.html): builds ranges from sorted values.
- [4140. Count Pairs With Equal Digit Sum and Index Gap](/Leetcode/4140-count-pairs-with-equal-digit-sum-and-index-gap.html): counts pairs with a condition on two elements.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
