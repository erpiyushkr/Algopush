---
number: 4098
name: "Minimize the Maximum Value of GCD-Connected Array"
title: "LeetCode 4098: Minimize the Maximum Value of GCD-Connected Array"
description: "LeetCode 4098 solved in O(√value): use the smallest prime factor to place every number around the fixed one. Tested C++, Java and Python code."
level: "medium"
topics: ["Mathematics", "Greedy"]
sourceTopics: ["Math", "Number Theory", "Greedy"]
contest: "Weekly Contest 526, Question 2"
leetcode: "https://leetcode.com/problems/minimize-the-maximum-value-of-gcd-connected-array/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4098.png"
quick: {"ask": "You need a strictly increasing list of `n` positive integers. The number at position `index` is already fixed to `value`, and every two neighbours must have a common divisor greater than 1.", "answer": "Let `p` be the smallest prime factor of `value`. The nearest numbers that share a factor with it are `value - p` and `value + p`, and after that first step every further step costs exactly 2.", "insight": "Two consecutive integers never share a factor, so neighbours in the list always differ by at least 2."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(√value)", "space": "O(1)"}, {"heading": "Brute Force: Try Every Reachable Number", "name": "Brute Force: Try Every Reachable Number", "time": "O(n × limit²)", "space": "O(limit)"}]
player: "table"
---

## The Problem in Brief

You need a strictly increasing list of `n` positive integers. The number at position `index` is already fixed to `value`, and every two neighbours must have a common divisor greater than 1.

Find the smallest possible last element. If no such list can be built, return -1.

**Limits:** 2 ≤ n ≤ 10<sup>9</sup>, 1 ≤ value ≤ 10<sup>9</sup>, 0 ≤ index \< n.

<div class="cards">

<div class="card">

### Example 1

**Input:** `n = 4, index = 1, value = 9`

**Output:** `14`

One best list is \[6, 9, 12, 14\]. From 9 the next number sharing a factor is 12, and from 12 it is 14.

</div>

<div class="card">

### Example 2

**Input:** `n = 3, index = 1, value = 7`

**Output:** `-1`

7 is prime, so no smaller positive number shares a factor with it. Position 0 cannot be filled.

</div>

<div class="card">

### Example 3

**Input:** `n = 3, index = 0, value = 6`

**Output:** `10`

The list \[6, 8, 10\] moves up by 2 each time.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimize-the-maximum-value-of-gcd-connected-array/)

</aside>

## Key Insight

Two consecutive integers never share a factor, so neighbours in the list always differ by at least 2. Between even numbers, a gap of exactly 2 always works.

The only awkward step is the one touching `value`. If `p` is its smallest prime factor, any number sharing a factor with `value` is at least `p` away from it. So the closest usable neighbours are `value - p` and `value + p`.

When `value` is odd, `p` is odd too, which makes both neighbours even. When `value` is even, `p` is 2 and the neighbours are also even. Either way we land on even numbers after one step.

<aside class="warning">

**Common mistake: adding 2 every time** Computing `value + 2 * steps` is right for even values only. For `value = 9`, 11 shares no factor with 9. The first jump has to be 3, not 2.

</aside>

## Solution

### Steps

1. If `value` is 1, return -1. The number 1 shares no factor with anything.
2. Find `p`, the smallest prime factor of `value`, by trial division up to √value.
3. Check the left side. It can hold at most `(value - p) / 2` numbers. If `index` is larger, return -1.
4. If nothing is to the right, the answer is `value` itself.
5. Otherwise the answer is `value + p + 2 * (right - 1)`, where `right = n - 1 - index`.

### Code

<!-- code: 1-solution -->

### Why It Works

On the left, the largest neighbour is `value - p`, an even number. Counting down by 2 gives `value - p, ..., 4, 2`, which is `(value - p) / 2` numbers. No list can fit more because gaps are never below 2 and 1 is unusable.

On the right, the first jump is at least `p` and each later jump is at least 2. The formula uses exactly those minimum jumps, so nothing smaller is possible.

### Complexity

| Time | Space |
| --- | --- |
| O(√value) | O(1) |

Trial division needs about 31,623 checks for the largest value. The size of `n` does not matter.

## Step-by-Step Example

Take `n = 5`, `index = 2`, `value = 15`. The smallest prime factor is 3.

| Position | Number | Reason |
| --- | --- | --- |
| 1 | 12 | 15 - 3, the closest smaller number sharing a factor |
| 0 | 10 | One even step down |
| 2 | 15 | Fixed |
| 3 | 18 | 15 + 3, the closest larger number sharing a factor |
| 4 | 20 | One even step up, so the answer is 20 |

## Brute Force: Try Every Reachable Number

For each position, keep the set of numbers that could appear there. It is far too slow for the real limits, but it makes no assumptions about primes, which makes it a good check.

<!-- code: 2-python-version -->

**Time:** O(n × limit²). **Space:** O(limit).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 500 small inputs and checked against a separate brute-force solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `n = 2, index = 0, value = 1` | `-1` | 1 has no common factor with any number |
| `n = 2, index = 1, value = 2` | `-1` | 2 is prime and nothing below it works |
| `n = 5, index = 4, value = 10` | `10` | The left side needs 8, 6, 4, 2 and just fits |
| `n = 6, index = 5, value = 10` | `-1` | One more number on the left no longer fits |
| `n = 1000000000, index = 0, value = 999999937` | `3999999870` | A large prime: the result needs 64-bit integers |

## FAQs

<details>
<summary>Why does the first step land on an even number?</summary>

If the value is odd, its smallest prime factor is odd as well, and odd plus or minus odd is even. If the value is even, the factor is 2 and the result stays even.

</details>

<details>
<summary>Can a larger first jump ever help?</summary>

No. Every later jump is at least 2 wherever you start, so a larger first jump only pushes the last number higher.

</details>

<details>
<summary>Do I need a prime sieve?</summary>

No. Only one number has to be factorised, and trial division stops at its square root.

</details>

<details>
<summary>Why must the result be a 64-bit integer?</summary>

With n close to 10<sup>9</sup>, the answer can be about 4 × 10<sup>9</sup>, which is more than a 32-bit signed integer can hold.

</details>

## Related Problems

- [3765. Complete Prime Number](/Leetcode/3765-complete-prime-number.html): more practice with fast prime checks.
- [4141. Longest Subsequence With Prime Differences II](/Leetcode/4141-longest-subsequence-with-prime-differences-ii.html): uses prime gaps between values in a subsequence.
- [3618. Split Array by Prime Indices](/Leetcode/3618-split-array-by-prime-indices.html): splits an array using prime positions.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
