---
number: 3959
name: "Check Good Integer"
title: "LeetCode 3959: Check Good Integer Solution"
description: "LeetCode 3959: each digit d adds d × (d - 1), so a single 8 or 9 already makes the number good. C++, Java and Python code with a table."
level: "easy"
topics: ["Mathematics"]
sourceTopics: ["Math", "Simulation"]
contest: "Weekly Contest 506, Question 1"
leetcode: "https://leetcode.com/problems/check-good-integer/"
published: "2027-01-01"
updated: "2027-01-01"
image: "/img/problems/3959.png"
quick: {"ask": "Add the squares of the digits of `n` and subtract the sum of the digits. Return whether the result is at least 50.", "answer": "Take off the digits one at a time with `% 10`. A digit `d` adds `d × d - d` to the result. At the end compare the total with 50.", "insight": "Both sums run over the same digits, so they can be joined into one."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(log n)", "space": "O(1)"}, {"heading": "Alternative: Two Sums from the Text", "name": "Two Sums from the Text", "note": "Alternative", "time": "O(log n)", "space": "O(log n)"}]
player: "table"
---

## The Problem in Brief

You get a positive integer `n`. Let the first sum be the sum of its digits. Let the second sum be the sum of the squares of its digits.

The number is good if the second sum is at least 50 larger than the first. Return `true` or `false`.

**Limits:** 1 ≤ n ≤ 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `n = 77`

**Output:** `true`

The squares give 98 and the digits 14. The difference is 84.

</div>

<div class="card">

### Example 2

**Input:** `n = 5432`

**Output:** `false`

25 + 16 + 9 + 4 = 54, and 54 - 14 = 40.

</div>

<div class="card">

### Example 3

**Input:** `n = 80`

**Output:** `true`

64 - 8 = 56. The 0 adds nothing.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/check-good-integer/)

</aside>

## Key Insight

Instead of keeping two sums, look at what a single digit adds to the difference. For the digit 7 it is 49 - 7 = 42. In general it is d × d - d, which is d × (d - 1).

| Digit | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Adds | 0 | 0 | 2 | 6 | 12 | 20 | 30 | 42 | 56 | 72 |

No digit makes the difference smaller. And you can see that a single 8 or 9 is already enough.

<aside class="warning">

**Common mistake: squaring the digit sum** For 77 the digit sum is 14, but the statement wants 7² + 7² = 98 and not 14² = 196. Square each digit first, then add.

</aside>

## Solution

### Steps

1. Start with the total 0.
2. Take the last digit `d = n % 10` and add `d * (d - 1)`.
3. Remove this digit with `n = n / 10`. Repeat until `n` is 0.
4. Return whether the total is at least 50.

### Code

<!-- code: 1-solution -->

### Why It Works

The difference of the two sums is the sum of all differences d² - d, because addition can be done in any order. The loop visits every digit exactly once. So the total is exactly the number that has to be compared with 50.

### Complexity

| Time | Space |
| --- | --- |
| O(log n) | O(1) |

A number up to 10<sup>9</sup> has at most 10 digits.

## Step-by-Step Example

Take `n = 6352`.

| Digit | Square | Adds | Total |
| --- | --- | --- | --- |
| 2 | 4 | 2 | 2 |
| 5 | 25 | 20 | 22 |
| 3 | 9 | 6 | 28 |
| 6 | 36 | 30 | 58 |

58 is at least 50, so 6352 is good.

## Alternative: Two Sums from the Text

Turn the number into text, make a list of its digits and calculate both sums as in the statement. This is longer, but nobody has to think about the formula.

<!-- code: 2-python-version -->

**Time:** O(log n). **Space:** O(log n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 754 small inputs and checked against a separate simple solution.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `n = 1` | `false` | The smallest number, the difference is 0 |
| `n = 1000000000` | `false` | Ten digits, but only zeros and a one |
| `n = 666` | `true` | No digit is enough alone, but 3 × 30 = 90 |

## FAQs

<details>
<summary>Can the difference be negative?</summary>

No. For every digit, the square is at least as large as the digit itself.

</details>

<details>
<summary>Can I stop early?</summary>

Yes. The total never becomes smaller, so you may return `true` as soon as it reaches 50. With at most 10 digits this hardly matters.

</details>

<details>
<summary>Which is the smallest good number?</summary>

8, because 64 - 8 = 56. For 7 the difference is only 42.

</details>

## Related Problems

- [3622. Check Divisibility by Digit Sum and Product](/Leetcode/3622-check-divisibility-by-digit-sum-and-product.html): also combines two results of the digits.
- [3945. Digit Frequency Score](/Leetcode/3945-digit-frequency-score.html): also adds up something for each digit.
- [3982. Sum of Integers with Maximum Digit Range](/Leetcode/3982-sum-of-integers-with-maximum-digit-range.html): also judges numbers by their digits.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
