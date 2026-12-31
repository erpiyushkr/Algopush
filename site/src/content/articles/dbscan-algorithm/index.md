---
heading: "DBSCAN algorithm"
title: "DBSCAN Algorithm: Core Points, Noise and Code | Algopush"
description: "DBSCAN finds groups of any shape and marks outliers as noise. Core points, border points, eps and min_samples explained with one example."
group: "Machine learning"
keywords: ["dbscan algorithm", "dbscan clustering", "density based clustering", "core point", "border point", "clustering in machine learning"]
about: "DBSCAN"
quick:
  what: "A clustering method that looks for crowded areas. It finds groups of any shape, decides how many there are, and marks lonely points as noise."
  how: "Count the neighbours of each point within a distance called eps. A point with enough neighbours is a core point. Core points that lie close to each other form a group, together with their neighbours."
  idea: "A group is a place where you can walk from one crowded point to the next."
facts: [["Time, simple version", "O(n²)"], ["Space", "O(n)"]]
lesson: "Eight points on a line"
faq:
  - {q: "What does DBSCAN stand for?", a: "Density-Based Spatial Clustering of Applications with Noise. It was published in 1996."}
  - {q: "How do I choose eps?", a: "Calculate for every point the distance to its k-th nearest neighbour, sort these distances and draw them. A good eps is near the place where the curve starts to rise steeply."}
  - {q: "What is a border point?", a: "A point with too few neighbours of its own that lies close to a core point. It belongs to the group, but the group does not grow through it."}
  - {q: "When does DBSCAN fail?", a: "When the groups have very different densities. One value of eps cannot fit both. With many columns, distances also become less meaningful."}
related: ["k-means-clustering", "hierarchical-clustering", "knn-algorithm"]
practice: [3975, 3964]
sources: [["Ester, Kriegel, Sander and Xu: A Density-Based Algorithm for Discovering Clusters (1996)", "https://cdn.aaai.org/KDD/1996/KDD96-037.pdf"], ["scikit-learn user guide: DBSCAN", "https://scikit-learn.org/stable/modules/clustering.html#dbscan"]]
published: "2026-12-31"
updated: "2026-12-31"
---

## Think of a map at night

From a plane at night you see bright areas and single lights between them. Nobody has to tell you how many cities there are. You see where the lights are dense. A lonely farm belongs to no city. DBSCAN works in the same way.

## Two settings

- **eps**: how far a point can see.
- **min_samples**: how many points must be in sight, including the point itself, to call the place crowded.

## Three kinds of points

| Kind | Meaning |
| --- | --- |
| Core point | At least min_samples points within eps |
| Border point | Not crowded itself, but within eps of a core point |
| Noise | Neither of the two |

## An example

The points are 1, 2, 3, 9, 14, 15, 16 and 17. We take eps = 1 and min_samples = 3.

The point 2 sees 1, 2 and 3. That makes three, so it is a core point. The point 1 sees only 1 and 2. It is no core point, but it lies next to one, so it is a border point. The 9 sees only itself.

<!-- lesson -->

## How a group grows

The code visits the points one by one. When it finds a new core point, it starts a group and puts all its neighbours on a list. Then it works through the list. If a neighbour is a core point too, its neighbours are added as well. If it is only a border point, it joins, but nothing is added.

This is the same idea as breadth-first search in a graph. The core points are the nodes through which the search goes on.

A point may be marked as noise first and join a group later, when a core point near it is found. In the code this is the case where the label changes from -1 to a group number.

## DBSCAN or k-means?

| | DBSCAN | K-means |
| --- | --- | --- |
| Number of groups | Found by the method | You must choose it |
| Shape | Any | Round areas |
| Outliers | Marked as noise | Pull the centres away |
| Different densities | Difficult | Less difficult |

A classic example is two half moons that reach into each other. [K-means](/Blog/k-means-clustering.html) cuts through both. DBSCAN follows the shape.

## What the settings do

- **eps too small:** most points become noise.
- **eps too large:** everything becomes one group. In the example, eps = 6 connects all eight points.
- **min_samples larger:** the method becomes stricter and finds fewer, denser groups.

## Common mistakes

- **Not scaling the columns.** One eps is used for all of them, so they need comparable units.
- **Counting the neighbours differently.** Some descriptions do not count the point itself. Then min_samples is lower by one.
- **Treating noise as a group.** The label -1 means "no group". Remove these points before you calculate averages per group.
