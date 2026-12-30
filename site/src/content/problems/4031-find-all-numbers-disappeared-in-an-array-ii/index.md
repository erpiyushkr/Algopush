---
number: 4031
name: "Find All Numbers Disappeared in an Array II"
title: "LeetCode 4031: Find All Numbers Disappeared in an Array II"
description: "LeetCode 4031: mark the numbers that appear, then scan the range once and group what is missing. C++, Java and Python solutions, O(n + R)."
level: "medium"
topics: ["Arrays", "Hashing"]
sourceTopics: ["Array", "Hash Table", "Counting"]
contest: "Weekly Contest 516, Question 2"
leetcode: "https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array-ii/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4031.png"
quick: {"ask": "Look at all integers from `lower` to `upper`. Return the missing ones as ranges `[start, end]` in increasing order.", "answer": "Mark every value that appears. Then scan from `lower` to `upper`. When a missing number starts a block, move to the end of the block and store the start and the end.", "insight": "The values are at most 100,000."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n + R)", "space": "O(M)"}, {"heading": "Alternative: List the Missing Numbers", "name": "List the Missing Numbers", "note": "Alternative", "time": "O(n + R)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

Look at all integers from `lower` to `upper`. Some of them do not appear in the array.

Return the missing ones as ranges `[start, end]` in increasing order. Neighbouring missing numbers belong to the same range.

**Limits:** 1 ≤ n ≤ 10<sup>5</sup>, all values from 1 to 10<sup>5</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [2, 6], lower = 1, upper = 6`

**Output:** `[[1, 1], [3, 5]]`

1 is missing alone. 3, 4 and 5 form one range.

</div>

<div class="card">

### Example 2

**Input:** `nums = [4], lower = 4, upper = 4`

**Output:** `[]`

The only number in the range appears.

</div>

<div class="card">

### Example 3

**Input:** `nums = [9], lower = 1, upper = 3`

**Output:** `[[1, 3]]`

9 is outside the range and has no effect.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array-ii/)

</aside>

## Key Insight

The values are at most 100,000. A simple array of yes/no marks is small enough and answers "does x appear?" in constant time.

Missing numbers form blocks. A block starts at a missing number whose predecessor is present or outside the range, and it ends before the next present number.

<aside class="warning">

**Common mistake: forgetting the block at the end** If you store a block only when you meet a present number, a block that reaches `upper` is lost. Closing the block inside its own loop avoids this.

</aside>

## Solution

### Steps

1. Create an array `present` and mark every value of `nums`.
2. Set `x = lower`.
3. If `x` is present, go to `x + 1`.
4. Otherwise remember `start = x` and move `x` forward while it is missing and at most `upper`.
5. Add `[start, x - 1]` to the answer and continue.

### Code

<!-- code: 1-solution -->

### Why It Works

The scan visits every number of the range exactly once. Each missing number belongs to the block that is open when it is visited, and a block is closed only at a present number or at the end of the range. So blocks are as long as possible.

### Complexity

| Time | Space |
| --- | --- |
| O(n + R) | O(M) |

`R` is the size of the range and `M` the largest value, both at most 100,000.

## Step-by-Step Example

Take `nums = [5,2,8,5]` with the range 1 to 9.

| Block starts at | Next present number | Range added |
| --- | --- | --- |
| 1 | 2 | \[1, 1\] |
| 3 | 5 | \[3, 4\] |
| 6 | 8 | \[6, 7\] |
| 9 | None, the range ends | \[9, 9\] |

## Alternative: List the Missing Numbers

Collect all missing numbers and join a number to the last range if it continues it.

<!-- code: 2-python-version -->

**Time:** O(n + R). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,184 small inputs and checked against a separate brute-force solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [1, 2, 3], lower = 1, upper = 3` | `[]` | Nothing is missing |
| `nums = [3, 3, 3], lower = 1, upper = 5` | `[[1, 2], [4, 5]]` | Duplicates do not matter |
| `nums = [1], lower = 2, upper = 2` | `[[2, 2]]` | A range with one missing number |
| `nums = [100000], lower = 99998, upper = 100000` | `[[99998, 99999]]` | The upper end of the allowed values |

## FAQs

<details>
<summary>Why does the Python version sort instead?</summary>

Sorting the different values and looking at the space between them also works, and it does not depend on the size of the range. Both ideas give the same ranges.

</details>

<details>
<summary>What if lower and upper are huge?</summary>

Then use the sorting method. Its time is O(n log n), whatever the size of the range.

</details>

<details>
<summary>Do values outside the range matter?</summary>

No. They are marked but never visited by the scan.

</details>

<details>
<summary>How is a single missing number returned?</summary>

As a range with equal ends, for example \[6, 6\].

</details>

## Related Problems

- [3975. Filter Occupied Intervals](/Leetcode/3975-filter-occupied-intervals.html): cuts and merges ranges.
- [3731. Find Missing Elements](/Leetcode/3731-find-missing-elements.html): finds missing numbers in a sequence.
- [4057. Number of Intersecting Interval Pairs II](/Leetcode/4057-number-of-intersecting-interval-pairs-ii.html): works with interval ends.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
