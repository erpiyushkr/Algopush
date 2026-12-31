---
number: 4122
name: "Earliest Signal Activation Times"
title: "LeetCode 4122: Earliest Signal Activation Times Solution"
description: "LeetCode 4122: handle signals in order of arrival and activate a node when enough have come in. Dijkstra-style heap solution in C++, Java and Python."
level: "medium"
topics: ["Graphs", "Heap"]
sourceTopics: ["Graph", "Heap (Priority Queue)", "Shortest Path"]
contest: "Weekly Contest 529, Question 3"
leetcode: "https://leetcode.com/problems/earliest-signal-activation-times/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4122.png"
quick: {"ask": "Node 0 is active at time 0. An active node sends one signal along each outgoing edge, and node `i` becomes active when `requiredSignals[i]` signals have arrived. Return the activation time of every node, or -1.", "answer": "Put arriving signals into a heap sorted by time. Take the earliest one and lower the number its node still needs. When that number reaches 0, the node becomes active at this moment and sends its own signals.", "insight": "It is Dijkstra, but a node opens at its k-th arrival instead of its first."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n + m log m)", "space": "O(n + m)"}, {"heading": "Brute Force: Repeat Until Nothing Changes", "name": "Repeat Until Nothing Changes", "note": "Brute force", "time": "O(n × m log m)", "space": "O(n + m)"}]
player: "table"
---

## The Problem in Brief

You get a directed graph with `n` nodes. An edge `[u, v, delay]` means that a signal from `u` needs `delay` units of time to reach `v`.

Node 0 is active at time 0. All other nodes sleep. When a node becomes active, it sends one signal along each of its outgoing edges, once. Node `i` becomes active as soon as signals from `requiredSignals[i]` different neighbours have arrived.

Return the activation times. Use -1 for nodes that never become active.

**Limits:** 2 ≤ n ≤ 10<sup>5</sup>, up to 10<sup>5</sup> edges, 1 ≤ delay ≤ 10<sup>9</sup>. There is at most one edge from one node to another.

<div class="cards">

<div class="card">

### Example 1

**Input:** `n = 2, edges = [[0, 1, 7]], requiredSignals = [1, 1]`

**Output:** `[0, 7]`

One signal is enough for node 1.

</div>

<div class="card">

### Example 2

**Input:** `n = 3, edges = [[0, 1, 2], [0, 2, 9], [1, 2, 3]], requiredSignals = [1, 1, 2]`

**Output:** `[0, 2, 9]`

Node 2 gets a signal at time 5, but it needs a second one, which comes at time 9.

</div>

<div class="card">

### Example 3

**Input:** `n = 3, edges = [[0, 1, 1], [2, 1, 1]], requiredSignals = [1, 2, 1]`

**Output:** `[0, -1, -1]`

Node 2 never wakes up, so node 1 stays one signal short.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/earliest-signal-activation-times/)

</aside>

## Key Insight

In a normal shortest-path problem a node is reached by its first arrival. Here it is reached by its k-th arrival. The order of events is still by time, so the same tool works: a heap that always returns the earliest event.

It helps to store arrivals, not nodes. Each edge makes at most one arrival, so the heap never handles more than `m` events.

<aside class="warning">

**Common mistake: taking the k-th smallest delay** The arrival time is the activation time of the sender plus the delay. Those times are known only while the process is running, so sorting the edges at the start does not help.

</aside>

## Solution

### Steps

1. Build the list of outgoing edges of every node.
2. Set the time of node 0 to 0 and push all its signals into the heap.
3. Take the earliest signal. Skip it if its node is already active.
4. Lower the counter of the node by 1.
5. If the counter is 0, the node becomes active now. Push its outgoing signals.
6. Stop when the heap is empty.

### Code

<!-- code: 1-solution -->

### Why It Works

All delays are positive, so a signal sent now arrives later than now. When the earliest event leaves the heap, no earlier one can still appear. Each node therefore receives its signals in the right order, and the k-th of them is the exact activation time. A node whose counter never reaches 0 keeps its -1.

### Complexity

| Time | Space |
| --- | --- |
| O(n + m log m) | O(n + m) |

Up to 10<sup>5</sup> delays of 10<sup>9</sup> can add up, so the times need 64 bits.

## Step-by-Step Example

Take `n = 4, edges = [[0, 1, 4], [0, 2, 1], [2, 1, 1], [1, 3, 2], [2, 3, 8]], requiredSignals = [1, 2, 1, 1]`.

| Time | Signal to | Still needed | Result |
| --- | --- | --- | --- |
| 1 | Node 2 | 0 | Active at 1, sends to 1 and 3 |
| 2 | Node 1 | 1 | Keeps waiting |
| 4 | Node 1 | 0 | Active at 4, sends to 3 |
| 6 | Node 3 | 0 | Active at 6 |
| 9 | Node 3 |  | Already active, skipped |

## Brute Force: Repeat Until Nothing Changes

Start with an unknown time for every node. Again and again, set each node to the k-th smallest arrival it can see, until no time changes. This is simple, but one long chain needs a full round for each node.

<!-- code: 2-python-version -->

**Time:** O(n × m log m). **Space:** O(n + m).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 762 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `n = 2, edges = [], requiredSignals = [1, 1]` | `[0, -1]` | No edges at all |
| `n = 3, edges = [[1, 2, 1], [2, 1, 1]], requiredSignals = [1, 1, 1]` | `[0, -1, -1]` | A circle that nobody starts |
| `n = 2, edges = [[0, 1, 5], [1, 0, 1]], requiredSignals = [1, 1]` | `[0, 5]` | A signal back to node 0 changes nothing |

## FAQs

<details>
<summary>Why is requiredSignals[0] ignored?</summary>

Node 0 is active from the beginning, so it never waits for anything.

</details>

<details>
<summary>Do I have to check that the neighbours are different?</summary>

No. There is at most one edge between two nodes in each direction, and every node sends only once. All arrivals at a node come from different neighbours.

</details>

<details>
<summary>What happens when two signals arrive at the same time?</summary>

Both are counted at that time. The order in which they leave the heap does not change any activation time.

</details>

## Related Problems

- [3970. Shortest Path With At Most K Consecutive Identical Characters](/Leetcode/3970-shortest-path-with-at-most-k-consecutive-identical-characters.html): a shortest path where each node needs extra information.
- [3965. Finish Time of Tasks I](/Leetcode/3965-finish-time-of-tasks-i.html): also works out when each task can finish.
- [4015. Weighted Sum of a Tree](/Leetcode/4015-weighted-sum-of-a-tree.html): walks through a tree level by level.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
