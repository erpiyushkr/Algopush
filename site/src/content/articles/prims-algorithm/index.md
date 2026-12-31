---
heading: "Prim's algorithm for a minimum spanning tree"
title: "Prim's Algorithm: Step-by-Step Example and Code | Algopush"
description: "Prim's algorithm grows a minimum spanning tree from one point. Follow a full example, see why it works, and copy tested code."
group: "Graphs and networks"
keywords: ["prims algorithm", "prim's algorithm", "minimum spanning tree", "prims and kruskal algorithm", "priority queue", "greedy algorithm"]
about: "Prim's algorithm"
quick:
  what: "It connects all points of a graph with the lowest total cost, like Kruskal's algorithm, but it grows one single tree."
  how: "Start at any point. Look at all edges that lead from the tree to a new point, and take the cheapest one. Repeat until every point is in the tree."
  idea: "The cheapest edge that leaves the tree always belongs to a best solution."
facts: [["Time with a heap", "O(E log E)"], ["Space", "O(V + E)"]]
lesson: "The tree grows from A, step by step"
faq:
  - {q: "Does the start point change the result?", a: "The total weight is always the same. The order of the edges changes. With equal weights, the tree itself can differ as well."}
  - {q: "What is the difference between Prim and Dijkstra?", a: "The code looks almost the same. Prim compares the weight of one edge. Dijkstra compares the whole distance from the start. That is why the two trees are usually different."}
  - {q: "When is Prim better than Kruskal?", a: "When the graph has many edges. With a simple array instead of a heap, Prim needs O(V²) time, which is good if nearly every pair of points is connected."}
  - {q: "Can Prim handle directed graphs?", a: "No. A minimum spanning tree is defined for undirected graphs. The directed version is a different problem and needs another algorithm."}
related: ["kruskal-algorithm", "link-state-routing-algorithm", "ford-fulkerson-algorithm"]
practice: [4122, 4108]
sources: [["Sedgewick and Wayne, Algorithms, 4th edition: Minimum spanning trees", "https://algs4.cs.princeton.edu/43mst/"]]
published: "2026-12-31"
updated: "2026-12-31"
---

## The picture to keep in mind

Think of a drop of water that spreads. At every moment there is one connected area, the tree. Around it is a border of edges that lead outside. The algorithm always crosses the border at the cheapest place.

## The example

These are the possible connections between six points. It is the same graph as in the article on [Kruskal's algorithm](/Blog/kruskal-algorithm.html), so you can compare the two.

| Edge | A-B | A-C | B-C | B-D | C-D | D-E | E-F |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Weight | 4 | 2 | 1 | 5 | 8 | 2 | 3 |

The start is A. Two edges leave it: A-B with weight 4 and A-C with weight 2.

<!-- lesson -->

## What happens to B

In the first step B could be reached for 4. After C joins the tree, B can be reached for 1. The price of B fell, because the tree now has a new border.

This is the heart of Prim's algorithm. For every point outside, only the cheapest edge to the tree matters. When a new point joins, its neighbours may become cheaper.

The code does not search for old entries in the heap. It simply adds the new, cheaper one. When the old one comes out later, its point is already in the tree, and it is skipped.

## Why the greedy choice is right

At any moment, the points are split into two sets: inside and outside. A connected network needs at least one edge between them. Let e be the cheapest one. If a best network did not use e, adding it would create a circle. That circle crosses the border at a second place, through an edge that is not cheaper. Remove that edge, and the network is still connected and not more expensive. So taking e is never a mistake.

## Which version to use

| Version | Time | Use it when |
| --- | --- | --- |
| Heap | O(E log E) | The graph has few edges per point |
| Array | O(V²) | Nearly all points are connected with each other |

In a complete graph with 1,000 points there are 499,500 edges. The array version makes about one million simple steps and needs no heap at all.

## Common mistakes

- **Adding up distances from the start.** That is Dijkstra. Prim uses only the weight of the single edge.
- **Marking a point when it enters the heap.** Mark it when it comes out. Otherwise a cheaper edge that appears later is ignored.
- **Forgetting the second direction.** In an undirected graph each edge belongs to the lists of both points.
