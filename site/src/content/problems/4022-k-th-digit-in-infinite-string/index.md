---
number: 4022
name: "K-th Digit in Infinite String"
title: "LeetCode 4022: K-th Digit in Infinite String Solution"
description: "LeetCode 4022: find the digit length, the number and the digit, then flip the order in odd blocks. O(log k) code in C++, Java and Python."
level: "medium"
topics: ["Mathematics", "Strings"]
sourceTopics: ["Math", "String"]
contest: "Biweekly Contest 189, Question 3"
leetcode: "https://leetcode.com/problems/k-th-digit-in-infinite-string/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4022.png"
quick: {"ask": "Write the positive integers one after another in blocks of ten: 1 to 9, 10 to 19, 20 to 29 and so on. Return the `k`-th digit of this endless string, counting from 1.", "answer": "Skip whole groups of 1-digit, 2-digit, 3-digit numbers and so on. Inside the right group, find the number by division. If its block of ten is odd, mirror the last digit: `d` becomes `9 - d`.", "insight": "Reversing a block only changes the order of ten numbers."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(log k)", "space": "O(log k)"}, {"heading": "Brute Force: Build the String", "name": "Brute Force: Build the String", "time": "O(k)", "space": "O(k)"}]
player: "table"
---

## The Problem in Brief

Write the positive integers one after another in blocks of ten: 1 to 9, 10 to 19, 20 to 29 and so on. Blocks with an odd tens index are written backwards, so the string starts 1 to 9, then 19 down to 10, then 20 to 29.

Return the `k`-th digit of this endless string, counting from 1.

**Limits:** 1 ≤ k ≤ 10<sup>15</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `k = 10`

**Output:** `1`

After the nine single digits comes 19. Its first digit is 1.

</div>

<div class="card">

### Example 2

**Input:** `k = 29`

**Output:** `0`

The digits 10 to 29 belong to the numbers 19 down to 10. The last digit is 0.

</div>

<div class="card">

### Example 3

**Input:** `k = 30`

**Output:** `2`

Then the string continues with 20.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/k-th-digit-in-infinite-string/)

</aside>

## Key Insight

Reversing a block only changes the order of ten numbers. All of them have the same number of digits, so the block still covers the same positions.

So first solve the well-known version without reversals. That gives the number that would stand at this position. Then correct the last digit if the block is reversed.

<aside class="warning">

**Common mistake: mirroring the whole digit instead of the position** Only the last digit of the number is mirrored, because a reversed block runs from 9 down to 0 in the last place. The other digits are the same for all ten numbers.

</aside>

## Solution

### Steps

1. Set `len = 1`, `count = 9` and `start = 1`.
2. While `k > len × count`, subtract that product and move to the next length.
3. The number in normal order is `start + (k - 1) / len`.
4. If its tens index `number / 10` is odd, replace the last digit `d` with `9 - d`.
5. Return digit `(k - 1) % len` of the number, counted from the left.

### Code

<!-- code: 1-solution -->

### Why It Works

For lengths of 2 and more, a group starts at a multiple of 10, so it consists of complete blocks. The first block contains 1 to 9 and is not reversed. Mirroring therefore stays inside the group, and the digit position inside the number is not affected.

### Complexity

| Time | Space |
| --- | --- |
| O(log k) | O(log k) |

There are at most 14 groups for `k` up to 10<sup>15</sup>.

## Step-by-Step Example

Take `k = 17`.

| Step | Result |
| --- | --- |
| Skip the 9 one-digit numbers | k = 17 - 9 = 8, length 2 |
| Number in normal order | 10 + (8 - 1) / 2 = 13 |
| Block 1 is odd, so mirror the last digit | 13 becomes 16 |
| Position in the number | (8 - 1) % 2 = 1, the second digit |
| Answer | 6 |

## Brute Force: Build the String

Append block after block until the string is long enough.

<!-- code: 2-python-version -->

**Time:** O(k). **Space:** O(k).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 3,499 small inputs and checked against a separate brute-force solution. They were also run on 4 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `k = 1` | `1` | The very first digit |
| `k = 9` | `9` | The last one-digit number |
| `k = 189` | `0` | The last digit of the two-digit group |
| `k = 190` | `1` | The first digit of 100 |

## FAQs

<details>
<summary>Why is block 0 not a problem?</summary>

It contains only 1 to 9 and is written forwards. No mirroring happens, so the missing 0 does not matter.

</details>

<details>
<summary>Can len × count overflow?</summary>

No. The loop stops once the product exceeds k. The largest product is about 1.4 × 10<sup>15</sup>.

</details>

<details>
<summary>Is binary search a good alternative?</summary>

It works: count the digits up to a number and search for the right one. Skipping groups is shorter and does the same job.

</details>

<details>
<summary>How can I check the walkthrough?</summary>

After 123456789 comes 19181716. Together that is 12345678919181716, and the 17th digit is 6.

</details>

## Related Problems

- [4039. Sum of Decoded Numbers](/Leetcode/4039-sum-of-decoded-numbers.html): splits numbers into digit groups.
- [4036. Lexicographically Largest String After Pair Transformations](/Leetcode/4036-lexicographically-largest-string-after-pair-transformations.html): turns a number into a string greedily.
- [1295. Find Numbers with Even Number of Digits](/Leetcode/1295-find-numbers-with-even-number-of-digits.html): counts the digits of numbers.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
