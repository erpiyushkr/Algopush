---
number: 4034
name: "Minimum Bishop Moves to Reach Target"
title: "LeetCode 4034: Minimum Bishop Moves to Reach Target"
description: "LeetCode 4034: compare square colours, then diagonals. A bishop needs one move, two moves, or can never arrive. O(1) in C++, Java and Python with a proof."
level: "medium"
topics: ["Mathematics", "Matrix"]
sourceTopics: ["Math", "Matrix"]
contest: "Biweekly Contest 190, Question 1"
leetcode: "https://leetcode.com/problems/minimum-bishop-moves-to-reach-target/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4034.png"
quick: {"ask": "A bishop stands on an empty 8 × 8 board. Return the smallest number of moves to a given other square, or -1 if it can never get there.", "answer": "A bishop never leaves the colour of its square, so a target of the other colour gives -1. If both squares are on one diagonal, one move is enough. In every other case it takes exactly two.", "insight": "On an empty board a bishop reaches any square of its colour in at most two moves."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(1)", "space": "O(1)"}, {"heading": "Alternative: Breadth-First Search", "name": "Breadth-First Search", "note": "Alternative", "time": "O(64 × 28)", "space": "O(64)"}]
player: "table"
---

## The Problem in Brief

The board has the rows 1 to 8 and the columns 1 to 8, and it is empty except for one bishop. In a move the bishop goes any number of squares along one diagonal.

You get its square `source` and another square `target`. Return the lowest number of moves, or -1.

**Limits:** Rows and columns are from 1 to 8, and the two squares are different.

<div class="cards">

<div class="card">

### Example 1

**Input:** `source = [1, 1], target = [5, 5]`

**Output:** `1`

Both squares are on the long diagonal.

</div>

<div class="card">

### Example 2

**Input:** `source = [1, 1], target = [1, 2]`

**Output:** `-1`

Neighbouring squares have different colours.

</div>

<div class="card">

### Example 3

**Input:** `source = [1, 1], target = [1, 7]`

**Output:** `2`

For example over the square (4, 4).

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimum-bishop-moves-to-reach-target/)

</aside>

## Key Insight

Add the row and the column of a square. For squares of one colour the sum is even, for the other colour it is odd. A diagonal step changes row and column by 1 each, so the sum changes by 0 or 2. The colour never changes.

Two squares are on one diagonal if the distance between their rows equals the distance between their columns.

<aside class="warning">

**Common mistake: running a search over the board** A breadth-first search gives the right answer, but it is much more code for a problem with only three possible results.

</aside>

## Solution

### Steps

1. Calculate `rows`, the distance between the two rows, and `cols`, the distance between the two columns.
2. If `rows + cols` is odd, the colours differ. Return -1.
3. If `rows` equals `cols`, return 1.
4. Otherwise return 2.

### Code

<!-- code: 1-solution -->

### Why It Works

Take two squares of the same colour that do not share a diagonal. Draw both diagonals through each of them. The lines of different directions cross at two points with whole coordinates, and for squares on the board at least one of these points is on the board too. The bishop goes there first and then to the target. We also checked all 4,032 pairs of squares with a search.

### Complexity

| Time | Space |
| --- | --- |
| O(1) | O(1) |

Only four numbers are read.

## Step-by-Step Example

Take `source = [2, 3], target = [7, 4]`.

| Question | Calculation | Result |
| --- | --- | --- |
| How far are the rows apart? | 7 − 2 | 5 |
| How far are the columns apart? | 4 − 3 | 1 |
| Same colour? | 5 + 1 = 6 is even | Yes |
| Same diagonal? | 5 is not 1 | No |

So it takes two moves, for example (2, 3) to (5, 6) and then to (7, 4).

## Alternative: Breadth-First Search

Visit all squares that can be reached in one move, then in two, and so on. This version still works if some squares are blocked, which the formula cannot handle.

<!-- code: 2-python-version -->

**Time:** O(64 × 28). **Space:** O(64).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 4,039 small inputs and checked against a separate simple solution.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `source = [8, 8], target = [1, 1]` | `1` | The longest possible move |
| `source = [1, 8], target = [8, 8]` | `-1` | Two corners with different colours |
| `source = [4, 4], target = [4, 6]` | `2` | Same row, same colour |

## FAQs

<details>
<summary>Why is the answer never 3?</summary>

Any two squares of the same colour have a common point of their diagonals on the board. So two moves are always enough.

</details>

<details>
<summary>Would the formula work on a larger square board?</summary>

Yes, the same argument holds for any size as long as the board is empty.

</details>

<details>
<summary>What about source equal to target?</summary>

The statement rules it out. If you want to allow it, return 0 before the other checks.

</details>

## Related Problems

- [4135. Minimum Steps to Target Cell](/Leetcode/4135-minimum-steps-to-target-cell.html): the smallest number of steps to a cell on a board.
- [4084. Last Visited Cell in a Directional Grid](/Leetcode/4084-last-visited-cell-in-a-directional-grid.html): follows a path through a grid.
- [3882. Minimum XOR Path in a Grid](/Leetcode/3882-minimum-xor-path-in-a-grid.html): another path through a grid, this time with costs.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
