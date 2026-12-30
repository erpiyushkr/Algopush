---
number: 3932
name: "Count K-th Roots in a Range"
title: "LeetCode 3932: Count K-th Roots in a Range Solution"
description: "LeetCode 3932: count perfect k-th powers between l and r by listing bases, with exact integer arithmetic. C++, Java and Python code."
level: "medium"
topics: ["Mathematics", "Binary Search", "Simulation"]
sourceTopics: ["Math", "Binary Search", "Enumeration"]
contest: "Weekly Contest 502, Question 2"
leetcode: "https://leetcode.com/problems/count-k-th-roots-in-a-range/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/3932.png"
quick: {"ask": "A number is a perfect `k`-th power if it equals `x^k` for some integer `x`. Return how many numbers from `l` to `r` are perfect `k`-th powers.", "answer": "For `k = 1` every number counts, so return `r - l + 1`. For `k ≥ 2` there are at most 31,623 bases, because their square must not exceed 10<sup>9</sup>. Try them in order and count the powers from `l` to `r`.", "insight": "The powers `0^k, 1^k, 2^k, ...` are strictly increasing."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(√r × k)", "space": "O(1)"}, {"heading": "Brute Force: Test Every Number", "name": "Brute Force: Test Every Number", "time": "O((r - l) × r)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

A number is a perfect `k`-th power if it equals `x^k` for some integer `x`.

Return how many numbers from `l` to `r` are perfect `k`-th powers.

**Limits:** 0 ≤ l ≤ r ≤ 10<sup>9</sup>, 1 ≤ k ≤ 30.

<div class="cards">

<div class="card">

### Example 1

**Input:** `l = 1, r = 20, k = 2`

**Output:** `4`

The squares are 1, 4, 9 and 16.

</div>

<div class="card">

### Example 2

**Input:** `l = 0, r = 1, k = 5`

**Output:** `2`

0 and 1 are fifth powers.

</div>

<div class="card">

### Example 3

**Input:** `l = 5, r = 7, k = 1`

**Output:** `3`

With k = 1 every number counts.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/count-k-th-roots-in-a-range/)

</aside>

## Key Insight

The powers `0^k, 1^k, 2^k, ...` are strictly increasing. So different bases give different numbers, and counting the numbers is the same as counting the bases.

For `k ≥ 2` the power grows at least like a square. Only bases up to about 31,623 can be used, which is easy to test one by one.

<aside class="warning">

**Common mistake: calculating roots with floating-point numbers** `pow(64, 1.0 / 3)` can return 3.9999999999999996. Rounding down gives 3 instead of 4. Integer multiplication is exact and avoids this problem.

</aside>

## Solution

### Steps

1. If `k = 1`, return `r - l + 1`.
2. Start with the base `x = 0`.
3. Multiply `k` times by `x`, using integers.
4. As soon as the product is larger than `r`, return the count.
5. If it is at least `l`, count it. Continue with `x + 1`.

### Code

<!-- code: 1-solution -->

### Why It Works

Negative bases give nothing new: for even `k` they repeat the positive powers, and for odd `k` the results are negative or 0. So the loop sees every perfect power up to `r` exactly once.

### Complexity

| Time | Space |
| --- | --- |
| O(√r × k) | O(1) |

The worst case is k = 2 with about 31,623 bases. For larger `k` the loop is much shorter.

## Step-by-Step Example

Take `l = 10`, `r = 100` and `k = 3`.

| Base | Cube | In the range? |
| --- | --- | --- |
| 0 | 0 | No, below 10 |
| 1 | 1 | No, below 10 |
| 2 | 8 | No, below 10 |
| 3 | 27 | Yes |
| 4 | 64 | Yes |
| 5 | 125 | No, above 100: stop |

## Brute Force: Test Every Number

For each number in the range, look for a base. This is only useful for small ranges.

<!-- code: 2-python-version -->

**Time:** O((r - l) × r). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,170 small inputs and checked against a separate brute-force solution. They were also run on 6 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `l = 2, r = 3, k = 2` | `0` | No square between 1 and 4 |
| `l = 0, r = 0, k = 30` | `1` | 0 is a power of 0 |
| `l = 1, r = 1, k = 30` | `1` | 1 is a power of 1 |
| `l = 0, r = 1000000000, k = 1` | `1000000001` | k = 1 must not loop over all numbers |

## FAQs

<details>
<summary>Why does the Python version use binary search?</summary>

It counts all powers up to a limit and subtracts two counts. This works for k = 1 as well and needs only about 30 steps per count. Both methods are exact.

</details>

<details>
<summary>Can the multiplication overflow in C++?</summary>

No. The loop stops as soon as the power exceeds r. Before the last multiplication the value is at most 10<sup>9</sup> and the base at most about 31,623, so the product fits into 64 bits.

</details>

<details>
<summary>Is 0 a perfect power?</summary>

Yes, 0 = 0^k for every k ≥ 1. It counts if l is 0.

</details>

<details>
<summary>How many bases are tried for k = 30?</summary>

Only 0, 1 and 2: 2^30 is already larger than 10<sup>9</sup>.

</details>

## Related Problems

- [4002. Count Valid Sequences](/Leetcode/4002-count-valid-sequences.html): counts with a formula instead of a list.
- [1295. Find Numbers with Even Number of Digits](/Leetcode/1295-find-numbers-with-even-number-of-digits.html): counts numbers with a property.
- [4022. K-th Digit in Infinite String](/Leetcode/4022-k-th-digit-in-infinite-string.html): finds a position with arithmetic.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
