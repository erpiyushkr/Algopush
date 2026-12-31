---
number: 3938
name: "Maximum Path Intersection Sum in a Grid"
title: "LeetCode 3938: Maximum Path Intersection Sum in a Grid"
description: "LeetCode 3938: two crossing paths share one straight line, so search the best row or column piece. O(mn) Kadane code in C++, Java and Python."
level: "medium"
topics: ["Matrix", "Dynamic Programming"]
sourceTopics: ["Array", "Dynamic Programming", "Matrix", "Prefix Sum"]
contest: "Biweekly Contest 183, Question 3"
leetcode: "https://leetcode.com/problems/maximum-path-intersection-sum-in-a-grid/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/3938.png"
quick: {"ask": "One player walks from the top left to the bottom right, moving right or down. The other walks from the bottom left to the top right, moving right or up. Return the largest possible sum of the cells they share.", "answer": "The shared cells always form one straight piece of a row or a column. A piece of at least two cells is always possible. A single cell is possible only if it is not on the border. Find the best piece with Kadane's method.", "insight": "One player only goes down and the other only up, so together they can move in one direction only."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(m · n)", "space": "O(n)"}, {"heading": "Brute Force: Try All Pairs of Paths", "name": "Try All Pairs of Paths", "note": "Brute force", "time": "exponential", "space": "exponential"}]
player: "table"
---

## The Problem in Brief

You get a grid with `m` rows and `n` columns, and the values can be negative. Player 1 goes from the top left cell to the bottom right cell with steps to the right and down. Player 2 goes from the bottom left cell to the top right cell with steps to the right and up.

A cell is shared if both paths contain it. Choose both paths so that the sum of all shared cells is as large as possible, and return this sum.

**Limits:** 2 ≤ m, n ≤ 1000, 4 ≤ m × n ≤ 5 × 10<sup>5</sup>, -100 ≤ grid\[i]\[j] ≤ 100.

<div class="cards">

<div class="card">

### Example 1

**Input:** `grid = [[5, -9], [-9, -9]]`

**Output:** `-4`

The 5 alone is not possible. Two cells are always shared here.

</div>

<div class="card">

### Example 2

**Input:** `grid = [[-1, -1, -1], [-1, 6, -1], [-1, -1, -1]]`

**Output:** `6`

The paths cross only in the middle cell.

</div>

<div class="card">

### Example 3

**Input:** `grid = [[1, 2, 3], [0, 0, 0]]`

**Output:** `6`

Both players walk along the whole top row.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/maximum-path-intersection-sum-in-a-grid/)

</aside>

## Key Insight

Suppose both players stand on the same cell. If both go right, they stay together. If one goes down or the other goes up, they separate, and after that player 1 is below or player 2 is above, so they never meet again.

They can also meet head-on in a column: player 1 comes from above, player 2 from below, and they pass through the same cells in opposite directions. So the shared cells are one straight line, either in a row or in a column. The task is now to find the best line, and Kadane's method does this.

<aside class="warning">

**Common mistake: allowing a single cell on the border** On the border, one direction is missing. In the top row both players have to leave to the right, or one of them steps on a cell the other one has used. So a single shared cell must have neighbours on all four sides.

</aside>

## Solution

### Steps

1. For each row and each column, keep `run`, the best sum of a line that ends at the current cell.
2. A line with at least two cells that ends here has the sum `run` of the cell before plus the current value. Compare it with the answer.
3. Update `run` to the current value plus the larger of the old `run` and 0.
4. If the cell is not on the border, compare its own value with the answer too.
5. Return the answer.

### Code

<!-- code: 1-solution -->

### Why It Works

Both directions of the claim matter. Shared cells always form one line, as explained above. And every allowed line can be reached: for a piece of a row, player 1 enters from above or along the row and leaves downwards, while player 2 enters from below and leaves upwards. For a column it is the same picture, turned by 90 degrees.

This border rule was also checked by comparing with all pairs of paths on small grids.

### Complexity

| Time | Space |
| --- | --- |
| O(m · n) | O(n) |

One `run` value for the current row and one for each column are stored.

## Step-by-Step Example

Take `grid = [[2, -1, 3], [-4, 5, -2], [1, 4, -6]]`.

| Line | Cells | Sum |
| --- | --- | --- |
| Best in row 0 | 2, -1, 3 | 4 |
| Best in row 1 | 5, -2 | 3 |
| Best in row 2 | 1, 4 | 5 |
| Best in column 1 | 5, 4 | 9 |
| Middle cell alone | 5 | 5 |

The other columns are worse. The best line is 5 and 4 in the middle column.

## Brute Force: Try All Pairs of Paths

List all paths of both players and compare each pair. This is only possible for tiny grids, but it follows the statement directly.

<!-- code: 2-python-version -->

**Time:** exponential. **Space:** exponential.

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 507 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `grid = [[-1, -2], [-3, -4]]` | `-3` | With negative values the loss must be small |
| `grid = [[1, 1], [1, 1]]` | `2` | Never more than one line |
| `grid = [[0, 0, 0], [0, -5, 0], [0, 0, 0]]` | `0` | Meet on the border instead |

## FAQs

<details>
<summary>Can the players avoid each other completely?</summary>

No. One path connects the top left with the bottom right, the other one the bottom left with the top right. They always cross in at least one cell.

</details>

<details>
<summary>Why does the length matter for Kadane's method?</summary>

The usual version also accepts a single cell. Here a line needs two cells, so the answer is updated with the value of `run` before the current cell.

</details>

<details>
<summary>Why can the shared cells not turn a corner?</summary>

After a common step to the right, only player 1 can go down. Player 2 cannot follow. The same is true for going up.

</details>

## Related Problems

- [3976. Maximum Subarray Sum After Multiplier](/Leetcode/3976-maximum-subarray-sum-after-multiplier.html): also looks for the best subarray sum.
- [3882. Minimum XOR Path in a Grid](/Leetcode/3882-minimum-xor-path-in-a-grid.html): also asks for a path through a grid.
- [4016. Maximum Area of Two Non-Overlapping Square Submatrices](/Leetcode/4016-maximum-area-of-two-non-overlapping-square-submatrices.html): also fills a table over a grid.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
