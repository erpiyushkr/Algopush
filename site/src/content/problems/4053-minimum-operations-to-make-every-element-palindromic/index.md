---
number: 4053
name: "Minimum Operations to Make Every Element Palindromic"
title: "LeetCode 4053: Minimum Operations to Make Every Element Palindromic"
description: "LeetCode 4053: steps of 2 keep the parity, so search the nearest palindrome of the same parity. Binary search in C++, Java and Python."
level: "medium"
topics: ["Arrays", "Binary Search", "Mathematics"]
sourceTopics: ["Array", "Binary Search", "Math"]
contest: "Weekly Contest 519, Question 2"
leetcode: "https://leetcode.com/problems/minimum-operations-to-make-every-element-palindromic/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4053.png"
quick: {"ask": "One operation adds 2 to an element or subtracts 2 from it. Every element must become a positive palindrome, and different elements may become different palindromes.", "answer": "A step of 2 never changes whether a number is even or odd. Build sorted lists of even and odd palindromes, find the nearest one with the same parity by binary search, and add half the distance.", "insight": "Each element can be handled on its own."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O((n + P) log P)", "space": "O(P)"}, {"heading": "Brute Force: Walk Outwards", "name": "Brute Force: Walk Outwards", "time": "O(n × distance)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

One operation adds 2 to an element or subtracts 2 from it. Every element must become a positive palindrome, and different elements may become different palindromes.

Return the smallest total number of operations.

**Limits:** 1 ≤ n ≤ 10<sup>5</sup>, 1 ≤ nums\[i\] ≤ 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [12, 21, 100]`

**Output:** `13`

12 to 8 needs 2 steps, 21 to 11 needs 5, and 100 to 88 needs 6.

</div>

<div class="card">

### Example 2

**Input:** `nums = [7, 8]`

**Output:** `0`

One-digit numbers are palindromes.

</div>

<div class="card">

### Example 3

**Input:** `nums = [10]`

**Output:** `1`

10 becomes 8. The palindromes 9 and 11 are odd and cannot be reached.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimum-operations-to-make-every-element-palindromic/)

</aside>

## Key Insight

Each element can be handled on its own. For one number we need the closest palindrome that is an even distance away.

There are only about 110,000 palindromes up to 10<sup>9</sup>, because the first half of the digits determines the rest. So we can list all of them once and search quickly.

<aside class="warning">

**Common mistake: using the nearest palindrome of any parity** For 10, both 9 and 11 are only 1 away, but steps of 2 never reach them. Keep even and odd palindromes in separate lists.

</aside>

## Solution

### Steps

1. For every length from 1 to 9, build palindromes from their first half in increasing order.
2. Put each palindrome into the even or the odd list.
3. For each number, use binary search in the list with the same parity.
4. Compare the palindrome at or above the number with the one below it.
5. Add half of the smaller distance.

### Code

<!-- code: 1-solution -->

### Why It Works

The palindromes closest to `x` in a sorted list are the first one that is not smaller and the one before it. Every other palindrome of that parity is further away. The number of operations is the distance divided by 2.

### Complexity

| Time | Space |
| --- | --- |
| O((n + P) log P) | O(P) |

`P` is the number of palindromes, about 110,000. The list is built only once. The total can reach 5 × 10<sup>12</sup>, so use 64 bits.

## Step-by-Step Example

Take `nums = [13,30,98]`.

| Number | Below, same parity | Above, same parity | Operations |
| --- | --- | --- | --- |
| 13 | 11 | 33 | (13 - 11) / 2 = 1 |
| 30 | 22 | 44 | (30 - 22) / 2 = 4 |
| 98 | 88 | 202 | (98 - 88) / 2 = 5 |
| Total |  |  | 10 |

## Brute Force: Walk Outwards

Test the numbers 2, 4, 6, ... away in both directions until one is a palindrome. This is fast for small numbers, because small palindromes are close together.

<!-- code: 2-python-version -->

**Time:** O(n × distance). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 547 small inputs and checked against a separate brute-force solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [1]` | `0` | The smallest number is a palindrome |
| `nums = [1000000000]` | `50000001` | No even palindrome above it is close |
| `nums = [11, 22, 33]` | `0` | Nothing to change |
| `nums = [999999999]` | `0` | The largest palindrome in the list |

## FAQs

<details>
<summary>Why is a list up to 9 digits enough?</summary>

999999999 covers all odd numbers in range. For even numbers near 10<sup>9</sup>, the next palindrome above is 2000000002, much further away than 899999998 below.

</details>

<details>
<summary>Why does the list come out sorted?</summary>

For a fixed length, a larger first half gives a larger palindrome. Lengths are processed in increasing order as well.

</details>

<details>
<summary>Is 0 allowed as a target?</summary>

No, the palindrome must be positive. For the smallest inputs this makes no difference, because 1 to 9 are palindromes themselves.

</details>

<details>
<summary>Why is the list static?</summary>

It is the same for every test case. Building it once saves most of the running time when the judge calls the method many times.

</details>

## Related Problems

- [4021. Minimum Operations to Make a Rotated Palindrome I](/Leetcode/4021-minimum-operations-to-make-a-rotated-palindrome-i.html): makes a string a palindrome at the lowest cost.
- [4136. Minimum Operations to Make Array Palindromic](/Leetcode/4136-minimum-operations-to-make-array-palindromic.html): makes a whole array palindromic.
- [4125. Find the Mirror Exception](/Leetcode/4125-find-the-mirror-exception.html): reverses the digits of numbers.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
