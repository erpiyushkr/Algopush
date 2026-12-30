---
number: 4107
name: "Count Valid Suffix Sorts I"
title: "LeetCode 4107: Count Valid Suffix Sorts I Solution"
description: "LeetCode 4107 in O(n): valid start positions form one continuous range between a sorted tail and a matching prefix. Tested C++, Java and Python code."
level: "medium"
topics: ["Arrays", "Hashing"]
sourceTopics: ["Array", "Hash Table", "Counting"]
contest: "Weekly Contest 527, Question 2"
leetcode: "https://leetcode.com/problems/count-valid-suffix-sorts-i/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4107.png"
quick: {"ask": "For a start index `i`, imagine sorting everything in `nums` from `i` to the end from largest to smallest, leaving the earlier part alone. Count how many start indices turn `nums` into `target`.", "answer": "A start index `i` works when the first `i` values already match `target` and the rest of `target` is in non-increasing order. Both conditions describe a range, so the answer is the size of their overlap.", "insight": "Sorting the suffix from `i` never touches positions before `i`."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(n)"}, {"heading": "Brute Force: Sort Every Suffix", "name": "Brute Force: Sort Every Suffix", "time": "O(n² log n)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

For a start index `i`, imagine sorting everything in `nums` from `i` to the end from largest to smallest, leaving the earlier part alone.

Count how many start indices turn `nums` into `target`. Each index is tried on the original array.

**Limits:** 1 ≤ n ≤ 10<sup>5</sup>, values from 1 to 10<sup>5</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [4, 2, 9, 3], target = [4, 9, 3, 2]`

**Output:** `1`

Only sorting from index 1 gives \[4, 9, 3, 2\].

</div>

<div class="card">

### Example 2

**Input:** `nums = [8, 5, 5], target = [8, 5, 5]`

**Output:** `3`

The array is already non-increasing, so every start index leaves it unchanged.

</div>

<div class="card">

### Example 3

**Input:** `nums = [1, 2], target = [2, 2]`

**Output:** `0`

The two arrays do not contain the same values.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/count-valid-suffix-sorts-i/)

</aside>

## Key Insight

Sorting the suffix from `i` never touches positions before `i`. So `nums` and `target` must agree there. If the longest common prefix has length `p`, then `i` can be at most `p`.

The sorted part is non-increasing, so `target` must be non-increasing from `i` onwards. If `s` is the earliest index where that is true, then `i` must be at least `s`.

Finally, both arrays must contain the same values the same number of times. With matching prefixes, that single check guarantees matching suffixes.

<aside class="warning">

**Common mistake: forgetting to compare the values** With `nums = [1,2]` and `target = [2,2]`, the tail of `target` is sorted and the empty prefix matches. The answer is still 0 because the values differ.

</aside>

## Solution

### Steps

1. Count values in `nums` and subtract the counts from `target`. If anything is left over, return 0.
2. Find `p`, the length of the common prefix.
3. Move `s` left from the last index while `target[s - 1] >= target[s]`.
4. Return the number of indices from `s` to `min(p, n - 1)`, or 0 if there are none.

### Code

<!-- code: 1-solution -->

### Why It Works

For an index inside the range, the prefix is right, and the suffix holds the same values as the suffix of `target`. Both are in non-increasing order, and a collection of values has only one such order. So they are equal.

An index outside the range breaks one of the two conditions, so it cannot work.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(n) |

A few passes over the arrays, plus a table of counts.

## Step-by-Step Example

Take `nums = [3,7,7,2,5]` and `target = [3,7,7,5,2]`. The values match.

| Step | Result | Meaning |
| --- | --- | --- |
| Common prefix | p = 3 | i can be 0, 1, 2 or 3 |
| Sorted tail | s = 1 | i must be 1 or more |
| Overlap | 1, 2, 3 | The answer is 3 |

## Brute Force: Sort Every Suffix

This follows the statement word for word. With 100,000 values it sorts far too much, but it is a reliable check on small arrays.

<!-- code: 2-python-version -->

**Time:** O(n² log n). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 853 small inputs and checked against a separate brute-force solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [5], target = [5]` | `1` | Sorting one value changes nothing |
| `nums = [1, 2, 3], target = [1, 2, 3]` | `1` | Only the last index leaves the array unchanged |
| `nums = [2, 2, 2], target = [2, 2, 2]` | `3` | Equal values count as non-increasing |
| `nums = [1, 3, 2], target = [3, 1, 2]` | `0` | The tail of target is sorted only from index 2, but the first values differ |

## FAQs

<details>
<summary>Why is the upper limit min(p, n - 1)?</summary>

If the arrays are identical, the common prefix has length n. But n is not a valid index, so the limit is n - 1.

</details>

<details>
<summary>Is checking the counts of the whole array enough?</summary>

Yes. The prefixes are equal, so removing them from equal collections leaves equal collections.

</details>

<details>
<summary>Can valid indices have gaps between them?</summary>

No. Both conditions are of the form "at most" and "at least", so the valid indices are consecutive.

</details>

<details>
<summary>Can an array replace the hash map?</summary>

Yes. Values are at most 100,000, so a counting array works and is a little faster.

</details>

## Related Problems

- [4099. Minimum Operations to Sort With Locked Indices](/Leetcode/4099-minimum-operations-to-sort-with-locked-indices.html): sorting with restrictions on which positions may move.
- [4142. Smallest Balanced Split Queries](/Leetcode/4142-smallest-balanced-split-queries.html): turns split queries into a lookup in a sorted list.
- [4111. Count Consistent Subarrays I](/Leetcode/4111-count-consistent-subarrays-i.html): counts valid ranges by watching one running property.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
