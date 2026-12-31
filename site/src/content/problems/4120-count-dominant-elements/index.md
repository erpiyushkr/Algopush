---
number: 4120
name: "Count Dominant Elements"
title: "LeetCode 4120: Count Dominant Elements Solution"
description: "LeetCode 4120: compare twice the value with the sum of both neighbours, so no division is needed. O(n) solution in C++, Java and Python."
level: "easy"
topics: ["Arrays"]
sourceTopics: ["Array", "Enumeration"]
contest: "Weekly Contest 529, Question 1"
leetcode: "https://leetcode.com/problems/count-dominant-elements/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4120.png"
quick: {"ask": "An element is dominant if it is at least as large as the average of its direct neighbours. Return how many elements of `nums` are dominant.", "answer": "Go through the array once. In the middle, check if twice the value is at least the sum of the two neighbours. At the ends there is only one neighbour, so compare the two values directly.", "insight": "Multiply by 2 instead of dividing by 2, and all numbers stay whole."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Alternative: One Rule for All Positions", "name": "One Rule for All Positions", "note": "Alternative", "time": "O(n)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

Compare every element of `nums` with the average of its neighbours. An element inside the array has two neighbours. The first and the last element have only one. A single element without neighbours counts as dominant.

Return the number of elements that are greater than or equal to this average.

**Limits:** 1 ≤ length of nums ≤ 100, 1 ≤ nums\[i] ≤ 100.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [4, 6, 9]`

**Output:** `1`

4 is below 6. For 6 the average is 6.5. Only 9 is above its neighbour 6.

</div>

<div class="card">

### Example 2

**Input:** `nums = [5, 5, 5, 5]`

**Output:** `4`

Every element is equal to its average.

</div>

<div class="card">

### Example 3

**Input:** `nums = [2, 1]`

**Output:** `1`

Each element has one neighbour. Only the 2 is large enough.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/count-dominant-elements/)

</aside>

## Key Insight

The average of 4 and 9 is 6.5. With whole numbers, 13 / 2 would become 6, and 6 would wrongly pass the test. If you multiply both sides by 2, the question is: is 12 at least 13? Now there is nothing to round.

<aside class="warning">

**Common mistake: treating a missing neighbour as 0** For the first element 4 with the neighbour 6, the average would be 3, and 4 would pass. A missing neighbour must be left out, not counted as 0.

</aside>

## Solution

### Steps

1. Go through all indexes.
2. If the element has no neighbour, count it.
3. If it has one neighbour, count it if it is not smaller than this neighbour.
4. If it has two, count it if `2 * nums[i]` is not smaller than their sum.

### Code

<!-- code: 1-solution -->

### Why It Works

For two neighbours `a` and `b`, the condition `x ≥ (a + b) / 2` is the same as `2x ≥ a + b`. Both sides were multiplied by the same positive number. The other two cases are taken directly from the statement.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

Each element looks at no more than two others.

## Step-by-Step Example

Take `nums = [3, 5, 5, 1, 4]`.

| Value | Neighbours | Check | Dominant |
| --- | --- | --- | --- |
| 3 | 5 | 3 is less than 5 | no |
| 5 | 3 and 5 | 10 is at least 8 | yes |
| 5 | 5 and 1 | 10 is at least 6 | yes |
| 1 | 5 and 4 | 2 is less than 9 | no |
| 4 | 1 | 4 is at least 1 | yes |

Three elements are dominant.

## Alternative: One Rule for All Positions

Collect the neighbours of each position in a small list. Then `value × length ≥ sum` covers no neighbour, one neighbour and two neighbours with the same line.

<!-- code: 2-python-version -->

**Time:** O(n). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 759 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [1]` | `1` | No neighbours at all |
| `nums = [1, 100, 1]` | `1` | A high value between two low ones |
| `nums = [100, 1, 100]` | `2` | Both ends are dominant, the middle is not |

## FAQs

<details>
<summary>Can all elements be dominant?</summary>

Yes, for example when all are equal. Then every element is equal to the average of its neighbours.

</details>

<details>
<summary>Can no element be dominant?</summary>

No. The largest element is always at least as large as any average of its neighbours, so the answer is at least 1.

</details>

<details>
<summary>Is the comparison strict?</summary>

No. An element that is exactly equal to the average counts.

</details>

## Related Problems

- [4088. Difference Between Peaks and Valleys](/Leetcode/4088-difference-between-peaks-and-valleys.html): compares each element with its two neighbours as well.
- [3392. Count Subarrays of Length Three With a Condition](/Leetcode/3392-count-subarrays-of-length-three-with-condition.html): tests three neighbouring values with a factor of 2.
- [2110. Number of Smooth Descent Periods of a Stock](/Leetcode/2110-smooth-descent-periods.html): also looks at neighbouring values in one pass.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
