---
number: 4002
name: "Count Valid Sequences"
title: "LeetCode 4002: Count Valid Sequences Solution"
description: "LeetCode 4002: count all sequences with stars and bars and subtract those with only odd numbers. C++, Java and Python code, O(n)."
level: "medium"
topics: ["Mathematics"]
sourceTopics: ["Math", "Combinatorics"]
contest: "Weekly Contest 512, Question 3"
leetcode: "https://leetcode.com/problems/count-valid-sequences/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4002.png"
quick: {"ask": "Count the sequences of `k` positive integers with the sum `n` whose product is even.", "answer": "The product is even unless every number is odd. There are `C(n - 1, k - 1)` sequences in total. Subtract the all-odd ones: `C((n - k) / 2 + k - 1, k - 1)` if `n - k` is even, otherwise none.", "insight": "\"At least one even number\" is hard to count directly, because there can be one, two or many."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(n)"}, {"heading": "Brute Force: Generate the Sequences", "name": "Brute Force: Generate the Sequences", "time": "O(C(n - 1, k - 1) × k)", "space": "O(k)"}]
player: "table"
---

## The Problem in Brief

Count the sequences of `k` positive integers with the sum `n` whose product is even. The order matters.

Return the number modulo 10<sup>9</sup> + 7.

**Limits:** 1 ≤ k ≤ n ≤ 5 × 10<sup>5</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `n = 4, k = 2`

**Output:** `1`

Only \[2,2\] has an even product. \[1,3\] and \[3,1\] are odd.

</div>

<div class="card">

### Example 2

**Input:** `n = 6, k = 1`

**Output:** `1`

The only sequence is \[6\].

</div>

<div class="card">

### Example 3

**Input:** `n = 3, k = 3`

**Output:** `0`

The only sequence is \[1,1,1\].

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/count-valid-sequences/)

</aside>

## Key Insight

"At least one even number" is hard to count directly, because there can be one, two or many. The opposite, "all numbers are odd", has a clear structure.

An odd positive number is `2y + 1` with `y ≥ 0`. If all `k` numbers are odd, the sum is `2 × (sum of all y) + k`. So the `y` values add up to `(n - k) / 2`, and `n - k` must be even.

<aside class="warning">

**Common mistake: counting unordered groups** `[1,2]` and `[2,1]` are different sequences here. The formulas for compositions already include the order, so do not divide by `k!`.

</aside>

## Solution

### Steps

1. Precompute factorials and inverse factorials up to `n`.
2. Compute `total = C(n - 1, k - 1)`.
3. If `n - k` is even, set `m = (n - k) / 2` and `odd = C(m + k - 1, k - 1)`. Otherwise `odd = 0`.
4. Return `(total - odd)` modulo 10<sup>9</sup> + 7, and make sure it is not negative.

### Code

<!-- code: 1-solution -->

### Why It Works

Writing `n` as a row of ones, a sequence of `k` positive parts is a choice of `k - 1` cuts among `n - 1` gaps. For parts that may be 0, stars and bars gives `C(m + k - 1, k - 1)`. Every sequence is either all odd or has an even product, so the subtraction is exact.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(n) |

The factorials need linear time. One modular power gives the inverse of the largest factorial.

## Step-by-Step Example

Take `n = 7` and `k = 3`.

| Quantity | Calculation | Value |
| --- | --- | --- |
| All sequences | C(6, 2) | 15 |
| n - k | 7 - 3 | 4, even |
| m | 4 / 2 | 2 |
| Only odd numbers | C(2 + 2, 2) | 6 |
| Answer | 15 - 6 | 9 |

## Brute Force: Generate the Sequences

Build all sequences recursively and test the product. This is only possible for small `n`.

<!-- code: 2-python-version -->

**Time:** O(C(n - 1, k - 1) × k). **Space:** O(k).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 136 small inputs and checked against a separate brute-force solution. They were also run on 4 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `n = 1, k = 1` | `0` | The only sequence is \[1\], and it is odd |
| `n = 2, k = 1` | `1` | \[2\] is even |
| `n = 5, k = 4` | `4` | n - k is odd, so an even number is unavoidable |
| `n = 8, k = 8` | `0` | Only ones are possible |

## FAQs

<details>
<summary>Why does Fermat’s little theorem appear in C++ and Java?</summary>

Dividing modulo a prime means multiplying with the inverse. The inverse of x is x^(MOD - 2), because MOD is prime.

</details>

<details>
<summary>What does pow(x, -1, MOD) do?</summary>

Since Python 3.8 it returns the modular inverse directly.

</details>

<details>
<summary>What are the six odd sequences in the walkthrough?</summary>

\[1,1,5\] in three orders and \[1,3,3\] in three orders.

</details>

<details>
<summary>Why add MOD before the subtraction?</summary>

The difference of two reduced numbers can be negative. Adding MOD keeps it in the right range in C++ and Java.

</details>

## Related Problems

- [4126. Count Valid K-Distance Strings](/Leetcode/4126-count-valid-k-distance-strings.html): counts strings with a product formula.
- [3932. Count K-th Roots in a Range](/Leetcode/3932-count-k-th-roots-in-a-range.html): counts powers in a range.
- [4098. Minimize the Maximum Value of GCD-Connected Array](/Leetcode/4098-minimize-the-maximum-value-of-gcd-connected-array.html): finds a formula instead of a search.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
