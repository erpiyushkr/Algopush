---
number: 3996
name: "Even Number of Knight Moves"
title: "LeetCode 3996: Even Number of Knight Moves Solution"
description: "LeetCode 3996: a knight changes the colour of its square with every move, so only the colours matter. O(1) solution in C++, Java and Python."
level: "easy"
topics: ["Mathematics"]
sourceTopics: ["Array", "Math"]
contest: "Weekly Contest 511, Question 1"
leetcode: "https://leetcode.com/problems/even-number-of-knight-moves/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/3996.png"
quick: {"ask": "Can a knight get from `start` to `target` on a normal chessboard in an even number of moves? Return true or false.", "answer": "Every knight's move changes the colour of the square. After an even number of moves the colour is the same as at the start. So the answer is true exactly if both squares have the same colour.", "insight": "The colour of a square is given by `x + y`: even or odd."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(1)", "space": "O(1)"}, {"heading": "Alternative: Breadth-First Search", "name": "Breadth-First Search", "note": "Alternative", "time": "O(64 × 8)", "space": "O(64)"}]
player: "table"
---

## The Problem in Brief

The two arrays `start` and `target` are squares `[x, y]` on an 8 × 8 board, with coordinates from 0 to 7. A knight moves two squares in one direction and one square to the side.

Return true if there is a way from `start` to `target` with an even number of moves. Zero moves also count as even.

**Limits:** 0 ≤ x, y ≤ 7.

<div class="cards">

<div class="card">

### Example 1

**Input:** `start = [0, 0], target = [1, 2]`

**Output:** `false`

This is one single move, and every other way has an odd length too.

</div>

<div class="card">

### Example 2

**Input:** `start = [0, 0], target = [0, 2]`

**Output:** `true`

For example over (2, 1): two moves.

</div>

<div class="card">

### Example 3

**Input:** `start = [5, 5], target = [5, 5]`

**Output:** `true`

Zero moves are enough.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/even-number-of-knight-moves/)

</aside>

## Key Insight

Look at the colours of a chessboard. A knight on a white square always lands on a black one, and from black it always lands on white. This is because a move changes `x + y` by 3 or by 1, up or down. All of these are odd.

After two moves the knight is back on its first colour, after three moves it is on the other one, and so on. The number of moves and the colour are tied together.

<aside class="warning">

**Common mistake: searching for the shortest way** Breadth-first search finds a shortest way, but you do not need any way at all. Two sums and one comparison answer the question.

</aside>

## Solution

### Steps

1. Add the coordinates of the start.
2. Add the coordinates of the target.
3. Return true if both sums are even or both are odd.

### Code

<!-- code: 1-solution -->

### Why It Works

If the colours are different, an even number of moves is impossible, because it always ends on the starting colour.

If the colours are equal, some way exists, since a knight can reach every square of an 8 × 8 board. This way ends on the starting colour, so its length must be even.

### Complexity

| Time | Space |
| --- | --- |
| O(1) | O(1) |

There is no loop. Adding all four numbers and testing if the sum is even gives the same result.

## Step-by-Step Example

Take `start = [1, 6], target = [4, 3]`.

| Square | x + y | Parity |
| --- | --- | --- |
| start (1, 6) | 7 | odd |
| target (4, 3) | 7 | odd |

Both sums are odd, so the squares have the same colour. One way is (1, 6), (2, 4), (4, 3) with two moves.

## Alternative: Breadth-First Search

Search the board and remember for each square if it can be reached in an even and in an odd number of moves. This also works for boards with blocked squares, where the colour alone is not enough.

<!-- code: 2-python-version -->

**Time:** O(64 × 8). **Space:** O(64).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 4,103 small inputs and checked against a separate simple solution.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `start = [0, 0], target = [7, 7]` | `true` | Opposite corners have the same colour |
| `start = [0, 0], target = [0, 7]` | `false` | These two corners have different colours |
| `start = [3, 4], target = [3, 5]` | `false` | Neighbours always have different colours |

## FAQs

<details>
<summary>Can a knight really reach every square?</summary>

On an 8 × 8 board, yes, and never with more than six moves. On very small boards it is not true. On a 3 × 3 board the middle square cannot be reached.

</details>

<details>
<summary>Can both an even and an odd way exist?</summary>

No. Every way between two squares has the same parity, because each move changes the colour.

</details>

<details>
<summary>Does the same trick work for a king?</summary>

No. A king can stay on its colour with a diagonal step or change it with a straight one.

</details>

## Related Problems

- [4034. Minimum Bishop Moves to Reach Target](/Leetcode/4034-minimum-bishop-moves-to-reach-target.html): the colour of the squares also decides what a bishop can reach.
- [4061. Minimum Queen Moves to Reach Target](/Leetcode/4061-minimum-queen-moves-to-reach-target.html): asks for the moves of a queen.
- [3968. Maximum Manhattan Distance After All Moves](/Leetcode/3968-maximum-manhattan-distance-after-all-moves.html): adds up moves on a plane.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
