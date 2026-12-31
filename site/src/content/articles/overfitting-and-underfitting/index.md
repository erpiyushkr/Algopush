---
heading: "Overfitting and underfitting, bias and variance"
title: "Overfitting and Underfitting: Bias and Variance | Algopush"
description: "Overfitting, underfitting, bias, variance and regularization explained with one small data set and real error numbers, plus Python code."
group: "Machine learning"
keywords: ["overfitting and underfitting in machine learning", "what is bias and variance in machine learning", "regularization in machine learning", "bias variance tradeoff", "validation error", "early stopping"]
about: "Overfitting"
quick:
  what: "An overfitted model has learned its examples by heart and fails on new ones. An underfitted model is too simple and is bad at both."
  how: "Compare the error on the training data with the error on data the model has not seen. A small and a large error together mean overfitting. Two large errors mean underfitting."
  idea: "The only error that counts is the one on new data."
facts: [["Overfitting", "high variance"], ["Underfitting", "high bias"]]
lesson: "From too flexible to too simple"
faq:
  - {q: "What is bias and variance in machine learning?", a: "Bias is the error of a model that is too simple to follow the pattern. Variance is how much the model changes when it gets other training data. A simple model has high bias, a very flexible one has high variance."}
  - {q: "What is regularization in machine learning?", a: "A penalty for complicated models. The training then has to lower the error and keep the weights small at the same time. L1 can set weights to exactly zero, L2 makes them all smaller."}
  - {q: "How do I stop overfitting?", a: "Collect more data, choose a simpler model, add regularization, or stop the training earlier. Check the effect on separate data."}
  - {q: "What is data leakage?", a: "Information from the test data gets into the training, for example by scaling with the average of all data. The test then looks too good, and the model disappoints in real use."}
related: ["bagging-and-boosting", "knn-algorithm", "gradient-descent"]
sources: [["scikit-learn user guide: Validation curves", "https://scikit-learn.org/stable/modules/learning_curve.html"]]
published: "2026-12-31"
updated: "2026-12-31"
---

## Two students

One student learns the answers to last year's questions by heart. In the exam the questions are new, and he fails. Another one read only the title of each chapter. She fails too, on old and new questions alike.

The first one is overfitted. The second one is underfitted. A good student has understood the pattern.

## An experiment with real numbers

There are twelve measurements. The true pattern is a simple tent: it rises up to the middle and falls again. Each measurement is a bit wrong, by at most 1.

The model is the [k-nearest neighbours](/Blog/knn-algorithm.html) method for numbers. To predict a value, it takes the average of the k nearest measurements. With k = 1 it is very flexible. With k = 12 it always answers with the same average.

For every k we calculate two errors: one on the twelve measurements, and one on eleven new points in between.

<!-- lesson -->

## Reading the table

- **k = 1: overfitting.** The training error is 0, because each point is its own neighbour. The error on new points is 0.61. The model repeats the measuring mistakes.
- **k = 3: a good fit.** The training error is higher, at 0.64. But the error on new points is the lowest of all, 0.25. The average of three has removed a part of the noise.
- **k = 12: underfitting.** Both errors are large. The model sees no tent, only a flat line.

If you looked only at the training error, you would choose k = 1. This is the mistake that the whole topic is about.

## Bias and variance

Imagine that you repeat the measurements many times and train a new model each time.

- **Bias** is how far the average of all these models is from the truth. The flat line always misses the tip of the tent, however often you measure. High bias means underfitting.
- **Variance** is how much the models differ from each other. With k = 1 each one follows its own noise. High variance means overfitting.

A more flexible model usually has less bias and more variance. The best place lies between the two. This is the bias-variance trade-off.

## How to notice it

| Training error | Error on new data | Diagnosis |
| --- | --- | --- |
| Small | Small | Good |
| Small | Large | Overfitting |
| Large | Large | Underfitting |
| Large | Small | Check the data, something is odd |

## What to do

**Against overfitting:**

- More training data. This is the best cure if you can get it.
- A simpler model: fewer columns, less depth, a larger k.
- Regularization: a penalty for large weights.
- Early stopping: end the training when the error on separate data rises.
- Combine several models, as in [bagging](/Blog/bagging-and-boosting.html).

**Against underfitting:**

- A more flexible model.
- Better inputs, for example the square of a column.
- Less regularization or longer training.

## Three parts of the data

Use one part for the training, one for choosing settings such as k, and one for the final test. Look at the last one only once. If you use it to choose between models, it becomes part of the training, and its error is no longer honest.

## Common mistakes

- **Choosing the model by its training error.** The most flexible one always wins there.
- **Preparing the data before splitting it.** Averages for scaling must come from the training part only. Otherwise information leaks into the test.
- **Collecting more data for an underfitted model.** The flat line stays flat with a million points.
