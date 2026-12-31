---
number: 3933
name: "Largest Local Values in a Matrix II"
title: "LeetCode 3933: Largest Local Values in a Matrix II Solution"
description: "LeetCode 3933: count the larger cells around each cell with one prefix sum table per value, then correct the corners. C++, Java and Python code."
level: "medium"
topics: ["Matrix", "Prefix Sum"]
sourceTopics: ["Array", "Matrix", "Prefix Sum"]
contest: "Weekly Contest 502, Question 3"
leetcode: "https://leetcode.com/problems/largest-local-values-in-a-matrix-ii/"
published: "2027-01-01"
updated: "2027-01-01"
image: "/img/problems/3933.png"
quick: {"ask": "Each non-zero cell with the value `x` looks at all cells up to `x` rows and `x` columns away, except the four outer corners. Count the cells that see no value greater than their own.", "answer": "For each value `x` in the matrix, build a prefix sum table that counts the cells greater than `x`. Then the number of larger cells in the square takes four look-ups. Subtract the corners that are larger.", "insight": "Cells with the same value have the same question, so they can share one table."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(V · m · n)", "space": "O(m · n)"}, {"heading": "Brute Force: Look at Every Cell in the Area", "name": "Look at Every Cell in the Area", "note": "Brute force", "time": "O(m² · n²)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

You get a matrix of non-negative integers. A cell with the value `x > 0` looks at the square that reaches `x` cells up, down, left and right. Parts outside the matrix are ignored. The four corners of the square, exactly `x` rows and `x` columns away, are ignored too.

If no other cell in this area is greater than `x`, the cell is a local maximum. Return the number of local maximums. Cells with 0 never count.

**Limits:** 1 ≤ rows, columns ≤ 200, 0 ≤ matrix\[i]\[j] ≤ 200.

<div class="cards">

<div class="card">

### Example 1

**Input:** `matrix = [[1, 5]]`

**Output:** `1`

The 1 sees the 5. Only the 5 is a local maximum.

</div>

<div class="card">

### Example 2

**Input:** `matrix = [[1, 0], [0, 9]]`

**Output:** `2`

The 9 is exactly at a corner for the 1, so the 1 does not see it.

</div>

<div class="card">

### Example 3

**Input:** `matrix = [[3, 3], [3, 0]]`

**Output:** `3`

Equal values do not disturb each other.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/largest-local-values-in-a-matrix-ii/)

</aside>

## Key Insight

Larger values look at larger squares. A cell with the value 100 looks at up to 40,000 cells. If many cells do this, it takes far too long.

But we do not need the cells themselves, only one number: how many of them are greater than `x`? For a fixed `x`, mark all greater cells with 1. The number of marks in any rectangle can be found with prefix sums in four steps. There are at most 200 different values, so there are at most 200 such tables.

<aside class="warning">

**Common mistake: treating the corners as part of the square** In the second example, the 9 is one row and one column away from the 1. That is a corner for `x = 1`, so it has to be left out.

</aside>

## Solution

### Steps

1. Go through all different values `x` of the matrix, except 0.
2. Build a prefix sum table over the marks "greater than `x`".
3. For each cell with the value `x`, cut its square at the border of the matrix and read the number of marks.
4. For each of the four corners that lies inside the matrix and is greater than `x`, subtract 1.
5. If the result is 0, count the cell.

### Code

<!-- code: 1-solution -->

### Why It Works

The prefix sums give the exact number of greater cells in the square, and the corners are the only cells of the square that must not count. If the corrected number is 0, no cell in the area is greater than `x`, which is the definition of a local maximum.

A square that is cut at the border loses only cells outside the matrix. A corner outside the matrix was never counted, so it is not subtracted.

### Complexity

| Time | Space |
| --- | --- |
| O(V · m · n) | O(m · n) |

`V` is the number of different values, at most 200. That is about 8 million steps for the largest input.

## Step-by-Step Example

Take `matrix = [[2, 0, 1], [0, 1, 0], [0, 1, 3]]`.

| Cell | Value | Greater cells in the area | Local maximum |
| --- | --- | --- | --- |
| (0, 0) | 2 | none, the 3 is a corner | yes |
| (0, 2) | 1 | none | yes |
| (1, 1) | 1 | none, the 2 and the 3 are corners | yes |
| (2, 1) | 1 | the 3 on its right | no |
| (2, 2) | 3 | none | yes |

Four of the five non-zero cells are local maximums.

## Brute Force: Look at Every Cell in the Area

For each non-zero cell, go through its square, skip the corners and stop at the first greater value. This is easy to write and good for checking, but it can take over a billion steps for a full matrix.

<!-- code: 2-python-version -->

**Time:** O(m² · n²). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 828 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `matrix = [[0]]` | `0` | A zero never counts |
| `matrix = [[7]]` | `1` | A single cell sees nothing greater |
| `matrix = [[2, 0, 0, 3]]` | `2` | The 3 is three columns away, too far for the 2 |

## FAQs

<details>
<summary>Can two neighbouring cells both be local maximums?</summary>

Yes, if they have the same value. Only a strictly greater value disturbs.

</details>

<details>
<summary>Why is there one table per value and not one per cell?</summary>

The marks depend only on `x`. All cells with the same value use the same marks, so they share one table.

</details>

<details>
<summary>Is the corner rule important for large values?</summary>

Yes. The corners are always the four outermost cells of the square, no matter how large `x` is.

</details>

## Related Problems

- [4016. Maximum Area of Two Non-Overlapping Square Submatrices](/Leetcode/4016-maximum-area-of-two-non-overlapping-square-submatrices.html): also answers questions about squares in a matrix.
- [3546. Equal Sum Grid Partition I](/Leetcode/3546-equal-sum-grid-partition-i.html): also uses sums over parts of a grid.
- [4088. Difference Between Peaks and Valleys](/Leetcode/4088-difference-between-peaks-and-valleys.html): also looks for peaks, in a simple list.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
