---
number: 4097
name: "Minimum Value of Merged Integers"
title: "LeetCode 4097: Minimum Value of Merged Integers Solution"
description: "LeetCode 4097: glue neighbouring numbers together by shifting the first one by the digits of the second. O(n) solution in C++, Java and Python."
level: "easy"
topics: ["Arrays", "Mathematics"]
sourceTopics: ["Array", "Math"]
contest: "Weekly Contest 526, Question 1"
leetcode: "https://leetcode.com/problems/minimum-value-of-merged-integers/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4097.png"
quick: {"ask": "Merge `nums[0]` with `nums[1]`, `nums[2]` with `nums[3]` and so on, by writing the digits one after the other. Return the smallest merged number.", "answer": "For each pair, multiply the first number by 10 once for every digit of the second, then add the second. Keep the smallest result.", "insight": "Writing 300 behind 7 means 7 × 1000 + 300."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Alternative: Glue the Digits as Text", "name": "Glue the Digits as Text", "note": "Alternative", "time": "O(n)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

The array `nums` has an even number of elements. Take the elements in pairs from left to right. To merge a pair, write all digits of the first number and then all digits of the second one. For example, 12 and 5 become 125.

Return the smallest number that you get.

**Limits:** 2 ≤ length of nums ≤ 100, the length is even, 1 ≤ nums\[i] ≤ 1000.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [5, 12, 40, 3]`

**Output:** `403`

The merged numbers are 512 and 403.

</div>

<div class="card">

### Example 2

**Input:** `nums = [1000, 1, 99, 99]`

**Output:** `9999`

10001 has five digits, so 9999 is smaller.

</div>

<div class="card">

### Example 3

**Input:** `nums = [8, 8]`

**Output:** `88`

There is only one pair.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimum-value-of-merged-integers/)

</aside>

## Key Insight

The pairs are fixed, so there is nothing to choose. The only question is how to glue two numbers together.

To make room for a number with three digits, the first number must move three places to the left. That is a multiplication by 1000. The fitting power of ten is the first one that is larger than the second number.

<aside class="warning">

**Common mistake: comparing the results as text** As text, "10001" comes before "9999", because 1 is smaller than 9. As a number it is larger. Turn the text back into a number before comparing.

</aside>

## Solution

### Steps

1. Take the first two numbers `a` and `b`.
2. Start with `shift = 1` and multiply it by 10 until it is larger than `b`.
3. The merged number is `a * shift + b`.
4. Keep the smallest merged number.
5. Go on with the next pair.

### Code

<!-- code: 1-solution -->

### Why It Works

If `b` has `d` digits, the smallest power of ten above `b` is 10 to the power of `d`. Multiplying `a` by it adds exactly `d` zeros at the end. Adding `b` fills these zeros with the digits of `b` and changes nothing else.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

A number has at most 4 digits, so each pair needs only a few steps. The largest result is 10,001,000, which fits into 32 bits.

## Step-by-Step Example

Take `nums = [12, 5, 7, 300, 4, 90]`.

| Pair | Shift | Merged | Smallest so far |
| --- | --- | --- | --- |
| 12 and 5 | 10 | 125 | 125 |
| 7 and 300 | 1000 | 7300 | 125 |
| 4 and 90 | 100 | 490 | 125 |

The smallest merged number is 125.

## Alternative: Glue the Digits as Text

Turn both numbers into text, join the two texts and turn the result back into a number. This is the shortest way in Python.

<!-- code: 2-python-version -->

**Time:** O(n). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 898 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [1, 1]` | `11` | The smallest possible result |
| `nums = [1000, 1000]` | `10001000` | The largest possible result |
| `nums = [1, 10, 10, 1]` | `101` | 110 and 101, so the order inside a pair matters |

## FAQs

<details>
<summary>Can I choose which numbers form a pair?</summary>

No. The pairs are always neighbours: index 0 with 1, index 2 with 3, and so on.

</details>

<details>
<summary>Can I swap the two numbers of a pair?</summary>

No. The first number always comes first, even if the other order would be smaller.

</details>

<details>
<summary>What if the second number were 0?</summary>

It cannot happen here, because all values are at least 1. With 0 the shift must still be 10, since 0 has one digit.

</details>

## Related Problems

- [4022. K-th Digit in Infinite String](/Leetcode/4022-k-th-digit-in-infinite-string.html): also works with numbers that are written one after the other.
- [4039. Sum of Decoded Numbers](/Leetcode/4039-sum-of-decoded-numbers.html): reads and combines digits.
- [3536. Maximum Product of Two Digits](/Leetcode/3536-maximum-product-of-two-digits.html): works with the digits of a number.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
