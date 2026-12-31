---
heading: "Kruskal's algorithm for a minimum spanning tree"
title: "Kruskal's Algorithm: Example, Animation and Code | Algopush"
description: "Kruskal's algorithm explained with one graph from start to finish: sorted edges, union-find, why it works, and tested code in three languages."
group: "Graphs and networks"
keywords: ["kruskal algorithm", "kruskal's algorithm", "minimum spanning tree", "union find", "prims and kruskal algorithm", "disjoint set"]
about: "Kruskal's algorithm"
quick:
  what: "It connects all points of a graph with the smallest possible total cost. The result is called a minimum spanning tree."
  how: "Sort all edges by weight. Take them one by one. Keep an edge if it joins two separate groups, and skip it if it would close a circle."
  idea: "The cheapest edge between two separate groups is always safe to take."
facts: [["Time", "O(E log E)"], ["Space", "O(V + E)"]]
lesson: "Six edges in sorted order, step by step"
faq:
  - {q: "What is the difference between Kruskal and Prim?", a: "Kruskal looks at the whole list of edges and may build several separate parts that join later. Prim grows one single tree from a start point. Both find a tree with the same total weight."}
  - {q: "Is the minimum spanning tree unique?", a: "Yes, if all weights are different. With equal weights there may be several trees, but they all have the same total."}
  - {q: "Does it work with negative weights?", a: "Yes. Only the order of the weights matters, not their sign."}
  - {q: "What happens if the graph is not connected?", a: "You get a minimum spanning forest: one tree for every connected part. You notice it because fewer than V - 1 edges were taken."}
related: ["prims-algorithm", "bellman-ford-algorithm", "hierarchical-clustering"]
practice: [4108, 4085]
sources: [["Sedgewick and Wayne, Algorithms, 4th edition: Minimum spanning trees", "https://algs4.cs.princeton.edu/43mst/"]]
published: "2026-12-31"
updated: "2026-12-31"
---

## What it solves

Six villages need a network of cables. You know what each possible cable would cost. Every village must be reachable from every other one, and the total should be as low as possible.

The answer never contains a circle. If it did, you could remove one cable of the circle, and all villages would still be connected. A connected network without circles is a tree. With V points it has exactly V - 1 edges.

## The example

| Edge | B-C | A-C | D-E | E-F | A-B | B-D | C-D |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Weight | 1 | 2 | 2 | 3 | 4 | 5 | 8 |

There are six points, so the tree needs five edges. The table is already sorted. That is the first and most expensive step of the algorithm.

## How to notice a circle

An edge closes a circle exactly when both ends are already connected. So for every edge there is one question: are these two points in the same group?

The structure for this question is called **union-find** or disjoint set. Every group has one leader. Two points are in the same group if they have the same leader. To join two groups, make one leader point to the other. With the small trick of shortening paths while you search, both actions take almost constant time.

<!-- lesson -->

## Reading the result

The tree uses B-C, A-C, D-E, E-F and B-D. The total is 1 + 2 + 2 + 3 + 5 = 13. The edge A-B was cheaper than B-D, but A and B were already connected through C. The edge C-D was never looked at, because five edges are enough.

Notice the moment after four steps. There are two separate parts, A-B-C and D-E-F. This is normal for Kruskal. The parts join later.

## Why the greedy choice is right

Look at the moment when an edge joins two groups. Every connected network must have some edge that leaves the first group. All cheaper edges were looked at before, and none of them leaves this group, because then it would have been taken. So the current edge is the cheapest way out. If a finished network used a different way out, you could swap it for this one, and the total would not grow.

## Kruskal or Prim?

| | Kruskal | Prim |
| --- | --- | --- |
| Works on | A list of edges | The neighbours of a tree |
| Needs | Sorting and union-find | A heap |
| Good for | Sparse graphs, or edges that are already sorted | Dense graphs |

You can follow the same graph with the other method in [Prim's algorithm](/Blog/prims-algorithm.html).

## Common mistakes

- **Checking for circles with a "visited" list.** Two visited points can still lie in different parts. In the example, B and D are both visited before B-D is taken.
- **Joining the points instead of the leaders.** Always join `find(a)` and `find(b)`.
- **Ignoring graphs that are not connected.** Compare the number of taken edges with V - 1.
