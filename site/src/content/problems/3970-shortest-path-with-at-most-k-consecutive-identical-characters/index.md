---
number: 3970
name: "Shortest Path With At Most K Consecutive Identical Characters"
title: "LeetCode 3970: Shortest Path With At Most K Consecutive Identical Characters"
description: "LeetCode 3970: run Dijkstra on pairs of node and streak length, and skip states with a longer streak. C++, Java and Python solution."
level: "medium"
topics: ["Graphs", "Heap"]
sourceTopics: ["Graph", "Shortest Path", "Heap"]
contest: "Weekly Contest 507, Question 3"
leetcode: "https://leetcode.com/problems/shortest-path-with-at-most-k-consecutive-identical-characters/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/3970.png"
quick: {"ask": "Every node of a directed weighted graph has a letter. Return the smallest total weight of a valid path from node 0 to node `n - 1`, or -1.", "answer": "Add the current streak length to the state: `(distance, node, streak)`. Run Dijkstra. When a node is taken from the heap again with a streak that is not shorter than before, skip it.", "insight": "Normal Dijkstra stores one distance per node."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(m k log(m k))", "space": "O(n + m k)"}, {"heading": "Alternative: Relax All States Repeatedly", "name": "Relax All States Repeatedly", "note": "Alternative", "time": "O((n k)² × m)", "space": "O(n k)"}]
player: "table"
---

## The Problem in Brief

Every node of a directed weighted graph has a letter. A path is valid if it never has more than `k` equal letters in a row.

Return the smallest total weight of a valid path from node 0 to node `n - 1`, or -1. Nodes may be visited more than once.

**Limits:** up to 5 × 10<sup>4</sup> nodes and edges, 1 ≤ weight ≤ 10<sup>4</sup>, 1 ≤ k ≤ 50.

<div class="cards">

<div class="card">

### Example 1

**Input:** `n = 4, edges = [[0, 1, 2], [1, 2, 2], [2, 3, 2], [0, 3, 9]], labels = "aabb", k = 1`

**Output:** `9`

The first edge joins two a nodes, so only the direct edge is valid.

</div>

<div class="card">

### Example 2

**Input:** `n = 4, edges = [[0, 1, 2], [1, 2, 2], [2, 3, 2], [0, 3, 9]], labels = "aabb", k = 2`

**Output:** `6`

With k = 2 the cheap path is allowed.

</div>

<div class="card">

### Example 3

**Input:** `n = 2, edges = [], labels = "ab", k = 1`

**Output:** `-1`

There is no edge at all.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/shortest-path-with-at-most-k-consecutive-identical-characters/)

</aside>

## Key Insight

Normal Dijkstra stores one distance per node. Here a cheap way to reach a node may have a long streak and get stuck, while a more expensive way with a short streak can continue. So the streak must be part of the state.

That gives up to `n × k` states. But many are useless: if a node was already reached with a smaller distance and a streak that is not longer, the new state can never be better.

<aside class="warning">

**Common mistake: marking nodes as visited once** If you close a node after the first visit, you may lose the only path that can continue. Close it only for streaks that are at least as long as the shortest one seen so far.

</aside>

## Solution

### Steps

1. Put `(0, node 0, streak 1)` into a min-heap.
2. Take the state with the smallest distance. If it is the last node, return the distance.
3. If this node was taken before with a streak that is not longer, skip it. Otherwise store the streak.
4. For each edge, the new streak is `streak + 1` for an equal letter, or 1 for a different one.
5. Add the new state if its streak is at most `k`.

### Code

<!-- code: 1-solution -->

### Why It Works

States leave the heap in order of distance. So when a node is taken again, its distance is not smaller than before. It can only be useful if its streak is shorter. This is why skipping the others never loses the best path.

### Complexity

| Time | Space |
| --- | --- |
| O(m k log(m k)) | O(n + m k) |

Each node is expanded at most `k` times, because its stored streak gets shorter each time. `m` is the number of edges.

## Step-by-Step Example

Take 4 nodes with `labels = "aaab"`, the edges 0→1 (1), 1→2 (1), 0→2 (5), 2→3 (1) and `k = 2`.

| Taken state | Streak | New states |
| --- | --- | --- |
| Node 0, distance 0 | 1 | Node 1 (1, streak 2) and node 2 (5, streak 2) |
| Node 1, distance 1 | 2 | Node 2 would have streak 3, not allowed |
| Node 2, distance 5 | 2 | Node 3 (6, streak 1) |
| Node 3, distance 6 | 1 | Target reached, return 6 |

## Alternative: Relax All States Repeatedly

Store a distance for every pair of node and streak and improve them until nothing changes, as in Bellman-Ford. It needs no heap, but it is much slower.

<!-- code: 2-python-version -->

**Time:** O((n k)² × m). **Space:** O(n k).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,150 small inputs and checked against a separate brute-force solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `n = 1, edges = [], labels = "z", k = 1` | `0` | Start and target are the same node |
| `n = 2, edges = [[0, 1, 7]], labels = "aa", k = 1` | `-1` | The only edge joins equal letters |
| `n = 2, edges = [[0, 1, 7], [0, 1, 3]], labels = "ab", k = 1` | `3` | Two edges between the same nodes |
| `n = 3, edges = [[1, 2, 1]], labels = "abc", k = 1` | `-1` | The target cannot be reached |

## FAQs

<details>
<summary>Why does the first arrival at the target give the answer?</summary>

Dijkstra takes states in order of distance. Every valid streak is acceptable at the target, so the first arrival is the cheapest.

</details>

<details>
<summary>When is a longer route to the same node useful?</summary>

When it has a shorter streak. In a graph with labels "aaab", a detour through a different letter resets the streak to 1.

</details>

<details>
<summary>Can distances overflow a 32-bit integer?</summary>

An improved path never needs to repeat a state, and each edge weighs at most 10,000. The judge returns an int, so the expected answers fit.

</details>

<details>
<summary>Is 0-1 BFS an option?</summary>

No. The weights range up to 10,000, so a priority queue is needed.

</details>

## Related Problems

- [4135. Minimum Steps to Target Cell](/Leetcode/4135-minimum-steps-to-target-cell.html): a shortest path in a grid with BFS.
- [3919. Minimum Cost to Move Between Indices](/Leetcode/3919-minimum-cost-to-move-between-indices.html): finds the cheapest route along a line.
- [3882. Minimum XOR Path in a Grid](/Leetcode/3882-minimum-xor-path-in-a-grid.html): finds the best path in a grid.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
