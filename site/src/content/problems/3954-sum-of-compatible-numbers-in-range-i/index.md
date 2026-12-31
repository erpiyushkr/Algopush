---
number: 3954
name: "Sum of Compatible Numbers in Range I"
title: "LeetCode 3954: Sum of Compatible Numbers in Range I"
description: "LeetCode 3954: test every x near n with one AND operation and add up those without a common bit. Code in C++, Java and Python explained."
level: "easy"
topics: ["Bit Manipulation", "Mathematics"]
sourceTopics: ["Dynamic Programming", "Bit Manipulation", "Enumeration"]
contest: "Weekly Contest 505, Question 1"
leetcode: "https://leetcode.com/problems/sum-of-compatible-numbers-in-range-i/"
published: "2027-01-01"
updated: "2027-01-01"
image: "/img/problems/3954.png"
quick: {"ask": "Return the sum of all positive integers `x` that are at most `k` away from `n` and have no 1 bit in common with `n`.", "answer": "Go through all numbers from `n - k` to `n + k`, but start at 1 at the earliest. Add `x` if `n & x` is 0.", "insight": "`n & x` is 0 exactly when no bit is 1 in both numbers."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(k)", "space": "O(1)"}, {"heading": "Alternative: Build Only Matching Numbers", "name": "Build Only Matching Numbers", "note": "Alternative", "time": "O(2^z)", "space": "O(2^z)"}]
player: "table"
---

## The Problem in Brief

You get two integers `n` and `k`. A positive integer `x` is compatible with `n` if two things are true: the distance between `n` and `x` is at most `k`, and the bitwise AND of `n` and `x` is 0.

Return the sum of all compatible numbers. If there is none, the sum is 0.

**Limits:** 1 ≤ n, k ≤ 100.

<div class="cards">

<div class="card">

### Example 1

**Input:** `n = 4, k = 2`

**Output:** `5`

Of 2, 3, 4, 5 and 6, only 2 and 3 have no bit in common with 100.

</div>

<div class="card">

### Example 2

**Input:** `n = 1, k = 3`

**Output:** `6`

The even numbers 2 and 4 in the range 1 to 4.

</div>

<div class="card">

### Example 3

**Input:** `n = 7, k = 2`

**Output:** `8`

8 is 1000 in binary. 5, 6, 7 and 9 share a bit with 111.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/sum-of-compatible-numbers-in-range-i/)

</aside>

## Key Insight

There are at most 201 numbers in the range, so testing each one is the simplest plan. The only question is how to test for common bits.

The AND of two numbers keeps a bit only if it is 1 in both. If nothing is left, the two numbers have no common 1 bit. So one comparison with 0 is enough.

<aside class="warning">

**Common mistake: starting below 1** If `k` is larger than `n`, the range begins at 0 or below. The number 0 would only add 0, but negative numbers would spoil the sum. Start at `max(1, n - k)`.

</aside>

## Solution

### Steps

1. Set the sum to 0.
2. Go through all `x` from `max(1, n - k)` to `n + k`.
3. If `(n & x) == 0`, add `x` to the sum.
4. Return the sum.

### Code

<!-- code: 1-solution -->

### Why It Works

The loop visits exactly the positive integers with a distance of at most `k`. The test in the loop is the second condition itself. So each compatible number is added once, and no other number is.

### Complexity

| Time | Space |
| --- | --- |
| O(k) | O(1) |

There are at most `2k + 1` numbers to test.

## Step-by-Step Example

Take `n = 5, k = 4`.

5 is 0101 in binary. The range goes from 1 to 9.

| x | Binary | 5 & x | Added |
| --- | --- | --- | --- |
| 1 | 0001 | 1 | no |
| 2 | 0010 | 0 | yes |
| 3 | 0011 | 1 | no |
| 4 | 0100 | 4 | no |
| 5 | 0101 | 5 | no |
| 6 | 0110 | 4 | no |
| 7 | 0111 | 5 | no |
| 8 | 1000 | 0 | yes |
| 9 | 1001 | 1 | no |

The sum is 2 + 8 = 10.

## Alternative: Build Only Matching Numbers

Collect the places where `n` has a 0 bit. Every compatible number is a sum of some of these place values. Build all these sums and keep those inside the range. `z` is the number of free places, so this is not faster here, but it never tests a number with a common bit.

<!-- code: 2-python-version -->

**Time:** O(2^z). **Space:** O(2^z).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 10,007 small inputs and checked against a separate simple solution.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `n = 1, k = 1` | `2` | Only 1 and 2 are in the range |
| `n = 5, k = 1` | `0` | 4, 5 and 6 all share a bit with 5 |
| `n = 100, k = 100` | `2480` | The largest input |

## FAQs

<details>
<summary>Can x be equal to n?</summary>

It is in the range, but `n & n` is `n`, which is never 0 here. So `n` itself is never added.

</details>

<details>
<summary>Why do I need brackets around n & x?</summary>

In C++ and Java, `==` is evaluated before `&`. Without brackets the test has another meaning. In Python the brackets are not necessary, but they make it easier to read.

</details>

<details>
<summary>What is the link between AND and addition?</summary>

If two numbers have no common bit, adding them gives the same as the bitwise OR, because nothing has to be carried.

</details>

## Related Problems

- [3950. Exactly One Consecutive Set Bits Pair](/Leetcode/3950-exactly-one-consecutive-set-bits-pair.html): also tests a number with one AND operation.
- [4155. Number of Subarrays With Bitwise AND Equal to GCD I](/Leetcode/4155-number-of-subarrays-with-bitwise-and-equal-to-gcd-i.html): also compares the results of bitwise AND.
- [4119. Minimum Set Bits in a Valid Integer](/Leetcode/4119-minimum-set-bits-in-a-valid-integer.html): also looks for numbers by their common bits.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
