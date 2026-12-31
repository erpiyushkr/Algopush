---
heading: "Bagging and boosting in machine learning"
title: "Bagging and Boosting: Random Forest, AdaBoost | Algopush"
description: "Bagging and boosting combine many weak models into a strong one. See the difference, how a random forest votes, and tested AdaBoost code."
group: "Machine learning"
keywords: ["bagging and boosting in machine learning", "what is random forest in machine learning", "ensemble learning", "adaboost", "gradient boosting", "decision tree"]
about: "Ensemble learning"
quick:
  what: "Two ways to combine many simple models into one good model. Random forest uses bagging. AdaBoost, gradient boosting and XGBoost use boosting."
  how: "Bagging trains the models side by side on different random samples and lets them vote. Boosting trains them one after another, and each new model works on the mistakes of the earlier ones."
  idea: "Different mistakes cancel each other out. Bagging hopes for them, boosting goes after them."
facts: [["Bagging", "in parallel"], ["Boosting", "one by one"]]
lesson: "Three weak models, one good vote"
faq:
  - {q: "What is a random forest in machine learning?", a: "Many decision trees that vote. Each tree gets its own random sample of the rows, and at each split it may only choose from a random part of the columns. This makes the trees different from each other."}
  - {q: "Which one is better, bagging or boosting?", a: "Boosting often reaches a lower error on tables of data, but it needs more care with its settings. A random forest works well with almost no tuning and is a safe start."}
  - {q: "Can boosting overfit?", a: "Yes. It keeps working on the hardest examples, and wrong labels belong to them. Watch the error on separate data and stop when it no longer falls."}
  - {q: "What does bagging stand for?", a: "Bootstrap aggregating. A bootstrap sample is drawn with replacement, so some rows appear several times and others not at all. Aggregating means combining the answers."}
related: ["overfitting-and-underfitting", "gradient-descent", "precision-and-recall"]
sources: [["scikit-learn user guide: Ensembles", "https://scikit-learn.org/stable/modules/ensemble.html"]]
published: "2026-12-31"
updated: "2026-12-31"
---

## Ask several people

One friend guesses the weight of a cake and is off by a lot. The average guess of fifty people is usually close. This works only under one condition: they must not all make the same mistake. If everybody copies the first guess, fifty people are no better than one.

This is the whole art of combining models: they have to be different.

## Bagging

1. Draw a random sample of the rows, with replacement. It has the same size as the original data.
2. Train a model on it, usually a deep decision tree.
3. Repeat this many times. The models do not know each other, so they can be trained at the same time.
4. For a new case, all models vote. For numbers, take the average.

A single deep tree reacts strongly to small changes in the data. This is called high variance. Voting removes most of it.

The animation shows three models and six cases. Each model makes two mistakes, so each is right in only four of six cases.

<!-- lesson -->

## Why the vote is right

Every case is answered wrongly by exactly one model. The other two outvote it. So three models with 67% each give a result of 100%. This is the ideal case, because no two models are wrong in the same place.

If all three were wrong in the same two cases, the vote would not help at all. That is the reason for the second trick of the **random forest**: at each split a tree may only look at a random part of the columns. Otherwise all trees would start with the same strong column and look alike.

## Boosting

Boosting works in rounds. The code on this page is AdaBoost, the classic version:

1. All examples start with the same weight.
2. Train a very simple model, for example a tree with a single question.
3. Raise the weight of the examples it got wrong.
4. Train the next model. It now cares more about these examples.
5. At the end all models vote, and better models have more votes.

Take the numbers 0 to 9. The numbers 0, 1, 2, 6, 7 and 8 belong to class +1, and the others to class -1. One single question such as "is x below 2.5?" gets at least three of them wrong. After three rounds the combined vote gets all ten right.

**Gradient boosting** goes a step further. Each new tree predicts what is still missing between the current result and the truth. XGBoost, LightGBM and CatBoost are fast versions of it.

## The difference at a glance

| | Bagging | Boosting |
| --- | --- | --- |
| Training | Side by side | One after another |
| Single model | Strong, but unstable | Weak and simple |
| Mainly lowers | Variance | Bias |
| Votes | Equal | Better models count more |
| Wrong labels in the data | Little harm | Can do real harm |
| Example | Random forest | AdaBoost, XGBoost |

The words bias and variance are explained in [overfitting and underfitting](/Blog/overfitting-and-underfitting.html).

## Common mistakes

- **Using more trees to fix a random forest that overfits.** More trees make the vote more stable, but they do not make the single trees simpler. Limit the depth instead.
- **Too many rounds of boosting.** Here more rounds do increase the risk of overfitting.
- **Combining copies.** Training the same model three times on the same data gives three equal answers.
