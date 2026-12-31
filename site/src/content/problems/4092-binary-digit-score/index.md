---
number: 4092
name: "Binary Digit Score"
title: "LeetCode 4092: Binary Digit Score Solution"
description: "LeetCode 4092: count the 1 bits of both numbers, then multiply or divide the two counts. Short C++, Java and Python code with a worked example."
level: "easy"
topics: ["Bit Manipulation"]
sourceTopics: ["Math", "Bit Manipulation"]
contest: "Weekly Contest 525, Question 1"
leetcode: "https://leetcode.com/problems/binary-digit-score/"
published: "2027-01-01"
updated: "2027-01-01"
image: "/img/problems/4092.png"
quick: {"ask": "Let `s1` and `s2` be the number of 1 bits in `a` and in `b`. If `s1` is at least `s2`, return their product. Otherwise return `s2 / s1`, rounded down.", "answer": "Count the bits of both numbers with the built-in function of your language. Then compare the two counts and either multiply or divide.", "insight": "After counting, `a` and `b` are not needed any more."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(1)", "space": "O(1)"}, {"heading": "Alternative: Count the Bits Yourself", "name": "Count the Bits Yourself", "note": "Alternative", "time": "O(log a + log b)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

You get two positive integers `a` and `b`. Write both in binary and count the ones. The first count is `s1`, the second is `s2`.

If `s1` is greater than or equal to `s2`, the score is `s1 × s2`. If `s1` is smaller, the score is `s2` divided by `s1`, without the fraction. Return the score.

**Limits:** 1 ≤ a, b ≤ 100.

<div class="cards">

<div class="card">

### Example 1

**Input:** `a = 7, b = 9`

**Output:** `6`

7 is 111 with three ones, 9 is 1001 with two. 3 × 2 = 6.

</div>

<div class="card">

### Example 2

**Input:** `a = 6, b = 31`

**Output:** `2`

Two ones against five. 5 / 2 is 2 without the fraction.

</div>

<div class="card">

### Example 3

**Input:** `a = 8, b = 64`

**Output:** `1`

Both have a single one. Equal counts are multiplied.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/binary-digit-score/)

</aside>

## Key Insight

The binary form of a number is a sum of powers of 2. The number 13 is 8 + 4 + 1, so it is 1101 and has three ones.

There is a well-known trick for counting them: `x & (x - 1)` removes the lowest 1 bit of `x`. Repeat it until 0 is left, and the number of rounds is the number of ones. All common languages have a function that does this for you.

<aside class="warning">

**Common mistake: mixing up the two sides of the division** When `s1` is smaller, the larger count `s2` is on top. The result of the division is therefore always at least 1, never 0.

</aside>

## Solution

### Steps

1. Count the 1 bits of `a` as `s1`.
2. Count the 1 bits of `b` as `s2`.
3. If `s1 >= s2`, return `s1 * s2`.
4. Otherwise return `s2 / s1` with whole-number division.

### Code

<!-- code: 1-solution -->

### Why It Works

The code follows the definition line by line. The only thing that could go wrong is a division by zero. But `a` is at least 1, so it has at least one 1 bit, and `s1` is never 0.

### Complexity

| Time | Space |
| --- | --- |
| O(1) | O(1) |

The numbers have at most 7 bits, so the work never grows.

## Step-by-Step Example

Take `a = 20, b = 47`.

| Number | Binary | Ones |
| --- | --- | --- |
| 20 | 10100 | 2 |
| 47 | 101111 | 5 |

The first count is smaller, so we divide: 5 / 2 = 2.5. Without the fraction the score is 2.

## Alternative: Count the Bits Yourself

Divide the number by 2 again and again and add up the remainders. Every remainder is one binary digit. This needs no built-in function.

<!-- code: 2-python-version -->

**Time:** O(log a + log b). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 10,007 small inputs and checked against a separate simple solution.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `a = 1, b = 1` | `1` | The smallest numbers |
| `a = 1, b = 63` | `6` | The largest quotient: six ones divided by one |
| `a = 63, b = 95` | `36` | Six ones in both numbers, the largest product |

## FAQs

<details>
<summary>Is the score the same if I swap a and b?</summary>

Not always. For 6 and 31 it is 2, but for 31 and 6 it is 5 × 2 = 10.

</details>

<details>
<summary>How do I count bits in my language?</summary>

Use `__builtin_popcount(x)` in C++ and `Integer.bitCount(x)` in Java. In Python, `bin(x).count("1")` works in every version.

</details>

<details>
<summary>Can the score be 0?</summary>

No. Both counts are at least 1, and the division happens only when `s2` is larger than `s1`.

</details>

## Related Problems

- [3950. Exactly One Consecutive Set Bits Pair](/Leetcode/3950-exactly-one-consecutive-set-bits-pair.html): also looks at the 1 bits of a single number.
- [4119. Minimum Set Bits in a Valid Integer](/Leetcode/4119-minimum-set-bits-in-a-valid-integer.html): also counts set bits, in a much harder problem.
- [4030. Check ASCII Palindromic](/Leetcode/4030-check-ascii-palindromic.html): also works with the binary form of its input.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
