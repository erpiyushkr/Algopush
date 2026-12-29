---
number: 3591
name: "Check if Any Element Has Prime Frequency"
title: "3591. Check if Any Element Has Prime Frequency | LeetCode"
description: "Complete solution for LeetCode 3591: Multiple approaches to check if any array element has prime frequency with C++, Java, and Python implementations."
level: "easy"
topics: ["Arrays", "Hashing", "Mathematics"]
sourceTopics: ["Array", "Hashing", "Prime Numbers"]
companies: ["Google", "Amazon", "Adobe"]
leetcode: "https://leetcode.com/problems/check-if-any-element-has-prime-frequency/"
published: "2025-06-22"
updated: "2026-12-27"
image: "/Leetcode/Images/3591.png"
imageAlt: "Prime Frequency Visualization"
quick: {"ask": "Given an integer array `nums`, return `true` if the frequency of any element in the array is a prime number, otherwise return `false`.", "answer": "This approach counts element frequencies using a hash map, then checks if any frequency is prime."}
recommended: 1
approaches: [{"heading": "Approach 1: Frequency Map with Prime Check", "name": "Frequency Map with Prime Check", "time": "O(n + f√m)", "space": "O(u)"}, {"heading": "Approach 2: Frequency Array with Prime Precomputation", "name": "Frequency Array with Prime Precomputation", "time": "O(n + log log 100)", "space": "O(100)"}, {"heading": "Approach 3: Set of Prime Frequencies", "name": "Set of Prime Frequencies", "time": "O(n)", "space": "O(25)"}]
---

## Problem Statement

Given an integer array `nums`, return `true` if the frequency of any element in the array is a prime number, otherwise return `false`.

The **frequency** of an element is the number of times it occurs in the array.

A **prime number** is a natural number greater than 1 that has no positive divisors other than 1 and itself.

### Example 1

```text
Input: nums = [1,2,3,4,5,4]
Output: true
Explanation: 4 appears twice, and 2 is a prime number.
```

### Example 2

```text
Input: nums = [1,2,3,4,5]
Output: false
Explanation: All elements appear once, and 1 is not prime.
```

### Example 3

```text
Input: nums = [2,2,2,4,4]
Output: true
Explanation: 2 appears three times (prime), 4 appears twice (prime).
```

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/check-if-any-element-has-prime-frequency/)

</aside>

## Approach 1: Frequency Map with Prime Check

This approach counts element frequencies using a hash map, then checks if any frequency is prime.

### Algorithm Steps

1. Create a frequency map to count occurrences of each element
2. For each frequency value:
   - Check if it's a prime number
   - Return true if any frequency is prime
3. Return false if no prime frequencies found

<!-- code: 1-frequency-map-with-prime-check -->

<aside class="note">

**Complexity:** O(n + f√m) time, O(u) space

• n: array size

• u: unique elements

• m: max frequency

• f: number of unique frequencies

</aside>

## Approach 2: Frequency Array with Prime Precomputation

Optimized approach that uses a fixed-size frequency array and precomputed primes for the range 1-100.

### Algorithm Steps

1. Precompute prime numbers up to maximum possible frequency (100)
2. Create frequency array (size 101 for values 0-100)
3. Count frequencies of each number
4. Check frequencies against precomputed primes

<!-- code: 2-frequency-array-with-prime-precomputatio -->

<aside class="tip">

**Optimization:** O(n) time with O(1) prime checks using Sieve of Eratosthenes

</aside>

## Approach 3: Set of Prime Frequencies

Uses predefined set of prime frequencies for constant-time lookups.

### Algorithm Steps

1. Define a set of prime numbers in the possible frequency range (1-100)
2. Count frequencies using a hash map
3. Check if any frequency exists in the prime set

<!-- code: 3-set-of-prime-frequencies -->

<aside class="tip">

**Efficiency:** O(n) time with O(1) prime checks - fastest for small inputs

</aside>

## Approach Comparison

| Approach | Time | Space | Best For |
| --- | --- | --- | --- |
| Frequency Map | O(n + f√m) | O(u) | General cases |
| Precomputation | O(n + log log 100) | O(100) | Large inputs |
| Prime Set | O(n) | O(25) | Small inputs |

<aside class="tip">

**Recommendation:** Precomputation approach (Approach 2) is most efficient for constraints

</aside>

## Walkthrough: nums = \[5,5,5,5,8,8,8,9\]

Count each value and test only the counts.

| Value | Frequency | Prime? |
| --- | --- | --- |
| 5 | 4 | No, 4 = 2 × 2 |
| 8 | 3 | Yes, return true |
| 9 | 1 | Not checked any more |

Without the 8s, the frequencies would be 4 and 1, and the answer would be false.

## Why This Works

The question asks for at least one suitable element, so the search may stop at the first prime frequency. The frequency can only be judged after all elements have been counted, because a count of 3 may still become 4.

## Common Mistake: Testing the value instead of its frequency

For `nums = [7]` the value 7 is prime, but it occurs only once. The number 1 is not prime, so the answer is false.

## Edge Cases

### 1. Single element array

```text
Input: [5] → Output: false (frequency=1, not prime)
```

### 2. All elements same

```text
Input: [2,2,2] → Output: true (frequency=3, prime)
```

### 3. Frequency=1

```text
Input: [1,2,3] → Output: false
```

### 4. Frequency=2

```text
Input: [4,4,5,5] → Output: true
```

### 5. Large prime frequency

```text
Input: Array with 97 duplicates → Output: true
```

<aside class="warning">

**Important:** Remember 1 is not prime, 2 is the smallest prime

</aside>

## Frequently Asked Questions

<details>
<summary>Why is 1 not considered prime?</summary>

By definition, prime numbers must have exactly two distinct divisors. 1 has only one divisor (itself), so it's not prime.

</details>

<details>
<summary>How do we handle negative numbers?</summary>

Constraints specify nums\[i\] ≥ 0, so negatives aren't possible. For general solutions, use absolute values.

</details>

<details>
<summary>What's the largest possible frequency?</summary>

Since n ≤ 100, max frequency is 100 (if all elements are identical).

</details>

<details>
<summary>Can frequency be zero?</summary>

No, we only count frequencies of elements that appear in the array.

</details>

<details>
<summary>Why use Sieve of Eratosthenes?</summary>

It efficiently precomputes primes up to a limit (100 in this case) with O(n log log n) time complexity.

</details>

<details>
<summary>Is frequency case-sensitive?</summary>

The problem deals with integers, not characters, so case sensitivity doesn't apply.

</details>

<details>
<summary>How to optimize for memory?</summary>

Use Approach 3 (Prime Set) which only stores 25 prime numbers.

</details>

<details>
<summary>What if the array has duplicate values?</summary>

Duplicates increase frequency counts - exactly what we need to check for prime frequencies.

</details>

<details>
<summary>Can we use bit manipulation for primes?</summary>

Yes, but for n=100, boolean array is simpler and more readable.

</details>

<details>
<summary>Why not check primes during frequency count?</summary>

We need to complete counting to get accurate frequencies before checking.

</details>

<details>
<summary>How to handle very large arrays (n>100)?</summary>

Approach 2 scales well as sieve computation remains O(1) for fixed max frequency.

</details>

<details>
<summary>What's the time complexity of sieve method?</summary>

O(n log log n) for range n, but here n=100 → O(1) in practice.

</details>

<aside class="note">

**Final Recommendation:** The precomputation approach (Approach 2) provides the best balance of efficiency and readability for this problem's constraints.

</aside>

## Related Problems

- [3618. Split Array by Prime Indices](/Leetcode/3618-split-array-by-prime-indices.html): split an array with a prime sieve.
- [3765. Complete Prime Number](/Leetcode/3765-complete-prime-number.html): test prefixes and suffixes for primes.
- [3442. Maximum Difference Between Even and Odd Frequency I](/Leetcode/3442-maximum-difference-even-odd-frequency.html): compare odd and even letter counts.
- [4094. Count Frequency Staircase Subarrays I](/Leetcode/4094-count-frequency-staircase-subarrays-i.html): count subarrays with a frequency pattern.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
