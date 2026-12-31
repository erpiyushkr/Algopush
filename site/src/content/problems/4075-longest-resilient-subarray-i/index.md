---
number: 4075
name: "Longest Resilient Subarray I"
title: "LeetCode 4075: Longest Resilient Subarray I Solution"
description: "LeetCode 4075: all elements must share one remainder r, and (length - 1) × r must divide by k. O(n²) solution in C++, Java and Python with proof."
level: "medium"
topics: ["Arrays", "Mathematics"]
sourceTopics: ["Array", "Math", "Number Theory"]
contest: "Biweekly Contest 193, Question 2"
leetcode: "https://leetcode.com/problems/longest-resilient-subarray-i/"
published: "2027-01-01"
updated: "2027-01-01"
image: "/img/problems/4075.png"
quick: {"ask": "A subarray is resilient if deleting any single one of its elements always leaves a sum that is divisible by `k`. Return the length of the longest resilient subarray.", "answer": "In a resilient subarray all elements have the same remainder `r` modulo `k`. After one deletion, the sum has the remainder `(length - 1) × r`. Grow a subarray from each left end while the remainder stays the same, and check this product.", "insight": "If deleting x and deleting y both work, x and y leave the same remainder."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n²)", "space": "O(1)"}, {"heading": "Brute Force: Try Every Deletion", "name": "Try Every Deletion", "note": "Brute force", "time": "O(n³)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

You get an array `nums` and an integer `k`. Take a subarray and imagine deleting one of its elements. If the sum of the rest is divisible by `k`, no matter which element you deleted, the subarray is resilient.

A subarray with one element is always resilient, because nothing is left and the empty sum is 0. Return the greatest length of a resilient subarray.

**Limits:** 1 ≤ length of nums ≤ 2500, 1 ≤ nums\[i], k ≤ 10<sup>5</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [3, 6, 9, 5], k = 3`

**Output:** `3`

3, 6 and 9 are all divisible by 3, and so is every sum of them.

</div>

<div class="card">

### Example 2

**Input:** `nums = [5, 1, 9], k = 4`

**Output:** `1`

All remainders are 1. The rest has the remainder 1 or 2, so only single elements work.

</div>

<div class="card">

### Example 3

**Input:** `nums = [5, 1, 9, 13, 17], k = 4`

**Output:** `5`

Same remainder 1, and 4 elements are left: 4 × 1 is divisible by 4.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/longest-resilient-subarray-i/)

</aside>

## Key Insight

Let S be the sum of the subarray. Deleting x leaves S - x, deleting y leaves S - y. Both are divisible by `k`, so their difference x - y is divisible by `k` too. This means x and y have the same remainder.

So a resilient subarray consists of elements with one common remainder `r`. After deleting one of them, `length - 1` elements remain, and their sum has the same remainder as `(length - 1) × r`.

<aside class="warning">

**Common mistake: stopping at the first length that fails** With k = 4 and the remainder 1, the lengths 2, 3 and 4 fail, but 5 works. Only a different remainder ends the search.

</aside>

## Solution

### Steps

1. Take every index as a left end and store the remainder `r` of its element.
2. Move the right end to the right while the remainder of the new element is also `r`.
3. For every length, check whether `(length - 1) * r` is divisible by `k`. If it is, compare the length with the best one.
4. Return the best length.

### Code

<!-- code: 1-solution -->

### Why It Works

The insight shows that every resilient subarray has a single remainder, so stopping at a different one loses nothing. For a subarray with a single remainder, the check is exact: every deletion leaves the same remainder `(length - 1) × r`, so either all deletions work or none does.

### Complexity

| Time | Space |
| --- | --- |
| O(n²) | O(1) |

For 2,500 elements this is at most about 3 million checks. Problem 4076 has longer arrays and needs a formula for the length.

## Step-by-Step Example

Take `nums = [7, 2, 12, 22, 5], k = 10`.

The remainders are 7, 2, 2, 2, 5.

| Subarray | Remainder | (length - 1) × r | Divisible by 10 |
| --- | --- | --- | --- |
| 2 | 2 | 0 | yes |
| 2, 12 | 2 | 2 | no |
| 2, 12, 22 | 2 | 4 | no |

It would take 6 elements with the remainder 2, because 5 × 2 = 10. There are only 3, so the answer is 1.

## Brute Force: Try Every Deletion

For each subarray, delete every element once and test the sum. This follows the statement word by word, but it is too slow for 2,500 elements.

<!-- code: 2-python-version -->

**Time:** O(n³). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 878 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [4], k = 9` | `1` | A single element is always resilient |
| `nums = [8, 3, 5], k = 1` | `3` | Every sum is divisible by 1 |
| `nums = [3, 5, 7], k = 2` | `3` | Three odd numbers: two of them always have an even sum |

## FAQs

<details>
<summary>Can the answer be 0?</summary>

No. A single element is always resilient, so the answer is at least 1.

</details>

<details>
<summary>Do the elements have to be divisible by k?</summary>

No. If they are, any length works. If they share another remainder, only some lengths work, for example 3 odd numbers for k = 2.

</details>

<details>
<summary>How large can the product become?</summary>

The remainder is below 10<sup>5</sup> and the length is at most 2,500, so the product stays below 2.5 × 10<sup>8</sup>. This fits into 32 bits.

</details>

## Related Problems

- [4076. Longest Resilient Subarray II](/Leetcode/4076-longest-resilient-subarray-ii.html): the same question for much longer arrays.
- [4063. Longest Subarray Divisible by K with At Most One Negation I](/Leetcode/4063-longest-subarray-divisible-by-k-with-at-most-one-negation-i.html): also asks for the longest subarray with a sum divisible by `k`.
- [3960. Frequency Balance Subarray](/Leetcode/3960-frequency-balance-subarray.html): also grows a subarray from every left end.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
