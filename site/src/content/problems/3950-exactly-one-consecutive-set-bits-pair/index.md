---
number: 3950
name: "Exactly One Consecutive Set Bits Pair"
title: "LeetCode 3950: Exactly One Consecutive Set Bits Pair"
description: "LeetCode 3950: n & (n >> 1) marks every pair of neighbouring 1 bits, so count the marks. Short code in C++, Java and Python with an example."
level: "easy"
topics: ["Bit Manipulation"]
sourceTopics: ["Bit Manipulation"]
contest: "Biweekly Contest 184, Question 1"
leetcode: "https://leetcode.com/problems/exactly-one-consecutive-set-bits-pair/"
published: "2027-01-01"
updated: "2027-01-01"
image: "/img/problems/3950.png"
quick: {"ask": "Return whether the binary form of `n` contains exactly one place where two 1 bits stand next to each other.", "answer": "Shift `n` one place to the right and take the AND with `n`. Every 1 in the result stands for one pair of neighbouring ones. Check that there is exactly one.", "insight": "Shifting puts every bit next to its left neighbour."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(1)", "space": "O(1)"}, {"heading": "Alternative: Look at the Text", "name": "Look at the Text", "note": "Alternative", "time": "O(log n)", "space": "O(log n)"}]
player: "table"
---

## The Problem in Brief

Write the integer `n` in binary. Count the places where a 1 is directly followed by another 1. Pairs may overlap, so 111 contains two pairs.

Return `true` if there is exactly one such pair, otherwise `false`.

**Limits:** 0 ≤ n ≤ 10<sup>5</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `n = 13`

**Output:** `true`

1101 has one pair at the front.

</div>

<div class="card">

### Example 2

**Input:** `n = 7`

**Output:** `false`

111 has two pairs that share the middle bit.

</div>

<div class="card">

### Example 3

**Input:** `n = 27`

**Output:** `false`

11011 has two separate pairs.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/exactly-one-consecutive-set-bits-pair/)

</aside>

## Key Insight

To compare each bit with its neighbour, you could write the number down twice, one below the other, with the second line moved by one place. That is what `n >> 1` does.

A column has two ones exactly when two neighbouring bits of `n` are both 1. The AND operation finds all these columns at once. The rest is counting.

<aside class="warning">

**Common mistake: counting blocks of ones** The block 111 is one block, but it contains two pairs. So 7 gives `false`. Only a block of exactly two ones contains exactly one pair.

</aside>

## Solution

### Steps

1. Calculate `pairs = n & (n >> 1)`.
2. If `pairs` is 0, there is no pair. Return `false`.
3. Return whether `pairs & (pairs - 1)` is 0. This is true if `pairs` has a single 1 bit.

### Code

<!-- code: 1-solution -->

### Why It Works

Bit `i` of `n >> 1` is bit `i + 1` of `n`. So bit `i` of the result is 1 exactly when the bits `i` and `i + 1` of `n` are both 1. The number of ones in the result is the number of pairs.

The expression `p & (p - 1)` removes the lowest 1 bit of `p`. If 0 remains and `p` was not 0, there was exactly one.

### Complexity

| Time | Space |
| --- | --- |
| O(1) | O(1) |

There are only a few operations, no matter how large `n` is.

## Step-by-Step Example

Take `n = 45`.

| | 32 | 16 | 8 | 4 | 2 | 1 |
| --- | --- | --- | --- | --- | --- | --- |
| n | 1 | 0 | 1 | 1 | 0 | 1 |
| n >> 1 | 0 | 1 | 0 | 1 | 1 | 0 |
| AND | 0 | 0 | 0 | 1 | 0 | 0 |

Exactly one 1 is left, so the answer is `true`.

## Alternative: Look at the Text

Turn `n` into a binary string and compare each character with the next one. Do not use a function like `count("11")` in Python, because it does not count overlapping pairs.

<!-- code: 2-python-version -->

**Time:** O(log n). **Space:** O(log n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 21,009 small inputs and checked against a separate simple solution.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `n = 0` | `false` | No ones at all |
| `n = 3` | `true` | The smallest number with a pair |
| `n = 6` | `true` | A 0 at the end changes nothing |

## FAQs

<details>
<summary>Why does count("11") give a wrong result in Python?</summary>

It continues after the end of each match. In "111" it finds one match, but there are two overlapping pairs.

</details>

<details>
<summary>Does it matter if I shift to the left or to the right?</summary>

No. `n & (n << 1)` marks the same pairs, only one place further to the left.

</details>

<details>
<summary>How do I test whether a number has exactly one 1 bit?</summary>

It is not 0, and `p & (p - 1)` is 0. The same test finds out if a number is a power of 2.

</details>

## Related Problems

- [4092. Binary Digit Score](/Leetcode/4092-binary-digit-score.html): also works with the number of 1 bits.
- [869. Reordered Power of 2](/Leetcode/869-reordered-power-of-2.html): also deals with powers of 2.
- [4030. Check ASCII Palindromic](/Leetcode/4030-check-ascii-palindromic.html): also compares the bits of a binary text.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
