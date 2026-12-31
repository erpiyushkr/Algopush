---
number: 3918
name: "Sum of Primes Between Number and Its Reverse"
title: "LeetCode 3918: Sum of Primes Between Number and Its Reverse"
description: "LeetCode 3918: reverse the digits, order the two ends, then add up the primes between them. C++, Java and Python code with a worked example."
level: "medium"
topics: ["Mathematics"]
sourceTopics: ["Math", "Number Theory"]
contest: "Weekly Contest 500, Question 2"
leetcode: "https://leetcode.com/problems/sum-of-primes-between-number-and-its-reverse/"
published: "2027-01-01"
updated: "2027-01-01"
image: "/img/problems/3918.png"
quick: {"ask": "Let `r` be `n` with its digits reversed. Return the sum of all prime numbers from the smaller to the larger of the two, both ends included.", "answer": "Reverse `n` with `% 10` and `/ 10`. Then go through all numbers between the two ends, test each one by dividing up to its square root, and add the primes.", "insight": "No number is larger than 1000, so a simple prime test is fast enough."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(D · √D)", "space": "O(1)"}, {"heading": "Alternative: Sieve of Eratosthenes", "name": "Sieve of Eratosthenes", "note": "Alternative", "time": "O(D log log D)", "space": "O(D)"}]
player: "table"
---

## The Problem in Brief

You get an integer `n`. Write its digits in the opposite order and call the result `r`. Zeros at the front of `r` disappear, so 120 becomes 21.

The numbers `n` and `r` are the two ends of a range. Return the sum of all prime numbers in this range. The ends belong to the range. If it contains no prime, return 0.

**Limits:** 1 ≤ n ≤ 1000.

<div class="cards">

<div class="card">

### Example 1

**Input:** `n = 20`

**Output:** `77`

From 2 to 20: 2 + 3 + 5 + 7 + 11 + 13 + 17 + 19.

</div>

<div class="card">

### Example 2

**Input:** `n = 7`

**Output:** `7`

The range is only the number 7, which is prime.

</div>

<div class="card">

### Example 3

**Input:** `n = 44`

**Output:** `0`

The number reads the same backwards, and 44 is not prime.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/sum-of-primes-between-number-and-its-reverse/)

</aside>

## Key Insight

The task consists of three small ones that you may already know: reverse a number, test for primes, and add up. The only trap is the order of the two ends. For 13 the reversed number is larger, for 20 it is smaller.

A number is prime if no number from 2 up to its square root divides it. For numbers up to 1000 that means at most 30 divisions.

<aside class="warning">

**Common mistake: looping from n to r** If `r` is smaller than `n`, such a loop does not run at all and the result is 0. Take the minimum and the maximum of both numbers first.

</aside>

## Solution

### Steps

1. Build `r`: take the last digit of a copy of `n`, append it to `r`, and remove it from the copy.
2. Set `low` to the smaller and `high` to the larger of `n` and `r`.
3. Go through all numbers from `low` to `high`.
4. If a number is prime, add it to the sum.
5. Return the sum.

### Code

<!-- code: 1-solution -->

### Why It Works

If a number `x` is not prime, it is a product of two numbers greater than 1. They cannot both be larger than √x, so one of them is found by the test. The loop covers every number of the range once, so each prime is added exactly once.

### Complexity

| Time | Space |
| --- | --- |
| O(D · √D) | O(1) |

`D` is the largest number in the range, at most 1000.

## Step-by-Step Example

Take `n = 31`.

The reversed number is 13, so the range goes from 13 to 31.

| Prime | Sum so far |
| --- | --- |
| 13 | 13 |
| 17 | 30 |
| 19 | 49 |
| 23 | 72 |
| 29 | 101 |
| 31 | 132 |

All other numbers in the range have a divisor, for example 21 = 3 × 7 and 25 = 5 × 5.

## Alternative: Sieve of Eratosthenes

Mark all primes up to the larger end at once: start at 2 and cross out the multiples of every prime. Then add up the primes in the range. This is the better choice for large limits or many questions.

<!-- code: 2-python-version -->

**Time:** O(D log log D). **Space:** O(D).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,007 small inputs and checked against a separate simple solution.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `n = 1` | `0` | 1 is not a prime number |
| `n = 1000` | `76127` | The range goes from 1 to 1000 |
| `n = 2` | `2` | The smallest prime |

## FAQs

<details>
<summary>What happens to zeros at the end of n?</summary>

They come to the front when the number is reversed and disappear. 1000 becomes 1.

</details>

<details>
<summary>Is 1 a prime number?</summary>

No. A prime number has exactly two divisors. The number 1 has only one.

</details>

<details>
<summary>Can n be negative or 0?</summary>

No. The statement promises that `n` is at least 1.

</details>

## Related Problems

- [3765. Complete Prime Number](/Leetcode/3765-complete-prime-number.html): also tests numbers for being prime.
- [3783. Mirror Distance of an Integer](/Leetcode/3783-mirror-distance-integer.html): also reverses the digits of a number.
- [4079. Prime Subset Selection I](/Leetcode/4079-prime-subset-selection-i.html): also works with sums of primes.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
