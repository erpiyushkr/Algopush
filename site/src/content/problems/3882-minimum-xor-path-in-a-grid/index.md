---
number: 3882
name: "Minimum XOR Path in a Grid"
title: "LeetCode 3882: Minimum XOR Path in a Grid Solution"
description: "LeetCode 3882: XOR has no greedy choice, so store every reachable value per cell. DP with sets in C++, Java and Python, with a walkthrough."
level: "medium"
topics: ["Arrays", "Dynamic Programming", "Bit Manipulation", "Matrix"]
sourceTopics: ["Array", "Dynamic Programming", "Bit Manipulation", "Matrix"]
contest: "Biweekly Contest 179, Question 3"
leetcode: "https://leetcode.com/problems/minimum-xor-path-in-a-grid/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/3882.png"
quick: {"ask": "Move from the top left to the bottom right cell, taking one step right or down each time. Return the smallest possible cost.", "answer": "Values are below 1024, so a cell can have at most 1024 different XOR results. For each cell, combine the results of the upper and left cell and XOR them with the cell value. Return the smallest result in the last cell.", "insight": "For normal sums, a smaller cost at one cell is always better later on."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(m × n × 1024)", "space": "O(n × 1024)"}, {"heading": "Brute Force: Walk All Paths", "name": "Brute Force: Walk All Paths", "time": "O(2^(m + n))", "space": "O(m + n)"}]
player: "table"
---

## The Problem in Brief

Move from the top left to the bottom right cell, taking one step right or down each time. A path costs the XOR of all values on it, including both ends.

Return the smallest possible cost.

**Limits:** 1 ≤ m × n ≤ 1000, 0 ≤ grid\[i\]\[j\] ≤ 1023.

<div class="cards">

<div class="card">

### Example 1

**Input:** `grid = [[3, 1], [2, 3]]`

**Output:** `1`

Through the 1: 3 XOR 1 XOR 3 = 1. Through the 2 the result is 2.

</div>

<div class="card">

### Example 2

**Input:** `grid = [[5]]`

**Output:** `5`

The path has one cell.

</div>

<div class="card">

### Example 3

**Input:** `grid = [[1, 1]]`

**Output:** `0`

Equal numbers cancel each other.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimum-xor-path-in-a-grid/)

</aside>

## Key Insight

For normal sums, a smaller cost at one cell is always better later on. XOR does not work like that. A larger value now can become 0 after the next step.

So one number per cell is not enough. But XOR never sets a bit that no number has: all results stay between 0 and 1023. A table with 1024 yes/no entries per cell is small enough.

<aside class="warning">

**Common mistake: keeping only the minimum per cell** In the walkthrough below, the smaller intermediate value 1 leads to 7, while the larger value 3 leads to 5. The usual minimum path DP would return the wrong result.

</aside>

## Solution

### Steps

1. Create a set of reachable XOR values for each column.
2. Go through the grid row by row.
3. For the first cell, start with the value 0.
4. For each cell, join the sets from above and from the left, and XOR every value with the cell.
5. Return the smallest value in the set of the last cell.

### Code

<!-- code: 1-solution -->

### Why It Works

A path to a cell comes from above or from the left. Its cost is the cost up to there, XOR the cell value. If the sets of both neighbours are complete, the new set is complete as well. So the last set contains exactly the costs of all paths.

### Complexity

| Time | Space |
| --- | --- |
| O(m × n × 1024) | O(n × 1024) |

That is about one million steps for 1000 cells. Only one row of sets has to be stored.

## Step-by-Step Example

Take `grid = [[2,3],[1,6]]`.

| Cell | Values from neighbours | Reachable XOR values |
| --- | --- | --- |
| (0, 0) = 2 | Start: 0 | 2 |
| (0, 1) = 3 | 2 from the left | 2 XOR 3 = 1 |
| (1, 0) = 1 | 2 from above | 2 XOR 1 = 3 |
| (1, 1) = 6 | 1 from above, 3 from the left | 1 XOR 6 = 7, 3 XOR 6 = 5 |
| Answer |  | 5 |

## Brute Force: Walk All Paths

Follow both directions recursively and compare the final values. The number of paths grows very fast.

<!-- code: 2-python-version -->

**Time:** O(2^(m + n)). **Space:** O(m + n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,154 small inputs and checked against a separate brute-force solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `grid = [[0, 0], [0, 0]]` | `0` | All zeros |
| `grid = [[1], [2], [3]]` | `0` | One column has only one path |
| `grid = [[7, 7], [7, 7]]` | `7` | Three equal values leave one of them |
| `grid = [[1023, 0], [0, 1023]]` | `0` | The largest values cancel out |

## FAQs

<details>
<summary>Why can XOR results not exceed 1023?</summary>

Every value uses at most 10 bits. XOR compares bits separately and never creates a new, higher bit.

</details>

<details>
<summary>Does the number of paths matter for the speed?</summary>

No. Many paths share the same XOR value, and each value is stored once per cell.

</details>

<details>
<summary>Can Dijkstra solve this?</summary>

Not with one distance per cell, because XOR costs do not grow along a path. You would need the pair of cell and XOR value as a state, which leads back to this DP.

</details>

<details>
<summary>Why is one row of sets enough?</summary>

A cell only needs the set above it and the set to its left. The set above is still stored in the same column.

</details>

## Related Problems

- [4133. Longest Mirror Subsequence](/Leetcode/4133-longest-mirror-subsequence.html): stores sets of reachable sums as bits.
- [4135. Minimum Steps to Target Cell](/Leetcode/4135-minimum-steps-to-target-cell.html): finds a way through a grid.
- [4084. Last Visited Cell in a Directional Grid](/Leetcode/4084-last-visited-cell-in-a-directional-grid.html): follows a fixed route in a grid.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
