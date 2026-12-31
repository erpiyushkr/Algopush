---
number: 4016
name: "Maximum Area of Two Non-Overlapping Square Submatrices"
title: "LeetCode 4016: Maximum Area of Two Non-Overlapping Square Submatrices"
description: "LeetCode 4016: find the largest square at each cell, then compare only the outermost corners. O(mn) solution in C++, Java and Python, step by step."
level: "medium"
topics: ["Matrix", "Dynamic Programming", "Arrays"]
sourceTopics: ["Array", "Binary Search", "Dynamic Programming", "Matrix"]
contest: "Weekly Contest 514, Question 3"
leetcode: "https://leetcode.com/problems/maximum-area-of-two-non-overlapping-square-submatrices/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4016.png"
quick: {"ask": "Find two squares of the same size in a matrix of 0 and 1. Both may cover only 1s, and they must not share a cell. Return the largest possible area of one square, or 0.", "answer": "For each cell, calculate the side of the largest square of 1s that ends there. Two squares of side `k` are separate if their corners are at least `k` rows or `k` columns apart. So for each `k` only the first and last row and the first and last column matter.", "insight": "If any two squares of side `k` are far enough apart, the outermost ones are too."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(m · n)", "space": "O(m · n)"}, {"heading": "Brute Force: Compare All Pairs of Squares", "name": "Compare All Pairs of Squares", "note": "Brute force", "time": "O(k · m² · n²)", "space": "O(m · n)"}]
player: "table"
---

## The Problem in Brief

You get a matrix `mat` with `m` rows and `n` columns. A 1 is a usable cell. Choose two square blocks with the same side length `k` that contain only usable cells and do not overlap. They may touch.

Return the largest possible value of `k × k`. If there are no two such blocks, return 0.

**Limits:** 1 ≤ m, n ≤ 500, every cell is 0 or 1.

<div class="cards">

<div class="card">

### Example 1

**Input:** `mat = [[1, 1, 1, 1], [1, 1, 1, 1]]`

**Output:** `4`

Two squares of side 2 stand next to each other.

</div>

<div class="card">

### Example 2

**Input:** `mat = [[1, 1, 1], [1, 1, 1], [1, 1, 1]]`

**Output:** `1`

There are four squares of side 2, but each two of them overlap.

</div>

<div class="card">

### Example 3

**Input:** `mat = [[0, 1], [0, 0]]`

**Output:** `0`

One usable cell is not enough for two squares.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/maximum-area-of-two-non-overlapping-square-submatrices/)

</aside>

## Key Insight

Describe each square by its lower right corner. Two squares of side `k` overlap only if their corners are less than `k` rows apart **and** less than `k` columns apart. If one of the two distances is at least `k`, they are separate.

Now take all corners where a square of side `k` ends. If some pair is at least `k` rows apart, then the highest and the lowest corner are too. The same is true for the columns. Four numbers replace all pairs.

<aside class="warning">

**Common mistake: taking the two largest squares** The two largest squares often overlap. In a 3 × 3 block of 1s there are four squares of side 2, but no two of them are separate.

</aside>

## Solution

### Steps

1. For each cell with a 1, the side of the largest square ending there is 1 plus the smallest of the values above, to the left, and diagonally above to the left.
2. For each side length, store the first and last row and column where exactly this value appears.
3. Go through `k` from large to small and join these borders, because a larger square contains a square of side `k`.
4. If the rows or the columns are at least `k` apart, return `k × k`.
5. If no `k` works, return 0.

### Code

<!-- code: 1-solution -->

### Why It Works

A cell with the value `v` is the corner of a square of every side up to `v`. So the corners for side `k` are the cells with a value of at least `k`. Joining the borders from large to small collects exactly these cells.

The test with the outermost corners is correct in both directions: if it succeeds, the two outermost corners are a valid pair. If it fails, no pair is far enough apart.

### Complexity

| Time | Space |
| --- | --- |
| O(m · n) | O(m · n) |

The table is filled once, and the loop over `k` has at most min(m, n) steps. Two rows of the table would be enough to save memory.

## Step-by-Step Example

Take `mat = [[1, 1, 0, 0], [1, 1, 1, 1], [0, 0, 1, 1]]`.

The largest square that ends at each cell has this side:

| Row | Col 0 | Col 1 | Col 2 | Col 3 |
| --- | --- | --- | --- | --- |
| 0 | 1 | 1 | 0 | 0 |
| 1 | 1 | 2 | 1 | 1 |
| 2 | 0 | 0 | 1 | 2 |

For `k = 2` there are two corners, (1, 1) and (2, 3). The rows are only 1 apart, but the columns are 2 apart. So the squares do not overlap and the area is 4.

## Brute Force: Compare All Pairs of Squares

For each side length, collect every square of 1s and test each pair for a common cell. This is fine for tiny matrices.

<!-- code: 2-python-version -->

**Time:** O(k · m² · n²). **Space:** O(m · n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 659 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `mat = [[1]]` | `0` | One cell cannot hold two squares |
| `mat = [[1, 1]]` | `1` | Two single cells |
| `mat = [[1, 1], [1, 1], [1, 1], [1, 1]]` | `4` | The squares lie one below the other |

## FAQs

<details>
<summary>May the two squares touch each other?</summary>

Yes. They only must not share a cell. Corners that are exactly `k` apart are allowed.

</details>

<details>
<summary>Why does the loop start with the largest side?</summary>

The first side length that works is the answer, because every smaller one gives a smaller area.

</details>

<details>
<summary>Is binary search possible?</summary>

Yes. If side `k` works, then `k - 1` works as well. Testing one `k` takes O(mn), so binary search needs O(mn log min(m, n)).

</details>

## Related Problems

- [3619. Count Islands With Total Value Divisible by K](/Leetcode/3619-count-islands-with-total-value-divisible-by-k.html): also searches a grid for connected areas.
- [3938. Maximum Path Intersection Sum in a Grid](/Leetcode/3938-maximum-path-intersection-sum-in-a-grid.html): fills a table over a grid as well.
- [3546. Equal Sum Grid Partition I](/Leetcode/3546-equal-sum-grid-partition-i.html): splits a grid into two separate parts.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
