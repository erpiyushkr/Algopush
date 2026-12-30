---
number: 4039
name: "Sum of Decoded Numbers"
title: "LeetCode 4039: Sum of Decoded Numbers Solution"
description: "LeetCode 4039: split each encoded number into base and exponent, then use fast modular power. Tested C++, Java and Python code with examples."
level: "medium"
topics: ["Arrays", "Mathematics", "Simulation"]
sourceTopics: ["Array", "Math", "Simulation"]
contest: "Weekly Contest 517, Question 2"
leetcode: "https://leetcode.com/problems/sum-of-decoded-numbers/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4039.png"
quick: {"ask": "Each number hides two integers. Add up `x` to the power of `y` for all numbers and return the sum modulo 10<sup>9</sup> + 7.", "answer": "The last digit says how many digits belong to `x`. Remove it, split the remaining digits into `x` and `y`, and compute `x^y` modulo 10<sup>9</sup> + 7 with fast exponentiation.", "insight": "The task has two independent parts: cutting a number at the right place, and computing a large power."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n log Y)", "space": "O(1)"}, {"heading": "Alternative: Split With Arithmetic", "name": "Split With Arithmetic", "note": "Alternative", "time": "O(n × Y)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

Each number hides two integers. Its last digit is a width `w`. Among the digits before it, the first `w` digits form `x` and the rest form `y`.

Add up `x` to the power of `y` for all numbers and return the sum modulo 10<sup>9</sup> + 7.

**Limits:** 1 ≤ n ≤ 10<sup>5</sup>, 100 \< nums\[i\] \< 10<sup>15</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [321]`

**Output:** `9`

The width is 1, so x = 3 and y = 2.

</div>

<div class="card">

### Example 2

**Input:** `nums = [1232]`

**Output:** `1728`

The width is 2, so x = 12 and y = 3.

</div>

<div class="card">

### Example 3

**Input:** `nums = [5111]`

**Output:** `48828125`

x = 5 and y = 11.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/sum-of-decoded-numbers/)

</aside>

## Key Insight

The task has two independent parts: cutting a number at the right place, and computing a large power.

Cutting is easy with text. With arithmetic, divide by `10^(length of y)`: the quotient is `x` and the remainder is `y`. For the power, repeated squaring needs about 30 steps even when `y` is close to 10<sup>9</sup>.

<aside class="warning">

**Common mistake: reading the width from the front** The width is the last digit, not the first. In `1232` the last digit 2 is the width, and the digits to split are `123`.

</aside>

## Solution

### Steps

1. Take `w = value % 10` and `d = value / 10`.
2. Count the digits of `d` and set `p = 10^(digits - w)`.
3. Split: `x = d / p` and `y = d % p`.
4. Compute `x^y` modulo 10<sup>9</sup> + 7 by repeated squaring.
5. Add the result to the sum and reduce it again.

### Code

<!-- code: 1-solution -->

### Why It Works

Dividing by `10^(digits - w)` removes exactly the digits after the first `w`, which are the digits of `y`. Repeated squaring writes `y` in binary and multiplies the matching powers of `x`, so it gives the same value as `y` multiplications.

### Complexity

| Time | Space |
| --- | --- |
| O(n log Y) | O(1) |

`Y` is the largest exponent, below 10<sup>9</sup>. That is about 30 squarings per number.

## Step-by-Step Example

Take `nums = [3522,451]`.

| Number | Width | x | y | Power |
| --- | --- | --- | --- | --- |
| 3522 | 2 | 35 | 2 | 1225 |
| 451 | 1 | 4 | 5 | 1024 |
| Sum |  |  |  | 2249 |

## Alternative: Split With Arithmetic

This version uses no strings and multiplies `y` times. It shows the arithmetic split, but the simple loop only suits small exponents.

<!-- code: 2-python-version -->

**Time:** O(n × Y). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,172 small inputs and checked against a separate brute-force solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [111]` | `1` | The smallest valid number: 1 to the power of 1 |
| `nums = [2301, 2301]` | `147483634` | 2^30 is larger than the modulus |
| `nums = [9991]` | `792924246` | x = 9 and y = 99 |
| `nums = [1032]` | `1000` | x = 10 and y = 3 |

## FAQs

<details>
<summary>Can y start with a zero?</summary>

No. The statement guarantees that x and y have no leading zeros, so every split is unambiguous.

</details>

<details>
<summary>Why is x² safe in 64 bits?</summary>

x is always below 10<sup>9</sup> + 7 after the reduction, so its square is below about 10<sup>18</sup>. That fits into a signed 64-bit integer.

</details>

<details>
<summary>What does pow(x, y, MOD) do in Python?</summary>

It is the built-in modular power. It uses fast exponentiation and never creates the huge full number.

</details>

<details>
<summary>Does the input fit into 32 bits?</summary>

No. Values go up to 10<sup>15</sup>, which is why LeetCode passes a long array in C++ and Java.

</details>

## Related Problems

- [4126. Count Valid K-Distance Strings](/Leetcode/4126-count-valid-k-distance-strings.html): also needs fast modular powers.
- [4131. Decrypt the Message](/Leetcode/4131-decrypt-the-message.html): decodes a message piece by piece.
- [4022. K-th Digit in Infinite String](/Leetcode/4022-k-th-digit-in-infinite-string.html): finds a digit inside a long number string.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
