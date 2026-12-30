---
number: 4112
name: "Maximize Score After Zeroing Subtrees"
title: "LeetCode 4112: Maximize Score After Zeroing Subtrees Solution"
description: "LeetCode 4112 explained: a bottom-up tree DP that removes the weakest child subtree only when it must or when it helps. Tested C++, Java, Python."
level: "medium"
topics: ["Trees", "Dynamic Programming"]
sourceTopics: ["Tree", "Dynamic Programming"]
contest: "Weekly Contest 528, Question 2"
leetcode: "https://leetcode.com/problems/maximize-score-after-zeroing-subtrees/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4112.png"
quick: {"ask": "You have a rooted tree where every node carries a score. If `op[i]` is 1 the node must do this for exactly one child.", "answer": "Work from the leaves up. At each node, add the best results of all children, then drop the smallest one. If `op` is 0, drop it only when it is negative.", "insight": "Let `best[i]` be the largest total inside the subtree of `i`, assuming nobody above clears it."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(n)"}, {"heading": "Brute Force: Try Every Choice", "name": "Brute Force: Try Every Choice", "time": "", "space": ""}]
player: "table"
---

## The Problem in Brief

You have a rooted tree where every node carries a score. Each node with children gets one action: it picks a child and sets every score in that child’s subtree to 0.

If `op[i]` is 1 the node must do this for exactly one child. If `op[i]` is 0 it may skip the action. Return the largest possible total score.

**Limits:** 1 ≤ n ≤ 10<sup>5</sup>, scores from -10<sup>4</sup> to 10<sup>4</sup>, node 0 is the root.

<div class="cards">

<div class="card">

### Example 1

**Input:** `parent = [-1, 0, 0], op = [1, 0, 0], score = [4, 7, 2]`

**Output:** `11`

The root must clear one child. Clearing the 2 keeps 4 + 7.

</div>

<div class="card">

### Example 2

**Input:** `parent = [-1, 0, 0], op = [0, 0, 0], score = [4, -7, 2]`

**Output:** `6`

The root may clear a child, and removing -7 helps.

</div>

<div class="card">

### Example 3

**Input:** `parent = [-1, 0], op = [1, 0], score = [3, 5]`

**Output:** `3`

There is only one child and clearing it is compulsory.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/maximize-score-after-zeroing-subtrees/)

</aside>

## Key Insight

Let `best[i]` be the largest total inside the subtree of `i`, assuming nobody above clears it. Clearing a child changes that child’s contribution from `best[child]` to 0.

So the best choice is always the child with the smallest `best`. With `op = 1`, we subtract it whatever its sign. With `op = 0`, we subtract it only if it is negative.

<aside class="warning">

**Common mistake: comparing the raw subtree sums** A child’s plain sum is not what it contributes. Its own actions can raise or lower its total. Finish the children first and compare their `best` values.

</aside>

## Solution

### Steps

1. Build a list of children for each node.
2. Visit nodes from the root in breadth-first order, then process that order backwards so children come first.
3. For each node, add its score and the `best` value of each child, and track the smallest child value.
4. With `op = 1` subtract the smallest child value. With `op = 0` subtract it only if it is below 0.
5. Return `best[0]`.

### Code

<!-- code: 1-solution -->

### Why It Works

Actions only set scores to 0, so their order does not matter. Different child subtrees do not affect each other either, which means each can be optimised on its own.

When a node clears a subtree, whatever happened inside it is irrelevant. The contribution is exactly 0, so comparing `best` values covers every option.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(n) |

Each node is handled a constant number of times. Avoiding recursion prevents stack overflow on a chain of 100,000 nodes.

## Step-by-Step Example

Take `parent = [-1,0,0,1,1]`, `op = [1,0,0,0,0]`, `score = [1,2,6,5,-4]`.

| Node | Children’s best values | Action | best |
| --- | --- | --- | --- |
| 4 | None | Leaf | -4 |
| 3 | None | Leaf | 5 |
| 2 | None | Leaf | 6 |
| 1 | 5 and -4 | Clear node 4 | 2 + 5 = 7 |
| 0 | 7 and 6 | Must clear one, so clear node 2 | 1 + 7 = 8 |

## Brute Force: Try Every Choice

List the options of every node with children, try all combinations and add up what is left. This works for trees with a handful of nodes.

<!-- code: 2-python-version -->

**Time:** Exponential. **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,304 small inputs and checked against a separate brute-force solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `parent = [-1], op = [1], score = [-10]` | `-10` | A leaf has no action, even when op is 1 |
| `parent = [-1, 0], op = [0, 0], score = [1, -5]` | `1` | Optional and helpful, so clear it |
| `parent = [-1, 0, 1], op = [1, 1, 0], score = [1, 2, 3]` | `1` | The root clears its only child, so only its own score is left |
| `parent = [-1, 2, 0], op = [0, 0, 1], score = [1, 2, 3]` | `4` | A parent can have a larger label than its child |

## FAQs

<details>
<summary>Why not process nodes from n - 1 down to 0?</summary>

The labels are not guaranteed to put parents before children. A breadth-first order from the root always does.

</details>

<details>
<summary>Does the order of the actions change the total?</summary>

No. Setting a score to 0 twice is the same as doing it once.

</details>

<details>
<summary>Can a node choose a child that was already cleared?</summary>

Yes, but the DP covers it. Once a subtree is cleared from above, everything inside contributes 0.

</details>

<details>
<summary>Is a 32-bit integer enough?</summary>

Yes. The total is at most 10<sup>5</sup> × 10<sup>4</sup> = 10<sup>9</sup>.

</details>

## Related Problems

- [4113. Game of Divisible Sums](/Leetcode/4113-game-of-divisible-sums.html): also computes the best result from the end back to the start.
- [4136. Minimum Operations to Make Array Palindromic](/Leetcode/4136-minimum-operations-to-make-array-palindromic.html): groups connected items instead of a tree.
- [3638. Maximum Balanced Shipments](/Leetcode/3638-maximum-balanced-shipments.html): when a local choice is safe and when it is not.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
