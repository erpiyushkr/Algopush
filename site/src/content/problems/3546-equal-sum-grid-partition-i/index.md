---
number: 3546
name: "Equal Sum Grid Partition I"
title: "LeetCode 3546 | Equal Sum Grid Partition I"
description: "LeetCode 3546: Learn efficient methods to partition grids into equal sums. Detailed analysis with matrix traversal techniques and Python/Java/C++ code."
level: "medium"
topics: ["Matrix", "Prefix Sum", "Arrays"]
sourceTopics: ["Matrix", "Prefix Sum", "Array Manipulation"]
companies: ["Microsoft", "Amazon", "Oracle"]
leetcode: "https://leetcode.com/problems/equal-sum-grid-partition-i/"
published: "2025-05-15"
updated: "2026-12-27"
image: "/Leetcode/Images/3546.png"
imageAlt: "Grid partition visualization"
quick: {"ask": "Given an m x n matrix of positive integers, determine if a single horizontal or vertical cut can split the grid into two non-empty parts with equal sums.", "answer": "Calculate total sum, row sums, and column sums in a single pass, then check prefix sums efficiently."}
recommended: 3
approaches: [{"heading": "Approach 1: Brute Force Checking", "name": "Brute Force Checking", "time": "O(m²n + n²m)", "space": "O(1)"}, {"heading": "Approach 2: Original Prefix Sum", "name": "Original Prefix Sum", "time": "O(3m\\*n)", "space": "O(max(m,n))"}, {"heading": "Approach 3: Optimized Prefix Sum with Precomputation", "name": "Optimized Prefix Sum with Precomputation", "time": "O(m\\*n)", "space": "O(m + n)"}]
---

<aside class="tip">

**Key Insight:** The solution requires calculating prefix sums efficiently and understanding parity conditions for equal partitioning.

</aside>

## Problem Statement

Given an m x n matrix of positive integers, determine if a single horizontal or vertical cut can split the grid into two non-empty parts with equal sums.

### Example 1

```text
Input: grid = [[1,4],[2,3]]
Output: true
Explanation: Horizontal cut after first row creates two parts with sum 5 each
```

### Example 2

```text
Input: grid = [[1,3],[2,4]]
Output: false
Explanation: No valid cut exists
```

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/equal-sum-grid-partition-i/)

</aside>

## Approach 1: Brute Force Checking

Check all possible horizontal and vertical cuts by calculating partition sums directly.

### Algorithm Steps

1. Calculate total sum of all elements
2. Return false if total is odd
3. Check every possible horizontal cut position
4. Check every possible vertical cut position

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(m²n + n²m) | O(1) |

<!-- code: 1-brute-force-solution -->

<aside class="note">

**Use Case:** Only suitable for small grids (m,n \< 50) due to quadratic complexity

</aside>

## Approach 2: Original Prefix Sum

Initial implementation with separate sum calculations for rows and columns.

### Algorithm Steps

1. Calculate total sum in first pass
2. Compute row sums in second pass
3. Compute column sums in third pass
4. Check prefix sums for valid partitions

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(3m\*n) | O(max(m,n)) |

<!-- code: 2-original-solution -->

<aside class="note">

**Note:** This approach uses three separate loops leading to higher constant factors

</aside>

## Approach 3: Optimized Prefix Sum with Precomputation

Calculate total sum, row sums, and column sums in a single pass, then check prefix sums efficiently.

### Algorithm Steps

1. Compute total sum, row sums, and column sums in one loop
2. Return false if total is odd
3. Check horizontal cuts using precomputed row sums
4. Check vertical cuts using precomputed column sums

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(m\*n) | O(m + n) |

<!-- code: 3-optimal-solution -->

<aside class="note">

**Optimization Insight:** Precompute row and column sums during total calculation to eliminate redundant loops. This reduces time complexity from O(3mn) to O(mn).

</aside>

## Approach Comparison

| Approach | Time | Space | Best For |
| --- | --- | --- | --- |
| Brute Force | O(m²n + n²m) | O(1) | Small grids (m,n \< 50) |
| Original Prefix Sum | O(3m\*n) | O(max(m,n)) | Medium grids |
| Optimized Prefix Sum | O(m\*n) | O(m + n) | Large grids (m,n \> 10³) |

<aside class="warning">

**Important:** The vertical cut check must be skipped for single-column grids to avoid invalid partitions.

</aside>

## Walkthrough: grid = \[\[2,1,1\],\[3,1,2\]\]

The total is 10, so each part must have the sum 5.

| Cut | Sum of the first part | Equal to 5? |
| --- | --- | --- |
| Below row 0 | 2 + 1 + 1 = 4 | No |
| After column 0 | 2 + 3 = 5 | Yes, return true |

The parts are the column 2, 3 and the remaining four cells with 1 + 1 + 1 + 2 = 5.

## Why This Works

A cut always goes through the complete grid. So a part is a set of whole rows or whole columns, and its sum is a running total of row sums or column sums. There are only m + n − 2 cuts to test.

## Common Mistake: Trusting an even total

An even total is required, but it does not guarantee a cut. The grid `[[1,3],[2,4]]` has the total 10, and none of its two cuts gives 5.

## Edge Case Analysis

### 1. Single Row Grid

```text
Input: [[1,1]] → Output: true (vertical cut)
```

### 2. Single Column Grid

```text
Input: [[2],[2]] → Output: true (horizontal cut)
```

### 3. Minimum Valid Grid

```text
Input: [[1,1]] → Output: true
```

<aside class="danger">

**Pitfall:** Always verify cuts don't create empty sections (check i != m-1 and j != n-1).

</aside>

## Frequently Asked Questions

<details>
<summary>1. Why check total parity first?</summary>

Odd totals can't be split into two equal integer sums, providing early exit.

</details>

<details>
<summary>2. How to handle empty sections?</summary>

We ensure cuts aren't at grid edges using i != m-1 and j != n-1 checks.

</details>

<details>
<summary>3. Why process rows before columns?</summary>

Row checks often complete faster, enabling early returns for better performance.

</details>

<details>
<summary>4. How does column sum calculation work?</summary>

We transpose the grid and sum columns using list comprehensions for efficiency.

</details>

<details>
<summary>5. What's the maximum grid size handled?</summary>

Efficiently handles max constraints (m\*n ≤ 1e5) with linear time complexity.

</details>

<details>
<summary>6. Can we optimize space further?</summary>

Yes by calculating column sums during iteration, but complicates code structure.

</details>

<details>
<summary>7. How to verify correct partitioning?</summary>

Verify sum(left/top) = sum(right/bottom) = total/2 with non-empty sections.

</details>

<details>
<summary>8. Why use prefix sums?</summary>

Allows O(1) sum comparison after each row/column instead of recalculating.

</details>

<details>
<summary>9. Handle varying row lengths?</summary>

Problem constraints ensure rectangular grids (all rows same length).

</details>

<details>
<summary>10. Real-world applications?</summary>

Data partitioning, load balancing, and resource allocation systems.

</details>

<aside class="note">

**Final Analysis:** This problem demonstrates efficient matrix traversal techniques and mathematical optimization for partition problems. The solution leverages prefix sums and early termination checks to achieve optimal performance.

</aside>

## Related Problems

- [3432. Count Partitions with Even Sum Difference](/Leetcode/3432-count-partitions-with-even-sum-difference.html): split an array with prefix sums and parity.
- [73. Set Matrix Zeroes](/Leetcode/73-set-matrix-zeroes.html): mark rows and columns inside the matrix.
- [3537. Fill a Special Grid](/Leetcode/3537-fill-a-special-grid.html): fill a grid quadrant by quadrant.
- [4035. Maximum Valid Split Positions I](/Leetcode/4035-maximum-valid-split-positions-i.html): compare gcds on both sides of a cut.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
