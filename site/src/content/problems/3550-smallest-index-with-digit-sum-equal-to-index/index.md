---
number: 3550
name: "Smallest Index With Digit Sum Equal to Index"
title: "3550 | Smallest Index With Digit Sum Equal to Index"
description: "LeetCode 3550 solution: Multiple approaches to find smallest index where digit sum equals index, including brute force and optimized methods."
level: "easy"
topics: ["Arrays", "Mathematics", "Simulation"]
sourceTopics: ["Array Traversal", "Digit Manipulation", "Precomputation"]
companies: ["Amazon", "Microsoft", "Bloomberg"]
leetcode: "https://leetcode.com/problems/smallest-index-with-digit-sum-equal-to-index/"
published: "2025-05-19"
updated: "2026-12-27"
image: "/Leetcode/Images/3550.png"
imageAlt: "Smallest Index With Digit Sum Equal to Index"
quick: {"ask": "Given an integer array nums, return the smallest index i where the sum of digits of nums\\[i\\] equals i.", "answer": "Iterate through each element, calculate digit sum using modulo operations."}
recommended: 1
approaches: [{"heading": "Approach 1: Brute Force (Modulo Division)", "name": "Brute Force", "note": "Modulo Division", "time": "O(n\\*d)", "space": "O(1)"}, {"heading": "Approach 2: String Conversion Method", "name": "String Conversion Method", "time": "O(n\\*d)", "space": "O(d)"}, {"heading": "Approach 3: Precomputed Digit Sums", "name": "Precomputed Digit Sums", "time": "O(n + C)", "space": "O(C)"}]
---

## Problem Statement

Given an integer array nums, return the smallest index i where the sum of digits of nums\[i\] equals i. Return -1 if no such index exists.

### Example 1

```text
Input: nums = [1,3,2]
Output: 2
Explanation: nums[2] = 2 → digit sum 2
```

### Example 2

```text
Input: nums = [1,10,11]
Output: 1
Explanation: nums[1] = 10 → sum 1 (1+0)
```

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/smallest-index-with-digit-sum-equal-to-index/)

</aside>

## Approach 1: Brute Force (Modulo Division)

Iterate through each element, calculate digit sum using modulo operations.

### Algorithm Steps

1. Initialize loop through array indices
2. For each number, calculate digit sum using modulus 10
3. Compare sum with current index
4. Return first matching index

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n\*d) | O(1) |

<!-- code: 1-brute-force-solution -->

## Approach 2: String Conversion Method

Convert numbers to strings for digit sum calculation.

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n\*d) | O(d) |

<!-- code: 2-string-conversion-solution -->

## Approach 3: Precomputed Digit Sums

Precompute all possible digit sums for numbers up to 1000.

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n + C) | O(C) |

(C = 1001 for numbers 0-1000)

<!-- code: 3-precomputation-solution -->

## Approach Comparison

| Approach | Time | Space | Best Use Case |
| --- | --- | --- | --- |
| Brute Force (Modulo) | O(n\*d) | O(1) | General purpose |
| String Conversion | O(n\*d) | O(d) | Readability |
| Precomputed | O(n + C) | O(C) | Multiple queries |

<aside class="tip">

**Optimization Insight:** The modulo method provides the best balance of speed and memory usage for single queries.

</aside>

## Walkthrough: nums = \[4,12,11,30\]

Go from left to right and compare the digit sum with the index.

| Index | Value | Digit sum | Match? |
| --- | --- | --- | --- |
| 0 | 4 | 4 | No |
| 1 | 12 | 3 | No |
| 2 | 11 | 2 | Yes, return 2 |
| 3 | 30 | 3 | Not checked any more |

Index 3 would match as well. The search stops at index 2, which is the smallest one.

## Why This Works

The largest value is 1000, so no digit sum can be above 27. An index of 28 or more can never match. This means that only the first 28 elements have to be checked, even if the array is longer.

## Common Mistake: Returning the value instead of the index

The digit sum and the index are equal at the answer, but the value usually is not. In this example the value is 11 and the answer is 2.

## Edge Cases

### 1. Zero Handling

```text
Input: [0] → Output: 0 (sum 0 == index 0)
```

### 2. Multiple Valid Indices

```text
Input: [1,1,2] → Output: 1 (indices 1 and 2 both match, so return the smaller)
```

### 3. Maximum Input

```text
Input: [999 for _ in range(100)] → Output: 27 (if index 27 exists)
```

<aside class="warning">

**Important:** Always check array bounds to prevent index out-of-range errors.

</aside>

## Frequently Asked Questions

<details>
<summary>Why return the smallest valid index?</summary>

The problem specifically requires finding the first occurrence that satisfies the condition.

</details>

<details>
<summary>What's the maximum possible digit sum?</summary>

For nums\[i\] ≤ 1000, maximum sum is 9+9+9=27 (from 999).

</details>

<details>
<summary>Which method is most efficient?</summary>

Modulo method has better cache locality and avoids object creation overhead.

</details>

<details>
<summary>How to handle negative numbers?</summary>

Problem constraints specify 0 ≤ nums\[i\] ≤ 1000, so negatives aren't considered.

</details>

<details>
<summary>Can we use recursion for digit sum?</summary>

Possible but less efficient due to function call overhead and stack limitations.

</details>

<details>
<summary>Why precompute for 0-1000?</summary>

Because the problem constraints limit numbers to 1000, ensuring complete coverage.

</details>

<details>
<summary>How to optimize further?</summary>

Early termination on first match makes all approaches O(n) in best case.

</details>

<details>
<summary>What if all elements are invalid?</summary>

Return -1 as specified in the problem statement.

</details>

<details>
<summary>Can we use bit manipulation?</summary>

Not directly applicable since digit sums require base-10 operations.

</details>

<details>
<summary>How to test edge cases?</summary>

Test cases with i=0 matches, large numbers, and all invalid elements.

</details>

<aside class="note">

**Final Analysis:** The modulo-based brute force method provides the optimal balance of efficiency and readability for this problem, suitable for both small and maximum-sized inputs.

</aside>

## Related Problems

- [3551. Minimum Swaps to Sort by Digit Sum](/Leetcode/3551-minimum-swaps-to-sort-by-digit-sum.html): count swaps with permutation cycles.
- [3622. Check Divisibility by Digit Sum and Product](/Leetcode/3622-check-divisibility-by-digit-sum-and-product.html): use digit sums and digit products.
- [1295. Find Numbers with Even Number of Digits](/Leetcode/1295-find-numbers-with-even-number-of-digits.html): count digits in several ways.
- [3536. Maximum Product of Two Digits](/Leetcode/3536-maximum-product-of-two-digits.html): find the two largest digits.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
