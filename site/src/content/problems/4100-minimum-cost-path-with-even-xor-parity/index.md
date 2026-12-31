---
number: 4100
name: "Minimum Cost Path With Even XOR Parity"
title: "LeetCode 4100: Minimum Cost Path With Even XOR Parity"
description: "LeetCode 4100: the cheapest balanced path never has more than two edges. O(n) solution without tree DP in C++, Java and Python, with a proof."
level: "hard"
topics: ["Trees", "Greedy", "Bit Manipulation"]
sourceTopics: ["Array", "Dynamic Programming", "Bit Manipulation", "Tree", "Depth-First Search"]
contest: "Weekly Contest 526, Question 4"
leetcode: "https://leetcode.com/problems/minimum-cost-path-with-even-xor-parity/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4100.png"
quick: {"ask": "A path in a tree is balanced if the XOR of all its node values has an even number of 1 bits. Return the smallest cost of a balanced path between two different nodes, or -1.", "answer": "Call a node odd if its value has an odd number of 1 bits. The cheapest balanced path is either one edge between two nodes of the same kind, or two edges from an odd node over an even node to another odd node.", "insight": "Every longer balanced path contains one of these two short ones, and that one is cheaper."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(n)"}, {"heading": "Brute Force: Walk from Every Node", "name": "Walk from Every Node", "note": "Brute force", "time": "O(n²)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

You get a tree with `n` nodes. The edge `[u, v, c]` connects two nodes and costs `c`. Each node has a value.

Take the path between two different nodes and calculate the XOR of all values on it, both ends included. If the result has an even number of 1 bits, the path is balanced. Its cost is the sum of its edges.

Return the smallest cost of a balanced path. If there is none, return -1.

**Limits:** 2 ≤ n ≤ 10<sup>5</sup>, 1 ≤ cost ≤ 10<sup>9</sup>, 1 ≤ value ≤ 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `edges = [[0, 1, 8]], values = [1, 2]`

**Output:** `8`

1 XOR 2 = 3 has two 1 bits.

</div>

<div class="card">

### Example 2

**Input:** `edges = [[0, 1, 2], [1, 2, 3]], values = [1, 3, 4]`

**Output:** `5`

Both edges alone are not balanced, but the whole path is.

</div>

<div class="card">

### Example 3

**Input:** `edges = [[0, 1, 4]], values = [1, 3]`

**Output:** `-1`

1 XOR 3 = 2 has only one 1 bit.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimum-cost-path-with-even-xor-parity/)

</aside>

## Key Insight

XOR has a useful property: the number of 1 bits in `a XOR b` is even exactly if `a` and `b` are both odd or both even in this sense. So the values are not needed any more. Each node is simply odd or even, and a path is balanced if it contains an even number of odd nodes.

Now look for the shortest patterns. Two even neighbours: zero odd nodes, balanced. Two odd neighbours: two odd nodes, balanced. If an odd and an even node are neighbours, one edge is not enough. Then odd, even, odd is the next possible pattern.

<aside class="warning">

**Common mistake: starting with a big tree DP** The problem looks like a case for dynamic programming on trees. That works, but all costs are positive. So first ask how short the best path can be. Here this makes the solution much simpler.

</aside>

## Solution

### Steps

1. For each node, find out if its value has an odd number of 1 bits.
2. For each edge between two nodes of the same kind, compare its cost with the answer.
3. For each even node, remember the two cheapest edges to odd neighbours.
4. If there are two, compare their sum with the answer.
5. Return the answer, or -1 if nothing was found.

### Code

<!-- code: 1-solution -->

### Why It Works

Take any balanced path. If two neighbours on it are of the same kind, this one edge is balanced and costs at most as much as the whole path.

Otherwise the kinds take turns along the path. A path with two nodes, one odd and one even, is not balanced. A path with three nodes is balanced only as odd, even, odd. Every longer path of this kind contains an odd, even, odd piece, which is cheaper than the whole path. So checking the two patterns is enough.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(n) |

Each edge is read once. Two numbers are stored for each node.

## Step-by-Step Example

Take `edges = [[0, 1, 7], [1, 2, 4], [1, 3, 5], [3, 4, 12]], values = [3, 1, 6, 5, 2]`.

In binary the values are 11, 1, 110, 101 and 10. So the nodes 0, 2 and 3 are even, and the nodes 1 and 4 are odd.

| Pattern | Nodes | Cost |
| --- | --- | --- |
| Same kind, one edge | none | |
| Odd, even, odd | 1, 3, 4 | 5 + 12 = 17 |

The only balanced path costs 17.

## Brute Force: Walk from Every Node

Start at every node, walk through the whole tree, and keep the XOR and the cost of the way. This checks all paths, but it is too slow for 100,000 nodes.

<!-- code: 2-python-version -->

**Time:** O(n²). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 901 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `edges = [[0, 1, 1]], values = [3, 3]` | `1` | 3 XOR 3 = 0 has zero 1 bits |
| `edges = [[0, 1, 2], [0, 2, 3]], values = [1, 3, 3]` | `-1` | An odd node in the middle does not help |
| `edges = [[0, 1, 1000000000], [0, 2, 1000000000]], values = [3, 1, 1]` | `2000000000` | The largest possible cost |

## FAQs

<details>
<summary>Why does the XOR keep the parity of the 1 bits?</summary>

Where both numbers have a 1, the XOR has a 0. So two 1 bits disappear together, and the parity of the total number stays the same.

</details>

<details>
<summary>Would this work with costs of 0?</summary>

Yes. A piece of a path would still never cost more than the whole path. With negative costs it would fail.

</details>

<details>
<summary>Do I need the fact that the graph is a tree?</summary>

Only for the word "path". The two short patterns can be found by looking at the edges alone.

</details>

## Related Problems

- [4108. Minimum Cost to Make Red Nodes Connected](/Leetcode/4108-minimum-cost-to-make-red-nodes-connected.html): also asks for the smallest cost in a tree.
- [4085. Find Root of a Colored Tree](/Leetcode/4085-find-root-of-a-colored-tree.html): also uses the neighbours of nodes in a tree.
- [4119. Minimum Set Bits in a Valid Integer](/Leetcode/4119-minimum-set-bits-in-a-valid-integer.html): also counts 1 bits in binary numbers.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
