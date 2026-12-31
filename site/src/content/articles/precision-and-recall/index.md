---
heading: "Precision and recall in machine learning"
title: "Precision and Recall, Accuracy and F1 Explained | Algopush"
description: "Precision, recall, accuracy and F1 score with one small spam example: formulas, confusion matrix, which one to use, and Python code."
group: "Machine learning"
keywords: ["precision and recall in machine learning", "what is precision and recall", "accuracy formula in machine learning", "f1 score", "confusion matrix", "false positive"]
about: "Precision and recall"
quick:
  what: "Two numbers that say how good a yes-or-no model is. Precision: how many of its alarms are right? Recall: how many of the real cases did it find?"
  how: "Count four cases: right alarms (TP), false alarms (FP), missed cases (FN) and correct silence (TN). Precision is TP / (TP + FP). Recall is TP / (TP + FN)."
  idea: "Accuracy hides which kind of mistake a model makes. Precision and recall show it."
facts: [["Accuracy", "(TP + TN) / all"], ["F1", "2PR / (P + R)"]]
lesson: "Eight emails, one spam filter"
faq:
  - {q: "What is the accuracy formula in machine learning?", a: "Accuracy is the number of correct answers divided by the number of all answers: (TP + TN) / (TP + TN + FP + FN)."}
  - {q: "Can precision and recall both be 100%?", a: "Yes, if the model makes no mistake at all. In practice, a higher limit raises precision and lowers recall, and the other way round."}
  - {q: "When is recall more important?", a: "When a missed case is dangerous or expensive, for example in a first medical test. A false alarm only leads to a second test."}
  - {q: "When is precision more important?", a: "When a false alarm is expensive. A spam filter that hides an important email does more harm than one that lets some spam through."}
related: ["logistic-regression", "naive-bayes-algorithm", "overfitting-and-underfitting"]
sources: [["scikit-learn user guide: Metrics and scoring", "https://scikit-learn.org/stable/modules/model_evaluation.html"]]
published: "2026-12-31"
updated: "2026-12-31"
---

## Why accuracy is not enough

Of 1,000 emails, 10 are spam. A lazy filter never raises an alarm. It is right in 990 cases, so its accuracy is 99%. It is also completely useless, because it does not find a single spam email.

The accuracy is not wrong. It answers the wrong question.

## Four possible results

| | Model says spam | Model says normal |
| --- | --- | --- |
| Really spam | True positive (TP) | False negative (FN) |
| Really normal | False positive (FP) | True negative (TN) |

This table is the confusion matrix. The second word is what the model said. The first word says whether that was right.

## The example

There are eight emails. The first four are spam. The filter marks numbers 1, 2 and 5.

<!-- lesson -->

## Calculating all four values

The counts are TP = 2, FN = 2, FP = 1 and TN = 3.

| Value | Formula | Result |
| --- | --- | --- |
| Accuracy | (TP + TN) / all | 5 / 8 = 62.5% |
| Precision | TP / (TP + FP) | 2 / 3 = 66.7% |
| Recall | TP / (TP + FN) | 2 / 4 = 50% |
| F1 | 2 × P × R / (P + R) | 57.1% |

In words: two out of three alarms were right, but half of the spam got through.

A way to remember it: precision looks only at the alarms. Recall looks only at the real cases.

## One moves up, the other moves down

Most models give a probability, and you choose the limit.

- With a **low limit**, the model raises many alarms. It misses little, so recall is high. There are more false alarms, so precision falls.
- With a **high limit**, it raises an alarm only when it is very sure. Precision rises, and recall falls.

So first decide which mistake is worse in your task, then choose the limit.

| Task | Worse mistake | Watch |
| --- | --- | --- |
| First test for an illness | Missing a sick person | Recall |
| Spam filter | Hiding a real email | Precision |
| Search results on page one | Showing useless pages | Precision |
| Finding fraud for a manual check | Missing fraud | Recall |

## What F1 is for

F1 puts both into one number. It is the harmonic mean, which stays close to the smaller value. A model with a precision of 100% and a recall of 1% has a normal average of 50.5%, but an F1 of about 2%. You cannot hide a very bad value behind a very good one.

F1 treats both as equally important. If that is not true for your task, look at the two numbers separately.

## Common mistakes

- **Dividing by zero.** If the model never raises an alarm, precision is not defined. The code returns 0 in this case.
- **Swapping the classes.** Decide first which class is "positive". It is normally the rare one that you want to find.
- **Measuring on the training data.** All these numbers mean something only on data the model has not seen. See [overfitting and underfitting](/Blog/overfitting-and-underfitting.html).
