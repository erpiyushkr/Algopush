---
heading: "Viterbi algorithm"
title: "Viterbi Algorithm: Hidden Markov Model Example | Algopush"
description: "The Viterbi algorithm finds the most likely hidden path behind what you can see. Full weather and umbrella example with tested Python code."
group: "AI and language"
keywords: ["viterbi algorithm", "hidden markov model", "viterbi algorithm example", "part of speech tagging", "dynamic programming", "most likely path"]
about: "Viterbi algorithm"
quick:
  what: "It finds the most likely chain of hidden states behind a list of observations, for example the weather behind the umbrellas you see."
  how: "For each step and each state, keep only the best way to get there. Multiply by the chance of the change and the chance of the observation. At the end, follow the best path back."
  idea: "The best path to a state must contain the best path to the state before it."
facts: [["Time", "O(n × s²)"], ["Space", "O(n × s)"]]
lesson: "Four days of umbrellas"
faq:
  - {q: "What is a hidden Markov model?", a: "A model with states you cannot see and signals you can see. The next state depends only on the current one, and each signal depends only on the state at that moment."}
  - {q: "What is the difference between the Viterbi and the forward algorithm?", a: "Viterbi keeps the largest value and finds the single best path. The forward algorithm adds all values and gives the total probability of the observations."}
  - {q: "Why do programs use logarithms?", a: "The product of many probabilities quickly becomes too small for the computer. The sum of their logarithms has the same winner."}
  - {q: "Where is it used?", a: "It was published in 1967 for decoding messages sent over noisy channels. It is also used in speech recognition, for word classes in texts and for genes in DNA."}
related: ["cyk-algorithm", "naive-bayes-algorithm", "bellman-ford-algorithm"]
practice: [3840, 3882]
sources: [["Jurafsky and Martin, Speech and Language Processing: appendix on hidden Markov models", "https://web.stanford.edu/~jurafsky/slp3/A.pdf"]]
published: "2026-12-31"
updated: "2026-12-31"
---

## Seeing the weather through umbrellas

You sit in a room without windows. Every day a colleague comes in, with or without an umbrella. From this you want to guess the weather of the last days.

The weather is the hidden state. The umbrella is the observation. One umbrella proves little, because some people carry one on sunny days. But the days are connected: after rain there is often more rain. The Viterbi algorithm uses both hints.

## The numbers of the model

| | Sun tomorrow | Rain tomorrow | Umbrella today |
| --- | --- | --- | --- |
| Sun today | 0.7 | 0.3 | 0.1 |
| Rain today | 0.4 | 0.6 | 0.8 |

On the first day, the chance of sun is 0.6 and the chance of rain is 0.4. We see: no umbrella, umbrella, umbrella, no umbrella.

## One step in detail

Day 1, no umbrella:

- Sun: 0.6 × 0.9 = 0.54
- Rain: 0.4 × 0.2 = 0.08

Day 2, umbrella. To be in "rain" today, yesterday was either sun or rain:

- from sun: 0.54 × 0.3 = 0.162
- from rain: 0.08 × 0.6 = 0.048

The way from sun is better. Multiply by the chance of an umbrella in the rain: 0.162 × 0.8 = 0.1296. Also write down that this value came from sun.

<!-- lesson -->

## Following the path back

On the last day, sun has the higher value: 0.0224 against 0.0075. So the path ends with sun. Now use the notes:

- Sun on day 4 came from rain on day 3.
- Rain on day 3 came from rain on day 2.
- Rain on day 2 came from sun on day 1.

The most likely weather is sun, rain, rain, sun.

Note that you cannot choose the best state of each day separately. The best path is a chain, and the notes make sure that its parts fit together.

## Why it is so much faster

With 2 states and 4 days there are 2⁴ = 16 paths. You could check them all. With 40 word classes and a sentence of 20 words there are 40²⁰ paths, a number with 33 digits.

Viterbi needs only 20 × 40 × 40 = 32,000 small steps for the same sentence. The reason is simple. If two paths reach the same state on the same day, their future is the same. Only the better one can be part of the best path. The other one can be forgotten. This is dynamic programming.

## The same idea in other places

If you take the logarithm of all probabilities, multiplying becomes adding. The task is then a search for the longest path through a grid. Many grid problems on this site use the same pattern.

## Common mistakes

- **Forgetting the notes.** The highest value at the end tells you the last state only. You need to store where each value came from.
- **Adding instead of choosing.** Adding the values of all previous states is the forward algorithm.
- **Leaving out the start probabilities.** Without them, the first day is wrong, and the mistake moves on.
