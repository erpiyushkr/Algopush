---
number: 4085
name: "Find Root of a Colored Tree"
title: "LeetCode 4085: Find Root of a Colored Tree Solution"
description: "LeetCode 4085: the colours give every edge a direction, so the root is the only node without a parent. O(n) C++, Java and Python code."
level: "medium"
topics: ["Trees", "Graphs"]
sourceTopics: ["Tree", "Graph"]
contest: "Weekly Contest 524, Question 3"
leetcode: "https://leetcode.com/problems/find-root-of-a-colored-tree/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4085.png"
quick: {"ask": "You get an undirected tree whose nodes are coloured red, blue or white. Return such a root, or -1 if there is none.", "answer": "The colour cycle R → B → W → R gives every edge a direction. The root must be the only node with no incoming edge, no node may have two parents, and the root may have at most two neighbours.", "insight": "Trying every root and checking the whole tree takes quadratic time."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(n)"}, {"heading": "Brute Force: Test Every Root", "name": "Brute Force: Test Every Root", "time": "O(n²)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

You get an undirected tree whose nodes are coloured red, blue or white. Choose a root so that every node has at most two children and the colour changes in the order R, B, W, R, ... with each level.

Return such a root, or -1 if there is none. Every node has at most three neighbours.

**Limits:** 2 ≤ n ≤ 10<sup>5</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `edges = [[0, 1], [0, 2]], colors = "RBB"`

**Output:** `0`

Both edges go from red to blue, so node 0 is the root.

</div>

<div class="card">

### Example 2

**Input:** `edges = [[0, 1], [1, 2]], colors = "RBR"`

**Output:** `-1`

Both red nodes would have to be the parent of node 1.

</div>

<div class="card">

### Example 3

**Input:** `edges = [[0, 1], [0, 2], [0, 3]], colors = "WRRR"`

**Output:** `-1`

Node 0 is the only possible root, but it would have three children.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/find-root-of-a-colored-tree/)

</aside>

## Key Insight

Trying every root and checking the whole tree takes quadratic time. The colours already tell us more than that.

With three colours in a cycle, any two different colours are neighbours in exactly one direction. So an edge between B and W can only go down from B to W. Every edge has one fixed parent and one fixed child, whatever the root is.

<aside class="warning">

**Common mistake: forgetting the child limit at the root** A node with three neighbours has one parent and two children, unless it is the root. Then all three are children. Check that the root has at most two neighbours.

</aside>

## Solution

### Steps

1. Number the colours so that the next colour is `(c + 1) % 3`.
2. For every edge, return -1 if both colours are equal.
3. Otherwise find the child end and add 1 to its parent count.
4. If some node has two parents, return -1.
5. Find the node with no parent. Return it if it has at most two neighbours, otherwise -1.

### Code

<!-- code: 1-solution -->

### Why It Works

A tree with `n` nodes has `n - 1` edges, so the parent counts add up to `n - 1`. If no count is above 1, exactly one node has count 0. Following parents upwards always ends there, so it is the root and all colours follow the cycle.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(n) |

Each edge is read once. No tree traversal is needed.

## Step-by-Step Example

Take `edges = [[2,0],[2,1],[1,3]]` and `colors = "WWBR"`. Node 2 is blue, nodes 0 and 1 are white, node 3 is red.

| Edge | Colours | Direction |
| --- | --- | --- |
| 2 – 0 | B and W | 2 is the parent of 0 |
| 2 – 1 | B and W | 2 is the parent of 1 |
| 1 – 3 | W and R | 1 is the parent of 3 |
| Result | Node 2 has no parent | Two neighbours, so return 2 |

## Brute Force: Test Every Root

Walk down from each possible root and check the colours and the number of children.

<!-- code: 2-python-version -->

**Time:** O(n²). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,046 small inputs and checked against a separate brute-force solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `edges = [[0, 1]], colors = "RR"` | `-1` | Neighbours with the same colour are never allowed |
| `edges = [[0, 1]], colors = "BR"` | `1` | Two nodes, and node 1 is the root |
| `edges = [[0, 1], [1, 2], [2, 3]], colors = "RBWR"` | `0` | A simple chain |
| `edges = [[0, 1], [1, 2], [1, 3]], colors = "RBWW"` | `0` | Three neighbours are fine below the root |

## FAQs

<details>
<summary>Can there be more than one valid root?</summary>

No. Every edge has a fixed direction, so at most one node has no parent.

</details>

<details>
<summary>Why do only the root’s neighbours need checking?</summary>

Every other node has one parent among its neighbours. With at most three neighbours, at most two are children.

</details>

<details>
<summary>Would this work with four colours?</summary>

Not directly. With four colours in a cycle, two colours can be opposite each other. Such an edge would have no valid direction and must be rejected.

</details>

<details>
<summary>Is a depth-first search needed?</summary>

No. Counting parents is enough, because the input is guaranteed to be a tree.

</details>

## Related Problems

- [4015. Weighted Sum of a Tree](/Leetcode/4015-weighted-sum-of-a-tree.html): another tree problem that works level by level.
- [3965. Finish Time of Tasks I](/Leetcode/3965-finish-time-of-tasks-i.html): combines values from children to parent.
- [4112. Maximize Score After Zeroing Subtrees](/Leetcode/4112-maximize-score-after-zeroing-subtrees.html): chooses the best result in a rooted tree.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
