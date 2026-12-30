---
number: 4084
name: "Last Visited Cell in a Directional Grid"
title: "LeetCode 4084: Last Visited Cell in a Directional Grid Solution"
description: "LeetCode 4084: follow the arrows in a grid until the next move leaves it or repeats a cell. Clear simulation in C++, Java and Python."
level: "medium"
topics: ["Matrix", "Simulation"]
sourceTopics: ["Matrix", "Simulation"]
contest: "Weekly Contest 524, Question 2"
leetcode: "https://leetcode.com/problems/last-visited-cell-in-a-directional-grid/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4084.png"
quick: {"ask": "Each cell of a grid tells you where to go next: left, right, up or down. Return the row and column where you stand.", "answer": "Start at the top left and follow the letter in each cell. Mark cells as visited. Stop when the next cell is outside the grid or already marked, and return the current cell.", "insight": "There is never a choice, because each cell has exactly one outgoing move."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(m × n)", "space": "O(m × n)"}, {"heading": "Alternative: Store the Route", "name": "Store the Route", "note": "Alternative", "time": "O((m × n)²)", "space": "O(m × n)"}]
player: "table"
---

## The Problem in Brief

Each cell of a grid tells you where to go next: left, right, up or down. You start in the top left cell.

You stop if the next move would leave the grid or enter a visited cell. That move is not made. Return the row and column where you stand.

**Limits:** 1 ≤ m × n ≤ 10<sup>5</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `grid = [["D", "R"], ["R", "U"]]`

**Output:** `[0, 1]`

The route is (0,0), (1,0), (1,1), (0,1). The next move would leave the grid.

</div>

<div class="card">

### Example 2

**Input:** `grid = [["L"]]`

**Output:** `[0, 0]`

The first move already leaves the grid.

</div>

<div class="card">

### Example 3

**Input:** `grid = [["R", "L"]]`

**Output:** `[0, 1]`

From (0,1) the only move goes back to a visited cell.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/last-visited-cell-in-a-directional-grid/)

</aside>

## Key Insight

There is never a choice, because each cell has exactly one outgoing move. So the route is fixed and we only have to follow it.

Every move enters a new cell, so there are at most `m × n - 1` moves. A plain simulation is already linear.

<aside class="warning">

**Common mistake: moving first and checking later** If you update the position before testing it, you return a cell outside the grid or one you visited before. Calculate the next cell, test it, and only then move.

</aside>

## Solution

### Steps

1. Start at row 0, column 0.
2. Mark the current cell as visited.
3. Read its letter and calculate the next cell.
4. If the next cell is outside the grid or visited, return the current cell.
5. Otherwise move there and repeat.

### Code

<!-- code: 1-solution -->

### Why It Works

The loop follows exactly the rule in the statement. It must end, because every successful move visits a new cell and there are only finitely many.

### Complexity

| Time | Space |
| --- | --- |
| O(m × n) | O(m × n) |

The extra space is for the visited marks. You can avoid it by overwriting cells in the grid.

## Step-by-Step Example

Take `grid = [[D,R,D],[R,U,D]]`.

| Cell | Letter | Next cell | Result |
| --- | --- | --- | --- |
| (0, 0) | D | (1, 0) | Move |
| (1, 0) | R | (1, 1) | Move |
| (1, 1) | U | (0, 1) | Move |
| (0, 1) | R | (0, 2) | Move |
| (0, 2) | D | (1, 2) | Move |
| (1, 2) | D | (2, 2) | Outside, so return \[1, 2\] |

## Alternative: Store the Route

Put the grid in a dictionary and keep the route as a list. A cell that is outside the grid is simply not in the dictionary. Searching the list makes it slower, but the code is very short.

<!-- code: 2-python-version -->

**Time:** O((m × n)²). **Space:** O(m × n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 927 small inputs and checked against a separate brute-force solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `grid = [["R", "R", "R", "R"]]` | `[0, 3]` | One long row |
| `grid = [["D"], ["D"], ["U"]]` | `[2, 0]` | The last cell points back |
| `grid = [["U", "L"], ["L", "L"]]` | `[0, 0]` | Stops at once at the top edge |
| `grid = [["R", "D"], ["L", "L"]]` | `[1, 0]` | Leaves the grid at the bottom left |

## FAQs

<details>
<summary>Is the starting cell counted as visited?</summary>

Yes. A move back to (0, 0) ends the walk.

</details>

<details>
<summary>Can the walk be infinite?</summary>

No. It never enters a visited cell, so it makes at most m × n - 1 moves.

</details>

<details>
<summary>Can I use less memory?</summary>

Yes. After reading a letter, replace it with a marker such as #. The grid itself then stores the visited cells, but the input is changed.

</details>

<details>
<summary>Does the shape of the grid matter?</summary>

Only the product m × n is limited. A grid can be one row with 100,000 cells, so do not allocate a square array.

</details>

## Related Problems

- [4135. Minimum Steps to Target Cell](/Leetcode/4135-minimum-steps-to-target-cell.html): moves through a grid with openings between cells.
- [3882. Minimum XOR Path in a Grid](/Leetcode/3882-minimum-xor-path-in-a-grid.html): moves through a grid with a cost.
- [4012. Count of Unfinished Tasks After Each Shift](/Leetcode/4012-count-of-unfinished-tasks-after-each-shift.html): another step-by-step simulation.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
