---
number: 3536
name: "Maximum Product of Two Digits"
title: "LeetCode 3536 | Maximum Product of Two Digits"
description: "Solve the Maximum Product of Two Digits problem using digit extraction and sorting. Complete solutions in C++, Java, and Python."
level: "easy"
topics: ["Mathematics", "Sorting"]
sourceTopics: ["Digit Manipulation", "Sorting"]
companies: ["Google", "Amazon", "Adobe"]
leetcode: "https://leetcode.com/problems/maximum-product-of-two-digits/"
published: "2025-05-04"
updated: "2026-12-27"
image: "/components/logo.png"
quick: {"ask": "Given a positive integer `n`, return the maximum product of any two digits in `n`.", "answer": "Extract digits, sort them, and calculate product of largest two digits."}
recommended: 1
approaches: [{"heading": "Approach 1: Digit Extraction & Sorting (Optimal)", "name": "Digit Extraction & Sorting", "note": "Optimal", "time": "O(d log d)", "space": "O(d)"}]
---

<aside class="tip">

**Pro Tip:** This problem can be solved optimally in O(d log d) time where d is the number of digits. Focus on efficient digit extraction and sorting.

</aside>

## Problem Statement

Given a positive integer `n`, return the maximum product of any two digits in `n`. You may use the same digit twice if it appears more than once.

### Example 1

```text
Input: n = 31
Output: 3
Explanation: Possible product is 3 × 1 = 3
```

### Example 2

```text
Input: n = 22
Output: 4
Explanation: Possible product is 2 × 2 = 4
```

### Example 3

```text
Input: n = 124
Output: 8
Explanation: Possible product is 2 × 4 = 8
```

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/maximum-product-of-two-digits/)

</aside>

## Approach 1: Digit Extraction &amp; Sorting (Optimal)

Extract digits, sort them, and calculate product of largest two digits.

### Algorithm Steps

1. Convert number to string to extract digits
2. Convert characters to integers
3. Sort digits in descending order
4. Return product of first two digits

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(d log d) | O(d) |

<!-- code: 1-optimal-solution -->

<aside class="note">

**Implementation Note:** Sorting digits in descending order allows us to directly access the two largest digits for maximum product calculation.

</aside>

## Walkthrough: n = 5829 in a Single Pass

Sorting is not required. Keep the largest digit seen so far in `first` and the second largest in `second`.

| Digit | first | second |
| --- | --- | --- |
| 5 | 5 | 0 |
| 8 | 8 | 5 |
| 2 | 8 | 5 |
| 9 | 9 | 8 |

The answer is 9 × 8 = 72. This version needs O(d) time and no array.

```text
class Solution:
    def maxProduct(self, n: int) -> int:
        first = second = 0
        while n > 0:
            n, digit = divmod(n, 10)
            if digit > first:
                first, second = digit, first
            elif digit > second:
                second = digit
        return first * second
```

It returns the same result as the sorting solution.

## Why This Works

Replacing either factor by a larger digit never makes the product smaller, because digits are not negative. So the two largest digits always give the best product.

## Common Mistake: Comparing a digit only with the largest one

For `n = 95`, the 5 is not larger than 9, but it must still become the second digit. Without the second comparison the result would be 9 × 0 = 0 instead of 45.

## Edge Cases and Special Considerations

Key edge cases to consider when implementing your solution:

### 1. Single Digit Input

<pre><code><b>Input:</b> 5 → <b>Output:</b> 0
<b>Explanation:</b> Not enough digits to form product</code></pre>

### 2. Multiple Zeros

<pre><code><b>Input:</b> 100 → <b>Output:</b> 0
<b>Explanation:</b> Best product is 1 × 0 = 0</code></pre>

### 3. All Same Digits

<pre><code><b>Input:</b> 999 → <b>Output:</b> 81
<b>Explanation:</b> 9 × 9 = 81</code></pre>

<aside class="warning">

**Important:** Always verify your solution handles minimum digit count (2 digits) and zero values properly.

</aside>

## Frequently Asked Questions

<details>
<summary>1. Why does sorting work for this problem?</summary>

The two largest digits will always produce the maximum product when multiplied together. Sorting helps efficiently identify these digits.

</details>

<details>
<summary>2. How does this handle duplicate digits?</summary>

Sorting naturally groups duplicates. If a digit appears multiple times, the sorted array will have consecutive entries which are correctly considered.

</details>

<details>
<summary>3. What's the space complexity?</summary>

O(d) where d is number of digits, needed to store the digit array. This is efficient for numbers up to 10<sup>18</sup> (18 digits).

</details>

<details>
<summary>4. Can we optimize further?</summary>

We can find the top two digits in O(d) time without full sorting, but for practical purposes (d ≤ 10), sorting is optimal.

</details>

<details>
<summary>5. How to handle invalid inputs?</summary>

The problem constraints guarantee valid positive integers. Code includes a check for minimum digit count as safety measure.

</details>

<aside class="note">

**Final Thoughts:** This problem demonstrates how basic digit manipulation combined with sorting can create an elegant O(d log d) solution. Always consider edge cases with zeros and single-digit inputs during implementation.

</aside>

## Related Problems

- [3550. Smallest Index With Digit Sum Equal to Index](/Leetcode/3550-smallest-index-with-digit-sum-equal-to-index.html): compare digit sums with indices.
- [3732. Maximum Product of Three Elements After One Replacement](/Leetcode/3732-maximum-product-of-three-elements-after-one-replacement.html): pick extreme values for a product.
- [1432. Max Difference You Can Get From Changing an Integer](/Leetcode/1432-max-difference-you-can-get-from-changing-an-integer.html): replace digits greedily.
- [3622. Check Divisibility by Digit Sum and Product](/Leetcode/3622-check-divisibility-by-digit-sum-and-product.html): use digit sums and digit products.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
