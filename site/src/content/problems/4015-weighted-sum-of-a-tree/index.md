---
number: 4015
name: "Weighted Sum of a Tree"
title: "LeetCode 4015: Weighted Sum of a Tree Solution"
description: "LeetCode 4015: add a running sum after each tree level, so the height is never needed. BFS solution in C++, Java and Python, O(n)."
level: "medium"
topics: ["Trees", "Graphs", "Arrays"]
sourceTopics: ["Tree", "Breadth-First Search", "Array"]
contest: "Weekly Contest 514, Question 2"
leetcode: "https://leetcode.com/problems/weighted-sum-of-a-tree/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4015.png"
quick: {"ask": "You get a rooted tree as a parent array and a value for every node. Return the sum of all products.", "answer": "A node at depth `d` counts `h - d + 1` times, once for each level from its own down to the deepest. So go level by level, keep a running sum, and add it to the answer after every level.", "insight": "The formula seems to need the height first and the depths afterwards."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(n)"}, {"heading": "Alternative: Compute Depths Directly", "name": "Compute Depths Directly", "note": "Alternative", "time": "O(n × h)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

You get a rooted tree as a parent array and a value for every node. The root has depth 1, and `h` is the largest depth.

Each value is multiplied by `h - depth + 1`. Return the sum of all products.

**Limits:** 1 ≤ n ≤ 10<sup>5</sup>, 1 ≤ nums\[i\] ≤ 10<sup>6</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `parent = [-1, 0], nums = [3, 4]`

**Output:** `10`

3 counts twice and 4 counts once.

</div>

<div class="card">

### Example 2

**Input:** `parent = [-1], nums = [5]`

**Output:** `5`

A single node has the weight 1.

</div>

<div class="card">

### Example 3

**Input:** `parent = [-1, 2, 0], nums = [1, 1, 1]`

**Output:** `6`

A chain 0, 2, 1 with the weights 3, 2 and 1.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/weighted-sum-of-a-tree/)

</aside>

## Key Insight

The formula seems to need the height first and the depths afterwards. But the weight `h - d + 1` is just the number of levels from depth `d` to `h`.

So a node is counted once on its own level and once on every level below. If we add the sum of all nodes seen so far after each level, every node gets exactly the right weight.

<aside class="warning">

**Common mistake: assuming parents come before children** The parent array may point to a larger index, as in `[-1,2,0]`. A single loop over the indices would then use a depth that is not known yet. Use a search from the root.

</aside>

## Solution

### Steps

1. Build a list of children for every node.
2. Start with the level that contains only the root.
3. Add the values of the level to `running`.
4. Add `running` to the answer.
5. Replace the level with all its children and repeat until it is empty.

### Code

<!-- code: 1-solution -->

### Why It Works

A node at depth `d` enters `running` at level `d` and stays in it. It is added to the answer at the levels `d, d + 1, ..., h`, which is `h - d + 1` times.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(n) |

For a chain with 100,000 nodes the answer is about 5 × 10<sup>15</sup>, so 64 bits are necessary.

## Step-by-Step Example

Take `parent = [-1,0,0,1,1,3]` and `nums = [4,1,5,2,3,6]`.

| Level | Nodes | Level sum | running | Answer so far |
| --- | --- | --- | --- | --- |
| 1 | 0 | 4 | 4 | 4 |
| 2 | 1, 2 | 6 | 10 | 14 |
| 3 | 3, 4 | 5 | 15 | 29 |
| 4 | 5 | 6 | 21 | 50 |

## Alternative: Compute Depths Directly

Follow the parents of each node up to the root to find its depth, then use the formula. This is quadratic for a long chain.

<!-- code: 2-python-version -->

**Time:** O(n × h). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 984 small inputs and checked against a separate brute-force solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `parent = [-1, 0, 1, 2], nums = [1, 1, 1, 1]` | `10` | A chain has the largest height |
| `parent = [-1, 0, 0, 0], nums = [2, 2, 2, 2]` | `10` | A star has only two levels |
| `parent = [-1, 0, 0, 1], nums = [9, 1, 1, 1]` | `32` | Leaves can be at different depths |
| `parent = [-1, 3, 1, 0], nums = [1, 2, 3, 4]` | `23` | Parents with larger indices |

## FAQs

<details>
<summary>Can I solve it with depth-first search?</summary>

Yes. Compute all depths and the height, then apply the formula. In languages with a small call stack, a chain of 100,000 nodes can overflow, so use a loop.

</details>

<details>
<summary>Why is there no multiplication in the solution?</summary>

Adding the running sum once per level replaces it. Multiplying by a weight is the same as adding the value that many times.

</details>

<details>
<summary>Does the order of nodes inside a level matter?</summary>

No. Only the sum of a level is used.

</details>

<details>
<summary>What is the largest possible answer?</summary>

A chain where all values are 10<sup>6</sup>: about 10<sup>6</sup> × n² / 2, which is 5 × 10<sup>15</sup>.

</details>

## Related Problems

- [4112. Maximize Score After Zeroing Subtrees](/Leetcode/4112-maximize-score-after-zeroing-subtrees.html): works on a tree given as a parent array.
- [3965. Finish Time of Tasks I](/Leetcode/3965-finish-time-of-tasks-i.html): passes values up a tree.
- [4085. Find Root of a Colored Tree](/Leetcode/4085-find-root-of-a-colored-tree.html): finds the root of a tree.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
