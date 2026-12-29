---
number: 3765
name: "Complete Prime Number"
title: "LeetCode 3765: Complete Prime Number"
description: "LeetCode 3765 : Complete Prime Number problem with multiple approaches. Code in C++, Java, Python with detailed explanations & complexity analysis."
level: "medium"
topics: ["Mathematics", "Strings"]
sourceTopics: ["Math", "String", "Primality Test"]
companies: ["Google", "Amazon", "Microsoft"]
leetcode: "https://leetcode.com/problems/complete-prime-number/"
published: "2025-08-09"
updated: "2026-12-26"
image: "/Leetcode/Images/3765.png"
imageAlt: "Complete Prime Number visualization"
quick: {"ask": "Given an integer `num`, return `true` if it is a **complete prime**, otherwise return `false`.", "answer": "Combine prefix and suffix checking with early exit and use a set to track checked numbers.", "insight": "A number is a complete prime if ALL its prefixes and suffixes are prime numbers"}
recommended: 3
approaches: [{"heading": "Approach 1: Naive Prefix-Suffix Check", "name": "Naive Prefix-Suffix Check", "time": "O(n²√M)", "space": "O(1)"}, {"heading": "Approach 2: Memoized Prime Checks", "name": "Memoized Prime Checks", "time": "O(k√M)", "space": "O(k)"}, {"heading": "Approach 3: Optimized Early Exit with Set", "name": "Optimized Early Exit with Set", "time": "O(n√M)", "space": "O(n)"}]
---

<aside class="tip">

**Pro Tip:** A number is a complete prime if and only if all its prefixes and suffixes are prime numbers. The key optimization is to avoid redundant prime checks by memoization.

</aside>

## Problem Statement

Given an integer `num`, return `true` if it is a **complete prime**, otherwise return `false`. A **complete prime** is a number where every prefix and every suffix of its decimal representation is a prime number.

<div class="cards">

<div class="card">

#### Example 1

**Input:** num = 23

**Output:** true

**Explanation:** Prefixes: 2, 23 (both prime). Suffixes: 3, 23 (both prime).

</div>

<div class="card">

#### Example 2

**Input:** num = 19

**Output:** false

**Explanation:** Prefix 1 is not prime. Suffix 9 is not prime.

</div>

<div class="card">

#### Example 3

**Input:** num = 5

**Output:** true

**Explanation:** Single digit prime number.

</div>

</div>

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/complete-prime-number/)

</aside>

## Key Insight

The solution relies on these crucial observations:

1. A number is a complete prime if ALL its prefixes and suffixes are prime numbers
2. Single-digit numbers must be prime (2, 3, 5, 7)
3. Prefixes are formed from left to right, suffixes from right to left
4. The same number may appear as both prefix and suffix (the full number)
5. We can optimize by memoizing prime checks to avoid redundant computations

<aside class="warning">

**Important:** The number 1 is NOT prime. Also, leading zeros are not considered (since we're working with actual integer values).

</aside>

## Approach 1: Naive Prefix-Suffix Check

Check all prefixes and suffixes independently by converting substrings to integers and testing primality.

### Algorithm Steps

1. Convert number to string for easy substring operations
2. Check all prefixes from left to right:
   - Take substring from index 0 to i (inclusive)
   - Convert to integer and check primality
   - If any prefix is not prime, return false
3. Check all suffixes from right to left:
   - Take substring from index i to end
   - Convert to integer and check primality
   - If any suffix is not prime, return false
4. If all checks pass, return true

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n²√M) | O(1) |

Where n is number of digits and M is the maximum number value. Each primality test takes O(√num) time.

<!-- code: 1-naive-prefix-suffix-check -->

<aside class="note">

**Efficiency:** This approach is straightforward but may perform redundant prime checks for the same number appearing as both prefix and suffix.

</aside>

## Approach 2: Memoized Prime Checks

Use memoization (caching) to avoid redundant prime number checks for the same value.

### Algorithm Steps

1. Create a memoization map/dictionary to store prime check results
2. Convert number to string for substring operations
3. Generate all unique prefixes and suffixes
4. For each unique number, check primality using memoized function
5. Return false if any check fails, otherwise return true

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(k√M) | O(k) |

Where k is number of unique prefixes/suffixes (≤ 2n) and M is maximum number value.

<!-- code: 2-memoized-prime-checks -->

<aside class="note">

**Advantage:** This approach reduces redundant prime checks by storing results in a memoization cache, improving performance when the same number appears multiple times.

</aside>

## Approach 3: Optimized Early Exit with Set

Combine prefix and suffix checking with early exit and use a set to track checked numbers.

### Algorithm Steps

1. Convert number to string
2. Use a set to track numbers that have been checked
3. Check prefixes first, exiting early if any fail
4. Then check suffixes, using memoized results when available
5. Return true only if all checks pass

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n√M) | O(n) |

Where n is number of digits and M is maximum number value.

<!-- code: 3-optimized-early-exit -->

<aside class="note">

**Optimization:** This approach uses the 6k ± 1 optimization for primality testing and early exit strategy, making it the most efficient among all approaches.

</aside>

## Edge Cases and Testing

### 1. Single Digit Numbers

```text
Input: 2 → Output: true (prime)
Input: 4 → Output: false (not prime)
Input: 1 → Output: false (not prime)
```

### 2. Two Digit Numbers

```text
Input: 23 → Output: true (prefixes: 2,23; suffixes: 3,23 - all prime)
Input: 29 → Output: false (suffix 9 not prime)
Input: 19 → Output: false (prefix 1 not prime)
```

### 3. Three Digit Numbers

```text
Input: 313 → Output: true (prefixes: 3,31,313; suffixes: 3,13,313 - all prime)
Input: 233 → Output: false (233 is prime, but suffix 33 = 3 × 11 is not)
Input: 237 → Output: false (237 = 3 × 79 is not prime)
```

### 4. Numbers with Repeated Digits

```text
Input: 373 → Output: true
Prefixes: 3,37,373 (all prime)
Suffixes: 3,73,373 (all prime)

Input: 777 → Output: false
Prefixes: 7,77,777 (77 not prime, 777 not prime)
```

### 5. Large Numbers

```text
Input: 739397 → Output: true
Prefixes: 7,73,739,7393,73939,739397 (all prime)
Suffixes: 7,97,397,9397,39397,739397 (all prime)

Input: 233993 → Output: false
All prefixes are prime, but suffix 93 = 3 × 31 is not
```

<aside class="warning">

**Important:** Always test with single-digit numbers, numbers containing digit 1, and numbers where middle prefixes/suffixes might fail even if the full number is prime.

</aside>

## Detailed Explanation

The problem requires checking if a number is a "complete prime" - meaning ALL its prefixes and ALL its suffixes must be prime numbers.

<div class="grid-container">
<div class="grid-item prime">7</div>
<div class="grid-item prime">3</div>
<div class="grid-item prime">9</div>
<div class="grid-item prime">3</div>
<div class="grid-item prime">9</div>
<div class="grid-item prime">7</div>
</div>

For the number 739397:

- **Prefixes:** 7, 73, 739, 7393, 73939, 739397
- **Suffixes:** 7, 97, 397, 9397, 39397, 739397
- All must be prime for the number to be a complete prime

The key challenge is efficiently checking primality for potentially many numbers. We can optimize by:

1. **Memoization:** Store results of primality tests to avoid redundant computations
2. **Early Exit:** Return false as soon as any prefix or suffix fails the prime test
3. **Optimized Primality Test:** Use 6k ± 1 optimization to check fewer divisors
4. **Set Usage:** Track already checked numbers to avoid duplicate checks

The most efficient approach (Approach 3) combines all these optimizations:

- Uses 6k ± 1 optimization for faster primality testing
- Implements early exit when any check fails
- Uses a set to avoid redundant prime checks
- Processes prefixes and suffixes separately for clarity

<aside class="tip">

**Why it works:** A number is a complete prime if and only if every possible substring starting from the beginning (prefix) and every possible substring ending at the end (suffix) represents a prime number when interpreted as an integer.

</aside>

## FAQs

<details>
<summary>1. What is the definition of a complete prime?</summary>

A complete prime is a number where every prefix (substring starting from the first digit) and every suffix (substring ending at the last digit) of its decimal representation is a prime number.

</details>

<details>
<summary>2. Is 1 considered a prime number in this problem?</summary>

No, 1 is not considered a prime number. According to standard mathematical definition, a prime number must be greater than 1 and have exactly two distinct positive divisors: 1 and itself.

</details>

<details>
<summary>3. What is the time complexity of the primality test?</summary>

The basic primality test has time complexity O(√n) where n is the number being tested. The optimized 6k ± 1 version reduces the constant factor but remains O(√n).

</details>

<details>
<summary>4. Why use memoization for prime checks?</summary>

Memoization avoids redundant primality tests for the same number. For example, the full number appears as both a prefix and suffix, and smaller numbers may appear multiple times in different contexts.

</details>

<details>
<summary>5. What is the 6k ± 1 optimization for primality testing?</summary>

All prime numbers greater than 3 can be expressed in the form 6k ± 1. This optimization checks divisibility only by numbers of this form, reducing the number of checks by about 2/3 compared to checking all numbers up to √n.

</details>

<details>
<summary>6. Can leading zeros appear in prefixes or suffixes?</summary>

No, since we're converting substrings to integers, leading zeros are automatically removed. For example, "01" becomes 1, which would then be tested for primality.

</details>

<details>
<summary>7. What is the maximum number of digits we need to handle?</summary>

The problem constraints typically limit numbers to 32-bit integers (up to 2,147,483,647 or about 10 digits). However, our solutions work for any integer that fits in the language's integer type.

</details>

<details>
<summary>8. How does early exit improve performance?</summary>

Early exit means we stop checking as soon as we find any prefix or suffix that is not prime. This can significantly reduce the number of primality tests needed, especially for numbers that fail early.

</details>

<details>
<summary>9. Are there any known complete primes?</summary>

Yes. There are only 15 of them: 2, 3, 5, 7, 23, 37, 53, 73, 313, 317, 373, 797, 3137, 3797 and 739397. They are also known as two-sided primes.

</details>

<details>
<summary>10. What's the difference between prefix and suffix in this context?</summary>

Prefix: Substring starting from the first digit (e.g., for 2357: 2, 23, 235, 2357). Suffix: Substring ending at the last digit (e.g., for 2357: 7, 57, 357, 2357). Both must be prime for a complete prime.

</details>

<aside class="note">

**About Algopush:**Algopush provides comprehensive algorithm solutions and explanations for coding interview preparation. Visit [algopush.com](/) for more problem solutions and coding resources.

</aside>

## Related Problems

- [3591. Check if Any Element Has Prime Frequency](/Leetcode/3591-check-if-any-element-has-prime-frequency.html): combine counting with a prime test.
- [3618. Split Array by Prime Indices](/Leetcode/3618-split-array-by-prime-indices.html): split an array with a prime sieve.
- [4079. Prime Subset Selection I](/Leetcode/4079-prime-subset-selection-i.html): choose primes with a limited sum.
- [3783. Mirror Distance of an Integer](/Leetcode/3783-mirror-distance-integer.html): reverse the digits of a number.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
