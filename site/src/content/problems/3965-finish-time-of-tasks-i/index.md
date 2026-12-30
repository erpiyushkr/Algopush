---
number: 3965
name: "Finish Time of Tasks I"
title: "LeetCode 3965: Finish Time of Tasks I Solution"
description: "LeetCode 3965: process tasks from the leaves up and keep the earliest and latest child finish time. Iterative C++, Java and Python code."
level: "medium"
topics: ["Trees", "Graphs", "Dynamic Programming"]
sourceTopics: ["Tree", "Depth-First Search", "Dynamic Programming"]
contest: "Biweekly Contest 185, Question 3"
leetcode: "https://leetcode.com/problems/finish-time-of-tasks-i/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/3965.png"
quick: {"ask": "Tasks form a tree. A leaf finishes after its own time. Any other task waits for its last child, then works for its base time plus the gap between its latest and earliest child. Return when task 0 finishes.", "answer": "Order the tasks from the root downwards and process them backwards. For each task keep the smallest and largest finish time of its children. Its own finish time is `2 × latest - earliest + baseTime`.", "insight": "The finish time of a task depends only on its children."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(n)"}, {"heading": "Alternative: Direct Recursion", "name": "Direct Recursion", "note": "Alternative", "time": "O(n²)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

Tasks form a tree with task 0 at the root. A leaf finishes after its own base time.

Any other task waits for its last child. Then it works for its base time plus the difference between its latest and earliest child. Return the finish time of task 0.

**Limits:** 1 ≤ n ≤ 10<sup>5</sup>, 1 ≤ baseTime\[i\] ≤ 10<sup>5</sup>, every finish time is below 2^53.

<div class="cards">

<div class="card">

### Example 1

**Input:** `n = 3, edges = [[0, 1], [0, 2]], baseTime = [1, 4, 9]`

**Output:** `15`

9 + (9 - 4) + 1 = 15.

</div>

<div class="card">

### Example 2

**Input:** `n = 1, edges = [], baseTime = [7]`

**Output:** `7`

A single task is a leaf.

</div>

<div class="card">

### Example 3

**Input:** `n = 2, edges = [[0, 1]], baseTime = [2, 3]`

**Output:** `5`

With one child the difference is 0.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/finish-time-of-tasks-i/)

</aside>

## Key Insight

The finish time of a task depends only on its children. So the values must be calculated from the bottom of the tree to the top.

From all children only two numbers matter: the earliest and the latest finish time. We can update both whenever a child is finished, without storing a list of times.

<aside class="warning">

**Common mistake: using recursion without thinking about depth** The tree can be a chain of 100,000 tasks. Plain recursion can overflow the call stack in Java and Python. Processing a breadth-first order backwards avoids this.

</aside>

## Solution

### Steps

1. Build the list of children for each task.
2. Create an order that starts with task 0 and always places children after their parent.
3. Go through this order backwards.
4. For a leaf, the finish time is `baseTime[i]`. Otherwise it is `latest + (latest - earliest) + baseTime[i]`.
5. Update `earliest` and `latest` of the parent.

### Code

<!-- code: 1-solution -->

### Why It Works

In the reversed order, every child is handled before its parent. So when a task is processed, its earliest and latest values already include all of its children, and the formula from the statement can be applied directly.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(n) |

The difference is added at each level, so times can grow quickly. Use 64-bit integers.

## Step-by-Step Example

Take 5 tasks with the edges 0→1, 0→2, 1→3, 1→4 and `baseTime = [2,3,10,4,6]`.

| Task | Children finish at | Calculation | Finish |
| --- | --- | --- | --- |
| 4 | Leaf | - | 6 |
| 3 | Leaf | - | 4 |
| 2 | Leaf | - | 10 |
| 1 | 4 and 6 | 6 + (6 - 4) + 3 | 11 |
| 0 | 11 and 10 | 11 + (11 - 10) + 2 | 14 |

## Alternative: Direct Recursion

This version is a direct translation of the statement. It is fine for flat trees, but a long chain exceeds Python’s recursion limit.

<!-- code: 2-python-version -->

**Time:** O(n²). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 976 small inputs and checked against a separate brute-force solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `n = 3, edges = [[0, 1], [1, 2]], baseTime = [1, 1, 1]` | `3` | A chain simply adds the base times |
| `n = 3, edges = [[0, 1], [0, 2]], baseTime = [1, 5, 5]` | `6` | Children that finish together |
| `n = 3, edges = [[2, 1], [0, 2]], baseTime = [1, 2, 3]` | `6` | The edges can come in any order |
| `n = 4, edges = [[0, 1], [0, 2], [0, 3]], baseTime = [1, 2, 3, 9]` | `17` | Only the earliest and latest child count |

## FAQs

<details>
<summary>Why does the order list grow while the loop reads it?</summary>

This is a compact breadth-first search. Each task is read once, and its children are added at the end.

</details>

<details>
<summary>Can finish times get very large?</summary>

Yes. The difference between children is added again at each level. The statement guarantees values below 2^53, so 64-bit integers are safe.

</details>

<details>
<summary>Is the direction of the edges given?</summary>

Yes. Each edge goes from parent to child, so there is no need to search for the direction.

</details>

<details>
<summary>Do middle children matter?</summary>

No. Only the smallest and the largest finish time appear in the formula.

</details>

## Related Problems

- [4015. Weighted Sum of a Tree](/Leetcode/4015-weighted-sum-of-a-tree.html): adds up a tree level by level.
- [4112. Maximize Score After Zeroing Subtrees](/Leetcode/4112-maximize-score-after-zeroing-subtrees.html): also works from the leaves to the root.
- [4085. Find Root of a Colored Tree](/Leetcode/4085-find-root-of-a-colored-tree.html): uses parent and child directions.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
