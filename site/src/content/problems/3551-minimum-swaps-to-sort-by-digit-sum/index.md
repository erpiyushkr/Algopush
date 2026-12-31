---
number: 3551
name: "Minimum Swaps to Sort by Digit Sum"
title: "Leetcode 3551 | Minimum Swaps to Sort by Digit Sum"
description: "LeetCode 3551, Minimum Swaps to Sort by Digit Sum: sort, then follow the cycles. A cycle of length L needs L - 1 swaps. Animated steps, C++, Java and Python code."
level: "medium"
topics: ["Sorting", "Graphs"]
sourceTopics: ["Sorting", "Cycle Detection", "Graph Theory"]
companies: ["Google", "Amazon", "Goldman Sachs"]
leetcode: "https://leetcode.com/problems/minimum-swaps-to-sort-by-digit-sum/"
published: "2025-05-19"
updated: "2026-12-31"
image: "/img/problems/3551.png"
quick: {"ask": "Given an array of distinct positive integers, sort them based on digit sums (ascending). Return minimum swaps needed.", "answer": "Sort the numbers by digit sum, and by value when the sums are equal. Then follow where each number has to go. A cycle of length L needs L − 1 swaps."}
recommended: 1
player: "table"
approaches: [{"heading": "Approach 1: Cycle Detection (Optimal)", "name": "Cycle Detection", "note": "Optimal", "time": "O(n log n)", "space": "O(n)"}, {"heading": "Approach 2: Position Mapping with Hash Table", "name": "Position Mapping with Hash Table", "time": "O(n log n)", "space": "O(n)"}]
---

## Problem Statement

Given an array of distinct positive integers, sort them based on digit sums (ascending). If two numbers have the same digit sum, the smaller number comes first. Return minimum swaps needed.

### Example 1

```text
Input: [37,100] → Output: 1
Explanation: Swap 37 and 100 after computing sums (10 vs 1)
```

### Example 2

```text
Input: [22,14,33,7] → Output: 0
Explanation: Already in correct order
```

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/minimum-swaps-to-sort-by-digit-sum/)

</aside>

## Approach 1: Cycle Detection (Optimal)

Sort the numbers by digit sum, and by value when the sums are equal. Then follow where each number has to go. A cycle of length L needs L − 1 swaps.

### Algorithm Steps

1. Create augmented array with original indices
2. Sort based on digit sum and value
3. Track visited nodes to detect cycles
4. Calculate swaps using cycle size formula: (cycle length - 1)

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n log n) | O(n) |

<!-- code: 1-cycle-detection-solution -->

<aside class="tip">

**Optimization Insight:** Cycle detection reduces the problem to counting permutation cycles, providing O(n) time complexity after sorting.

</aside>

## Approach 2: Position Mapping with Hash Table

Alternative implementation using hash map for position tracking and in-place swaps.

### Algorithm Steps

1. Create a sorted copy with original indices
2. Build position map from original to sorted indices
3. Perform swaps until elements reach correct positions
4. Count swaps during correction process

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n log n) | O(n) |

<!-- code: 2-hash-map-solution -->

<aside class="warning">

**Note:** This approach modifies the original array and has higher constant factors due to hash map operations.

</aside>

## Approach Comparison

| Approach | Time | Space | Best Case |
| --- | --- | --- | --- |
| Cycle Detection | O(n log n) | O(n) | Large n with many cycles |
| Position Mapping | O(n log n) | O(n) | Small n with few swaps |

<aside class="danger">

**Important:** Both approaches have same asymptotic complexity but cycle detection is generally more efficient for large inputs.

</aside>

## Walkthrough: nums = \[52,3,20,111\]

The digit sums are 7, 3, 2 and 3. The sorted order is 20, 3, 111, 52. The numbers 3 and 111 have the same digit sum, so the smaller one comes first.

| Number | Index now | Target index |
| --- | --- | --- |
| 52 | 0 | 3 |
| 3 | 1 | 1 |
| 20 | 2 | 0 |
| 111 | 3 | 2 |

Follow the targets: 0 goes to 3, 3 goes to 2, and 2 goes back to 0. This is one cycle of length 3 and needs 2 swaps. The number 3 is already in place. The answer is 2.

## Why This Works

One swap can put at least one element of a cycle into its final place. The last swap of a cycle fixes two elements at once, so a cycle of length k needs k − 1 swaps. Swapping between two cycles only joins them and never helps.

## Common Mistake: Counting adjacent swaps

Any two elements may be swapped here, not only neighbours. Bubble sort or counting inversions gives 4 for this example instead of 2.

## Edge Cases

### 1. Single Element

```text
Input: [5] → Output: 0
```

### 2. All Elements in Reverse Order

```text
Input: [99, 18, 10] → Output: 1
Digit sums are 18, 9 and 1, so swapping the first and last elements sorts the array
```

### 3. Multiple Same Digit Sums

```text
Input: [19, 28, 37] → Output: 0 (sorted by value)
```

<aside class="tip">

**Testing Tip:** Always verify cases where multiple elements have identical digit sums but different values.

</aside>

## Frequently Asked Questions

<details>
<summary>Why does cycle detection work for swaps?</summary>

Each cycle of length k requires (k-1) swaps to fix, as elements can be rotated into place.

</details>

<details>
<summary>How to handle numbers with leading zeros?</summary>

Problem states nums\[i\] are positive integers, so leading zeros don't exist in inputs.

</details>

<details>
<summary>Can we optimize digit sum calculation?</summary>

Memoization can help if numbers repeat, but problem states distinct numbers.

</details>

<details>
<summary>What if multiple elements have same value?</summary>

Constraints specify distinct positive integers, so values are unique.

</details>

<details>
<summary>Why use original index tracking?</summary>

To map where each element needs to go in the sorted permutation.

</details>

<details>
<summary>How does the hash map approach differ?</summary>

It performs actual swaps but has higher constant factors due to map lookups.

</details>

<details>
<summary>What's the maximum possible swaps?</summary>

Worst case is n-1 swaps (single cycle of length n).

</details>

<details>
<summary>Can we use Union-Find for cycle detection?</summary>

Possible but unnecessary complexity for this problem.

</details>

<details>
<summary>How to handle very large numbers?</summary>

Digit sum calculation remains O(digits) which is manageable for 1e9 (max 10 digits).

</details>

<details>
<summary>Why sort by value for equal sums?</summary>

Problem requires smaller numbers to appear first when sums are equal.

</details>

<aside class="note">

Count the cycles and you have the answer: a cycle of length L needs L − 1 swaps.

</aside>

## Related Problems

- [3550. Smallest Index With Digit Sum Equal to Index](/Leetcode/3550-smallest-index-with-digit-sum-equal-to-index.html): compare digit sums with indices.
- [1920. Build Array from Permutation](/Leetcode/1920-build-array-from-permutation.html): store two values in one array cell.
- [3587. Minimum Adjacent Swaps to Alternate Parity](/Leetcode/3587-minimum-adjacent-swaps-to-alternate-parity.html): move odd and even numbers with few swaps.
- [4099. Minimum Operations to Sort With Locked Indices](/Leetcode/4099-minimum-operations-to-sort-with-locked-indices.html): sort with positions that cannot move.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
