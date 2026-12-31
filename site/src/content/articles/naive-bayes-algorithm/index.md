---
heading: "Naive Bayes algorithm in machine learning"
title: "Naive Bayes Algorithm: Spam Filter Example | Algopush"
description: "The Naive Bayes algorithm explained with a tiny spam filter you can calculate by hand, including Laplace smoothing and tested Python code."
group: "Machine learning"
keywords: ["naive bayes algorithm", "naive bayes algorithm in machine learning", "bayes theorem", "laplace smoothing", "spam filter", "text classification"]
about: "Naive Bayes classifier"
quick:
  what: "A fast method that sorts things into classes with the help of probabilities. It is a classic for spam filters and other text tasks."
  how: "Count how often each word appears in every class. For a new text, multiply the probabilities of its words with the probability of the class. The largest product wins."
  idea: "It pretends that words do not influence each other. That is wrong, but the winner is often right anyway."
facts: [["Training", "O(all words)"], ["Prediction", "O(words × classes)"]]
lesson: "Is “win now” spam?"
faq:
  - {q: "Why is it called naive?", a: "It assumes that all features are independent of each other within a class. In real texts, words such as \"New\" and \"Delhi\" appear together, so the assumption is naive."}
  - {q: "What is Laplace smoothing?", a: "You add 1 to every word count. Without it, a word that never appeared in a class would have the probability 0, and the whole product would become 0."}
  - {q: "Why do programs add logarithms instead of multiplying?", a: "A long text means hundreds of small numbers. Their product becomes so small that the computer rounds it to 0. The sum of the logarithms has the same winner and no such problem."}
  - {q: "Are the probabilities reliable?", a: "The order of the classes is often right, but the values are usually too extreme, close to 0 or 1. Do not read them as exact chances."}
related: ["logistic-regression", "precision-and-recall", "viterbi-algorithm"]
practice: [4131]
sources: [["scikit-learn user guide: Naive Bayes", "https://scikit-learn.org/stable/modules/naive_bayes.html"]]
published: "2026-12-31"
updated: "2026-12-31"
---

## The question behind it

We have the word and want to know the class: how likely is spam if the text contains "win"? Counting gives us the opposite: how often does "win" appear in spam? Bayes' theorem turns one into the other:

`P(class | words) is proportional to P(class) × P(words | class)`

"Proportional" means that you can compare the results of the classes directly. To get real probabilities, divide each by the sum of all.

## A tiny training set

| Text | Class |
| --- | --- |
| win money now | spam |
| win prize | spam |
| meeting now | normal |
| lunch tomorrow | normal |

Spam has 5 words in total, normal has 4. There are 7 different words: win, money, now, prize, meeting, lunch and tomorrow.

## The formula for one word

`P(word | class) = (count in the class + 1) / (words in the class + number of different words)`

For "win" in spam this is (2 + 1) / (5 + 7) = 0.25. For "win" in normal it is (0 + 1) / (4 + 7) = 0.091. The added 1 keeps an unknown word from destroying the whole product.

<!-- lesson -->

## The decision

The product for spam is 0.0208, and for normal it is 0.0083. Spam wins. As a probability this is 0.0208 / (0.0208 + 0.0083), which is about 72%.

"now" appeared once in each class, so it hardly helps. The word "win" made the decision.

## Why it works although it is naive

The assumption is that words do not depend on each other. In reality they do. But to choose a class, the products do not have to be correct. Only their order must be. If "win" and "prize" are counted as two independent hints, spam looks even more certain than it is. The winner is still spam.

## Three kinds of Naive Bayes

| Kind | For | Example |
| --- | --- | --- |
| Multinomial | Counts | Words in a text |
| Bernoulli | Yes or no | Does the word appear? |
| Gaussian | Measured numbers | Height, temperature |

This page uses the multinomial kind.

## Strengths and weak points

It learns by counting, in a single pass. It needs little data and can be updated at any time: just add the new counts. For a first version of a text filter it is hard to beat.

It cannot understand combinations. "not good" is for it the word "not" and the word "good". If the connection between inputs matters, [logistic regression](/Blog/logistic-regression.html) or a tree model is usually better.

## Common mistakes

- **Leaving out the class probability.** If 90% of all mail is normal, the filter must know it.
- **Multiplying many small numbers.** Use logarithms, as the code does.
- **Building the word list from test data.** The words must come from the training data only. A new word that is not in the list is skipped.
