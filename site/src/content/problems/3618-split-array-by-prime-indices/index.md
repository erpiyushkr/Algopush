---
number: 3618
name: "Split Array by Prime Indices"
title: "LeetCode 3618 | Split Array by Prime Indices"
description: "Complete solutions for LeetCode 3618: Learn efficient prime identification techniques and multiple approaches to solve the array splitting problem."
level: "medium"
topics: ["Arrays", "Mathematics"]
sourceTopics: ["Arrays", "Prime Numbers", "Sieve of Eratosthenes"]
companies: ["Amazon", "Google", "Microsoft"]
leetcode: "https://leetcode.com/problems/split-array-by-prime-indices/"
published: "2025-07-20"
updated: "2025-07-20"
image: "/Leetcode/Images/3618.png"
imageAlt: "Split Array by Prime Indices visualization"
quick: {"ask": "Put the numbers at prime indices into array A and all others into array B. Return the absolute difference between the two sums.", "answer": "Precompute prime indices using the Sieve algorithm for O(1) prime checks during iteration."}
recommended: 2
approaches: [{"heading": "Approach 1: Brute-force Prime Checking", "name": "Brute-force Prime Checking", "time": "O(n√n)", "space": "O(1)"}, {"heading": "Approach 2: Optimized with Sieve of Eratosthenes", "name": "Optimized with Sieve of Eratosthenes", "time": "O(n log log n)", "space": "O(n)"}, {"heading": "Approach 3: Single Pass with Precomputed Primes", "name": "Single Pass with Precomputed Primes", "time": "O(n) per call", "space": "O(max\\_n)"}]
---

<aside class="tip">

**Pro Tip:** For large inputs, always use the Sieve of Eratosthenes for prime identification - it reduces the time complexity from O(n√n) to O(n log log n).

</aside>

## Problem Statement

Given an integer array `nums`, split it into two arrays A and B following these rules:

1. Elements at prime indices go into array A
2. All other elements go into array B

Return the absolute difference between the sums of the two arrays: `|sum(A) - sum(B)|`.

**Note:** Prime numbers are natural numbers greater than 1 with exactly two distinct factors: 1 and themselves. An empty array has a sum of 0.

<div class="cards">

<div class="card">

#### Example 1

**Input:** nums = \[2, 3, 4\]

**Prime Indices:** 2 (since index 2 is prime)

**Array A:** \[4\]

**Array B:** \[2, 3\]

**Output:** \|4 - (2+3)\| = \|4-5\| = 1

</div>

<div class="card">

#### Example 2

**Input:** nums = \[-1, 5, 7, 0\]

**Prime Indices:** 2, 3

**Array A:** \[7, 0\]

**Array B:** \[-1, 5\]

**Output:** \|(7+0) - (-1+5)\| = \|7 - 4\| = 3

</div>

</div>

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/split-array-by-prime-indices/)

</aside>

## Approach 1: Brute-force Prime Checking

Check each index for primality using trial division, then calculate the sums.

### Algorithm Steps

1. Initialize two sums: sumA (for prime indices) and sumB (for non-prime indices)
2. Iterate through each index i in the array
3. For each index, check if it's prime using a helper function
4. If prime, add nums\[i\] to sumA
5. Otherwise, add nums\[i\] to sumB
6. Return \|sumA - sumB\|

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n√n) | O(1) |

<!-- code: 1-brute-force-solution -->

<aside class="note">

**Implementation Note:** This approach is straightforward but inefficient for large n (n ≤ 10^5) due to O(√n) prime check for each index.

</aside>

## Approach 2: Optimized with Sieve of Eratosthenes

Precompute prime indices using the Sieve algorithm for O(1) prime checks during iteration.

### Algorithm Steps

1. Create a boolean array `isPrime` of size n (array length)
2. Initialize all elements as true (assuming all are prime initially)
3. Mark 0 and 1 as non-prime (since primes start from 2)
4. Iterate from 2 to √n: if current number is prime, mark all its multiples as non-prime
5. Iterate through the array: if `isPrime[i]` is true, add to sumA; else add to sumB
6. Return \|sumA - sumB\|

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n log log n) | O(n) |

<!-- code: 2-sieve-of-eratosthenes-solution -->

<aside class="note">

**Implementation Note:** This is the optimal solution for large inputs. The Sieve of Eratosthenes efficiently marks non-prime indices in O(n log log n) time.

</aside>

## Approach 3: Single Pass with Precomputed Primes

Precompute primes up to maximum possible n (10^5) once for efficiency in repeated calls.

### Algorithm Steps

1. Precompute primes up to 100000 (max constraint) using Sieve of Eratosthenes
2. Store results in a global boolean array
3. For each input array, simply iterate through indices
4. Check if index is prime using precomputed array
5. Calculate sums and return the absolute difference

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) per call | O(max\_n) |

<!-- code: 3-precomputed-primes-solution -->

<aside class="note">

**Implementation Note:** This approach is ideal for systems with multiple calls to the function. The prime sieve is computed only once and reused.

</aside>

## Approach Comparison

| Approach | Time Complexity | Space Complexity | Best For |
| --- | --- | --- | --- |
| Brute-force | O(n√n) | O(1) | Small inputs (n \< 1000) |
| Sieve of Eratosthenes | O(n log log n) | O(n) | Large inputs (n ≤ 10^5) |
| Precomputed Primes | O(n) per call | O(max\_n) | Repeated function calls |

<aside class="warning">

**Important:** For the given constraints (n ≤ 10^5), the Sieve of Eratosthenes is the most efficient approach.

</aside>

## Edge Cases and Testing

### 1. Empty Array

```text
Input: [] → Output: 0
```

### 2. Single Element Array

```text
Input: [5] → Output: |0 - 5| = 5 (since index 0 is not prime)
```

### 3. All Prime Indices

```text
Input: [1, 2, 3, 4] (indices 2 and 3 are prime) 
Output: |(3+4) - (1+2)| = |7 - 3| = 4
```

### 4. Negative Numbers

```text
Input: [-1, -2, -3, -4] 
Prime indices: 2,3 → sumA = -3 + -4 = -7
sumB = -1 + -2 = -3
Output: |-7 - (-3)| = |-4| = 4
```

<aside class="danger">

**Warning:** Always test with large inputs (n=10^5) to ensure performance. The brute-force approach will timeout.

</aside>

## Frequently Asked Questions

<details>
<summary>1. Why is index 0 not considered prime?</summary>

Prime numbers are defined as natural numbers greater than 1 with exactly two distinct factors. Since 0 doesn't meet these criteria (it's not greater than 1), it's not prime.

</details>

<details>
<summary>2. How does the Sieve of Eratosthenes work?</summary>

The algorithm works by iteratively marking the multiples of each prime starting from 2. All remaining unmarked numbers are primes. It efficiently eliminates non-primes in O(n log log n) time.

</details>

<details>
<summary>3. Why start marking multiples from i*i?</summary>

When processing prime number i, all multiples smaller than i\*i have already been marked by smaller primes. Starting from i\*i optimizes the algorithm.

</details>

<details>
<summary>4. How to handle negative numbers?</summary>

Negative numbers are handled the same as positive numbers. Simply add them to the appropriate sum based on their index primality.

</details>

<details>
<summary>5. Can we solve this without extra space?</summary>

For large n (≤10^5), the brute-force approach uses O(1) space but is too slow. The Sieve approach requires O(n) space but is much faster.

</details>

<details>
<summary>6. Why use long for sums?</summary>

With n ≤ 10^5 and nums\[i\] up to 10^9, the total sum could be as large as 10^14, which exceeds 32-bit integer range. Using long prevents overflow.

</details>

<details>
<summary>7. Is 1 considered a prime number?</summary>

No, 1 is not a prime number. By definition, primes must have exactly two distinct positive divisors, and 1 has only one divisor (itself).

</details>

<details>
<summary>8. How to handle large inputs efficiently?</summary>

Always use the Sieve of Eratosthenes approach for large inputs. The brute-force method becomes impractical for n \> 10,000.

</details>

<details>
<summary>9. Can we optimize further?</summary>

We can combine the prime marking and summing into a single loop, but the Sieve still dominates the time complexity. The current optimizations are sufficient for constraints.

</details>

<details>
<summary>10. Why absolute difference?</summary>

The problem asks for the absolute difference \|sumA - sumB\| to ensure a non-negative result regardless of which sum is larger.

</details>

<aside class="note">

**Final Insight:** This problem demonstrates the importance of choosing the right prime identification algorithm based on input size. Understanding the Sieve of Eratosthenes is crucial for efficient solutions in number theory problems.

</aside>

## Related Problems

- [3591. Check if Any Element Has Prime Frequency](/Leetcode/3591-check-if-any-element-has-prime-frequency.html): combine counting with a prime test.
- [3765. Complete Prime Number](/Leetcode/3765-complete-prime-number.html): test prefixes and suffixes for primes.
- [3432. Count Partitions with Even Sum Difference](/Leetcode/3432-count-partitions-with-even-sum-difference.html): split an array with prefix sums and parity.
- [4079. Prime Subset Selection I](/Leetcode/4079-prime-subset-selection-i.html): choose primes with a limited sum.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
