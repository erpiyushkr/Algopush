---
number: 4094
name: "Count Frequency Staircase Subarrays I"
title: "LeetCode 4094: Count Frequency Staircase Subarrays I Solution"
description: "LeetCode 4094: count subarrays whose values occur 1, 2, 3, ... times in order of first appearance. O(n²) solution in C++, Java and Python."
level: "medium"
topics: ["Arrays", "Hashing"]
sourceTopics: ["Array", "Hash Table", "Counting"]
contest: "Weekly Contest 525, Question 3"
leetcode: "https://leetcode.com/problems/count-frequency-staircase-subarrays-i/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4094.png"
quick: {"ask": "Walk through a subarray and write down each value when you see it for the first time. The first one must occur once, the second twice, the third three times, and so on.", "answer": "Fix the left end and extend to the right. Give each new value a rank by order of appearance. The subarray counts when every value occurs exactly as often as its rank.", "insight": "With 1500 elements there are about 1.1 million subarrays, so we can visit all of them if each one is checked in constant time."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n²)", "space": "O(n)"}, {"heading": "Brute Force: Count Every Subarray", "name": "Brute Force: Count Every Subarray", "time": "O(n³)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

Walk through a subarray and write down each value when you see it for the first time. The first one must occur once, the second twice, the third three times, and so on.

Return how many subarrays have this staircase of frequencies. A single element always qualifies.

**Limits:** 1 ≤ n ≤ 1500, 1 ≤ nums\[i\] ≤ 10<sup>5</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [4, 7, 7]`

**Output:** `4`

The three single elements count, and so does the whole array: 4 once, 7 twice.

</div>

<div class="card">

### Example 2

**Input:** `nums = [1, 1]`

**Output:** `2`

The pair fails because its first value occurs twice.

</div>

<div class="card">

### Example 3

**Input:** `nums = [3, 5, 5, 9, 9, 9, 1]`

**Output:** `10`

Seven single elements plus \[3,5,5\], \[5,9,9\] and \[3,5,5,9,9,9\].

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/count-frequency-staircase-subarrays-i/)

</aside>

## Key Insight

With 1500 elements there are about 1.1 million subarrays, so we can visit all of them if each one is checked in constant time.

While the right end moves, only one count changes. Keep a number `good`: how many values currently have a count equal to their rank. The subarray is a staircase exactly when `good` equals the number of different values.

<aside class="warning">

**Common mistake: sorting the frequencies** Checking that the counts are 1, 2, 3 in some order is not enough. In `[7,7,4]` the counts are 2 and 1, but 7 appears first and must occur once. The rank comes from the order of first appearance.

</aside>

## Solution

### Steps

1. For each left end `l`, start with empty `rank` and `count` maps and `good = 0`.
2. Move `r` to the right. A new value gets the next rank.
3. If the value was good before the update, subtract 1 from `good`.
4. Increase its count. If it now equals the rank, add 1 to `good`.
5. If `good` equals the number of ranks, add 1 to the answer.

### Code

<!-- code: 1-solution -->

### Why It Works

The rank of a value never changes while the left end is fixed, because its first position is already inside the subarray. Only the count of the newest element changes, so `good` stays correct after two comparisons.

### Complexity

| Time | Space |
| --- | --- |
| O(n²) | O(n) |

Each step does a few hash map operations. For n = 1500 that is about 1.1 million steps.

## Step-by-Step Example

Take `nums = [2,7,4,7,4,4]` with the left end at index 0.

| r | Value | Rank | Counts in rank order | Staircase? |
| --- | --- | --- | --- | --- |
| 0 | 2 | 1 | 1 | Yes |
| 1 | 7 | 2 | 1, 1 | No |
| 2 | 4 | 3 | 1, 1, 1 | No |
| 3 | 7 | 2 | 1, 2, 1 | No |
| 4 | 4 | 3 | 1, 2, 2 | No |
| 5 | 4 | 3 | 1, 2, 3 | Yes |

## Brute Force: Count Every Subarray

Python keeps `Counter` keys in order of first appearance, so the definition can be tested directly. Recounting makes it cubic.

<!-- code: 2-python-version -->

**Time:** O(n³). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 645 small inputs and checked against a separate brute-force solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [6]` | `1` | One element is always a staircase |
| `nums = [2, 2, 2]` | `3` | Only the single elements count |
| `nums = [1, 2, 3, 4]` | `4` | New values never reach their second occurrence |
| `nums = [1, 2, 1, 2]` | `4` | The first value must not come back |

## FAQs

<details>
<summary>What is the full answer for the walkthrough array?</summary>

It is 8: six single elements, the whole array, and \[7,4,4\] at the end.

</details>

<details>
<summary>Can we stop early when the first value repeats?</summary>

Yes. Once a count is larger than its rank it can never shrink, so the inner loop can break. The code stays correct without this shortcut.

</details>

<details>
<summary>Which lengths are possible?</summary>

Only 1, 3, 6, 10 and so on, because 1 + 2 + ... + k = k(k + 1) / 2. This gives another quick filter.

</details>

<details>
<summary>Why not use a sliding window?</summary>

A longer subarray can be valid while a shorter one inside it is not, so the window has no simple rule for moving the left end.

</details>

## Related Problems

- [3960. Frequency Balance Subarray](/Leetcode/3960-frequency-balance-subarray.html): another subarray rule about frequencies.
- [4111. Count Consistent Subarrays I](/Leetcode/4111-count-consistent-subarrays-i.html): also checks every subarray in constant time.
- [4049. Count Values With Equally Spaced Occurrences II](/Leetcode/4049-count-values-with-equally-spaced-occurrences-ii.html): tracks how often each value occurs.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
