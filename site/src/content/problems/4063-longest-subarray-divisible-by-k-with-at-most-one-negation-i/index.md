---
number: 4063
name: "Longest Subarray Divisible by K with At Most One Negation I"
title: "LeetCode 4063: Longest Subarray Divisible by K with At Most One Negation I"
description: "LeetCode 4063: negating x changes a sum by 2x, so compare remainders of doubled values. O(n²) solution in C++, Java and Python."
level: "medium"
topics: ["Arrays", "Hashing", "Prefix Sum"]
sourceTopics: ["Array", "Hash Table", "Prefix Sum"]
contest: "Biweekly Contest 192, Question 3"
leetcode: "https://leetcode.com/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-i/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4063.png"
quick: {"ask": "A subarray is valid if its sum is divisible by `k`, or if you can flip the sign of one element to make it so. Return the length of the longest valid subarray, or 0 if there is none.", "answer": "Negating `x` changes the sum `S` to `S - 2x`. So a subarray is valid if `S % k` is 0 or equals `2x % k` for some element `x` in it. Extend every subarray and store the doubled remainders.", "insight": "Trying each element for each subarray would take cubic time."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n²)", "space": "O(k)"}, {"heading": "Brute Force: Flip Each Element", "name": "Brute Force: Flip Each Element", "time": "O(n³)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

A subarray is valid if its sum is divisible by `k`, or if you can flip the sign of one element to make it so.

Return the length of the longest valid subarray, or 0 if there is none.

**Limits:** 1 ≤ n ≤ 1000, -10<sup>5</sup> ≤ nums\[i\] ≤ 10<sup>5</sup>, 1 ≤ k ≤ 10<sup>5</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [3, 3], k = 4`

**Output:** `2`

Flipping one 3 gives the sum 0.

</div>

<div class="card">

### Example 2

**Input:** `nums = [1], k = 5`

**Output:** `0`

Neither 1 nor -1 is divisible by 5.

</div>

<div class="card">

### Example 3

**Input:** `nums = [2, 5], k = 3`

**Output:** `2`

-2 + 5 = 3 is divisible by 3.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-i/)

</aside>

## Key Insight

Trying each element for each subarray would take cubic time. Write the condition with remainders instead: `S - 2x` is divisible by `k` exactly when `2x` and `S` have the same remainder.

While a subarray grows, its set of values `2x % k` only gains elements. One lookup in this set answers the question for the current end.

<aside class="warning">

**Common mistake: using the raw % operator on negative numbers** In C++ and Java, `-7 % 3` is -1, not 2. Two equal remainders can then look different. Add `k` when the result is negative.

</aside>

## Solution

### Steps

1. For every left end, start with sum remainder 0 and no stored remainders.
2. Add the next element to the sum and reduce it modulo `k`.
3. Mark the remainder of twice the element as seen.
4. If the sum remainder is 0 or was seen, update the best length.
5. Return the best length.

### Code

<!-- code: 1-solution -->

### Why It Works

The set contains the doubled remainders of exactly the elements in the current subarray. So the lookup succeeds if and only if some element can be flipped to make the sum divisible.

### Complexity

| Time | Space |
| --- | --- |
| O(n²) | O(k) |

An array with a time stamp replaces the set, so nothing has to be cleared between left ends.

## Step-by-Step Example

Take `nums = [5,1,3,4]`, `k = 7` and the left end 0.

| Element | Sum mod 7 | Doubled mod 7 | Seen so far | Valid? |
| --- | --- | --- | --- | --- |
| 5 | 5 | 3 | 3 | No |
| 1 | 6 | 2 | 3, 2 | No |
| 3 | 2 | 6 | 3, 2, 6 | Yes, flip 1 |
| 4 | 6 | 1 | 3, 2, 6, 1 | Yes, flip 3 |

## Brute Force: Flip Each Element

Take every subarray, compute its sum and test every possible flip.

<!-- code: 2-python-version -->

**Time:** O(n³). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,172 small inputs and checked against a separate brute-force solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [0], k = 9` | `1` | 0 is divisible by every k |
| `nums = [-4, 1], k = 3` | `2` | Negative numbers need a positive remainder |
| `nums = [7, 8, 9], k = 1` | `3` | With k = 1 everything is valid |
| `nums = [1, 1], k = 3` | `2` | The sum is 2, but flipping one element gives 0 |

## FAQs

<details>
<summary>How can I check the last row by hand?</summary>

Flip 3 in \[5,1,3,4\]. The sum is 5 + 1 - 3 + 4 = 7, which is divisible by 7.

</details>

<details>
<summary>Why does the Python set start with 0?</summary>

A sum with remainder 0 is valid without a flip. Putting 0 in the set merges both cases into one lookup.

</details>

<details>
<summary>Can 2 * nums[i] overflow?</summary>

No. It is at most 200,000 in absolute value, far below the 32-bit limit.

</details>

<details>
<summary>How is the harder version different?</summary>

LeetCode 4064 allows longer arrays, where checking all subarrays is too slow. It needs prefix sums combined with a smarter search.

</details>

## Related Problems

- [4076. Longest Resilient Subarray II](/Leetcode/4076-longest-resilient-subarray-ii.html): uses remainders after deleting an element.
- [4113. Game of Divisible Sums](/Leetcode/4113-game-of-divisible-sums.html): a game about sums divisible by 3.
- [3976. Maximum Subarray Sum After Multiplier](/Leetcode/3976-maximum-subarray-sum-after-multiplier.html): changes part of an array to improve a sum.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
