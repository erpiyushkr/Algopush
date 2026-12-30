---
number: 3979
name: "Maximum Valid Pair Sum"
title: "LeetCode 3979: Maximum Valid Pair Sum Solution"
description: "LeetCode 3979: keep the best value at least k positions back and pair it with the current element. O(n) code in C++, Java and Python."
level: "medium"
topics: ["Arrays", "Prefix Sum"]
sourceTopics: ["Array", "Prefix Maximum"]
contest: "Biweekly Contest 186, Question 2"
leetcode: "https://leetcode.com/problems/maximum-valid-pair-sum/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/3979.png"
quick: {"ask": "Choose two indices `i < j` that are at least `k` apart. Return the largest possible value of `nums[i] + nums[j]`.", "answer": "For each right index `j`, the best partner is the largest value among the indices up to `j - k`. Keep that maximum while scanning and update the best sum.", "insight": "Fix the right element."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Brute Force: Test All Pairs", "name": "Brute Force: Test All Pairs", "time": "O(n²)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

Choose two indices `i < j` that are at least `k` apart.

Return the largest possible value of `nums[i] + nums[j]`.

**Limits:** 2 ≤ n ≤ 10<sup>5</sup>, 1 ≤ nums\[i\] ≤ 10<sup>9</sup>, 1 ≤ k ≤ n - 1.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [4, 1, 1, 6], k = 3`

**Output:** `10`

Only the first and the last element are 3 apart.

</div>

<div class="card">

### Example 2

**Input:** `nums = [9, 8, 1], k = 2`

**Output:** `10`

9 and 8 are too close together.

</div>

<div class="card">

### Example 3

**Input:** `nums = [3, 3], k = 1`

**Output:** `6`

There is only one pair.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/maximum-valid-pair-sum/)

</aside>

## Key Insight

Fix the right element. Then its value is given, and we want the largest value on the left that is far enough away.

When `j` moves one step to the right, exactly one new index becomes available: `j - k`. So the maximum can be updated with one comparison.

<aside class="warning">

**Common mistake: picking the two largest values** The two largest values may be too close together. The distance rule must be part of the search, not a check at the end.

</aside>

## Solution

### Steps

1. Set `left = 0` and `best = 0`.
2. For each `j` from `k` to `n - 1`, set `left = max(left, nums[j - k])`.
3. Set `best = max(best, left + nums[j])`.
4. Return `best`.

### Code

<!-- code: 1-solution -->

### Why It Works

At index `j`, `left` is the maximum of `nums[0]` to `nums[j - k]`, which are exactly the allowed partners. So the best pair with right end `j` is found, and the maximum over all `j` covers every valid pair.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

The largest sum is 2 × 10<sup>9</sup>, which is just below the 32-bit limit.

## Step-by-Step Example

Take `nums = [7,2,5,9,4]` and `k = 2`.

| j | nums\[j\] | New partner | left | Sum |
| --- | --- | --- | --- | --- |
| 2 | 5 | 7 | 7 | 12 |
| 3 | 9 | 2 | 7 | 16 |
| 4 | 4 | 5 | 7 | 11 |
| Answer |  |  |  | 16 |

## Brute Force: Test All Pairs

Compare every pair with a distance of at least `k`.

<!-- code: 2-python-version -->

**Time:** O(n²). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,178 small inputs and checked against a separate brute-force solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [1, 5, 5, 1], k = 1` | `10` | Neighbours are allowed for k = 1 |
| `nums = [1, 5, 5, 1], k = 3` | `2` | Only the two ends are left |
| `nums = [1000000000, 1000000000], k = 1` | `2000000000` | The largest possible sum |
| `nums = [2, 9, 9, 2], k = 2` | `11` | The large values are too close together |

## FAQs

<details>
<summary>Why can the loop start at index k?</summary>

A right index below k has no partner that is far enough away.

</details>

<details>
<summary>Is a heap or sorted list necessary?</summary>

No. Partners are only added, never removed. A single running maximum is enough.

</details>

<details>
<summary>What if a maximum distance were given as well?</summary>

Then old partners would expire, and you would need a sliding window maximum with a deque.

</details>

<details>
<summary>Can the same index be used twice?</summary>

No, because k is at least 1.

</details>

## Related Problems

- [4140. Count Pairs With Equal Digit Sum and Index Gap](/Leetcode/4140-count-pairs-with-equal-digit-sum-and-index-gap.html): also needs a minimum index distance.
- [4007. Widest Possible Fence](/Leetcode/4007-widest-possible-fence.html): combines pairs of planks.
- [3840. House Robber V](/Leetcode/3840-house-robber-v.html): chooses elements that are not too close.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
