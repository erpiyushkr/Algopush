---
number: 4046
name: "Minimum Cost Path With At Most K Turns"
title: "LeetCode 4046: Minimum Cost Path With At Most K Turns"
description: "LeetCode 4046: handle the path one straight piece at a time, so each turn is one round of sweeps. O(k·m·n) solution in C++, Java and Python."
level: "hard"
topics: ["Matrix", "Dynamic Programming", "Graphs"]
sourceTopics: ["Array", "Graph Theory", "Heap (Priority Queue)", "Matrix", "Shortest Path"]
contest: "Weekly Contest 518, Question 4"
leetcode: "https://leetcode.com/problems/minimum-cost-path-with-at-most-k-turns/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4046.png"
quick: {"ask": "Walk from the top left to the bottom right of a grid with steps in all four directions. You pay for every visited cell and may turn at most `k` times. Return the smallest cost, or -1.", "answer": "Work in rounds, one for each straight piece of the path. Keep two tables: the best cost to reach each cell with a horizontal last step, and with a vertical last step. In every round, horizontal pieces start from the vertical table, and vertical pieces from the horizontal one.", "insight": "After a turn, a horizontal piece is always followed by a vertical one, and the other way round."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(k · m · n)", "space": "O(m · n)"}, {"heading": "Alternative: Dijkstra with More States", "name": "Dijkstra with More States", "note": "Alternative", "time": "O(k · m · n · log(k · m · n))", "space": "O(k · m · n)"}]
player: "table"
---

## The Problem in Brief

You get a grid with costs that are not negative. You start in the top left cell and want to reach the bottom right cell. A step goes up, down, left or right. You pay the value of every cell on the path, including the first and the last one.

A turn happens when a step has a different direction than the step before. You may turn at most `k` times. Return the smallest total cost, or -1 if the goal cannot be reached this way.

**Limits:** 1 ≤ m, n ≤ 75, 0 ≤ grid\[i]\[j] ≤ 1000, 0 ≤ k < min(m, n).

<div class="cards">

<div class="card">

### Example 1

**Input:** `grid = [[1, 9, 1], [1, 1, 1], [9, 9, 1]], k = 2`

**Output:** `5`

Down, right, right, down uses two turns.

</div>

<div class="card">

### Example 2

**Input:** `grid = [[1, 9, 1], [1, 1, 1], [9, 9, 1]], k = 1`

**Output:** `13`

With one turn the path has to follow the border.

</div>

<div class="card">

### Example 3

**Input:** `grid = [[3, 5, 2]], k = 0`

**Output:** `10`

One straight way to the right.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimum-cost-path-with-at-most-k-turns/)

</aside>

## Key Insight

The usual way is Dijkstra's algorithm, where a state consists of the cell, the last direction and the number of turns used. This works, but it needs a heap and many states.

Look at the shape of a path instead. It consists of straight pieces, and between two pieces is one turn. With `k` turns there are `k + 1` pieces. If you know the cheapest way to every cell after `t` pieces, one sweep along each row or column gives the cheapest way after `t + 1` pieces.

<aside class="warning">

**Common mistake: remembering only the cheapest cost per cell** The cheapest way to a cell may have used all its turns or may point in the wrong direction. A slightly more expensive way can be the only one that still reaches the goal.

</aside>

## Solution

### Steps

1. Start with a table where only the first cell is reachable, with its own cost.
2. In the first round, sweep this table along the rows for `H` and along the columns for `V`.
3. In each of the next `k` rounds, sweep the old `V` along the rows for the new `H`, and the old `H` along the columns for the new `V`.
4. A sweep goes in both directions and keeps the cheapest running cost.
5. After each round, compare the goal cell with the best answer.

### Code

<!-- code: 1-solution -->

### Why It Works

A sweep to the right keeps, for each cell, the cheapest way that joined this row somewhere on the left and then went straight. That is exactly one straight piece. The sweep to the left does the same for the other direction. So after round `t`, the tables contain the best costs for paths with `t` turns.

Turning back by 180 degrees is left out. It would visit the same cells again, and since no cost is negative, such a path is never better.

### Complexity

| Time | Space |
| --- | --- |
| O(k · m · n) | O(m · n) |

Each round visits every cell four times. That is about 1.7 million steps for the largest grid.

## Step-by-Step Example

Take `grid = [[1, 5, 5], [1, 1, 5], [9, 1, 1]], k = 3`.

The way right along the top row costs 1, 6, 11. The way down the first column costs 1, 2, 11.

| Turns | Best way to the goal | Cost |
| --- | --- | --- |
| 0 | not possible | |
| 1 | down, down, right, right | 13 |
| 2 | down, right, right, down | 9 |
| 3 | down, right, down, right | 5 |

With three turns the path uses only cells with the value 1.

## Alternative: Dijkstra with More States

Use a heap with the entries cost, cell, direction and number of turns. The first time the goal leaves the heap, its cost is the answer. This is the standard method and works for any graph.

<!-- code: 2-python-version -->

**Time:** O(k · m · n · log(k · m · n)). **Space:** O(k · m · n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 555 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `grid = [[7]], k = 0` | `7` | Start and goal are the same cell |
| `grid = [[1, 1], [1, 1]], k = 0` | `-1` | The goal is not in the same row or column |
| `grid = [[0, 0], [0, 0]], k = 1` | `0` | Cells without cost |

## FAQs

<details>
<summary>Is the first step a turn?</summary>

No. A turn needs a step before it. So a path with one straight piece has 0 turns.

</details>

<details>
<summary>Can it be useful to go up or left?</summary>

With many turns, yes, to go around expensive cells. That is why each sweep runs in both directions.

</details>

<details>
<summary>When is the answer -1?</summary>

Only for `k = 0` in a grid with at least two rows and two columns. With one turn you can always follow the border.

</details>

## Related Problems

- [3970. Shortest Path With At Most K Consecutive Identical Characters](/Leetcode/3970-shortest-path-with-at-most-k-consecutive-identical-characters.html): also looks for the cheapest path with an extra rule.
- [3882. Minimum XOR Path in a Grid](/Leetcode/3882-minimum-xor-path-in-a-grid.html): also asks for the best path in a grid.
- [4135. Minimum Steps to Target Cell](/Leetcode/4135-minimum-steps-to-target-cell.html): also moves through a grid step by step.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
