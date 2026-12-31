---
number: 3904
name: "Smallest Stable Index II"
title: "LeetCode 3904: Smallest Stable Index II Solution"
description: "LeetCode 3904: store the smallest value from the right, keep the largest from the left, and stop at the first fit. O(n) C++, Java, Python code."
level: "medium"
topics: ["Arrays", "Prefix Sum"]
sourceTopics: ["Array", "Prefix Sum"]
contest: "Weekly Contest 498, Question 2"
leetcode: "https://leetcode.com/problems/smallest-stable-index-ii/"
published: "2027-01-01"
updated: "2027-01-01"
image: "/img/problems/3904.png"
quick: {"ask": "The score of an index is the largest value up to it minus the smallest value from it to the end. Return the first index with a score of at most `k`, or -1.", "answer": "Go from right to left and store for each index the smallest value from there on. Then go from left to right with the largest value so far and return the first index where the difference is at most `k`.", "insight": "One side can be prepared in advance, the other one is updated on the way."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(n)"}, {"heading": "Brute Force: Read Both Sides Again", "name": "Read Both Sides Again", "note": "Brute force", "time": "O(n²)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

For an index `i`, take the largest value among `nums[0]` to `nums[i]`. Then take the smallest value among `nums[i]` to the last element. The first minus the second is the instability score of `i`. The element at `i` belongs to both sides.

An index is stable if its score is at most `k`. Return the smallest stable index, or -1 if there is none.

**Limits:** 1 ≤ length of nums ≤ 10<sup>5</sup>, 0 ≤ nums\[i], k ≤ 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [2, 1, 4, 6], k = 0`

**Output:** `2`

At index 2 the maximum is 4 and the minimum of 4, 6 is 4.

</div>

<div class="card">

### Example 2

**Input:** `nums = [9, 1, 8], k = 3`

**Output:** `2`

The last index has the score 9 - 8 = 1.

</div>

<div class="card">

### Example 3

**Input:** `nums = [7, 3], k = 2`

**Output:** `-1`

Both indexes have the score 7 - 3 = 4.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/smallest-stable-index-ii/)

</aside>

## Key Insight

Reading both sides again for each index takes about n² steps. But neighbouring indexes have almost the same sides.

The maximum from the left is easy: when you move one step to the right, one value is added. The minimum from the right is harder in this direction, because values are removed. So walk in the other direction once before and store the results. In that direction, values are only added too.

<aside class="warning">

**Common mistake: using max minus min of the whole array** The left side ends at `i` and the right side starts at `i`. The score is usually smaller than the difference between the largest and the smallest value of the array.

</aside>

## Solution

### Steps

1. Create an array `low`. Fill it from right to left: `low[i]` is the smaller of `nums[i]` and `low[i + 1]`.
2. Go from left to right and keep the largest value so far, `high`.
3. If `high - low[i] <= k`, return `i`.
4. If the end is reached, return -1.

### Code

<!-- code: 1-solution -->

### Why It Works

`low[i]` is the smallest value from `i` to the end, because every value on this way was compared. `high` is the largest value from the start to `i` for the same reason. So the difference is exactly the score. The indexes are tested from left to right, so the first one that fits is the smallest.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(n) |

Two passes over the array and one additional array.

## Step-by-Step Example

Take `nums = [6, 2, 5, 9, 7, 8], k = 1`.

| Index | Largest so far | Smallest from here | Score |
| --- | --- | --- | --- |
| 0 | 6 | 2 | 4 |
| 1 | 6 | 2 | 4 |
| 2 | 6 | 5 | 1 |

The score at index 2 is at most 1, so the answer is 2. The other indexes do not have to be tested.

## Brute Force: Read Both Sides Again

For each index, calculate the maximum of the left part and the minimum of the right part from scratch. This is fine for 100 elements, but not for 100,000.

<!-- code: 2-python-version -->

**Time:** O(n²). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 877 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [4], k = 0` | `0` | One element: 4 - 4 = 0 |
| `nums = [1, 2, 3], k = 0` | `0` | In a sorted array every score is 0 |
| `nums = [5, 5, 0], k = 4` | `-1` | The 0 at the end makes every score 5 |

## FAQs

<details>
<summary>Can the score be negative?</summary>

No. The element at `i` is in both sides. The maximum is at least this value, and the minimum is at most this value.

</details>

<details>
<summary>Does the score become smaller from left to right?</summary>

Not always. The maximum and the minimum can both grow, so the difference can go up and down. That is why a binary search does not work.

</details>

<details>
<summary>What is the difference to problem 3903?</summary>

Only the size. Problem 3903 allows at most 100 elements, so the brute force is enough there. This solution works for both.

</details>

## Related Problems

- [3912. Valid Elements in an Array](/Leetcode/3912-valid-elements-in-an-array.html): also compares each element with everything on one side.
- [4035. Maximum Valid Split Positions I](/Leetcode/4035-maximum-valid-split-positions-i.html): also looks at a left and a right part of the array.
- [4026. Maximum Gap Between Stations](/Leetcode/4026-maximum-gap-between-stations.html): also prepares values from both sides.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
