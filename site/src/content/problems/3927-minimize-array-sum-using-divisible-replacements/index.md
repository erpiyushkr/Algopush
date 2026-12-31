---
number: 3927
name: "Minimize Array Sum Using Divisible Replacements"
title: "LeetCode 3927: Minimize Array Sum Using Divisible Replacements"
description: "LeetCode 3927: replace every number by its smallest divisor in the array, found with a sieve. O(M log M) solution in C++, Java and Python."
level: "medium"
topics: ["Arrays", "Mathematics", "Greedy"]
sourceTopics: ["Array", "Hash Table", "Math", "Greedy", "Number Theory"]
contest: "Weekly Contest 501, Question 3"
leetcode: "https://leetcode.com/problems/minimize-array-sum-using-divisible-replacements/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/3927.png"
quick: {"ask": "You can replace a number by another number of the array that divides it, as often as you like. Return the smallest possible sum of the array.", "answer": "Every number should end as the smallest number of the array that divides it. Go through the numbers from small to large and mark all their multiples. The first mark a number gets is its smallest divisor.", "insight": "The numbers do not disturb each other, because the best divisor never has to be replaced."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n + M log M)", "space": "O(M)"}, {"heading": "Brute Force: Compare All Pairs", "name": "Compare All Pairs", "note": "Brute force", "time": "O(n²)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

You get an array `nums`. In one operation you choose two indexes `a` and `b` where `nums[b]` divides `nums[a]` without a remainder. Then `nums[a]` becomes `nums[b]`. You can repeat this any number of times.

Return the smallest sum the array can have.

**Limits:** 1 ≤ length of nums ≤ 10<sup>5</sup>, 1 ≤ nums\[i] ≤ 10<sup>5</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [12, 4, 6]`

**Output:** `14`

12 becomes 4. The 6 is not divisible by 4 and stays.

</div>

<div class="card">

### Example 2

**Input:** `nums = [9, 1, 7]`

**Output:** `3`

1 divides everything.

</div>

<div class="card">

### Example 3

**Input:** `nums = [10, 15]`

**Output:** `25`

Neither number divides the other one.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimize-array-sum-using-divisible-replacements/)

</aside>

## Key Insight

Look at one number, for example 12, in the array 12, 4, 6. It can become 4 or 6. The 4 is smaller, so take it. Can several steps lead to something even smaller? If 12 becomes 6 and 6 becomes `d`, then `d` also divides 12. So one direct step is always enough.

Checking all pairs would take 10 billion steps. A sieve is much faster: each number marks its own multiples.

<aside class="warning">

**Common mistake: looking only at the smallest number of the array** The smallest number does not have to divide the others. In 4, 6, 9 the 4 divides neither 6 nor 9.

</aside>

## Solution

### Steps

1. Count how often each value appears.
2. Go through all values `d` from small to large that appear in the array.
3. If `d` already has a mark, skip it, since its multiples are marked as well.
4. Otherwise mark all unmarked multiples of `d` with `d`.
5. Add the mark of each number to the sum.

### Code

<!-- code: 1-solution -->

### Why It Works

After any number of operations, the value at an index is a number of the original array that divides the original value. So the smallest such divisor is a lower limit. It can be reached for all numbers at once: the smallest divisors themselves have no smaller divisor in the array, so they stay available the whole time.

A number `d` with a mark `e` can be skipped, because every multiple of `d` is also a multiple of the smaller `e`.

### Complexity

| Time | Space |
| --- | --- |
| O(n + M log M) | O(M) |

`M` is the largest value. The steps `M/1 + M/2 + M/3 + ...` add up to about `M log M`, which is roughly 1.2 million here.

## Step-by-Step Example

Take `nums = [6, 4, 9, 12, 3]`.

| Number | Divisors in the array | Smallest |
| --- | --- | --- |
| 6 | 3, 6 | 3 |
| 4 | 4 | 4 |
| 9 | 3, 9 | 3 |
| 12 | 3, 4, 6, 12 | 3 |
| 3 | 3 | 3 |

3 + 4 + 3 + 3 + 3 = 16.

## Brute Force: Compare All Pairs

For each number, look for the smallest array element that divides it. This is short and correct, but too slow for 100,000 numbers.

<!-- code: 2-python-version -->

**Time:** O(n²). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 492 small inputs and checked against a separate simple solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [5]` | `5` | Nothing to replace |
| `nums = [8, 8, 8]` | `24` | Equal numbers divide each other, but nothing changes |
| `nums = [2, 3, 6]` | `7` | 6 becomes 2, not 3 |

## FAQs

<details>
<summary>Does the order of the operations matter?</summary>

Not if every number is replaced directly by its smallest divisor. These divisors never change, so any order works.

</details>

<details>
<summary>Why does the answer need 64 bits?</summary>

100,000 numbers of up to 100,000 can add up to 10<sup>10</sup>, which is more than a 32-bit number can hold.

</details>

<details>
<summary>Is it possible to test the divisors of each number instead?</summary>

Yes. Trying all divisors up to the square root takes about 316 steps per number. That is also fast enough.

</details>

## Related Problems

- [3946. Maximum Number of Items From Sale I](/Leetcode/3946-maximum-number-of-items-from-sale-i.html): also depends on which factors divide others.
- [4032. Longest Subarray With at Most K Distinct Prime Factors](/Leetcode/4032-longest-subarray-with-at-most-k-distinct-prime-factors.html): also works with the factors of numbers.
- [4010. Maximize Pair Strength Using GCD](/Leetcode/4010-maximize-pair-strength-using-gcd.html): also compares numbers by their common divisors.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
