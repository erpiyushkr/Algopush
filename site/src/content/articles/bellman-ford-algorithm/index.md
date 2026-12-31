---
heading: "Bellman-Ford algorithm"
title: "Bellman-Ford Algorithm: Example and Code | Algopush"
description: "The Bellman-Ford algorithm finds shortest paths even with negative weights. See every round in an example and learn to find negative cycles."
group: "Graphs and networks"
keywords: ["bellman ford algorithm", "shortest path", "negative weights", "negative cycle", "single source shortest path", "relaxation"]
about: "Bellman-Ford algorithm"
quick:
  what: "It finds the shortest path from one start to all other points. Unlike Dijkstra's algorithm, it also works when some edges have a negative weight."
  how: "Go through all edges and ask for each one: is it cheaper to reach the end through this edge? Do this V - 1 times. If one more round still improves something, there is a negative cycle."
  idea: "After round k, every shortest path with at most k edges is found."
facts: [["Time", "O(V × E)"], ["Space", "O(V)"]]
lesson: "Four rounds, step by step"
faq:
  - {q: "Why exactly V - 1 rounds?", a: "A shortest path never visits a point twice, so it has at most V - 1 edges. Every round makes at least one more edge of each shortest path correct."}
  - {q: "What is a negative cycle?", a: "A circle whose weights add up to less than zero. You could walk around it forever and get cheaper each time, so no shortest path exists for the points behind it."}
  - {q: "When should I use Dijkstra instead?", a: "Whenever no weight is negative. Dijkstra is much faster on large graphs."}
  - {q: "Can I stop early?", a: "Yes. If a round changes nothing, no later round will change anything. The code on this page does this."}
related: ["distance-vector-routing-algorithm", "link-state-routing-algorithm", "ford-fulkerson-algorithm"]
practice: [3970, 4122, 4046]
sources: [["Sedgewick and Wayne, Algorithms, 4th edition: Shortest paths", "https://algs4.cs.princeton.edu/44sp/"]]
published: "2026-12-31"
updated: "2026-12-31"
---

## Where negative weights come from

A weight does not have to be a distance. It can be money. Driving a taxi through a street costs fuel, but a passenger on the way brings income. Then the cost of that street is negative. Exchange rates between currencies lead to negative weights too.

Dijkstra's algorithm fails here. It decides that a point is finished as soon as it is the closest one. A negative edge that appears later could still make it cheaper.

## One simple step

The whole algorithm repeats one step, called **relaxing** an edge. Take an edge from a to b with the weight w. If `dist[a] + w` is smaller than `dist[b]`, write the smaller value into `dist[b]`.

## The example

There are five points and six directed edges. The start is S. The edges are checked in this order in every round:

| Edge | C→D | A→C | B→A | S→A | S→B | B→D |
| --- | --- | --- | --- | --- | --- | --- |
| Weight | 3 | 2 | -3 | 4 | 5 | 8 |

This order is bad on purpose. The edges close to the start come late, so good news travels slowly. It shows why several rounds are needed.

<!-- lesson -->

## What the rounds show

The direct way to A costs 4. The way through B costs 5 - 3 = 2. This is found in round 2, because B gets its value only at the end of round 1. From A the better value moves on to C in round 3 and to D in round 4.

The final distances are A = 2, B = 5, C = 4 and D = 7. The shortest way to D is S, B, A, C, D. It has four edges, and there are five points. So all V - 1 = 4 rounds were really needed.

With a lucky order, for example S→B, B→A, A→C, C→D first, one round would have been enough. The result is the same for every order. Only the number of rounds changes.

## Finding a negative cycle

After V - 1 rounds all shortest paths are finished. So a fifth round in the example must not change anything. If it does, some path gets cheaper with more and more edges, and that is only possible with a negative cycle.

```py
edges = [("S", "A", 1), ("A", "B", -2), ("B", "A", 1)]
```

The circle from A to B and back costs -1. The function on this page returns `None` for this graph.

Note that it only finds cycles that can be reached from the start. A negative cycle in another part of the graph does not disturb the distances.

## Bellman-Ford or Dijkstra?

| | Bellman-Ford | Dijkstra with a heap |
| --- | --- | --- |
| Negative weights | Yes | No |
| Finds negative cycles | Yes | No |
| Time | O(V × E) | O((V + E) log V) |
| Needs the whole graph in one place | No | Yes |

The last line is the reason why routers can use this idea. Each router only talks to its neighbours. Read more in [distance vector routing](/Blog/distance-vector-routing-algorithm.html).

## Common mistakes

- **Calculating with infinity as a normal number.** In C++ and Java, a large integer plus a weight can overflow. Check first whether the start of the edge was reached.
- **Undirected edges with a negative weight.** Walking there and back is already a negative cycle.
- **Stopping after V - 1 rounds without the last check.** Then you return wrong distances when there is a negative cycle.
