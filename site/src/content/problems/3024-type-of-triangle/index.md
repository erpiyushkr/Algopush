---
number: 3024
name: "Type of Triangle"
title: "Leetcode 3024 | Type of Triangle"
description: "LeetCode 3024 solution: Determine triangle type using multiple approaches including direct comparison, sorting optimization, and set-based type detection."
level: "easy"
topics: ["Mathematics", "Sorting"]
sourceTopics: ["Math", "Geometry", "Sorting"]
companies: ["Google", "Amazon", "Microsoft"]
leetcode: "https://leetcode.com/problems/type-of-triangle/"
published: "2025-05-20"
updated: "2026-12-27"
image: "/img/problems/3024.png"
quick: {"ask": "Given three positive integers representing triangle sides, classify the triangle type (equilateral, isosceles, scalene) or return \"none\" if invalid.", "answer": "Check that any two sides together are longer than the third. If not, return \"none\". Otherwise count how many different lengths there are: 1, 2 or 3."}
recommended: 1
player: "table"
approaches: [{"heading": "Approach 1: Direct Comparison", "name": "Direct Comparison", "time": "O(1)", "space": "O(1)"}, {"heading": "Approach 2: Sorting Optimization", "name": "Sorting Optimization", "time": "O(1)\\*", "space": "O(1)"}, {"heading": "Approach 3: Set-Based Detection", "name": "Set-Based Detection", "time": "O(1)", "space": "O(1)"}]
---

## Problem Statement

Given three positive integers representing triangle sides, classify the triangle type (equilateral, isosceles, scalene) or return "none" if invalid.

### Example 1

```text
Input: [3,3,3] → Output: "equilateral"
```

### Example 2

```text
Input: [3,4,5] → Output: "scalene"
```

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/type-of-triangle/)

</aside>

## Approach 1: Direct Comparison

Check that any two sides together are longer than the third. If not, return "none". Otherwise count how many different lengths there are: 1, 2 or 3.

### Algorithm Steps

1. Check validity using a + b \> c for all combinations
2. Check for equilateral (all sides equal)
3. Check for scalene (all sides different)
4. Default to isosceles if exactly two sides match

### Complexity Analysis

| Time | Space |
| --- | --- |
| O(1) | O(1) |

<!-- code: 1-direct-comparison -->

## Approach 2: Sorting Optimization

Sort sides first to simplify validity check to a single condition.

### Algorithm Steps

1. Sort the array in ascending order
2. Check if smallest two sides sum \> largest side
3. Use set to count unique values for classification

<!-- code: 2-sorting-approach -->

## Approach 3: Set-Based Detection

Use Set to track unique values for efficient type classification.

<!-- code: 3-set-based-solution -->

## Approach Comparison

| Approach | Time | Space | Readability | Check Count |
| --- | --- | --- | --- | --- |
| Direct Comparison | O(1) | O(1) | Good | 3 validity checks |
| Sorting | O(1)\* | O(1) | Best | 1 validity check |
| Set-Based | O(1) | O(1) | Moderate | 3 validity checks |

\* Sorting 3 elements is effectively O(1)

<aside class="warning">

**Important:** While all approaches have O(1) complexity, sorting method reduces validity checks and improves readability.

</aside>

## Walkthrough: Two Similar Triangles

Compare `[7,4,4]` with `[9,4,4]`. Both have two equal sides, but only one is a triangle.

| Input | Sorted | Two short sides | Longest side | Result |
| --- | --- | --- | --- | --- |
| \[7,4,4\] | 4, 4, 7 | 4 + 4 = 8 | 7 | isosceles |
| \[9,4,4\] | 4, 4, 9 | 4 + 4 = 8 | 9 | none |

In the second case the short sides cannot reach each other.

## Why This Works

After sorting, the longest side alone is at least as long as each of the others. So adding any side to it always gives more than the remaining one. Only the sum of the two short sides can fail, and one comparison is enough.

## Common Mistake: Classifying before checking validity

The sides `[1,1,5]` contain two equal values, but they do not form a triangle. Return "none" first and only then compare the sides.

## Edge Cases

### 1. Invalid Triangle

```text
Input: [1,2,3] → Output: "none"
```

### 2. Two Equal Sides (Isosceles)

```text
Input: [3,3,4] → Output: "isosceles"
```

### 3. All Sides Equal

```text
Input: [5,5,5] → Output: "equilateral"
```

### 4. Zero Length (Invalid by Constraints)

```text
Input: [0,1,1] → Constraints prevent this
```

<aside class="tip">

**Testing Tip:** Always verify cases where sum of two sides equals exactly the third (invalid case).

</aside>

## Frequently Asked Questions

<details>
<summary>Why check a + b > c instead of ≥?</summary>

Triangle inequality theorem requires the sum of any two sides to be strictly greater than the third side for a valid triangle.

</details>

<details>
<summary>Does the order of sides matter?</summary>

No, triangle properties are order-agnostic. All approaches handle any order of input sides.

</details>

<details>
<summary>How does sorting help in validation?</summary>

After sorting, we only need to check if the sum of the two smaller sides is greater than the largest side.

</details>

<details>
<summary>Why use a Set in Approach 3?</summary>

A Set automatically tracks unique values, making it efficient to determine the number of distinct sides.

</details>

<details>
<summary>Can we have multiple correct answers?</summary>

No, each valid triangle has exactly one correct classification based on side lengths.

</details>

<details>
<summary>How to handle floating-point numbers?</summary>

While the problem specifies integers, the same logic works for floating-point numbers using appropriate comparisons.

</details>

<details>
<summary>What's the maximum input size?</summary>

Fixed input size of 3 elements (nums.length == 3) as per problem constraints.

</details>

<details>
<summary>Why O(1) space complexity?</summary>

All approaches use constant extra space regardless of input size (fixed to 3 elements).

</details>

<details>
<summary>Can we use bit manipulation?</summary>

Possible but would complicate the solution without providing any performance benefits.

</details>

<details>
<summary>How to extend for polygons?</summary>

This solution is specific to triangles. Polygons require different validation (sum of (n-1) sides \> longest side).

</details>

<details>
<summary>Why prefer sorting approach?</summary>

Reduces validity checks from 3 to 1, improves readability, and handles side order automatically.

</details>

<details>
<summary>What about negative numbers?</summary>

Problem constraints specify 1 ≤ nums\[i\] ≤ 100, making negative inputs impossible.

</details>

<aside class="note">

**Final Recommendation:** The sorting approach provides the best combination of efficiency, readability, and maintainability for this problem.

</aside>

## Related Problems

- [2094. Finding 3-Digit Even Numbers](/Leetcode/2094-finding-3-digit-even-numbers.html): test all even three-digit numbers with digit counts.
- [3732. Maximum Product of Three Elements After One Replacement](/Leetcode/3732-maximum-product-of-three-elements-after-one-replacement.html): pick extreme values for a product.
- [3136. Valid Word](/Leetcode/3136-valid-word.html): check several rules in one pass.
- [3536. Maximum Product of Two Digits](/Leetcode/3536-maximum-product-of-two-digits.html): find the two largest digits.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
