---
heading: "K-means clustering in machine learning"
title: "K-Means Clustering: Simple Example and Code | Algopush"
description: "K-means clustering explained with six numbers you can follow by hand: assign, move, repeat. Includes choosing k and tested Python code."
group: "Machine learning"
keywords: ["k means clustering", "k means clustering in machine learning", "clustering in machine learning", "unsupervised learning", "elbow method", "centroid"]
about: "K-means clustering"
quick:
  what: "A method that sorts data points into k groups without knowing any correct answers. Points in one group should lie close together."
  how: "Choose k start centres. Give every point to its nearest centre. Move each centre to the average of its points. Repeat until nothing changes."
  idea: "Two simple steps take turns, and each of them can only make the groups tighter."
facts: [["One round", "O(n × k × d)"], ["Space", "O(n + k)"]]
lesson: "Six numbers, two groups, step by step"
faq:
  - {q: "How do I choose k?", a: "Run k-means for several values of k and draw the remaining spread. Look for the point where more groups stop helping much. This is the elbow method. Often the task itself gives the number, for example three shirt sizes."}
  - {q: "Why do I get different results each time?", a: "The start centres are chosen at random. A bad start can lead to a poor result. Run it several times and keep the result with the smallest spread."}
  - {q: "Do I have to scale the data?", a: "Yes, if the columns have different units. Otherwise a salary in rupees counts far more than an age in years, because its numbers are larger."}
  - {q: "Is k-means the same as KNN?", a: "No. K-means finds groups in data without labels, and k is the number of groups. KNN predicts a label from known examples, and k is the number of neighbours it asks."}
related: ["hierarchical-clustering", "dbscan-algorithm", "knn-algorithm"]
practice: [3942]
sources: [["scikit-learn user guide: Clustering", "https://scikit-learn.org/stable/modules/clustering.html"]]
published: "2026-12-31"
updated: "2026-12-31"
---

## What clustering means

A shop has the shopping data of its customers but no categories. Are there groups with similar habits? Nobody can tell the program the right answer, because nobody knows it. Finding groups in such data is called clustering, and it is a kind of unsupervised learning.

K-means is the best known method. You say how many groups you want. That number is k.

## An example you can do by hand

Here are the ages of six visitors: 2, 4, 5, 10, 12 and 15. We want two groups. As start centres we take the first two values, 2 and 4. This is a poor start, and it is interesting to see how the method recovers.

**Round 1.** Only the 2 is nearest to centre 2. All others are nearer to 4. The averages are 2 and (4 + 5 + 10 + 12 + 15) / 5 = 9.2. These are the new centres.

**Round 2.** Now 4 and 5 are nearer to 2 than to 9.2. They change the group. The new averages are 3.67 and 12.33.

**Round 3.** No point changes its group. The method stops.

<!-- lesson -->

## What the algorithm tries to minimise

For each point, take the distance to its centre and square it. The sum of all these squares is called the inertia, or the spread within the groups. In the example it is 17.3 at the end.

- Giving a point to a nearer centre makes its square smaller.
- The average is the place with the smallest sum of squares for its group.

So neither step can ever make the sum larger. There is only a limited number of ways to divide the points, so the method must stop at some time.

It does not promise the best result. It stops at a place where neither step helps, and from another start it might find a better one.

## Choosing k

With more groups the spread always falls. With one group per point it is zero, and that is useless. For the six ages, the smallest possible spread is:

| k | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| Spread | 130 | 17.3 | 6.67 | 2.5 |

The big drop is from 1 to 2. After that the gain is small. If you draw this as a line, it bends at 2 like an arm at the elbow.

## When k-means is the wrong tool

- **The groups are not round.** Two rings, one inside the other, cannot be separated by the nearest centre. Look at [DBSCAN](/Blog/dbscan-algorithm.html).
- **There are extreme values.** One visitor with an age of 100 pulls a centre far away.
- **The groups have very different sizes.** A large group is often split, because that lowers the spread.
- **The data are categories.** There is no average of "red" and "blue".

## Common mistakes

- **Forgetting to scale the columns.** The column with the largest numbers then decides everything.
- **Running it only once.** Use several random starts.
- **Reading a meaning into the group numbers.** Group 0 and group 1 can swap their names in the next run.
