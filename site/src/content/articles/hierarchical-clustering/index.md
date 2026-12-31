---
heading: "Hierarchical clustering in machine learning"
title: "Hierarchical Clustering: Dendrogram and Code | Algopush"
description: "Hierarchical clustering explained with five numbers: single, complete and average linkage, how to read a dendrogram, and tested Python code."
group: "Machine learning"
keywords: ["hierarchical clustering", "hierarchical clustering in machine learning", "agglomerative clustering", "dendrogram", "single linkage", "complete linkage"]
about: "Hierarchical clustering"
quick:
  what: "A method that builds groups inside groups, like a family tree. You do not have to say in advance how many groups you want."
  how: "Start with every point as its own group. Join the two closest groups. Repeat until one group is left. The order of the joins forms a tree."
  idea: "Build the whole tree once, then cut it at the height that suits you."
facts: [["Simple version, time", "O(n³)"], ["Distances in memory", "O(n²)"]]
lesson: "Five numbers join step by step"
faq:
  - {q: "What is a dendrogram?", a: "A drawing of the tree. The points stand at the bottom. Every join is a horizontal line, and its height shows the distance between the two groups that were joined."}
  - {q: "Which linkage should I use?", a: "Average linkage or Ward's method are good first choices. Single linkage finds long, thin groups but may connect everything through a chain of points. Complete linkage prefers compact groups."}
  - {q: "What is the difference between agglomerative and divisive?", a: "Agglomerative clustering starts with single points and joins them. Divisive clustering starts with one big group and splits it. The first kind is far more common."}
  - {q: "Can a wrong join be corrected later?", a: "No. Once two groups are joined, they stay together. This is the main weakness of the method."}
related: ["k-means-clustering", "dbscan-algorithm", "kruskal-algorithm"]
practice: [4108]
sources: [["scikit-learn user guide: Hierarchical clustering", "https://scikit-learn.org/stable/modules/clustering.html#hierarchical-clustering"]]
published: "2026-12-31"
updated: "2026-12-31"
---

## Groups inside groups

Animals are sorted into species, species into families, families into orders. Each level is correct, and which one you need depends on the question. Hierarchical clustering gives you all levels at once.

## An example

The five numbers are 1, 2, 6, 9 and 20. The distance between two groups is the smallest distance between any of their members. This rule is called single linkage.

1. The closest pair is 1 and 2, with distance 1. They become a group.
2. Next are 6 and 9, with distance 3.
3. The groups {1, 2} and {6, 9} are 4 apart, from 2 to 6. They join.
4. The 20 is left. Its nearest member is 9, so it joins at distance 11.

<!-- lesson -->

## Reading the tree

```
height 11   +-----------------+
height  4   +---------+       |
height  3   |      +--+--+    |
height  1   +--+   |     |    |
            1  2   6     9    20
```

To get groups, cut the tree with a horizontal line. A cut at height 5 crosses two branches: {1, 2, 6, 9} and {20}. A cut at height 2 gives four groups: {1, 2}, {6}, {9} and {20}.

Look for a long stretch without joins. Here nothing happens between 4 and 11. That is a hint that 20 really is different from the rest.

## Three ways to measure the distance between groups

| Linkage | Distance between two groups | Tends to find |
| --- | --- | --- |
| Single | The closest pair | Long chains |
| Complete | The most distant pair | Compact groups |
| Average | The average over all pairs | Something in between |

The choice changes the heights. With complete linkage, {1, 2} and {6, 9} join at height 8, because 1 and 9 are the most distant pair. The last join happens at 19.

A fourth way, Ward's method, joins the two groups whose union increases the spread the least. It uses the same measure as [k-means](/Blog/k-means-clustering.html).

## A surprising connection

Single linkage does the same work as Kruskal's algorithm for a minimum spanning tree. Both take the shortest connection between two separate groups and join them. If you know [Kruskal's algorithm](/Blog/kruskal-algorithm.html), you already know a fast way to calculate single linkage.

## Hierarchical clustering or k-means?

| | Hierarchical | K-means |
| --- | --- | --- |
| Number of groups | Chosen afterwards | Chosen before |
| Result | Always the same | Depends on the start |
| Large data | Too slow and too much memory | Works well |

For 100,000 points there are about five billion pairs of distances. So for large data, first reduce the points, or choose another method.

## Common mistakes

- **Using columns with different units.** Scale them first, as with every method that uses distances.
- **Reading the order of the leaves.** Two branches of a dendrogram can be swapped without changing the meaning. Only the height of the join counts.
- **Trusting single linkage with noisy data.** A few points in between are enough to connect two real groups.
