---
number: 3566
name: "Partition Array into Two Equal Product Subsets"
title: "3566 | Partition Array into Two Equal Product Subsets"
description: "LeetCode 3566 solution: Efficient approaches to partition an array into two subsets with equal product, including prime factorization and bitmasking techniques."
level: "medium"
topics: ["Arrays", "Dynamic Programming", "Bit Manipulation", "Mathematics"]
sourceTopics: ["Arrays", "Dynamic Programming", "Bitmasking", "Prime Factorization"]
companies: ["Google", "Amazon", "Microsoft"]
leetcode: "https://leetcode.com/problems/partition-array-into-two-equal-product-subsets/"
published: "2025-06-02"
updated: "2026-12-27"
image: "/img/problems/3566.png"
quick: {"ask": "Given an integer array nums containing distinct positive integers and an integer target, determine if you can partition nums into two non-empty disjoint subsets such that the product of the elements in each subset equals the target.", "answer": "Try every way to split the numbers into two groups with a bitmask. Compare the prime factors of each product with those of the target, so that no product gets too large."}
recommended: 1
player: "table"
approaches: [{"heading": "Approach 1: Prime Factorization with Bitmasking", "name": "Prime Factorization with Bitmasking", "time": "O(n \\* 2^n)", "space": "O(n)"}, {"heading": "Approach 2: Backtracking with Pruning", "name": "Backtracking with Pruning", "time": "O(2^n)", "space": "O(n)"}]
---

## Problem Statement

Given an integer array nums containing distinct positive integers and an integer target, determine if you can partition nums into two non-empty disjoint subsets such that the product of the elements in each subset equals the target.

### Example 1

```text
Input: nums = [3,1,6,8,4], target = 24
Output: true
Explanation: The subsets [3, 8] and [1, 6, 4] each have a product of 24.
```

### Example 2

```text
Input: nums = [2,5,3,7], target = 15
Output: false
Explanation: No possible partition exists where both subsets have product 15.
```

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/partition-array-into-two-equal-product-subsets/)

</aside>

## Approach 1: Prime Factorization with Bitmasking

Try every way to split the numbers into two groups with a bitmask. Compare the prime factors of each product with those of the target, so that no product gets too large.

### Algorithm Steps

1. Factorize each number in the array and the target into their prime factors
2. Check if the total product of all elements equals target squared
3. Use bitmasking to iterate through all possible subsets
4. For each subset, check if its prime factorization matches the target's

<!-- code: 1-prime-factorization-solution -->

<aside class="tip">

**Optimization:** Prime factorization allows handling large products without overflow, and bitmasking efficiently explores all subsets.

</aside>

## Approach 2: Backtracking with Pruning

This approach uses backtracking with pruning to find a subset with product equal to target.

<!-- code: 2-backtracking-solution -->

<aside class="warning">

**Note:**

- Backtracking approach may be too slow for larger inputs (n \> 20) due to exponential time complexity.
- In C++, avoid computing target × target. With target up to 10<sup>15</sup>, it overflows a 64-bit integer.

</aside>

## Approach Comparison

| Approach | Time | Space | Readability | Optimal |
| --- | --- | --- | --- | --- |
| Prime Factorization | O(n \* 2^n) | O(n) | Moderate | Yes |
| Backtracking | O(2^n) | O(n) | Simple | No |

<aside class="tip">

**Recommendation:** The prime factorization approach is more efficient for handling large products and constraints.

</aside>

## Walkthrough: nums = \[2,3,4,6,1\], target = 12

The product of all numbers is 144 = 12 × 12, so a solution is possible. Write each number as powers of 2 and 3. The target 12 has two 2s and one 3.

| Number | Factors 2 | Factors 3 |
| --- | --- | --- |
| 2 | 1 | 0 |
| 3 | 0 | 1 |
| 4 | 2 | 0 |
| 6 | 1 | 1 |
| 1 | 0 | 0 |

The numbers 2 and 6 together have two 2s and one 3, exactly like the target. The other numbers 3, 4 and 1 also multiply to 12. The answer is true.

## Why This Works

It is enough to find one subset with the product `target`. The total product is `target × target`, so the numbers that are left must have the same product automatically.

## Common Mistake: Stopping after the total product test

The test is necessary but not sufficient. For `[2,18]` and the target 6 the total is 36 = 6 × 6, yet no split works.

## Edge Cases

### 1. Single Element Array

```text
Input: nums = [5], target = 5 → Output: false (Need two non-empty subsets)
```

### 2. Array Containing 1 and the Target

```text
Input: nums = [1,2,3,6], target = 6 → Output: true ([1,6] and [2,3])
```

### 3. Large Target Value

```text
Input: nums = [1,2,3,4,5,6,7,8,9,10], target = 3628800 → Output: false
The whole array multiplies to 3628800, so two subsets cannot each reach it
```

<aside class="warning">

**Testing Tip:** Always test with arrays containing 1 and the target value itself.

</aside>

## Frequently Asked Questions

<details>
<summary>Why use prime factorization?</summary>

Prime factorization helps handle large products without overflow and allows comparison of exponents rather than actual products.

</details>

<details>
<summary>How does bitmasking help in this problem?</summary>

Bitmasking provides an efficient way to represent and iterate through all possible subsets of the array.

</details>

<details>
<summary>What's the time complexity of the prime factorization approach?</summary>

O(n \* 2^n) in the worst case, but with pruning it's often much faster.

</details>

<details>
<summary>Can we use dynamic programming for this problem?</summary>

Yes, but it would require tracking products which could be very large and impractical for the given constraints.

</details>

<details>
<summary>How to handle duplicate elements?</summary>

The problem states all elements are distinct, so we don't need to handle duplicates.

</details>

<details>
<summary>What if the target is 1?</summary>

Both subsets would have to contain only 1s. The numbers are distinct, so 1 appears at most once and the answer is always false.

</details>

<details>
<summary>Why check if total product equals target squared?</summary>

Because if we partition into two subsets with product target each, their combined product must be target × target.

</details>

<details>
<summary>How to optimize further?</summary>

We can sort the array in descending order to try larger elements first and prune more branches.

</details>

<details>
<summary>What's the maximum n this can handle?</summary>

With n=12, the bitmask approach is feasible (2^12 = 4096 subsets to check).

</details>

<details>
<summary>Can this be extended to k partitions?</summary>

Yes, but would require more complex tracking of multiple subset products.

</details>

<aside class="note">

**Final Recommendation:** The prime factorization with bitmasking approach provides the best balance between efficiency and correctness for this problem.

</aside>

## Related Problems

- [3618. Split Array by Prime Indices](/Leetcode/3618-split-array-by-prime-indices.html): split an array with a prime sieve.
- [2918. Minimum Equal Sum of Two Arrays After Replacing Zeros](/Leetcode/2918-minimum-equal-sum-of-two-arrays-after-replacing-zeros.html): balance two sums by replacing zeros.
- [3432. Count Partitions with Even Sum Difference](/Leetcode/3432-count-partitions-with-even-sum-difference.html): split an array with prefix sums and parity.
- [4039. Sum of Decoded Numbers](/Leetcode/4039-sum-of-decoded-numbers.html): split numbers into base and exponent.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
