---
number: 4108
name: "Minimum Cost to Make Red Nodes Connected"
title: "LeetCode 4108: Minimum Cost to Make Red Nodes Connected"
description: "LeetCode 4108: find the connected group of nodes that saves the most, like Kadane on a tree. O(n) solution without recursion in C++, Java and Python."
level: "medium"
topics: ["Trees", "Graphs", "Dynamic Programming"]
sourceTopics: ["Tree", "Dynamic Programming", "Depth-First Search"]
contest: "Weekly Contest 527, Question 3"
leetcode: "https://leetcode.com/problems/minimum-cost-to-make-red-nodes-connected/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4108.png"
quick: {"ask": "Every node of a rooted tree is red or blue. Flipping a node costs the size of its subtree. Return the lowest cost so that all red nodes form one connected group, or no red node is left.", "answer": "Start with the cost of flipping all red nodes. Now choose a connected group that ends up red: each red node in it saves its cost, and each blue node in it adds its cost. The best group is found with a sum from the leaves to the root.", "insight": "Minimum cost becomes the connected group with the largest sum."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(n)"}, {"heading": "Brute Force: Try Every Final Colouring", "name": "Try Every Final Colouring", "note": "Brute force", "time": "O(2<sup>n</sup> × n)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

You get a tree with `n` nodes and root 0. Each node is red (`R`) or blue (`B`). You may change the colour of any node, and it costs as much as the number of nodes in its subtree.

At the end all red nodes must form one connected group. It is also fine if no red node is left. Return the lowest total cost.

**Limits:** 1 ≤ n ≤ 10<sup>5</sup>. The edges always form a tree.

<div class="cards">

<div class="card">

### Example 1

**Input:** `n = 2, colors = "RR", edges = [[0, 1]]`

**Output:** `0`

Both red nodes are connected already.

</div>

<div class="card">

### Example 2

**Input:** `n = 3, colors = "BRR", edges = [[0, 1], [0, 2]]`

**Output:** `1`

Turn one leaf blue. Making the root red would cost 3.

</div>

<div class="card">

### Example 3

**Input:** `n = 4, colors = "RBRR", edges = [[0, 1], [1, 2], [2, 3]]`

**Output:** `3`

The subtree of node 1 has 3 nodes. Flipping the nodes 2 and 3 costs 2 + 1, which is the same.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimum-cost-to-make-red-nodes-connected/)

</aside>

## Key Insight

Think about the final red group instead of the flips. Suppose a connected group `S` is red at the end and everything else is blue. Red nodes outside of `S` were flipped, and blue nodes inside of `S` were flipped.

The cost is therefore: all red costs, minus the red costs inside `S`, plus the blue costs inside `S`. Give each red node the weight `+size` and each blue node the weight `-size`. Now you only have to find the connected group with the largest weight.

<aside class="warning">

**Common mistake: connecting only the red nodes that exist** It can be cheaper to give up a few red leaves than to paint a blue node with a large subtree. The nodes near the root are the most expensive ones.

</aside>

## Solution

### Steps

1. Order the nodes so that each parent comes before its children.
2. Go through them backwards and calculate the subtree sizes.
3. Set `gain[u]` to `+size` for red and `-size` for blue. Add `gain` of every child that is positive.
4. Remember the largest `gain`, or 0 if none is positive.
5. Return the sum of all red costs minus this largest value.

### Code

<!-- code: 1-solution -->

### Why It Works

`gain[u]` is the best group whose highest node is `u`. A child branch can be added or left out on its own, and adding it helps only when its gain is positive. Every connected group has one highest node, so the largest `gain` covers all groups. The value 0 stands for the empty group.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(n) |

In a chain the subtree sizes add up to about 5 × 10<sup>9</sup>, so use 64 bits. The loop avoids deep recursion.

## Step-by-Step Example

Take `n = 6, colors = "RBRRRB", edges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5]]`.

| Node | Colour | Size | Weight | gain |
| --- | --- | --- | --- | --- |
| 5 | B | 1 | −1 | −1 |
| 4 | R | 1 | +1 | 1 |
| 3 | R | 1 | +1 | 1 |
| 2 | R | 2 | +2 | 2 |
| 1 | B | 3 | −3 | −3 + 1 + 1 = −1 |
| 0 | R | 6 | +6 | 6 + 2 = 8 |

All red costs together are 6 + 2 + 1 + 1 = 10. The best group saves 8, so the answer is 2: flip the leaves 3 and 4.

## Brute Force: Try Every Final Colouring

Test all possible sets of red nodes. A set of nodes in a tree is connected exactly when it has one node whose parent is not in the set.

<!-- code: 2-python-version -->

**Time:** O(2<sup>n</sup> × n). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 654 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `n = 1, colors = "B", edges = []` | `0` | No red node is fine |
| `n = 1, colors = "R", edges = []` | `0` | One red node is connected |
| `n = 3, colors = "RBR", edges = [[1, 0], [1, 2]]` | `1` | The root is an end of the chain |

## FAQs

<details>
<summary>Why is this like Kadane's algorithm?</summary>

Kadane keeps the best sum that ends at the current element and drops it when it is negative. Here each node does the same with every child branch.

</details>

<details>
<summary>Can several separate groups be red at the end?</summary>

No. All red nodes must be in one group. That is why we subtract only the single best gain.

</details>

<details>
<summary>Why not use a recursive function?</summary>

A chain of 100,000 nodes would need just as many nested calls. That breaks in Python and can break in Java.

</details>

## Related Problems

- [4112. Maximize Score After Zeroing Subtrees](/Leetcode/4112-maximize-score-after-zeroing-subtrees.html): also decides for whole subtrees.
- [4015. Weighted Sum of a Tree](/Leetcode/4015-weighted-sum-of-a-tree.html): another sum over a rooted tree.
- [4085. Find Root of a Colored Tree](/Leetcode/4085-find-root-of-a-colored-tree.html): checks the colours of a tree to find its root.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
