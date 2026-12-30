---
number: 4140
name: "Count Pairs With Equal Digit Sum and Index Gap"
title: "LeetCode 4140: Count Pairs With Equal Digit Sum and Index Gap"
description: "LeetCode 4140 in O(n): count digit sums with a delayed counter so only pairs far enough apart are included. Tested C++, Java and Python code."
level: "medium"
topics: ["Arrays", "Hashing"]
sourceTopics: ["Array", "Hash Table", "Counting"]
contest: "Weekly Contest 532, Question 2"
leetcode: "https://leetcode.com/problems/count-pairs-with-equal-digit-sum-and-index-gap/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4140.png"
quick: {"ask": "Count the pairs of positions `i < j` that are at least `d` apart and whose numbers have the same digit sum.", "answer": "Go through the array as the right end `j`. Add the digit sum of index `j - d` to a counter just before you use it. The counter then holds exactly the left ends that are far enough away.", "insight": "Without the distance rule, you would count how many earlier numbers have the same digit sum."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n × 10)", "space": "O(n)"}, {"heading": "Brute Force: Check Every Pair", "name": "Brute Force: Check Every Pair", "time": "O(n²)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

Count the pairs of positions `i < j` that are at least `d` apart and whose numbers have the same digit sum. For example, 14 and 50 both have digit sum 5.

**Limits:** 1 ≤ d ≤ n ≤ 10<sup>5</sup>, 1 ≤ nums\[i\] ≤ 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [14, 5, 23, 50], d = 2`

**Output:** `3`

All digit sums are 5. The pairs (0, 2), (0, 3) and (1, 3) are at least 2 apart.

</div>

<div class="card">

### Example 2

**Input:** `nums = [10, 1, 100], d = 1`

**Output:** `3`

All digit sums are 1 and every pair is far enough apart.

</div>

<div class="card">

### Example 3

**Input:** `nums = [12, 30], d = 2`

**Output:** `0`

The digit sums match but the positions are only 1 apart.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/count-pairs-with-equal-digit-sum-and-index-gap/)

</aside>

## Key Insight

Without the distance rule, you would count how many earlier numbers have the same digit sum. The rule only changes which earlier numbers are allowed: those with index at most `j - d`.

When `j` grows by one, exactly one new index becomes allowed. So we can add indices to the counter with a delay of `d` steps.

A number up to 10<sup>9</sup> has a digit sum of at most 81 (for 999,999,999), so a small array is enough for the counter.

<aside class="warning">

**Common mistake: counting all pairs and removing the close ones** This works, but it needs a second pass over pairs closer than `d`, which can be as slow as the original problem. Delaying the insertion means close pairs are never counted at all.

</aside>

## Solution

### Steps

1. Compute the digit sum of every number.
2. For each `j` from `d` to `n - 1`, add 1 to the count for the digit sum at index `j - d`.
3. Add the count for the digit sum at `j` to the answer.

### Code

<!-- code: 1-solution -->

### Why It Works

When we handle `j`, the counter contains indices 0 to `j - d`, which are exactly the allowed left ends. So each valid pair is counted once, at its right end.

### Complexity

| Time | Space |
| --- | --- |
| O(n × 10) | O(n) |

Each number has at most 10 digits. There can be about 5 × 10<sup>9</sup> pairs, so the answer needs a 64-bit integer.

## Step-by-Step Example

Take `nums = [21,40,3,13,12]` and `d = 2`. The digit sums are 3, 4, 3, 4, 3.

| j | Digit sum | Index added | New pairs | Total |
| --- | --- | --- | --- | --- |
| 2 | 3 | 0 (sum 3) | 1 | 1 |
| 3 | 4 | 1 (sum 4) | 1 | 2 |
| 4 | 3 | 2 (sum 3) | 2 | 4 |

## Brute Force: Check Every Pair

Two loops follow the statement exactly. For 100,000 numbers this is up to 5 billion pairs, which is too slow.

<!-- code: 2-python-version -->

**Time:** O(n²). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,476 small inputs and checked against a separate brute-force solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [5], d = 1` | `0` | No pair exists |
| `nums = [7, 7, 7], d = 3` | `0` | d equals n, so no two positions are far enough apart |
| `nums = [999999999, 999999999], d = 1` | `1` | The largest digit sum, 81 |
| `nums = [1000000000, 1], d = 1` | `1` | 10<sup>9</sup> has digit sum 1 |

## FAQs

<details>
<summary>Why start j at d?</summary>

For a smaller j, the index j - d would be negative, so no left end is far enough away.

</details>

<details>
<summary>What changes if the distance had to be at most d?</summary>

You would also remove index j - d - 1 from the counter, which gives a sliding window.

</details>

<details>
<summary>Is a hash map necessary?</summary>

No. Digit sums are at most 81, so a fixed array is faster and simpler.

</details>

<details>
<summary>Why does the answer need 64 bits?</summary>

With 100,000 equal digit sums and d = 1 there are 4,999,950,000 pairs, more than a 32-bit integer can hold.

</details>

## Related Problems

- [3550. Smallest Index With Digit Sum Equal to Index](/Leetcode/3550-smallest-index-with-digit-sum-equal-to-index.html): compares a digit sum with an index.
- [3551. Minimum Swaps to Sort by Digit Sum](/Leetcode/3551-minimum-swaps-to-sort-by-digit-sum.html): sorts numbers by digit sum.
- [4125. Find the Mirror Exception](/Leetcode/4125-find-the-mirror-exception.html): looks up a digit property in a set.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
