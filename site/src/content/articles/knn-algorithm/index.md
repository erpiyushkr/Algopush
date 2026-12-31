---
heading: "KNN algorithm in machine learning"
title: "KNN Algorithm in Machine Learning: Example, Code | Algopush"
description: "The k-nearest neighbours algorithm explained with a small example: distances, voting, choosing k, scaling, and tested Python code."
group: "Machine learning"
keywords: ["knn algorithm", "knn algorithm in machine learning", "k nearest neighbours", "k nearest neighbors", "classification", "euclidean distance"]
about: "K-nearest neighbours algorithm"
quick:
  what: "KNN predicts the label of a new point by asking the k most similar known points."
  how: "Calculate the distance from the new point to every known point. Take the k smallest distances. The label that appears most often among them wins."
  idea: "Similar things are usually near each other. There is no training, only remembering."
facts: [["One prediction", "O(n × d)"], ["Memory", "all the data"]]
lesson: "Who are the three nearest neighbours?"
faq:
  - {q: "Why is KNN called a lazy algorithm?", a: "It does nothing with the data in advance. All the work happens when a prediction is needed. Other methods do the work once during training and then answer quickly."}
  - {q: "What is a good value for k?", a: "Try several odd numbers and compare them on data that was not used as neighbours. Small values react to single wrong points. Large values blur the border between the classes."}
  - {q: "Can KNN predict numbers as well?", a: "Yes. Take the average of the k nearest values instead of a vote. This is called KNN regression."}
  - {q: "Why is KNN bad with many columns?", a: "In many dimensions, nearly all points are about equally far away from each other. The nearest neighbour is then hardly more similar than any other point. This is known as the curse of dimensionality."}
related: ["k-means-clustering", "overfitting-and-underfitting", "naive-bayes-algorithm"]
practice: [4007, 4024]
sources: [["scikit-learn user guide: Nearest neighbors", "https://scikit-learn.org/stable/modules/neighbors.html"]]
published: "2026-12-31"
updated: "2026-12-31"
---

## Ask your neighbours

You want to know what a flat costs in a street you do not know. The simplest way is to look at the flats next door. KNN does exactly that with data.

## The example

A stall sorts fruit by two marks from 0 to 10: how sweet it is and how crunchy it is.

| Fruit | Sweet | Crunchy | Label |
| --- | --- | --- | --- |
| 1 | 7 | 8 | apple |
| 2 | 8 | 7 | apple |
| 3 | 6 | 9 | apple |
| 4 | 9 | 2 | banana |
| 5 | 8 | 1 | banana |
| 6 | 7 | 3 | banana |

A new fruit has the marks sweet 7 and crunchy 6. What is it?

The distance comes from the theorem of Pythagoras: square the difference in every column and add them up. The square root is not needed here, because it does not change the order.

For fruit 1 this gives (7 - 7)² + (8 - 6)² = 4. For fruit 6 it gives (7 - 7)² + (3 - 6)² = 9.

<!-- lesson -->

## Choosing k

- **k = 1** trusts a single neighbour. One wrong label in the data gives a wrong answer around it.
- **k = 3 or 5** lets a wrong point be outvoted.
- **k = all points** always answers with the most common label, whatever you ask.

With two classes, use an odd k, so that there is no draw. The article on [overfitting](/Blog/overfitting-and-underfitting.html) shows with numbers what happens when k is too small or too large.

## Scaling is not optional

Say you compare people by age and income. A difference of 20 years counts 400 after squaring. A difference of 1,000 rupees counts 1,000,000. The age has no influence any more.

Bring all columns to a similar range first. A common way is to subtract the average and divide by the standard deviation. Use the values from the known data for new points too.

## Speed

Every prediction looks at all known points. With a million points that is slow. There are two ways out:

- **Search trees** such as k-d trees skip whole areas that are too far away. They work well with few columns.
- **Approximate search** finds neighbours that are nearly the nearest, very fast. Search engines and [RAG systems](/Blog/rag-in-ai.html) use this for texts.

## Where KNN is a good choice

KNN is easy to explain: "It is an apple because these three apples are the most similar." It is a good first test for a new problem and often a surprisingly strong one. If a complicated model cannot beat it, the complicated model is not worth the trouble.

## Common mistakes

- **Forgetting to scale.** This is by far the most frequent one.
- **Testing on the same points.** With k = 1, every point is its own nearest neighbour, and the result looks perfect.
- **Unequal classes.** If 95 of 100 points are apples, a large k nearly always says apple. Use a small k, or weight the votes by distance.
