---
number: 3622
name: "Check Divisibility by Digit Sum and Product"
title: "LeetCode 3622 | Check Divisibility by Digit Sum and Product"
description: "Complete solutions LeetCode 3622: Learn efficient digit extraction techniques & multiple approaches to solve divisibility problems with detailed implementations."
level: "easy"
topics: ["Mathematics"]
sourceTopics: ["Digit Manipulation", "Number Theory"]
companies: ["Amazon", "Microsoft", "Adobe"]
leetcode: "https://leetcode.com/problems/check-divisibility-by-digit-sum-and-product/"
published: "2025-07-20"
updated: "2025-07-20"
image: "/Leetcode/Images/3622.png"
imageAlt: "Digit extraction visualization"
quick: {"ask": "Given a positive integer `n`, determine if `n` is divisible by the sum of its digit sum and digit product.", "answer": "Extract digits using modulus and division operations.", "insight": "Extracting each digit from the number"}
recommended: 1
approaches: [{"heading": "Approach 1: Modulus Digit Extraction", "name": "Modulus Digit Extraction", "time": "O(d)", "space": "O(1)"}, {"heading": "Approach 2: String Conversion Method", "name": "String Conversion Method", "time": "O(d)", "space": "O(d)"}, {"heading": "Approach 3: Functional Programming Style (Python)", "name": "Functional Programming Style", "note": "Python", "time": "O(d)", "space": "O(d)"}]
---

<aside class="tip">

**Pro Tip:** For digit manipulation problems, always consider modulus operations for efficient digit extraction. Handle zero digits carefully as they make the product zero.

</aside>

## Problem Statement

Given a positive integer `n`, determine if `n` is divisible by the sum of its digit sum and digit product. Return `true` if divisible, otherwise `false`.

Formally: Let `S` = sum of digits of `n`, `P` = product of digits of `n`. Return `true` if `n % (S + P) == 0`.

<div class="cards">

<div class="card">

#### Example 1

**Input:** n = 99

**Calculation:** S = 9+9 = 18, P = 9×9 = 81, S+P = 99

99 % 99 = 0 → **Output: true**

</div>

<div class="card">

#### Example 2

**Input:** n = 23

**Calculation:** S = 2+3 = 5, P = 2×3 = 6, S+P = 11

23 % 11 = 1 → **Output: false**

</div>

</div>

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/check-divisibility-by-digit-sum-and-product/)

</aside>

## Key Insight

The problem requires:

1. Extracting each digit from the number
2. Calculating the sum of the digits (S)
3. Calculating the product of the digits (P)
4. Checking divisibility: n % (S + P) == 0

<aside class="warning">

**Important:** If any digit is zero, the product becomes zero. This is acceptable per problem requirements.

</aside>

## Approach 1: Modulus Digit Extraction

Extract digits using modulus and division operations.

### Algorithm Steps

1. Initialize `sum = 0` and `product = 1`
2. Make a copy of `n` (to preserve original value)
3. While the number \> 0:
   - Extract last digit: `digit = num % 10`
   - Add digit to `sum`
   - Multiply digit with `product`
   - Remove last digit: `num = num / 10`
4. Compute `total = sum + product`
5. Check if `n % total == 0`

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(d) | O(1) |

Where `d` is number of digits in n. Since n ≤ 10^6, d ≤ 7.

<!-- code: 1-modulus-solution -->

<aside class="note">

**Implementation Note:** This is the most efficient method with O(1) space and O(d) time complexity. Works for numbers up to 10^9.

</aside>

## Approach 2: String Conversion Method

Convert number to string and process each character.

### Algorithm Steps

1. Convert integer `n` to string
2. Iterate through each character in the string:
   - Convert char to digit
   - Add digit to `sum`
   - Multiply digit with `product`
3. Compute `total = sum + product`
4. Check if `n % total == 0`

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(d) | O(d) |

Where `d` is number of digits. Conversion to string requires O(d) space.

<!-- code: 2-string-conversion-solution -->

<aside class="note">

**Implementation Note:** This approach is more readable but slightly less efficient due to string conversion. Useful for languages with strong string manipulation.

</aside>

## Approach 3: Functional Programming Style (Python)

Use Python's functional programming features for concise implementation.

### Algorithm Steps

1. Convert number to string
2. Map each character to integer digit
3. Compute sum using `sum()`
4. Compute product using `reduce()` with multiplication
5. Check divisibility condition

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(d) | O(d) |

Same as string conversion method but more concise.

<!-- code: 3-functional-python-solution -->

<aside class="note">

**Implementation Note:** This approach uses Python's functional programming features for concise code. The `reduce` function elegantly handles product calculation.

</aside>

## Edge Cases and Testing

### 1. Single Digit Numbers

```text
Input: n = 5 → Output: false
Calculation: S=5, P=5, total=10 → 5%10=5 (not 0)
```

### 2. Numbers with Zero Digits

```text
Input: n = 100 → Output: true
Calculation: S=1+0+0=1, P=1*0*0=0, total=1 → 100%1=0
```

### 3. Numbers with One Zero Digit

```text
Input: n = 10 → Output: true
Calculation: S=1+0=1, P=1*0=0, total=1 → 10%1=0
```

### 4. All Digits Zero

```text
Input: n = 0 → Output: undefined (n≥1 per constraints)
```

### 5. Large Numbers

```text
Input: n = 999999 → Output: false
Calculation: S=54, P=531441, total=531495 → 999999 % 531495 = 468504 (not 0)
```

<aside class="danger">

**Warning:** Always initialize product as 1 (not 0) to ensure correct multiplication. Zero initialization would make product always zero.

</aside>

## Frequently Asked Questions

<details>
<summary>1. What if the product of digits is zero?</summary>

This is perfectly valid. The total becomes (sum + 0) = sum. The divisibility check then becomes n % sum == 0.

</details>

<details>
<summary>2. Can the total (sum+product) be zero?</summary>

No. Since n ≥ 1, at least one digit is ≥1, making sum ≥1. Therefore, total = sum + product ≥1.

</details>

<details>
<summary>3. How to handle negative numbers?</summary>

The problem states n is positive, so negative cases don't need to be handled.

</details>

<details>
<summary>4. Why does modulus approach work better?</summary>

Modulus avoids string conversion and has O(1) space complexity vs O(d) for string methods.

</details>

<details>
<summary>5. What's the maximum number of digits?</summary>

For n ≤ 10^6, maximum digits is 7 (e.g., 9,999,999).

</details>

<details>
<summary>6. How does the product initialization work?</summary>

Product must be initialized to 1 because multiplying by 1 is the multiplicative identity. Initializing to 0 would make the entire product zero.

</details>

<details>
<summary>7. What if a number has leading zeros?</summary>

Numbers don't have leading zeros in their decimal representation. For example, 001 is stored as 1.

</details>

<details>
<summary>8. Is there a mathematical formula?</summary>

No direct formula exists. Digit extraction is required for each number.

</details>

<details>
<summary>9. Can we use logarithms to count digits?</summary>

Logarithms can count digits but don't help with extracting individual digits. Stick to modulus or string methods.

</details>

<details>
<summary>10. What are common mistakes?</summary>

Common mistakes: initializing product to 0, not preserving original n value, and not handling zero digits correctly.

</details>

<aside class="note">

**Final Insight:** This problem demonstrates how mathematical digit manipulation can be efficiently solved with basic operations. The modulus approach is optimal, while string conversion offers readability. Always handle zero digits carefully in product calculations.

</aside>

## Related Problems

- [3550. Smallest Index With Digit Sum Equal to Index](/Leetcode/3550-smallest-index-with-digit-sum-equal-to-index.html): compare digit sums with indices.
- [3536. Maximum Product of Two Digits](/Leetcode/3536-maximum-product-of-two-digits.html): find the two largest digits.
- [3783. Mirror Distance of an Integer](/Leetcode/3783-mirror-distance-integer.html): reverse the digits of a number.
- [1295. Find Numbers with Even Number of Digits](/Leetcode/1295-find-numbers-with-even-number-of-digits.html): count digits in several ways.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
