---
number: 4133
name: "Longest Mirror Subsequence"
title: "LeetCode 4133: Longest Mirror Subsequence Solution"
description: "LeetCode 4133: store reachable half sums as bits for each prefix and suffix, then intersect them. Tested C++, Java and Python code with a trace."
level: "hard"
topics: ["Arrays", "Dynamic Programming", "Bit Manipulation"]
sourceTopics: ["Array", "Dynamic Programming", "Bitmask"]
contest: "Biweekly Contest 197, Question 4"
leetcode: "https://leetcode.com/problems/longest-mirror-subsequence/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4133.png"
quick: {"ask": "Choose a subsequence and cut it into two halves of equal size. Return the length of the longest mirror subsequence.", "answer": "For every split point and every size `c`, find which sums can be made with `c` elements on the left and with `c` on the right. A shared sum gives length `2c`, or `2c + 1` if one element is left between them.", "insight": "The first half always lies completely before the second half."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n² × S)", "space": "O(n² × S)"}, {"heading": "Brute Force: Check Every Subsequence", "name": "Brute Force: Check Every Subsequence", "time": "O(2ⁿ × n)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

Choose a subsequence and cut it into two halves of equal size. If its length is odd, ignore the middle element. The subsequence is a mirror when both halves have the same sum.

Return the length of the longest mirror subsequence. A single element always counts.

**Limits:** 1 ≤ n ≤ 50, -20 ≤ nums\[i\] ≤ 20.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [1, 4, 2, 3]`

**Output:** `4`

The whole array works because 1 + 4 = 2 + 3.

</div>

<div class="card">

### Example 2

**Input:** `nums = [3, 1, 2, 3]`

**Output:** `3`

Take \[3, 1, 3\]. The middle element is ignored. The full array fails because 4 is not 5.

</div>

<div class="card">

### Example 3

**Input:** `nums = [5, 1]`

**Output:** `1`

The two values differ, so only a single element works.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/longest-mirror-subsequence/)

</aside>

## Key Insight

The first half always lies completely before the second half. So there is a cut point where the first half comes from a prefix and the second from a suffix.

Values are small and there are at most 25 elements in each half, so the possible sums are few. We can store them as the bits of one large number, where bit `s` is set if sum `s` is reachable. Adding an element is a shift.

Negative values cannot be bit positions. Add 20 to every value. Both halves have the same number of elements, so both sums grow by the same amount and equality is not affected.

<aside class="warning">

**Common mistake: shifting values but ignoring the count** Adding 20 to each value is only safe when both halves have the same size. If you keep one set of sums for all sizes, a one-element half can match a two-element half by accident. Keep a separate set for each size.

</aside>

## Solution

### Steps

1. Let `left[m][c]` hold the sums of `c` elements chosen from the first `m` values.
2. Let `right[m][c]` hold the sums of `c` elements chosen from index `m` onwards.
3. To add a value `v`, combine the old set with the set for `c - 1` shifted by `v + 20`.
4. If `left[m][c]` and `right[m][c]` share a bit, length `2c` is possible.
5. If `left[m][c]` and `right[m + 1][c]` share a bit, `nums[m]` can be the middle, so `2c + 1` is possible.

### Code

<!-- code: 1-solution -->

### Why It Works

Every mirror subsequence of even length has a cut between its halves, and that cut is one of the `m` values we test. For odd length, the middle element itself is index `m`.

A shared bit means there really is a choice on each side with that sum, so every length we report can be built.

### Complexity

| Time | Space |
| --- | --- |
| O(n² × S) | O(n² × S) |

`S` is about 1,000 possible sums, handled in machine words by bit operations. For n = 50 that is very little work.

## Step-by-Step Example

Take `nums = [2,-1,7,1,0]`. After adding 20 the values are 22, 19, 27, 21, 20.

| Cut | Left sums | Right sums | Shared | Length |
| --- | --- | --- | --- | --- |
| m = 1, size 1 | 22 | 19, 27, 21, 20 | None | - |
| m = 2, size 2, no middle | 41 | 48, 47, 41 | 41 | 4 |
| m = 2, size 2, middle 7 | 41 | 41 | 41 | 5, the best |

## Brute Force: Check Every Subsequence

Go from the longest subsequences to the shortest and stop at the first mirror. This is practical up to about 15 elements.

<!-- code: 2-python-version -->

**Time:** O(2ⁿ × n). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,338 small inputs and checked against a separate brute-force solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [7]` | `1` | A single element |
| `nums = [4, 4]` | `2` | Two equal values |
| `nums = [-20, 20, -20, 20]` | `4` | Negative and positive values together |
| `nums = [0, 0, 0, 0, 0]` | `5` | Every subsequence is a mirror |

## FAQs

<details>
<summary>Why add 20 to every value?</summary>

Bit positions cannot be negative. The smallest value is -20, so adding 20 makes every value 0 or more.

</details>

<details>
<summary>Does the middle element change the sums?</summary>

No. It is ignored completely, so any element between the halves may be used.

</details>

<details>
<summary>Can this be done with a normal boolean table?</summary>

Yes. A table with index, size and sum works. Bit operations are shorter and process many sums at once.

</details>

<details>
<summary>Is a mirror subsequence the same as a palindrome?</summary>

No. Only the sums must match. The elements in the two halves can be completely different.

</details>

## Related Problems

- [3566. Partition Array into Two Equal Product Subsets](/Leetcode/3566-partition-array-into-two-equal-product-subsets.html): splits numbers into two groups with equal products.
- [4141. Longest Subsequence With Prime Differences II](/Leetcode/4141-longest-subsequence-with-prime-differences-ii.html): finds the longest subsequence under a different rule.
- [3432. Count Partitions with Even Sum Difference](/Leetcode/3432-count-partitions-with-even-sum-difference.html): compares the sums of a left and a right part.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
