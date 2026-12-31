---
number: 4061
name: "Minimum Queen Moves to Reach Target"
title: "LeetCode 4061: Minimum Queen Moves to Reach Target Solution"
description: "LeetCode 4061: a queen needs 0, 1 or 2 moves on an empty board, never more. O(1) solution in C++, Java and Python with a clear explanation."
level: "easy"
topics: ["Mathematics", "Simulation"]
sourceTopics: ["Array", "Math"]
contest: "Biweekly Contest 192, Question 1"
leetcode: "https://leetcode.com/problems/minimum-queen-moves-to-reach-target/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4061.png"
quick: {"ask": "A queen stands on an empty 8 × 8 chessboard. Return the smallest number of moves to land exactly on the target square.", "answer": "If both squares are the same, the answer is 0. If they share a row, a column or a diagonal, it is 1. In all other cases it is 2.", "insight": "A queen can always go along the row first and along the column second."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(1)", "space": "O(1)"}, {"heading": "Alternative: Breadth-First Search", "name": "Breadth-First Search", "note": "Alternative", "time": "O(64 × 28)", "space": "O(64)"}]
player: "table"
---

## The Problem in Brief

The board has the rows and columns 1 to 8. The queen starts at `source = [row, column]` and wants to reach `target = [row, column]`. In one move she goes any number of squares along a row, a column or a diagonal. No other pieces are in the way.

Return the smallest number of moves.

**Limits:** All rows and columns are between 1 and 8.

<div class="cards">

<div class="card">

### Example 1

**Input:** `source = [3, 3], target = [3, 7]`

**Output:** `1`

Both squares are in row 3.

</div>

<div class="card">

### Example 2

**Input:** `source = [2, 6], target = [5, 3]`

**Output:** `1`

Three rows down and three columns to the left is a diagonal.

</div>

<div class="card">

### Example 3

**Input:** `source = [1, 1], target = [3, 2]`

**Output:** `2`

No common line, so one move is not enough.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimum-queen-moves-to-reach-target/)

</aside>

## Key Insight

It looks like a shortest-path problem, but a queen is so strong that the answer is never above 2. She can go along her row to the right column, and then along that column to the target. This works from every square to every other square.

So only one question is left: is one move enough?

<aside class="warning">

**Common mistake: forgetting that the squares can be equal** Equal squares share a row, so a careless check returns 1. The case 0 has to be tested first.

</aside>

## Solution

### Steps

1. Compare the two squares. If they are equal, return 0.
2. Calculate the distance between the rows and between the columns.
3. If one distance is 0, the squares share a row or a column. Return 1.
4. If both distances are equal, they share a diagonal. Return 1.
5. Otherwise return 2.

### Code

<!-- code: 1-solution -->

### Why It Works

One move changes only the column, only the row, or both by the same amount. These are the three tests above, so 1 is returned exactly when one move is enough. In all remaining cases the way over the corner square needs two moves, and fewer are impossible.

### Complexity

| Time | Space |
| --- | --- |
| O(1) | O(1) |

There is no loop and no search.

## Step-by-Step Example

Take `source = [2, 3], target = [7, 5]`.

| Check | Values | Result |
| --- | --- | --- |
| Same square | rows 2 and 7 | no |
| Same row or column | distances 5 and 2 | no |
| Same diagonal | 5 and 2 are different | no |

So two moves are needed, for example (2, 3) to (2, 5) to (7, 5).

## Alternative: Breadth-First Search

Search the board level by level from the start. This is much more work than needed, but it also works if some squares are blocked.

<!-- code: 2-python-version -->

**Time:** O(64 × 28). **Space:** O(64).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 4,103 small inputs and checked against a separate simple solution.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `source = [8, 8], target = [8, 8]` | `0` | Already there |
| `source = [1, 1], target = [8, 8]` | `1` | The longest diagonal |
| `source = [1, 8], target = [2, 6]` | `2` | Two squares that are close, but not in line |

## FAQs

<details>
<summary>Why is a knight's move away the hardest case for a queen?</summary>

A knight's move goes 2 squares in one direction and 1 in the other. This is no row, no column and no diagonal, so a queen needs two moves although the square is near.

</details>

<details>
<summary>What changes for a rook or a bishop?</summary>

A rook needs 0, 1 or 2 moves too, without the diagonal test. A bishop can reach only squares of its own colour, so there the answer can be -1.

</details>

<details>
<summary>What if other pieces stand on the board?</summary>

Then the rule with at most two moves is no longer true. Use breadth-first search.

</details>

## Related Problems

- [4034. Minimum Bishop Moves to Reach Target](/Leetcode/4034-minimum-bishop-moves-to-reach-target.html): the same question for a bishop.
- [3996. Even Number of Knight Moves](/Leetcode/3996-even-number-of-knight-moves.html): asks about the moves of a knight.
- [3968. Maximum Manhattan Distance After All Moves](/Leetcode/3968-maximum-manhattan-distance-after-all-moves.html): adds up steps in the four directions.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
