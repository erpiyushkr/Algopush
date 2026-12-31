---
heading: "Gradient descent, learning rate and epochs"
title: "Gradient Descent and Epochs in Machine Learning | Algopush"
description: "Gradient descent explained with simple numbers: slope, learning rate, batch, iteration and epoch, and what goes wrong. With tested Python code."
group: "Machine learning"
keywords: ["gradient descent", "what is gradient descent in machine learning", "epoch in machine learning", "learning rate", "batch size", "stochastic gradient descent"]
about: "Gradient descent"
quick:
  what: "The way most models learn. It changes the numbers inside a model step by step, so that the error gets smaller."
  how: "Calculate the slope of the error at the current place. Move a small step in the opposite direction. Repeat. The size of the step is set by the learning rate."
  idea: "You do not see the valley, but you feel which way the ground falls."
facts: [["One epoch", "every example once"], ["One step", "O(batch × d)"]]
lesson: "Four steps down into the valley"
faq:
  - {q: "What is an epoch in machine learning?", a: "One epoch is one pass through all training examples. If the model sees every example 20 times, it was trained for 20 epochs."}
  - {q: "What is the difference between an epoch, a batch and an iteration?", a: "A batch is the group of examples used for one step. An iteration is one such step. An epoch is finished when all batches were used once."}
  - {q: "What happens if the learning rate is too large?", a: "The step jumps over the valley and may land even higher on the other side. The error then grows instead of falling."}
  - {q: "Does gradient descent always find the best solution?", a: "Only if the error has a single valley. Large neural networks have many valleys. In practice, many of them are good enough."}
related: ["logistic-regression", "overfitting-and-underfitting", "bagging-and-boosting"]
sources: [["scikit-learn user guide: Stochastic gradient descent", "https://scikit-learn.org/stable/modules/sgd.html"]]
published: "2026-12-31"
updated: "2026-12-31"
---

## Downhill in the fog

You stand on a hill in thick fog and want to reach the valley. You cannot see it, but you can feel with your feet where the ground falls. You take a step in that direction and feel again. This is gradient descent.

The place where you stand is the current set of weights. The height is the error of the model. The gradient is the slope under your feet.

## An example with one number

Take the error function `(x - 3)²`. The lowest point is at x = 3. The computer does not know this, but it can calculate the slope at every place: `2 × (x - 3)`.

The rule for each step is:

`new x = x - learning rate × slope`

We start at x = 0 with the learning rate 0.25. The slope there is -6. It is negative, so the ground falls to the right. The step is 0.25 × 6 = 1.5, and x moves to 1.5.

<!-- lesson -->

## Why the steps get shorter

The slope becomes flatter near the bottom. The learning rate stays the same, but the step is the product of both, so it shrinks by itself. In the example, the distance to 3 is halved every time.

## The learning rate decides

The same function, the same start, three different rates:

| Learning rate | x after 1 step | x after 2 steps | x after 3 steps | What happens |
| --- | --- | --- | --- | --- |
| 0.01 | 0.06 | 0.12 | 0.18 | Much too slow |
| 0.25 | 1.5 | 2.25 | 2.63 | Good |
| 1.1 | 6.6 | -1.32 | 8.18 | Moves away from 3 |

If the error of your model rises or becomes "nan", make the learning rate ten times smaller. This is the first thing to try.

## Epoch, batch and iteration

A real error is the average over many examples. Calculating the slope over all of them for a single step is slow. So the examples are divided into batches, and each batch gives one step.

Say you have 1,000 examples and a batch size of 100:

- One **iteration** uses 100 examples and makes one step.
- One **epoch** has 1,000 / 100 = 10 iterations.
- 20 epochs are 200 steps.

| Name | Examples per step | Character |
| --- | --- | --- |
| Batch gradient descent | All | Smooth path, slow steps |
| Mini-batch | Often 32 to 512 | The usual choice |
| Stochastic | 1 | Fast steps, zigzag path |

Shuffle the examples before each epoch. If all pictures of cats come first and all dogs afterwards, the model is pulled in one direction and then in the other.

## How many epochs?

Too few, and the model has not learned enough. Too many, and it begins to learn the training examples by heart. Watch the error on separate data and stop when it rises again. This is called early stopping. Why this happens is explained in [overfitting and underfitting](/Blog/overfitting-and-underfitting.html).

## Common mistakes

- **Inputs with very different ranges.** The valley becomes long and narrow, and the path jumps from side to side. Scale the inputs.
- **Updating the weights one after another.** Calculate all slopes first, then change all weights together.
- **Counting epochs and steps as the same thing.** With a smaller batch size, one epoch has more steps.
