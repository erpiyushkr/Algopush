---
number: 3975
name: "Filter Occupied Intervals"
title: "LeetCode 3975: Filter Occupied Intervals Solution"
description: "LeetCode 3975: sort and merge intervals that overlap or touch, then cut out the free range. C++, Java and Python code with examples."
level: "medium"
topics: ["Arrays", "Sorting", "Simulation"]
sourceTopics: ["Array", "Sorting", "Intervals"]
contest: "Weekly Contest 508, Question 2"
leetcode: "https://leetcode.com/problems/filter-occupied-intervals/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/3975.png"
quick: {"ask": "You get occupied intervals of whole numbers with both ends included. Return the remaining intervals in sorted order.", "answer": "Sort the intervals by start and merge those that overlap or touch. Then cut each merged interval: keep the part before `freeStart` and the part after `freeEnd`, if they exist.", "insight": "The task is two simple steps in a row: a standard interval merge and one cut."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n log n)", "space": "O(n)"}, {"heading": "Brute Force: Mark Every Number", "name": "Brute Force: Mark Every Number", "time": "", "space": ""}]
player: "table"
---

## The Problem in Brief

You get occupied intervals of whole numbers with both ends included. Merge all that overlap or directly follow each other, such as \[1,3\] and \[4,6\].

Then remove every number from `freeStart` to `freeEnd`. Return the remaining intervals in sorted order.

**Limits:** up to 5 × 10<sup>4</sup> intervals, all values from 1 to 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `occupiedIntervals = [[1, 3], [4, 6]], freeStart = 3, freeEnd = 4`

**Output:** `[[1, 2], [5, 6]]`

The merged interval is \[1,6\]. Removing 3 and 4 splits it.

</div>

<div class="card">

### Example 2

**Input:** `occupiedIntervals = [[2, 4]], freeStart = 1, freeEnd = 9`

**Output:** `[]`

Everything lies in the free range.

</div>

<div class="card">

### Example 3

**Input:** `occupiedIntervals = [[5, 7], [1, 2]], freeStart = 10, freeEnd = 12`

**Output:** `[[1, 2], [5, 7]]`

The free range does not touch any interval.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/filter-occupied-intervals/)

</aside>

## Key Insight

The task is two simple steps in a row: a standard interval merge and one cut. Doing them in this order keeps the result short.

After merging, the intervals are sorted and separated by gaps. Cutting one of them can only produce a left part and a right part, and these are still in order.

<aside class="warning">

**Common mistake: merging only overlapping intervals** The intervals contain whole numbers. \[1,3\] and \[4,6\] have no number in common, but no number lies between them either. They must be merged, so test `start <= end + 1`.

</aside>

## Solution

### Steps

1. Sort the intervals by start.
2. Merge an interval into the last one if its start is at most the last end + 1.
3. For each merged interval `[a, b]`, calculate the left part `[a, min(b, freeStart - 1)]`.
4. Calculate the right part `[max(a, freeEnd + 1), b]`.
5. Add a part only if its start is not larger than its end.

### Code

<!-- code: 1-solution -->

### Why It Works

A number `x` in `[a, b]` survives exactly when `x < freeStart` or `x > freeEnd`. The two parts describe these numbers. They never touch each other, because at least one removed number lies between them.

### Complexity

| Time | Space |
| --- | --- |
| O(n log n) | O(n) |

Sorting dominates. Merging and cutting take linear time.

## Step-by-Step Example

Take `occupiedIntervals = [[6,9],[1,4],[3,5],[12,13]]` and the free range 5 to 7.

| Merged interval | Made from | Left part | Right part |
| --- | --- | --- | --- |
| \[1, 9\] | \[1,4\], \[3,5\], \[6,9\] | \[1, 4\] | \[8, 9\] |
| \[12, 13\] | \[12,13\] | None | \[12, 13\] |

## Brute Force: Mark Every Number

Collect all occupied numbers in a set, remove the free ones and group the rest. This only works for small values.

<!-- code: 2-python-version -->

**Time:** O(U log U) for U numbers. **Space:** O(U).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,205 small inputs and checked against a separate brute-force solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `occupiedIntervals = [[1, 1], [2, 2]], freeStart = 5, freeEnd = 5` | `[[1, 2]]` | Touching points become one interval |
| `occupiedIntervals = [[1, 10]], freeStart = 1, freeEnd = 3` | `[[4, 10]]` | Only the right part is left |
| `occupiedIntervals = [[1, 10]], freeStart = 10, freeEnd = 20` | `[[1, 9]]` | Only the last number is removed |
| `occupiedIntervals = [[1, 9], [2, 3]], freeStart = 20, freeEnd = 20` | `[[1, 9]]` | An interval inside another one |

## FAQs

<details>
<summary>Why merge first and cut afterwards?</summary>

The other order works too, but then every original interval must be cut, and the parts must be merged. One cut per merged interval is simpler.

</details>

<details>
<summary>Can the free range split more than one interval?</summary>

No. Only one merged interval can contain the whole free range with numbers on both sides.

</details>

<details>
<summary>Is a number inside the free range ever kept?</summary>

No. Both ends of the free range are included in the removal.

</details>

<details>
<summary>Why does the sort only need the start in Java?</summary>

Intervals with the same start are always merged, so their order does not matter.

</details>

## Related Problems

- [4057. Number of Intersecting Interval Pairs II](/Leetcode/4057-number-of-intersecting-interval-pairs-ii.html): counts intervals that intersect.
- [4031. Find All Numbers Disappeared in an Array II](/Leetcode/4031-find-all-numbers-disappeared-in-an-array-ii.html): builds ranges of missing numbers.
- [4001. Aggregate Two Time Series](/Leetcode/4001-aggregate-two-time-series.html): scans two sorted lists.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
