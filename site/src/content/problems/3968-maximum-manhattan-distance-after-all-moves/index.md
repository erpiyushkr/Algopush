---
number: 3968
name: "Maximum Manhattan Distance After All Moves"
title: "LeetCode 3968: Maximum Manhattan Distance After All Moves"
description: "LeetCode 3968: count the moves, add both distances, and let every blank go further away. O(n) solution in C++, Java and Python with a worked example."
level: "medium"
topics: ["Strings", "Mathematics"]
sourceTopics: ["Math", "String", "Counting"]
contest: "Weekly Contest 507, Question 1"
leetcode: "https://leetcode.com/problems/maximum-manhattan-distance-after-all-moves/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/3968.png"
quick: {"ask": "A string contains moves up, down, left and right, and blanks `_` that may become any move. Return the largest Manhattan distance from the origin at the end.", "answer": "Add up the fixed moves to get the point `(x, y)`. Its distance is `|x| + |y|`. Every blank can then add exactly 1. So the answer is `|x| + |y| + blanks`.", "insight": "There is always a direction that leads away from the origin."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Alternative: Try All Four Corners", "name": "Try All Four Corners", "note": "Alternative", "time": "O(n)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

You start at the point (0, 0). The letters `U`, `D`, `L` and `R` move you one step up, down, left or right. Each `_` can be replaced by any of these four letters, independent of the others.

The Manhattan distance of the point `(x, y)` is `|x| + |y|`. Return the largest distance you can have after all moves.

**Limits:** 1 ≤ length of moves ≤ 10<sup>5</sup>, only the characters U, D, L, R and \_.

<div class="cards">

<div class="card">

### Example 1

**Input:** `moves = "RR_L"`

**Output:** `2`

The fixed moves end at (1, 0). The blank adds one more step.

</div>

<div class="card">

### Example 2

**Input:** `moves = "UD__"`

**Output:** `2`

Up and down cancel each other. Both blanks go in the same direction.

</div>

<div class="card">

### Example 3

**Input:** `moves = "LRUD"`

**Output:** `0`

Everything cancels, and there is no blank.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/maximum-manhattan-distance-after-all-moves/)

</aside>

## Key Insight

Only the end point counts, not the way. So the order of the moves does not matter, and you can do all fixed moves first and the blanks last.

Now you stand at some point. If you are right of the origin, one more step to the right increases the distance by 1. If you are above it, a step up does. And at the origin itself, every step does. So no blank is ever wasted.

<aside class="warning">

**Common mistake: choosing each blank when you read it** In "_LLL" a blank read first might go right, because nothing is known yet. Then it works against the later moves. Decide about the blanks at the end.

</aside>

## Solution

### Steps

1. Count the letters U, D, L, R and the blanks.
2. Calculate `x = R - L` and `y = U - D`.
3. Return `|x| + |y|` plus the number of blanks.

### Code

<!-- code: 1-solution -->

### Why It Works

One step changes the Manhattan distance by exactly 1, up or down. So the blanks can add at most 1 each, and the answer cannot be larger than `|x| + |y| + blanks`. Since a step away from the origin always exists, this value is also reached.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

The string is read once.

## Step-by-Step Example

Take `moves = "LU_RUL_"`.

| Letter | Count |
| --- | --- |
| L | 2 |
| R | 1 |
| U | 2 |
| D | 0 |
| \_ | 2 |

The fixed moves end at x = 1 - 2 = -1 and y = 2 - 0 = 2. The distance is 1 + 2 = 3. The two blanks add 2, for example with one more left and one more up. The answer is 5.

## Alternative: Try All Four Corners

The best end lies in one of four directions: up right, up left, down right or down left. For each of them, a letter that fits counts +1, a letter against it counts -1, and a blank counts +1. The largest of the four sums is the answer.

<!-- code: 2-python-version -->

**Time:** O(n). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 309 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `moves = "_"` | `1` | One free step |
| `moves = "UDUD"` | `0` | No blank, and everything cancels |
| `moves = "DDLL"` | `4` | Negative coordinates count as positive distances |

## FAQs

<details>
<summary>Why the absolute value?</summary>

The point (-3, 0) is as far away as (3, 0). The distance does not depend on the side.

</details>

<details>
<summary>Would it change for the straight-line distance?</summary>

Yes. There, all blanks should go in the direction where you are already further away, and the formula contains a square root.

</details>

<details>
<summary>Can a blank stay unused?</summary>

No. Every blank has to become one of the four moves. This is never a problem, because each one can add 1.

</details>

## Related Problems

- [4024. Nearest Available Drone](/Leetcode/4024-nearest-available-drone.html): also uses the Manhattan distance.
- [4135. Minimum Steps to Target Cell](/Leetcode/4135-minimum-steps-to-target-cell.html): also moves to a cell on a grid.
- [3223. Minimum Length of String After Operations](/Leetcode/3223-minimum-length-of-string-after-operations.html): another string where only the counts matter.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
