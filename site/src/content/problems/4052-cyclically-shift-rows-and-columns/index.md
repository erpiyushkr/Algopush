---
number: 4052
name: "Cyclically Shift Rows and Columns"
title: "LeetCode 4052: Cyclically Shift Rows and Columns Solution"
description: "LeetCode 4052: find where each cell of the result came from by undoing the column shift, then the row shift. O(n²) code in C++, Java and Python."
level: "easy"
topics: ["Arrays", "Matrix", "Simulation"]
sourceTopics: ["Array", "Matrix", "Simulation"]
contest: "Weekly Contest 519, Question 1"
leetcode: "https://leetcode.com/problems/cyclically-shift-rows-and-columns/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4052.png"
quick: {"ask": "Shift every row of a square grid to the left by its own amount, going around the edge. Then shift every column up by its own amount. Return the final grid.", "answer": "Go backwards from each cell of the result. Undo the column shift to find the row it came from. Then undo the shift of that row to find the column. Copy the value from there.", "insight": "Ask where a value came from, not where it goes."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n²)", "space": "O(n²)"}, {"heading": "Alternative: Do the Two Shifts", "name": "Do the Two Shifts", "note": "Alternative", "time": "O(n²)", "space": "O(n²)"}]
player: "table"
---

## The Problem in Brief

You get an `n × n` grid and two arrays. First, row `i` is moved `rowShift[i]` places to the left. A value that leaves on the left comes back on the right. After all rows, column `j` is moved `colShift[j]` places up in the same way, and values that leave at the top come back at the bottom.

Return the grid after both parts.

**Limits:** 1 ≤ n ≤ 10, all shifts are between 0 and n − 1.

<div class="cards">

<div class="card">

### Example 1

**Input:** `n = 2, grid = [[1, 2], [3, 4]], rowShift = [0, 0], colShift = [1, 0]`

**Output:** `[[3, 2], [1, 4]]`

Only the first column moves.

</div>

<div class="card">

### Example 2

**Input:** `n = 2, grid = [[1, 2], [3, 4]], rowShift = [1, 1], colShift = [0, 0]`

**Output:** `[[2, 1], [4, 3]]`

Both rows are swapped inside.

</div>

<div class="card">

### Example 3

**Input:** `n = 1, grid = [[7]], rowShift = [0], colShift = [0]`

**Output:** `[[7]]`

One cell cannot move.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/cyclically-shift-rows-and-columns/)

</aside>

## Key Insight

After a left shift by `k`, column `j` shows the value that was at column `j + k`. After an upward shift by `k`, row `i` shows the value that was at row `i + k`. The remainder after dividing by `n` handles the edge.

The column shifts came last, so they are undone first. That tells you the row before the column shift. Only then do you know which row shift to undo.

<aside class="warning">

**Common mistake: using the shift of the wrong row** The row shift belongs to the row where the value was before the column moved, not to the row where it ends. Calculate the old row first and use it as the index of `rowShift`.

</aside>

## Solution

### Steps

1. For each cell `(i, j)` of the result, calculate `r = (i + colShift[j]) % n`.
2. Then calculate `c = (j + rowShift[r]) % n`.
3. Copy `grid[r][c]` into the cell.
4. Return the new grid.

### Code

<!-- code: 1-solution -->

### Why It Works

Let `middle` be the grid after the row shifts. Then `result[i][j] = middle[(i + colShift[j]) % n][j]`, and `middle[r][j] = grid[r][(j + rowShift[r]) % n]`. Putting the second line into the first gives the formula in the steps. No middle grid has to be stored.

### Complexity

| Time | Space |
| --- | --- |
| O(n²) | O(n²) |

The space is the new grid itself.

## Step-by-Step Example

Take `n = 3, grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]], rowShift = [1, 0, 2], colShift = [0, 1, 1]`.

| Result cell | Row before | Column before | Value |
| --- | --- | --- | --- |
| (0, 0) | 0 + 0 = 0 | 0 + 1 = 1 | 2 |
| (0, 1) | 0 + 1 = 1 | 1 + 0 = 1 | 5 |
| (0, 2) | 0 + 1 = 1 | 2 + 0 = 2 | 6 |
| (1, 1) | 1 + 1 = 2 | 1 + 2 = 3, so 0 | 7 |
| (2, 2) | 2 + 1 = 3, so 0 | 2 + 1 = 3, so 0 | 1 |

## Alternative: Do the Two Shifts

Shift all rows, then turn the grid on its side, shift again and turn it back. In Python, slicing makes this very short.

<!-- code: 2-python-version -->

**Time:** O(n²). **Space:** O(n²).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 813 small inputs and checked against a separate simple solution. They were also run on 1 large input, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `n = 3, grid = [[1, 1, 1], [2, 2, 2], [3, 3, 3]], rowShift = [2, 1, 2], colShift = [0, 0, 0]` | `[[1, 1, 1], [2, 2, 2], [3, 3, 3]]` | Shifting equal values changes nothing |
| `n = 2, grid = [[1, 2], [3, 4]], rowShift = [1, 0], colShift = [1, 1]` | `[[3, 4], [2, 1]]` | All columns move together |

## FAQs

<details>
<summary>Can I shift the columns first?</summary>

No. The two parts do not give the same result in the other order, and the statement fixes the order.

</details>

<details>
<summary>Why is no "+ n" needed before the remainder?</summary>

We add the shifts, so the numbers are never negative. It is needed only if you calculate where a value goes, because then you subtract.

</details>

<details>
<summary>Can it be done in place?</summary>

Each row and each column can be rotated in place with three reversals. For a grid of at most 10 × 10 a new grid is simpler.

</details>

## Related Problems

- [73. Set Matrix Zeroes](/Leetcode/73-set-matrix-zeroes.html): the classic exercise for changing a whole matrix.
- [3537. Fill a Special Grid](/Leetcode/3537-fill-a-special-grid.html): fills a grid by following a rule.
- [4084. Last Visited Cell in a Directional Grid](/Leetcode/4084-last-visited-cell-in-a-directional-grid.html): reads a grid in an unusual order.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
