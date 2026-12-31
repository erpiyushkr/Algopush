---
number: 3587
name: "Minimum Adjacent Swaps to Alternate Parity"
title: "3587. Minimum Adjacent Swaps to Alternate Parity | LeetCode"
description: "LeetCode 3587, Alternate Parity: work out where each even and odd number must go and count the swaps. Animated steps, C++, Java and Python code."
level: "medium"
topics: ["Arrays", "Greedy", "Sorting"]
sourceTopics: ["Array", "Greedy Algorithm", "Sorting"]
companies: ["Google", "Amazon", "Microsoft"]
leetcode: "https://leetcode.com/problems/minimum-adjacent-swaps-to-alternate-parity/"
published: "2025-06-22"
image: "/img/problems/3587.png"
quick: {"ask": "You are given an array `nums` of distinct integers. Return the minimum number of adjacent swaps required to transform `nums` into any valid arrangement.", "answer": "The evens and odds must alternate, so you know which index each number has to reach. The number of swaps is the number of pairs that stand in the wrong order. If both patterns are possible, take the smaller result.", "insight": "The counts of even and odd numbers may differ by at most 1. Otherwise the answer is -1."}
recommended: 2
player: "table"
approaches: [{"heading": "Approach 1: Brute Force (For Small Inputs Only)", "name": "Brute Force", "note": "For Small Inputs Only", "time": "O(n! \\* n²)", "space": "O(n)"}, {"heading": "Approach 2: Optimized Inversion Count", "name": "Optimized Inversion Count", "time": "O(n log n)", "space": "O(n)"}]
updated: "2026-12-31"
---

## Problem Statement

You are given an array `nums` of distinct integers. In one operation, you can swap any two adjacent elements in the array.

An arrangement is valid if the parity of adjacent elements alternates (even-odd or odd-even). Return the minimum number of adjacent swaps required to transform `nums` into any valid arrangement. If impossible, return -1.

### Example 1

```text
Input: nums = [2,4,6,5,7]
Output: 3
Explanation: 
Swap 5 and 6: [2,4,5,6,7]
Swap 4 and 5: [2,5,4,6,7]
Swap 6 and 7: [2,5,4,7,6] (valid)
```

### Example 2

```text
Input: nums = [2,4,5,7]
Output: 1
Explanation: 
Swap 4 and 5: [2,5,4,7] (valid)
```

### Example 3

```text
Input: nums = [1,2,3]
Output: 0
Explanation: Already valid
```

### Example 4

```text
Input: nums = [4,5,6,8]
Output: -1
Explanation: No valid arrangement possible
```

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/minimum-adjacent-swaps-to-alternate-parity/)

</aside>

## Key Insight

The solution relies on counting even/odd elements and pattern matching:

1. Count even and odd numbers - their counts must differ by at most 1
2. Two valid patterns: even-odd-even... or odd-even-odd...
3. For each valid pattern:
   - Assign target positions to even/odd numbers
   - Calculate inversion count to determine swap cost
4. Return the minimal swap cost between patterns

<aside class="tip">

**Why this works:** The inversion count (number of out-of-order pairs) equals the minimum adjacent swaps needed to sort elements into their target positions.

</aside>

## Approach 1: Brute Force (For Small Inputs Only)

This approach generates all permutations of the array, checks for valid arrangements, and calculates the minimum adjacent swaps required for each valid permutation.

### Algorithm Steps

1. Generate all permutations of the array
2. For each permutation:
   - Check if adjacent elements have alternating parity
   - Calculate adjacent swaps needed using bubble sort simulation
3. Return the minimum swaps found

<aside class="warning">

**Note:** This approach is O(n!) and only practical for very small inputs (n ≤ 10)

</aside>

<!-- code: 1-brute-force-solution -->

<aside class="note">

**Complexity:** O(n! \* n²) time, O(n) space - impractical for n \> 10

</aside>

## Approach 2: Optimized Inversion Count

The evens and odds must alternate, so you know which index each number has to reach. The number of swaps is the number of pairs that stand in the wrong order. If both patterns are possible, take the smaller result.

### Algorithm Steps

1. **Count parities:** Calculate even and odd counts
2. **Check feasibility:** If \|even - odd\| \> 1, return -1
3. **Determine patterns:**
   - Pattern 1: Start with even (if even ≥ odd)
   - Pattern 2: Start with odd (if odd ≥ even)
4. **For each pattern:**
   - Assign target positions to even/odd numbers
   - Calculate inversion count of position mapping
5. **Return minimal inversion count** between valid patterns

<!-- code: 2-optimal-solution -->

<aside class="tip">

**Complexity:** O(n log n) time, O(n) space - efficient for large inputs

</aside>

## Approach Comparison

| Approach | Time | Space | Best For |
| --- | --- | --- | --- |
| Brute Force | O(n! \* n²) | O(n) | Small inputs (n ≤ 10) |
| Optimized Inversion | O(n log n) | O(n) | All cases (optimal) |

<aside class="tip">

**Recommendation:** Use the index version. It counts the moves without making them.

</aside>

## Edge Cases

### 1. Already valid arrangement

```text
Input: [1,2,3] → Output: 0
```

### 2. Impossible arrangement

```text
Input: [4,5,6,8] → Output: -1 (only even numbers)
```

### 3. Large input size

```text
Input: [1,3,5,...,2,4,6,...] → Output: Calculated efficiently
```

### 4. Single element array

```text
Input: [5] → Output: 0 (trivially valid)
```

<aside class="warning">

**Important:** Always check the even/odd count difference first to avoid unnecessary computation

</aside>

## Frequently Asked Questions

<details>
<summary>Why do we need two patterns?</summary>

There are two possible valid arrangements: starting with even or starting with odd. We must compute costs for both and choose the minimal one when both are feasible.

</details>

<details>
<summary>How does the inversion count relate to adjacent swaps?</summary>

The inversion count (number of out-of-order pairs) directly equals the minimum adjacent swaps needed to sort elements. Each swap fixes exactly one inversion.

</details>

<details>
<summary>Why not use bubble sort to count swaps directly?</summary>

Bubble sort is O(n²) which is inefficient for large inputs (n=10^5). Merge sort inversion counting is O(n log n).

</details>

<details>
<summary>Can we use a Fenwick tree for inversion counting?</summary>

Yes, Fenwick trees can count inversions in O(n log n), but merge sort is simpler and equally efficient for this problem.

</details>

<details>
<summary>How do we handle arrays with duplicate values?</summary>

The problem states all elements are distinct, so we don't need to handle duplicates. For duplicates, we'd need stable sorting.

</details>

<details>
<summary>Why is the feasibility check important?</summary>

It avoids unnecessary computation. If \|even - odd\| \> 1, no valid arrangement exists and we immediately return -1.

</details>

<details>
<summary>Can we solve with O(1) space?</summary>

No, we need O(n) space to store indices and position mappings. The merge sort recursion also uses O(log n) stack space.

</details>

<details>
<summary>What if the array has negative numbers?</summary>

Parity (even/odd) is defined for negative integers the same way as positives. The modulus operation works identically.

</details>

<details>
<summary>Why assign positions with 2*j and 2*j+1?</summary>

This creates a virtual target array where even and odd positions are interleaved. The exact values don't matter, only their relative ordering.

</details>

<details>
<summary>How does this preserve the relative order of elements?</summary>

We assign positions based on original indices, maintaining relative order within even and odd groups to minimize swaps.

</details>

<details>
<summary>Can we optimize further?</summary>

We could compute the inversion count without building the position array, but it wouldn't change the O(n log n) complexity.

</details>

<details>
<summary>Why use merge sort instead of quicksort?</summary>

Merge sort is stable and efficiently counts inversions during the merge process. Quicksort doesn't naturally count inversions.

</details>

<details>
<summary>How would you explain this to a beginner?</summary>

Imagine organizing books on a shelf: red covers (even) and blue covers (odd) must alternate. We first check if counts match (differ by ≤1), then calculate minimum adjacent swaps by tracking how far each book is from its ideal position.

</details>

<aside class="note">

**Final Recommendation:** The inversion count approach provides the optimal solution for this problem, efficiently handling large inputs while minimizing adjacent swaps.

</aside>

## Related Problems

- [3551. Minimum Swaps to Sort by Digit Sum](/Leetcode/3551-minimum-swaps-to-sort-by-digit-sum.html): count swaps with permutation cycles.
- [3542. Minimum Operations to Convert All Elements to Zero](/Leetcode/3542-minimum-operations-to-convert-all-elements-to-zero.html): group equal values with a monotonic stack.
- [838. Push Dominoes](/Leetcode/838-push-dominoes.html): follow forces from both sides of a string.
- [4099. Minimum Operations to Sort With Locked Indices](/Leetcode/4099-minimum-operations-to-sort-with-locked-indices.html): sort with positions that cannot move.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
