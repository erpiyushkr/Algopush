---
number: 4135
name: "Minimum Steps to Target Cell"
title: "LeetCode 4135: Minimum Steps to Target Cell Solution"
description: "LeetCode 4135: start a breadth-first search from every open border cell and read directions from bit masks. Tested C++, Java and Python code."
level: "medium"
topics: ["Graphs", "Bit Manipulation", "Matrix"]
sourceTopics: ["Graph", "Breadth-First Search", "Bitmask", "Matrix"]
contest: "Weekly Contest 531, Question 2"
leetcode: "https://leetcode.com/problems/minimum-steps-to-target-cell/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4135.png"
quick: {"ask": "Each grid cell holds a number from 0 to 15 whose bits say which sides are open: 1 is up, 2 is right, 4 is down and 8 is left. Return the fewest steps to the target cell, or -1 if it cannot be reached.", "answer": "Put every border cell with an opening to the outside into the queue with distance 1. One breadth-first search from all of them gives the shortest route to every cell.", "insight": "Every step costs the same, so breadth-first search finds shortest routes."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(m × n)", "space": "O(m × n)"}, {"heading": "Alternative: Update Until Nothing Changes", "name": "Update Until Nothing Changes", "note": "Alternative", "time": "O((m × n)²)", "space": "O(m × n)"}]
player: "table"
---

## The Problem in Brief

Each grid cell holds a number from 0 to 15 whose bits say which sides are open: 1 is up, 2 is right, 4 is down and 8 is left. You can move to a neighbour through an open side.

You start outside. Entering through an open side on the border costs one step, and so does each move. Return the fewest steps to the target cell, or -1 if it cannot be reached.

**Limits:** 1 ≤ m × n ≤ 10<sup>5</sup>, neighbouring cells always agree on their shared side.

<div class="cards">

<div class="card">

### Example 1

**Input:** `grid = [[10, 10, 8]], target = [0, 2]`

**Output:** `3`

Enter from the left, then move right twice.

</div>

<div class="card">

### Example 2

**Input:** `grid = [[4], [5]], target = [0, 0]`

**Output:** `2`

The bottom cell is open downwards. Enter there and move up.

</div>

<div class="card">

### Example 3

**Input:** `grid = [[2, 8]], target = [0, 1]`

**Output:** `-1`

The two cells are joined, but nothing opens to the outside.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimum-steps-to-target-cell/)

</aside>

## Key Insight

Every step costs the same, so breadth-first search finds shortest routes.

There may be many entrances. Running a search from each one is wasteful. Imagine a single node called "outside" that connects to all entrances with cost 1. Starting from that node is the same as putting all entrances into the queue at the beginning.

If the side points outside the grid and its bit is set, the cell is an entrance. The same direction loop can test this and find neighbours.

<aside class="warning">

**Common mistake: starting from the nearest entrance** The entrance closest to the target in a straight line may lead nowhere, or lead there by a long route. Let the search decide by starting from all entrances together.

</aside>

## Solution

### Steps

1. List the four directions so that index `d` matches bit `d`: up, right, down, left.
2. For every cell, check each open side. If it leads outside the grid, set the distance to 1 and add the cell to the queue once.
3. Run a breadth-first search through open sides.
4. Return the distance of the target, or -1 if it was never set.

### Code

<!-- code: 1-solution -->

### Why It Works

Breadth-first search visits cells in order of distance. Since all entrances start with distance 1, the first time a cell is reached is by a shortest route from the outside.

### Complexity

| Time | Space |
| --- | --- |
| O(m × n) | O(m × n) |

Each cell enters the queue at most once and has four sides to check.

## Step-by-Step Example

Take `grid = [[1,6],[2,9]]` and `target = [1,0]`. In this grid 1 is up, 6 is right and down, 2 is right, and 9 is up and left.

| Cell visited | Distance | Open sides used |
| --- | --- | --- |
| (0, 0) | 1 | Up leads outside, so this is an entrance |
| (0, 1) | 1 | Right leads outside, so this is an entrance |
| (1, 1) | 2 | Reached down from (0, 1) |
| (1, 0) | 3 | Reached left from (1, 1). This is the target |

## Alternative: Update Until Nothing Changes

Start every entrance at 1 and keep improving neighbours until a full pass changes nothing. There is no queue, so it is easy to trust, but it may need many passes.

<!-- code: 2-python-version -->

**Time:** O((m × n)²). **Space:** O(m × n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,401 small inputs and checked against a separate brute-force solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `grid = [[1]], target = [0, 0]` | `1` | One cell that opens upwards |
| `grid = [[0]], target = [0, 0]` | `-1` | One closed cell |
| `grid = [[6, 12], [3, 9]], target = [1, 1]` | `-1` | A closed loop with no entrance |
| `grid = [[15, 15], [15, 15]], target = [1, 1]` | `1` | Every side is open, so enter the target directly |

## FAQs

<details>
<summary>How do I test one bit of the mask?</summary>

Shift right by the direction number and check the last bit: grid\[r\]\[c\] \>\> d &amp; 1.

</details>

<details>
<summary>Do I need to check the neighbour’s mask too?</summary>

No. The statement guarantees that both cells agree about their shared side.

</details>

<details>
<summary>Why is Dijkstra’s algorithm not needed?</summary>

Every move costs exactly 1. A plain queue already visits cells in order of distance.

</details>

<details>
<summary>Can a corner cell be added twice?</summary>

It can have two open sides to the outside. Checking that its distance is still 0 stops it from being added again.

</details>

## Related Problems

- [3619. Count Islands With Total Value Divisible by K](/Leetcode/3619-count-islands-with-total-value-divisible-by-k.html): explores connected cells in a grid.
- [73. Set Matrix Zeroes](/Leetcode/73-set-matrix-zeroes.html): another matrix problem with careful bookkeeping.
- [4136. Minimum Operations to Make Array Palindromic](/Leetcode/4136-minimum-operations-to-make-array-palindromic.html): finds connected groups with union-find.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
