---
number: 3963
name: "Create Grid With Exactly One Path"
title: "LeetCode 3963: Create Grid With Exactly One Path Solution"
description: "LeetCode 3963: open the first row and the last column and block everything else. O(mn) solution in C++, Java and Python with a short proof."
level: "easy"
topics: ["Matrix", "Mathematics"]
sourceTopics: ["Array", "Matrix"]
contest: "Biweekly Contest 185, Question 1"
leetcode: "https://leetcode.com/problems/create-grid-with-exactly-one-path/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/3963.png"
quick: {"ask": "Build a grid with `m` rows and `n` columns of free cells `.` and walls `#`, so that exactly one way leads from the top left to the bottom right. You can only move right and down.", "answer": "Make the whole first row and the whole last column free. Fill all other cells with walls. The only way goes right to the end and then down.", "insight": "If only one way is drawn and the rest is wall, there cannot be a second one."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(m · n)", "space": "O(m · n)"}, {"heading": "Alternative: Draw a Staircase", "name": "Draw a Staircase", "note": "Alternative", "time": "O(m · n)", "space": "O(m · n)"}]
player: "table"
---

## The Problem in Brief

You get two numbers `m` and `n`. Return `m` strings of length `n`. The character `.` is a free cell and `#` is a wall. A way starts at the top left cell, ends at the bottom right cell, uses only free cells, and moves only right or down.

There must be exactly one such way. Any grid with this property is accepted.

**Limits:** 1 ≤ m, n ≤ 25.

<div class="cards">

<div class="card">

### Example 1

**Input:** `m = 2, n = 4`

**Output:** `["....", "###."]`

Three steps to the right, then one step down.

</div>

<div class="card">

### Example 2

**Input:** `m = 3, n = 2`

**Output:** `["..", "#.", "#."]`

One step to the right, then two steps down.

</div>

<div class="card">

### Example 3

**Input:** `m = 1, n = 3`

**Output:** `["..."]`

One row has only one way anyway.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/create-grid-with-exactly-one-path/)

</aside>

## Key Insight

An open grid has very many ways. But you do not have to count or remove them one by one. Start from the other side: put walls everywhere, then draw a single way.

Any way works. The simplest one to write in code follows the border: the first row, then the last column.

<aside class="warning">

**Common mistake: leaving other cells free** A free 2 × 2 block already gives two ways: right and down, or down and right. Only the cells of the chosen way should be free.

</aside>

## Solution

### Steps

1. Create a first row with `n` free cells.
2. For every other row, write `n - 1` walls and one free cell at the end.
3. Return the rows.

### Code

<!-- code: 1-solution -->

### Why It Works

From a cell in the first row, a step down leads into a wall, except in the last column. So you have to go right until the last column. There, a step to the right leaves the grid, so you have to go down until the end. At no cell is there a choice, so there is exactly one way.

### Complexity

| Time | Space |
| --- | --- |
| O(m · n) | O(m · n) |

This is the size of the answer, so it cannot be faster.

## Step-by-Step Example

Take `m = 4, n = 4`.

| Row | Cells | Free columns |
| --- | --- | --- |
| 0 | `....` | 0 to 3 |
| 1 | `###.` | 3 |
| 2 | `###.` | 3 |
| 3 | `###.` | 3 |

The way takes three steps to the right and three steps down.

## Alternative: Draw a Staircase

Start with walls only and walk from the top left to the bottom right, one step right and one step down in turn. Every visited cell becomes free. This gives another valid grid.

<!-- code: 2-python-version -->

**Time:** O(m · n). **Space:** O(m · n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 632 small inputs and checked against a program that counts all the ways in the finished grid.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `m = 1, n = 1` | `["."]` | Start and end are the same cell |
| `m = 3, n = 1` | `[".", ".", "."]` | One column, only steps down |
| `m = 25, n = 1` | `[".", ".", ".", ".", ".", ".", ".", ".", ".", ".", ".", ".", ".", ".", ".", ".", ".", ".", ".", ".", ".", ".", ".", ".", "."]` | The longest column |

## FAQs

<details>
<summary>Is my answer wrong if it looks different?</summary>

Not necessarily. Any grid with exactly one way is accepted, so many different answers are correct.

</details>

<details>
<summary>How can I check a grid?</summary>

Count the ways with dynamic programming. The number for a cell is the number from above plus the number from the left, and 0 for a wall. The last cell must give 1.

</details>

<details>
<summary>May there be free cells outside the way?</summary>

Yes, as long as they do not create a second way. For example, a free cell with walls on all sides changes nothing.

</details>

## Related Problems

- [3537. Fill a Special Grid](/Leetcode/3537-fill-a-special-grid.html): also fills a grid by a simple rule.
- [3938. Maximum Path Intersection Sum in a Grid](/Leetcode/3938-maximum-path-intersection-sum-in-a-grid.html): also moves through a grid in fixed directions.
- [4000. Largest Integer With Given Digit Sum](/Leetcode/4000-largest-integer-with-given-digit-sum.html): also asks you to build an answer instead of searching for one.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
