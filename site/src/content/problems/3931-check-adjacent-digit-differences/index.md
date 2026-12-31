---
number: 3931
name: "Check Adjacent Digit Differences"
title: "LeetCode 3931: Check Adjacent Digit Differences Solution"
description: "LeetCode 3931: compare every digit with the next one and stop at the first difference above 2. O(n) C++, Java and Python code with an example."
level: "easy"
topics: ["Strings"]
sourceTopics: ["String"]
contest: "Weekly Contest 502, Question 1"
leetcode: "https://leetcode.com/problems/check-adjacent-digit-differences/"
published: "2027-01-01"
updated: "2027-01-01"
image: "/img/problems/3931.png"
quick: {"ask": "You get a string of digits. Return whether every two neighbouring digits differ by at most 2.", "answer": "Walk through the string and compare each digit with the one before it. If a difference is greater than 2, return `false`. If the end is reached, return `true`.", "insight": "One bad pair is enough for the answer false."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Alternative: Largest Difference", "name": "Largest Difference", "note": "Alternative", "time": "O(n)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

The string `s` contains only digits and has at least two of them. Look at every pair of digits that stand next to each other. The difference is always taken without its sign, so 3 and 5 differ by 2, and 5 and 3 as well.

Return `true` if all these differences are at most 2, otherwise return `false`.

**Limits:** 2 ≤ length of s ≤ 100, digits only.

<div class="cards">

<div class="card">

### Example 1

**Input:** `s = "24642"`

**Output:** `true`

All differences are 2.

</div>

<div class="card">

### Example 2

**Input:** `s = "3458"`

**Output:** `false`

5 and 8 differ by 3.

</div>

<div class="card">

### Example 3

**Input:** `s = "09"`

**Output:** `false`

The digits do not form a circle, so 0 and 9 differ by 9.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/check-adjacent-digit-differences/)

</aside>

## Key Insight

The condition is about neighbours only. So you never need more than two digits at the same time: the current one and the one before it.

You also do not have to turn the characters into numbers. The characters '0' to '9' stand next to each other in every common character table, so `'7' - '4'` is 3.

<aside class="warning">

**Common mistake: forgetting the absolute value** For "91" the plain difference 1 - 9 is -8, which is less than 2. Without `abs` this pair would wrongly pass.

</aside>

## Solution

### Steps

1. Start at the second digit.
2. Calculate the absolute difference to the digit before.
3. If it is greater than 2, return `false`.
4. After the last digit, return `true`.

### Code

<!-- code: 1-solution -->

### Why It Works

A string with `n` digits has `n - 1` neighbouring pairs. The loop visits each of them once. It returns `false` exactly when it finds a pair that breaks the rule, and `true` only when there is none.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

In the best case the first pair already ends the search.

## Step-by-Step Example

Take `s = "5764236"`.

| Pair | Difference | Allowed |
| --- | --- | --- |
| 5 and 7 | 2 | yes |
| 7 and 6 | 1 | yes |
| 6 and 4 | 2 | yes |
| 4 and 2 | 2 | yes |
| 2 and 3 | 1 | yes |
| 3 and 6 | 3 | no |

The last pair breaks the rule, so the answer is `false`.

## Alternative: Largest Difference

Calculate all differences, take the largest one and compare it with 2. This always reads the whole string, but it also tells you how bad the worst pair is.

<!-- code: 2-python-version -->

**Time:** O(n). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 784 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `s = "00"` | `true` | Equal digits differ by 0 |
| `s = "13"` | `true` | Exactly 2 is still allowed |
| `s = "14"` | `false` | 3 is too much |

## FAQs

<details>
<summary>Are 9 and 0 neighbours, as on a dial?</summary>

No. In this problem the difference between 9 and 0 is 9.

</details>

<details>
<summary>Do I have to compare digits that are further apart?</summary>

No. In "02468" the first and the last digit differ by 8, but all neighbours differ by only 2, so the answer is `true`.

</details>

<details>
<summary>Does the solution work for longer strings?</summary>

Yes. It reads each digit once and needs no extra memory.

</details>

## Related Problems

- [4070. Minimum Rotations to Dial a Number I](/Leetcode/4070-minimum-rotations-to-dial-a-number-i.html): also compares neighbouring digits, but on a circle.
- [2110. Number of Smooth Descent Periods of a Stock](/Leetcode/2110-smooth-descent-periods.html): also checks the difference of neighbours.
- [4125. Find the Mirror Exception](/Leetcode/4125-find-the-mirror-exception.html): also reads the digits of numbers.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
