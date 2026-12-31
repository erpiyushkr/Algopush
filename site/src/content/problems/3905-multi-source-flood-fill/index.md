---
number: 3905
name: "Multi Source Flood Fill"
title: "LeetCode 3905: Multi Source Flood Fill Solution"
description: "LeetCode 3905: put the sources into the queue sorted by color, and a plain breadth-first search settles every tie. C++, Java and Python code."
level: "medium"
topics: ["Matrix", "Queue", "Sorting"]
sourceTopics: ["Array", "Breadth-First Search", "Matrix"]
contest: "Weekly Contest 498, Question 3"
leetcode: "https://leetcode.com/problems/multi-source-flood-fill/"
published: "2027-01-01"
updated: "2027-01-01"
image: "/img/problems/3905.png"
quick: {"ask": "Some cells of an empty grid have a color. In each step, colors spread to the free neighbours. If several colors reach a cell at the same time, the largest wins. Return the final grid.", "answer": "Sort the sources from the largest to the smallest color and put them all into one queue. Then run a normal breadth-first search. The first color that reaches a cell is the correct one.", "insight": "If the queue starts sorted by color, every later round is sorted too."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(m · n + s log s)", "space": "O(m · n)"}, {"heading": "Alternative: Compare All Sources", "name": "Compare All Sources", "note": "Alternative", "time": "O(m · n · s)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

The grid has `n` rows and `m` columns. Each source `[row, column, color]` colors one cell at the beginning. All other cells are empty and have the value 0.

In every time step, each colored cell passes its color to its empty neighbours above, below, left and right, all at once. If more than one color arrives at a cell in the same step, the cell takes the largest number. Continue until the grid is full, and return it.

**Limits:** 1 ≤ n × m ≤ 10<sup>5</sup>, 1 ≤ color ≤ 10<sup>6</sup>, all sources are on different cells.

<div class="cards">

<div class="card">

### Example 1

**Input:** `n = 1, m = 5, sources = [[0, 0, 4], [0, 4, 9]]`

**Output:** `[[4, 4, 9, 9, 9]]`

Both reach the middle after 2 steps. The 9 is larger.

</div>

<div class="card">

### Example 2

**Input:** `n = 2, m = 2, sources = [[0, 0, 3]]`

**Output:** `[[3, 3], [3, 3]]`

One color fills everything.

</div>

<div class="card">

### Example 3

**Input:** `n = 1, m = 4, sources = [[0, 0, 8], [0, 3, 2]]`

**Output:** `[[8, 8, 2, 2]]`

No tie. The smaller color still gets its nearer cells.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/multi-source-flood-fill/)

</aside>

## Key Insight

All sources start at the same time, so they all go into the queue at the beginning. This is a breadth-first search with many starts. Cells are colored in the order of their distance to the nearest source.

What about ties? You could compare all colors that arrive in the same round. But there is a nicer way. In a queue, the cells of a round are processed one after the other. If the cells with larger colors stand further in front, they simply arrive first.

<aside class="warning">

**Common mistake: letting a larger color overwrite an old cell** The larger color wins only if both arrive at the same time. A cell that was colored in an earlier step keeps its color forever.

</aside>

## Solution

### Steps

1. Create a grid full of zeros.
2. Sort the sources by color, largest first. Color their cells and put them into a queue in this order.
3. Take the first cell from the queue.
4. For each of its four neighbours that is still 0, copy the color and put the neighbour at the end of the queue.
5. Repeat until the queue is empty, then return the grid.

### Code

<!-- code: 1-solution -->

### Why It Works

Claim: within every round, the cells in the queue are sorted by color from large to small. For the first round, we sorted them. If a round is sorted, its cells are taken in this order, and each one adds neighbours of its own color. So the next round is sorted too.

A cell that several colors reach in the same round is therefore visited by the largest one first. After that it is no longer 0, so the others leave it alone.

### Complexity

| Time | Space |
| --- | --- |
| O(m · n + s log s) | O(m · n) |

`s` is the number of sources. Every cell enters the queue exactly once.

## Step-by-Step Example

Take `n = 3, m = 4, sources = [[0, 0, 3], [2, 3, 5], [2, 0, 1]]`.

| Time | Row 0 | Row 1 | Row 2 |
| --- | --- | --- | --- |
| 0 | 3 . . . | . . . . | 1 . . 5 |
| 1 | 3 3 . . | 3 . . 5 | 1 1 5 5 |
| 2 | 3 3 3 5 | 3 3 5 5 | 1 1 5 5 |

At time 1, the colors 3 and 1 both reach the cell in row 1, column 0. The 3 is larger. At time 2, the grid is full.

## Alternative: Compare All Sources

There are no walls, so the time from a source to a cell is the difference of the rows plus the difference of the columns. For each cell, choose the source with the smallest time, and among equal times the largest color. This is short, but too slow for many sources.

<!-- code: 2-python-version -->

**Time:** O(m · n · s). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 857 small inputs and checked against a separate simple solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `n = 1, m = 1, sources = [[0, 0, 7]]` | `[[7]]` | Nothing to spread |
| `n = 1, m = 3, sources = [[0, 0, 2], [0, 2, 2]]` | `[[2, 2, 2]]` | A tie between equal colors |
| `n = 1, m = 2, sources = [[0, 0, 1], [0, 1, 6]]` | `[[1, 6]]` | Colored cells never change |

## FAQs

<details>
<summary>Do I need a priority queue?</summary>

No. A normal queue is enough, because the sorted start is passed on from round to round.

</details>

<details>
<summary>Is a tie possible between cells of different rounds?</summary>

No. A cell is colored in the first round in which any color reaches it. All later colors are too late.

</details>

<details>
<summary>Why is the color 0 safe as a mark for empty cells?</summary>

All colors are at least 1, so 0 can never be a real color.

</details>

## Related Problems

- [4122. Earliest Signal Activation Times](/Leetcode/4122-earliest-signal-activation-times.html): also spreads signals from several starts.
- [838. Push Dominoes](/Leetcode/838-push-dominoes.html): also has forces that arrive at the same time.
- [4135. Minimum Steps to Target Cell](/Leetcode/4135-minimum-steps-to-target-cell.html): also uses a breadth-first search with many starting cells.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
