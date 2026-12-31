---
heading: "Logistic regression in machine learning"
title: "Logistic Regression in Machine Learning, Explained | Algopush"
description: "What logistic regression is and how it turns a score into a probability: sigmoid, decision border, log loss, and training code in Python."
group: "Machine learning"
keywords: ["logistic regression", "what is logistic regression in machine learning", "sigmoid function", "log loss", "binary classification", "odds"]
about: "Logistic regression"
quick:
  what: "A method for yes-or-no questions. It answers with a probability between 0 and 1, for example the chance that a student passes."
  how: "Multiply each input by a weight, add everything up and send the sum through the sigmoid function. If the result is at least 0.5, the answer is yes."
  idea: "It is a straight line that is bent into an S, so that the result can be read as a probability."
facts: [["One prediction", "O(d)"], ["Training round", "O(n × d)"]]
lesson: "From hours of study to a probability"
faq:
  - {q: "Why is it called regression if it is used for classification?", a: "It really predicts a number, the probability. Only the last step, comparing it with a limit such as 0.5, turns the number into a class."}
  - {q: "Why not use linear regression?", a: "A straight line gives values below 0 and above 1, which are not probabilities. A single extreme point can also tilt the line and move the border."}
  - {q: "Does the limit have to be 0.5?", a: "No. If a missed case is worse than a false alarm, choose a lower limit. The article on precision and recall explains the trade."}
  - {q: "Can it handle more than two classes?", a: "Yes. Either train one model per class, or use the softmax function, which gives a probability for every class so that they add up to 1."}
related: ["gradient-descent", "precision-and-recall", "naive-bayes-algorithm"]
sources: [["scikit-learn user guide: Logistic regression", "https://scikit-learn.org/stable/modules/linear_model.html#logistic-regression"]]
published: "2026-12-31"
updated: "2026-12-31"
---

## A question with two answers

Will the student pass? Is this email spam? Will the customer come back? There are only two answers, but a plain yes or no hides a lot. A chance of 51% and a chance of 99% are both "yes". Logistic regression gives the chance itself.

## Step 1: a score

The model has one weight for every input and one extra number, the bias. For a student who studies `h` hours, take this model:

`score = 1.5 × h - 6`

The score can be any number. A high score speaks for yes, a low one for no.

## Step 2: the sigmoid

The sigmoid function presses every number into the range from 0 to 1:

`sigmoid(z) = 1 / (1 + e^(-z))`

- A score of 0 becomes exactly 0.5.
- Large positive scores come close to 1.
- Large negative scores come close to 0.

<!-- lesson -->

## The border

The answer changes where the score is 0. Here this is 1.5 × h = 6, so h = 4 hours. With two inputs the border is a straight line, and with more inputs it is a plane. This is why logistic regression is called a linear model, although its curve is bent.

## What a weight means

One more hour adds 1.5 to the score. That multiplies the odds by e^1.5, which is about 4.5. Odds are the chance of yes divided by the chance of no.

At 4 hours the odds are 1 to 1. At 5 hours they are about 4.5 to 1, which is a probability of 0.82. This is a big advantage of the method: you can say what each input does. Banks and hospitals often need exactly that.

## How the weights are found

The training starts with zeros. For every example, the model compares its probability with the truth. The measure is the **log loss**:

- If the truth is yes, the loss is `-log(p)`.
- If the truth is no, the loss is `-log(1 - p)`.

A wrong answer with high confidence is punished hard. With p = 0.01 for a case that is yes, the loss is 4.6. With p = 0.4 it is only 0.92.

The weights then move a little in the direction that lowers the loss. This is [gradient descent](/Blog/gradient-descent.html). The code below needs only one line for the direction: the error `p - y` times the input. The log loss has only one valley, so the training cannot get stuck in a wrong one.

## Good to know

- **Scale the inputs.** The training is faster and more stable.
- **Use regularization.** If the two classes can be separated perfectly, the weights would grow without end. A small penalty for large weights stops this. Libraries such as scikit-learn do this by default.
- **Curved borders** are possible if you add inputs yourself, for example h².

## Common mistakes

- **Calling the score a probability.** Only the value after the sigmoid is one.
- **Looking only at accuracy.** If 99 of 100 cases are no, a model that always says no is 99% correct. Look at [precision and recall](/Blog/precision-and-recall.html).
- **Comparing weights of inputs that were not scaled.** A weight per rupee and a weight per year cannot be compared.
