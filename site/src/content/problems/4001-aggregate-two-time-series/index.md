---
number: 4001
name: "Aggregate Two Time Series"
title: "LeetCode 4001: Aggregate Two Time Series Solution"
description: "LeetCode 4001: merge two sorted time series with two pointers, where each pointer already holds the next value. C++, Java and Python."
level: "medium"
topics: ["Arrays", "Two Pointers"]
sourceTopics: ["Array", "Two Pointers"]
contest: "Weekly Contest 512, Question 2"
leetcode: "https://leetcode.com/problems/aggregate-two-time-series/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4001.png"
quick: {"ask": "Two series list pairs of timestamp and value in increasing order of time. For every timestamp that occurs in at least one series, return the sum of both values.", "answer": "Keep one pointer in each series at the first element that has not been passed. Its value is exactly the \"next available\" value. At each step take the smaller timestamp, add both values, and advance the pointers that match it.", "insight": "Missing values are taken from the future, not from the past."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n + m)", "space": "O(1)"}, {"heading": "Brute Force: Look Up Each Timestamp", "name": "Brute Force: Look Up Each Timestamp", "time": "O((n + m)²)", "space": "O(n + m)"}]
player: "table"
---

## The Problem in Brief

Two series list pairs of timestamp and value in increasing order of time. If a series has no entry at some time, its value there is the value of its next entry, or 0 if there is none.

For every timestamp that occurs in at least one series, return the sum of both values.

**Limits:** up to 10<sup>5</sup> entries per series, all values up to 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `series1 = [[1, 4]], series2 = [[1, 6]]`

**Output:** `[[1, 10]]`

Both series have an entry at time 1.

</div>

<div class="card">

### Example 2

**Input:** `series1 = [[2, 5]], series2 = [[1, 1], [3, 2]]`

**Output:** `[[1, 6], [2, 7], [3, 2]]`

At time 3 the first series has no later entry, so it counts as 0.

</div>

<div class="card">

### Example 3

**Input:** `series1 = [[1, 1], [2, 1]], series2 = [[9, 9]]`

**Output:** `[[1, 10], [2, 10], [9, 9]]`

The value 9 is used for all earlier times.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/aggregate-two-time-series/)

</aside>

## Key Insight

Missing values are taken from the future, not from the past. That sounds inconvenient, but it fits the usual merge of two sorted lists.

When we stand at time `t`, the pointer of a series is at its first entry with a timestamp of at least `t`. That entry is either the exact match or the next available one. In both cases we use its value.

<aside class="warning">

**Common mistake: using the last seen value** Many time series carry the previous value forward. Here it is the opposite: the value comes from the next entry. Read the pointer’s current element, not the one before it.

</aside>

## Solution

### Steps

1. Start with both pointers at index 0.
2. Take the smaller of the two current timestamps as `t`. A finished series does not take part.
3. Add the current values of both series. A finished series adds 0.
4. Store `[t, sum]`.
5. Advance every pointer whose timestamp equals `t`.

### Code

<!-- code: 1-solution -->

### Why It Works

A pointer only moves past an entry when its time has been processed. So at time `t` all skipped entries are earlier than `t`, and the current one is the first at or after `t`. Each timestamp is produced once, because both pointers move when the times are equal.

### Complexity

| Time | Space |
| --- | --- |
| O(n + m) | O(1) |

Not counting the output. A sum is at most 2 × 10<sup>9</sup>, which still fits into a signed 32-bit integer.

## Step-by-Step Example

Take `series1 = [[1,4],[6,2]]` and `series2 = [[3,5],[6,1]]`.

| Time | Value in series 1 | Value in series 2 | Sum |
| --- | --- | --- | --- |
| 1 | 4 | 5, from time 3 | 9 |
| 3 | 2, from time 6 | 5 | 7 |
| 6 | 2 | 1 | 3 |

## Brute Force: Look Up Each Timestamp

Collect all timestamps and search the next entry in both series.

<!-- code: 2-python-version -->

**Time:** O((n + m)²). **Space:** O(n + m).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,207 small inputs and checked against a separate brute-force solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `series1 = [[5, 1]], series2 = [[7, 1]]` | `[[5, 2], [7, 1]]` | No common timestamp |
| `series1 = [[1, 1], [2, 2]], series2 = [[1, 1], [2, 2]]` | `[[1, 2], [2, 4]]` | Identical times appear once |
| `series1 = [[1000000000, 1000000000]], series2 = [[1000000000, 1000000000]]` | `[[1000000000, 2000000000]]` | The largest sum is 2 × 10<sup>9</sup> |
| `series1 = [[1, 3]], series2 = [[2, 1], [3, 1]]` | `[[1, 4], [2, 1], [3, 1]]` | One series ends early |

## FAQs

<details>
<summary>Why does the Python code add an extra entry?</summary>

The entry with time infinity and value 0 stands for "no more data". It removes the special cases for a finished series.

</details>

<details>
<summary>Can the extra entry appear in the result?</summary>

No. The loop ends when both pointers have passed their real entries.

</details>

<details>
<summary>Would sorting all timestamps work?</summary>

Yes, with binary search for the values. That takes O((n + m) log(n + m)) and is longer to write.

</details>

<details>
<summary>Can timestamps repeat inside one series?</summary>

No, each series is strictly increasing. Only the two series can share a timestamp.

</details>

## Related Problems

- [4057. Number of Intersecting Interval Pairs II](/Leetcode/4057-number-of-intersecting-interval-pairs-ii.html): scans two sorted lists together.
- [3975. Filter Occupied Intervals](/Leetcode/3975-filter-occupied-intervals.html): processes sorted intervals.
- [3979. Maximum Valid Pair Sum](/Leetcode/3979-maximum-valid-pair-sum.html): uses earlier values while scanning.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
