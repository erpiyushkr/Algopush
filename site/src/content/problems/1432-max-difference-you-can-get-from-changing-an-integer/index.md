---
number: 1432
name: "Max Difference You Can Get From Changing an Integer"
title: "1432 | Max Difference You Can Get From Changing an Integer"
description: "LeetCode 1432 solution: Efficient approaches to find maximum difference from digit replacement operations, including greedy algorithms and optimized methods."
level: "medium"
topics: ["Strings", "Greedy"]
sourceTopics: ["String Manipulation", "Greedy Algorithm"]
companies: ["Google", "Amazon", "Adobe"]
leetcode: "https://leetcode.com/problems/max-difference-you-can-get-from-changing-an-integer/"
published: "2025-06-16"
image: "/img/problems/1432.png"
quick: {"ask": "You are given an integer `num`. Twice, separately, replace every copy of one digit with another digit. Return the largest possible difference between the two results.", "answer": "Make the largest and the smallest number separately. For the largest, turn the first digit that is not 9 into 9 everywhere. For the smallest, turn a leading digit other than 1 into 1. If the number starts with 1, turn the first later digit above 1 into 0."}
recommended: 1
player: "table"
approaches: [{"heading": "Approach 1: Greedy Algorithm", "name": "Greedy Algorithm", "time": "O(n)", "space": "O(n)"}, {"heading": "Approach 2: Optimized Greedy", "name": "Optimized Greedy", "time": "O(n)", "space": "O(n)"}, {"heading": "Approach 3: Brute Force", "name": "Brute Force", "time": "O(100n)", "space": "O(n)"}]
updated: "2026-12-26"
---

## Problem Statement

You are given an integer `num`. You will apply the following steps to `num` two separate times:

1. Pick a digit `x` (0 ≤ x ≤ 9)
2. Pick another digit `y` (0 ≤ y ≤ 9) - note y can be equal to x
3. Replace all occurrences of `x` in the decimal representation of `num` by `y`

Let `a` and `b` be the two results from applying the operation to `num` independently.

Return the max difference between `a` and `b`.

### Example 1

```text
Input: num = 555
Output: 888
Explanation: 
First operation: replace 5 with 9 → 999
Second operation: replace 5 with 1 → 111
Difference: 999 - 111 = 888
```

### Example 2

```text
Input: num = 9
Output: 8
Explanation: 
First operation: replace 9 with 9 → 9 (no change)
Second operation: replace 9 with 1 → 1
Difference: 9 - 1 = 8
```

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/max-difference-you-can-get-from-changing-an-integer/)

</aside>

## Approach 1: Greedy Algorithm

Make the largest and the smallest number separately. For the largest, turn the first digit that is not 9 into 9 everywhere. For the smallest, turn a leading digit other than 1 into 1. If the number starts with 1, turn the first later digit above 1 into 0.

### Algorithm Steps

1. **For maximum number:**
   - Convert the number to a string
   - Find the first non-'9' digit from left to right
   - Replace all occurrences of this digit with '9'
2. **For minimum number:**
   - If the first digit is not '1', replace it and all its occurrences with '1'
   - If the first digit is '1':
     - Find the first digit that is not '0' or '1'
     - Replace all occurrences of this digit with '0'
3. Return the difference between the maximum and minimum numbers

<!-- code: 1-greedy-solution -->

<aside class="note">

**Complexity:** O(n) time, O(n) space where n is number of digits

</aside>

## Approach 2: Optimized Greedy

This approach optimizes the greedy solution by combining max and min calculations and handles edge cases efficiently.

<!-- code: 2-optimized-greedy-solution -->

<aside class="tip">

**Optimization:** Handles edge cases like single-digit numbers and avoids unnecessary replacements

</aside>

## Approach 3: Brute Force

This approach tries all possible digit replacements to find the maximum and minimum valid numbers.

<!-- code: 3-brute-force-solution -->

<aside class="note">

**Complexity:** O(10^2 \* n) time, O(n) space - practical for small inputs

</aside>

## Approach Comparison

| Approach | Time | Space | Best For |
| --- | --- | --- | --- |
| Greedy | O(n) | O(n) | Most cases |
| Optimized Greedy | O(n) | O(n) | Edge cases |
| Brute Force | O(100n) | O(n) | Small inputs |

<aside class="tip">

**Recommendation:** Optimized Greedy approach is best for most cases due to efficiency and correctness

</aside>

## Edge Cases

### 1. Single-digit numbers

```text
Input: 9 → Output: 8 (9 - 1)
```

### 2. Numbers with all digits same

```text
Input: 111 → Output: 888 (999 - 111)
```

### 3. Numbers starting with 1

```text
Input: 123 → Output: 820 (923 - 103)
```

### 4. All digits equal to 9

```text
Input: 9999 → Output: 8888 (9999 - 1111)
```

<aside class="warning">

**Important:** Always ensure no leading zeros in the generated numbers

</aside>

## Frequently Asked Questions

<details>
<summary>Why do we replace the first non-9 digit for the maximum number?</summary>

Replacing the leftmost non-9 digit with 9 gives the greatest value increase since digits to the left have higher place values.

</details>

<details>
<summary>How do we handle numbers starting with 1 for minimum value?</summary>

When the first digit is 1, we look for the first non-zero/non-one digit and replace it with 0 to minimize the number while avoiding leading zeros.

</details>

<details>
<summary>What about digits that don't appear in the number?</summary>

Our algorithm only considers digits that actually appear in the number, so unused digits don't affect the result.

</details>

<details>
<summary>Why does the greedy approach work for this problem?</summary>

The greedy approach works because the operations allow us to independently maximize one number and minimize the other through optimal digit replacements.

</details>

<details>
<summary>How do we handle edge cases like single-digit numbers?</summary>

For single-digit numbers, the maximum difference is always 8 (9-1). We handle this as a special case in the optimized approach.

</details>

<details>
<summary>Can the difference be negative?</summary>

No, the problem asks for the maximum difference which is always non-negative. Our solutions ensure we subtract the smaller number from the larger one.

</details>

<details>
<summary>Why not always replace with 9 for maximum and 0 for minimum?</summary>

We must avoid creating leading zeros, which would make the number invalid. Our algorithm carefully handles these constraints.

</details>

<details>
<summary>How does the brute force approach avoid invalid numbers?</summary>

The brute force approach explicitly checks for leading zeros and skips these invalid transformations.

</details>

<details>
<summary>What's the space complexity of these solutions?</summary>

All solutions use O(n) space where n is the number of digits, primarily for storing the string representation of the number.

</details>

<details>
<summary>Which approach is best for large numbers?</summary>

The greedy approach (O(n) time) is optimal for large numbers up to the constraint (10^8), while the brute force approach (O(100n)) is acceptable but less efficient.

</details>

<details>
<summary>Why is the single-digit case handled as 8?</summary>

For any single-digit number, we can get 9 (by replacing the digit with 9) and 1 (by replacing with 1), resulting in 9-1=8.

</details>

<details>
<summary>How do we handle numbers like 10?</summary>

For 10: Max number is 99 (replace 1 with 9), min number is 10 (no valid replacement that reduces value without creating leading zero), difference 89.

</details>

<aside class="note">

**Final Recommendation:** The optimized greedy approach provides the best combination of efficiency and correctness for this problem.

</aside>

## Related Problems

- [4093. Maximize Sum After At Most K Digit Rearrangements](/Leetcode/4093-maximize-sum-after-at-most-k-digit-rearrangements.html): rearrange digits for the largest gain.
- [3536. Maximum Product of Two Digits](/Leetcode/3536-maximum-product-of-two-digits.html): find the two largest digits.
- [3783. Mirror Distance of an Integer](/Leetcode/3783-mirror-distance-integer.html): reverse the digits of a number.
- [869. Reordered Power of 2](/Leetcode/869-reordered-power-of-2.html): compare numbers by their digit counts.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
