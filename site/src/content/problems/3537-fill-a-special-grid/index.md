---
number: 3537
name: "Fill a Special Grid"
title: "LeetCode 3537 | Fill a Special Grid"
description: "Solve the Special Grid problem using recursive quadrant filling and mathematical patterns. Complete solutions in C++, Java, and Python."
level: "medium"
topics: ["Recursion", "Matrix"]
sourceTopics: ["Recursion", "Matrix Manipulation"]
companies: ["Microsoft", "Meta", "NVIDIA"]
leetcode: "https://leetcode.com/problems/fill-a-special-grid/"
published: "2025-05-05"
updated: "2026-12-27"
image: "/Leetcode/Images/3537.png"
imageAlt: "Special Grid visualization"
quick: {"ask": "Construct a 2<sup>N</sup> x 2<sup>N</sup> grid where each quadrant follows strict ordering rules recursively. Numbers must range from 0 to 2<sup>2N</sup> - 1.", "answer": "Divide grid into quadrants and fill recursively following the ordering rules."}
recommended: 1
approaches: [{"heading": "Approach 1: Recursive Quadrant Filling", "name": "Recursive Quadrant Filling", "time": "O(4<sup>N</sup>)", "space": "O(4<sup>N</sup>)"}, {"heading": "Approach 2: Mathematical Pattern Construction", "name": "Mathematical Pattern Construction", "time": "O(4<sup>N</sup>)", "space": "O(4<sup>N</sup>)"}]
---

<aside class="tip">

**Pro Tip:** This problem requires understanding of recursive quadrant filling and mathematical patterns. Optimal solutions run in O(4^N) time complexity.

</aside>

## Problem Statement

Construct a 2<sup>N</sup> x 2<sup>N</sup> grid where each quadrant follows strict ordering rules recursively. Numbers must range from 0 to 2<sup>2N</sup> - 1.

### Example 1

```text
Input: N = 1
Output: [[3,0],[2,1]]
Explanation: Quadrants ordered as 0 < 1 < 2 < 3
```

### Example 2

```text
Input: N = 2
Output: [[15,12,3,0],[14,13,2,1],[11,8,7,4],[10,9,6,5]]
Explanation: Each quadrant maintains required ordering recursively
```

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/fill-a-special-grid/)

</aside>

## Approach 1: Recursive Quadrant Filling

Divide grid into quadrants and fill recursively following the ordering rules.

### Algorithm Steps

1. Base case: 1x1 grid contains 0
2. For larger grids:
   - Divide into four 2<sup>N-1</sup> x 2<sup>N-1</sup> quadrants
   - Fill quadrants in reverse order (TR → BR → BL → TL)
   - Offset values based on quadrant position

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(4<sup>N</sup>) | O(4<sup>N</sup>) |

<!-- code: 1-recursive-solution -->

<aside class="note">

**Implementation Note:** This recursive approach fills quadrants in reverse order (TR → BR → BL → TL) with appropriate value offsets to maintain ordering.

</aside>

## Approach 2: Mathematical Pattern Construction

Use bit manipulation and coordinate patterns to calculate values directly.

### Algorithm Steps

1. For each cell (i,j):
   - Determine quadrant level
   - Calculate value based on quadrant position
   - Use bitwise operations to mirror coordinates

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(4<sup>N</sup>) | O(4<sup>N</sup>) |

<!-- code: 2-mathematical-solution -->

<aside class="note">

**Implementation Note:** This mathematical approach uses bitwise operations to calculate cell values directly based on their coordinates, avoiding recursion.

</aside>

## Walkthrough: One Cell for N = 2

Calculate the cell in row 2 and column 1 with the second method. In binary, the row is 10 and the column is 01.

| Level | Row bit | Column bit | Quadrant | Digit | Value so far |
| --- | --- | --- | --- | --- | --- |
| Outer 4 × 4 | 1 | 0 | Bottom left | 2 | 2 |
| Inner 2 × 2 | 0 | 1 | Top right | 0 | 2 × 4 + 0 = 8 |

The grid in Example 2 has an 8 at this position.

## Why This Works

The four quadrants get the numbers 0 to 3 in the order top right, bottom right, bottom left, top left. Each level adds one digit in base 4. The outer quadrant is the most important digit, so all numbers of one quadrant are smaller than all numbers of the next one.

## Common Mistake: Using the side length as the offset

A quadrant with side length `half` holds `half × half` numbers. The next quadrant has to start that much higher. Adding only `half` creates duplicates as soon as N is 2 or more.

## Edge Cases and Special Considerations

Key edge cases to consider when implementing your solution:

### 1. Base Case (N=0)

<pre><code><b>Input:</b> 0 → <b>Output:</b> [[0]]
<b>Explanation:</b> Single cell grid with value 0</code></pre>

### 2. N=1 Verification

<pre><code><b>Input:</b> 1 → <b>Output:</b> [[3,0],[2,1]]
<b>Explanation:</b> Verify quadrant ordering TR=0, BR=1, BL=2, TL=3</code></pre>

### 3. Large N Values

<pre><code><b>Input:</b> 3 → <b>Output:</b> 8x8 grid
<b>Explanation:</b> Ensure recursive pattern holds for deep nesting</code></pre>

<aside class="warning">

**Important:** Test all quadrant boundaries and ensure recursive calls maintain proper offset calculations.

</aside>

## Frequently Asked Questions

<details>
<summary>1. Why does the recursive approach work?</summary>

The recursive approach maintains the quadrant ordering by assigning value ranges that ensure each quadrant's maximum is less than the next quadrant's minimum.

</details>

<details>
<summary>2. How does the mathematical solution work?</summary>

At each level, one bit of the row (x) and one bit of the column (y) identify the quadrant. In the right half (y = 1) the quadrant order is x, giving 0 on top and 1 below. In the left half (y = 0) it is 3 - x, giving 3 on top and 2 below. Each level adds two bits to the value.

</details>

<details>
<summary>3. Can we optimize further?</summary>

Both approaches are optimal for their paradigms. The mathematical solution avoids recursion stack overhead but may be harder to understand.

</details>

<details>
<summary>4. How to handle very large N?</summary>

The constraints limit N to 10, which is a 1024 × 1024 grid. Both approaches write each cell once, so they handle that easily.

</details>

<details>
<summary>5. Why reverse order in recursion?</summary>

Filling TR first ensures smaller values are placed first, followed by larger values in subsequent quadrants to maintain the required ordering.

</details>

<aside class="note">

**Final Thoughts:** This problem demonstrates beautiful recursive patterns and mathematical relationships in grid construction. The recursive approach is more intuitive, while the mathematical solution offers deeper insights into bit manipulation patterns.

</aside>

## Related Problems

- [73. Set Matrix Zeroes](/Leetcode/73-set-matrix-zeroes.html): mark rows and columns inside the matrix.
- [3546. Equal Sum Grid Partition I](/Leetcode/3546-equal-sum-grid-partition-i.html): cut a grid with row and column sums.
- [4022. K-th Digit in Infinite String](/Leetcode/4022-k-th-digit-in-infinite-string.html): locate a digit in an endless string.
- [4084. Last Visited Cell in a Directional Grid](/Leetcode/4084-last-visited-cell-in-a-directional-grid.html): follow directions through a grid.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
