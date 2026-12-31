---
number: 4010
name: "Maximize Pair Strength Using GCD"
title: "LeetCode 4010: Maximize Pair Strength Using GCD Solution"
description: "LeetCode 4010: divide both numbers by their greatest common divisor, then multiply. All-pairs solution in C++, Java and Python that avoids overflow."
level: "easy"
topics: ["Arrays", "Mathematics"]
sourceTopics: ["Array", "Math", "Enumeration", "Number Theory"]
contest: "Weekly Contest 513, Question 1"
leetcode: "https://leetcode.com/problems/maximize-pair-strength-using-gcd/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4010.png"
quick: {"ask": "The strength of a pair is the product of the two numbers divided by the square of their greatest common divisor. Return the largest strength of any pair in `nums`.", "answer": "Test all pairs. For each pair, divide both numbers by their greatest common divisor `g` and multiply the results. The largest product is the answer.", "insight": "Dividing by `g²` means dividing each of the two numbers by `g` once."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n² log M)", "space": "O(1)"}, {"heading": "Alternative: Sort First and Stop Early", "name": "Sort First and Stop Early", "note": "Alternative", "time": "O(n² log M)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

Choose two different indexes `i` and `j`. With `g` as the greatest common divisor of `nums[i]` and `nums[j]`, the strength of the pair is `nums[i] × nums[j] / g²`. Return the largest strength.

The greatest common divisor, short gcd, is the largest number that divides both without a remainder.

**Limits:** 2 ≤ length of nums ≤ 2000, 1 ≤ nums\[i] ≤ 10<sup>5</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [6, 10]`

**Output:** `15`

The gcd is 2. 6 / 2 = 3 and 10 / 2 = 5, and 3 × 5 = 15.

</div>

<div class="card">

### Example 2

**Input:** `nums = [12, 8, 9]`

**Output:** `72`

8 and 9 have no common divisor above 1, so the strength is their product.

</div>

<div class="card">

### Example 3

**Input:** `nums = [20, 20]`

**Output:** `1`

Equal numbers always have the strength 1.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/maximize-pair-strength-using-gcd/)

</aside>

## Key Insight

The strength shows how different two numbers are when common factors are removed. A large pair such as 100 and 50 is weak, because 50 divides both, and only 2 × 1 is left. The pair 9 and 8 has nothing in common, so nothing is lost.

This means you cannot simply take the two largest numbers. With 2000 numbers there are about 2 million pairs, and each gcd takes only a few steps. Testing them all is fine.

<aside class="warning">

**Common mistake: multiplying 32-bit numbers** 100,000 × 99,999 is almost 10 billion. That does not fit into 32 bits. In C++ and Java, make one factor a 64-bit number first.

</aside>

## Solution

### Steps

1. Start with the best strength 0.
2. Go through all pairs with `i < j`.
3. Calculate the gcd of the two numbers.
4. Multiply `nums[i] / g` by `nums[j] / g`.
5. Keep the largest value.

### Code

<!-- code: 1-solution -->

### Why It Works

`(a × b) / g²` is the same as `(a / g) × (b / g)`, and both divisions leave no remainder because `g` divides both numbers. Every pair is tested, so the largest strength cannot be missed.

### Complexity

| Time | Space |
| --- | --- |
| O(n² log M) | O(1) |

`M` is the largest number. Euclid's method finds a gcd in O(log M) steps.

## Step-by-Step Example

Take `nums = [12, 18, 7, 24]`.

| Pair | gcd | Strength |
| --- | --- | --- |
| 12 and 18 | 6 | 2 × 3 = 6 |
| 12 and 7 | 1 | 12 × 7 = 84 |
| 12 and 24 | 12 | 1 × 2 = 2 |
| 18 and 7 | 1 | 18 × 7 = 126 |
| 18 and 24 | 6 | 3 × 4 = 12 |
| 7 and 24 | 1 | 7 × 24 = 168 |

The largest strength is 168. The two largest numbers, 18 and 24, reach only 12.

## Alternative: Sort First and Stop Early

A strength is never larger than the plain product. Sort the numbers from large to small. As soon as a product is not larger than the best strength, all later partners of this number can be skipped. The worst case stays the same, but most inputs finish much sooner.

<!-- code: 2-python-version -->

**Time:** O(n² log M). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 887 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [1, 1]` | `1` | The smallest numbers |
| `nums = [100000, 99999]` | `9999900000` | The result needs 64 bits |
| `nums = [2, 4, 8, 16]` | `8` | Powers of two: 2 and 16 have the strength 1 × 8 |

## FAQs

<details>
<summary>Is the strength always a whole number?</summary>

Yes. The gcd divides both numbers, so both divisions work out exactly.

</details>

<details>
<summary>Can two equal numbers be the best pair?</summary>

Only if nothing else is there. Equal numbers have the strength 1, and that is the smallest possible value.

</details>

<details>
<summary>How does Euclid's method work?</summary>

Replace the pair (a, b) by (b, a mod b) until b is 0. Then a is the gcd. For 24 and 18: (18, 6), then (6, 0), so the gcd is 6.

</details>

## Related Problems

- [4098. Minimize the Maximum Value of GCD-Connected Array](/Leetcode/4098-minimize-the-maximum-value-of-gcd-connected-array.html): also uses the greatest common divisor.
- [4155. Number of Subarrays With Bitwise AND Equal to GCD I](/Leetcode/4155-number-of-subarrays-with-bitwise-and-equal-to-gcd-i.html): compares the gcd of a subarray with its bitwise AND.
- [4074. Maximum Product Pair With Target Sum](/Leetcode/4074-maximum-product-pair-with-target-sum.html): also searches for the best pair of numbers.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
