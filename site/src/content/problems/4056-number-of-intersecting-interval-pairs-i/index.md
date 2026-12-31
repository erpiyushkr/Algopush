---
number: 4056
name: "Number of Intersecting Interval Pairs I"
title: "LeetCode 4056: Number of Intersecting Interval Pairs I"
description: "LeetCode 4056: two intervals meet if the later start is not after the earlier end. Check all pairs in O(n²) with C++, Java and Python code."
level: "easy"
topics: ["Arrays"]
sourceTopics: ["Array", "Enumeration"]
contest: "Weekly Contest 520, Question 1"
leetcode: "https://leetcode.com/problems/number-of-intersecting-interval-pairs-i/"
published: "2027-01-01"
updated: "2027-01-01"
image: "/img/problems/4056.png"
quick: {"ask": "You get a list of closed intervals. Return the number of pairs that have at least one point in common. Touching at one end counts.", "answer": "Compare every pair once. Two intervals have a common point exactly when the larger of the two starts is at most the smaller of the two ends.", "insight": "The common part begins at the later start and stops at the earlier end."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n²)", "space": "O(1)"}, {"heading": "Alternative: Binary Search on Sorted Lists", "name": "Binary Search on Sorted Lists", "note": "Alternative", "time": "O(n log n)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

Each entry `intervals[i] = [start, end]` stands for all points from `start` to `end`, with both ends included. Count the pairs `(i, j)` with `i < j` whose intervals share at least one point.

If one interval ends at 5 and another one starts at 5, they share the point 5, so this pair counts.

**Limits:** 2 ≤ number of intervals ≤ 100, 0 ≤ start ≤ end ≤ 100.

<div class="cards">

<div class="card">

### Example 1

**Input:** `intervals = [[1, 4], [4, 6], [8, 9]]`

**Output:** `1`

Only the first two touch, at the point 4.

</div>

<div class="card">

### Example 2

**Input:** `intervals = [[0, 10], [2, 3], [5, 6]]`

**Output:** `2`

The long interval contains both short ones.

</div>

<div class="card">

### Example 3

**Input:** `intervals = [[7, 7], [7, 7]]`

**Output:** `1`

Two intervals with the same single point.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/number-of-intersecting-interval-pairs-i/)

</aside>

## Key Insight

Two intervals can overlap in many ways: from the left, from the right, or one inside the other. It is not necessary to check these cases one by one.

A common point must be at or after both starts, so at or after the later one. It must also be at or before both ends, so at or before the earlier one. Such a point exists exactly when the later start is not greater than the earlier end.

<aside class="warning">

**Common mistake: using < instead of <=** The intervals are closed. \[1, 4\] and \[4, 6\] share the point 4 and must be counted.

</aside>

## Solution

### Steps

1. Go through all pairs with `i < j`.
2. Calculate the larger start and the smaller end of the pair.
3. If the larger start is at most the smaller end, add 1.
4. Return the count.

### Code

<!-- code: 1-solution -->

### Why It Works

If the later start `a` is at most the earlier end `b`, the point `a` lies in both intervals. If `a` is greater than `b`, one interval is completely over before the other begins, so there is no common point. Each pair is tested once, because `j` always starts after `i`.

### Complexity

| Time | Space |
| --- | --- |
| O(n²) | O(1) |

For 100 intervals there are 4,950 pairs. For long lists, problem 4057 shows a solution with sorting.

## Step-by-Step Example

Take `intervals = [[1, 5], [4, 7], [6, 9], [2, 3]]`.

| Pair | Later start | Earlier end | Common point |
| --- | --- | --- | --- |
| \[1, 5\] and \[4, 7\] | 4 | 5 | yes |
| \[1, 5\] and \[6, 9\] | 6 | 5 | no |
| \[1, 5\] and \[2, 3\] | 2 | 3 | yes |
| \[4, 7\] and \[6, 9\] | 6 | 7 | yes |
| \[4, 7\] and \[2, 3\] | 4 | 3 | no |
| \[6, 9\] and \[2, 3\] | 6 | 3 | no |

Three pairs have a common point.

## Alternative: Binary Search on Sorted Lists

Count the pairs that do **not** meet. For each interval, these are the ones that end before it starts. Sort all ends and use a binary search to count them. Subtract the sum from the number of all pairs.

<!-- code: 2-python-version -->

**Time:** O(n log n). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 906 small inputs and checked against a separate simple solution. They were also run on 1 large input, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `intervals = [[0, 1], [2, 3]]` | `0` | No common point, even though 1 and 2 are neighbours |
| `intervals = [[0, 100], [50, 50]]` | `1` | A single point inside a long interval |
| `intervals = [[1, 2], [1, 2], [1, 2]]` | `3` | Three equal intervals form 3 pairs |

## FAQs

<details>
<summary>Do 1 and 2 count as touching in [0, 1] and [2, 3]?</summary>

No. The intervals contain all points between their ends, but there is a gap between 1 and 2. They have no point in common.

</details>

<details>
<summary>Why is each non-meeting pair counted only once in the alternative?</summary>

If two intervals do not meet, exactly one of them ends before the other starts. So the pair is found only from the later one.

</details>

<details>
<summary>Do I need to sort for 100 intervals?</summary>

No. Checking 4,950 pairs takes well under a millisecond.

</details>

## Related Problems

- [4057. Number of Intersecting Interval Pairs II](/Leetcode/4057-number-of-intersecting-interval-pairs-ii.html): the same task with far more intervals.
- [3975. Filter Occupied Intervals](/Leetcode/3975-filter-occupied-intervals.html): also works with overlapping intervals.
- [3951. Minimum Energy to Maintain Brightness](/Leetcode/3951-minimum-energy-to-maintain-brightness.html): also merges overlapping time spans.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
