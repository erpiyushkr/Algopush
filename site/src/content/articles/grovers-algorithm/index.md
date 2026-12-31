---
heading: "Grover's algorithm: quantum search explained"
title: "Grover's Algorithm Explained With a Simulation | Algopush"
description: "Grover's algorithm finds a marked item with about the square root of N steps. See the amplitudes change and run a tested simulation in Python."
group: "Security"
keywords: ["grover's algorithm", "quantum search", "quantum computing algorithms", "amplitude amplification", "quantum computer", "oracle"]
about: "Grover's algorithm"
quick:
  what: "A search method for quantum computers. It finds one marked item among N items in about √N steps. A normal computer needs N / 2 steps on average."
  how: "Give all items the same amplitude. In each round, turn the sign of the marked one and then mirror all amplitudes at their average. The marked one grows, the others shrink."
  idea: "The wrong answers are made to cancel out, so that the right one is measured with a high chance."
facts: [["Steps", "about 0.79 × √N"], ["Quantum bits", "log₂ N"]]
lesson: "One round finds one of four"
faq:
  - {q: "What is an amplitude?", a: "A number that belongs to each possible result. The square of the amplitude is the chance of measuring this result. Unlike a chance, an amplitude can be negative."}
  - {q: "Does a quantum computer try all answers at the same time?", a: "That picture is misleading. It holds amplitudes for all answers, but a measurement gives only one of them. The algorithm must first make the right one large."}
  - {q: "Is encryption broken by Grover's algorithm?", a: "It weakens it. A search through all 128-bit keys would need about 2⁶⁴ steps instead of 2¹²⁸. Using 256-bit keys restores the distance."}
  - {q: "Why does it stop working after too many rounds?", a: "The amplitudes keep turning. After the best number of rounds, the marked one becomes smaller again. You have to stop at the right moment."}
related: ["shors-algorithm", "diffie-hellman-key-exchange", "gradient-descent"]
sources: [["Lov K. Grover: A fast quantum mechanical algorithm for database search (1996)", "https://arxiv.org/abs/quant-ph/9605043"]]
published: "2026-12-31"
updated: "2026-12-31"
---

## A search without any order

You have N closed boxes, and exactly one contains a key. The boxes are not sorted. A normal computer can only open one after the other. On average it finds the key after half of the boxes.

Lov Grover showed in 1996 that a quantum computer needs only about √N steps. For a million boxes that is about 800 instead of 500,000.

## The one thing you need to know about quantum states

A quantum computer with two quantum bits has four possible results: 00, 01, 10 and 11. Each has an **amplitude**. If you measure, you get one result. The chance is the square of its amplitude.

At the start all four amplitudes are 0.5. The square is 0.25, so each result has a chance of 25%. That is just guessing.

## One round has two parts

1. **Mark.** A test function, called the oracle, turns the sign of the right answer. 0.5 becomes -0.5. The square is still 0.25, so a measurement would not notice anything yet.
2. **Mirror.** Calculate the average of all amplitudes. Every amplitude moves to the other side of this average: new = 2 × average - old.

<!-- lesson -->

## What happened

After marking, the average is (0.5 + 0.5 - 0.5 + 0.5) / 4 = 0.25. The three normal ones become 2 × 0.25 - 0.5 = 0. The marked one becomes 2 × 0.25 + 0.5 = 1. Its chance is now 100%.

With four items a single round is perfect. This is a special case.

## Eight items

With eight items every amplitude starts at 0.354. One round is no longer enough:

| Rounds | Amplitude of the marked item | Chance |
| --- | --- | --- |
| 0 | 0.354 | 12.5% |
| 1 | 0.884 | 78.1% |
| 2 | 0.972 | 94.5% |
| 3 | 0.575 | 33.0% |

After two rounds you should measure. A third round makes it worse. The best number of rounds is near π / 4 × √N, which is 2.2 for eight items.

## What it cannot do

- **It does not read a normal database.** The data would first have to be loaded into the quantum computer, and that alone takes N steps. Grover is useful if the test can be calculated, for example "does this key open the message?"
- **The gain is a square root.** That is a lot, but far less than with [Shor's algorithm](/Blog/shors-algorithm.html), which changes the kind of growth.
- **It needs quantum computers with few errors.** For large searches, the machines of today are not good enough.

It is also proven that no quantum method can search an unsorted list with fewer steps, apart from a constant factor.

## About the code

The simulation below stores all N amplitudes in a normal list. This is fine for learning, but it needs N numbers for each step, so nothing is gained. A real quantum computer holds the same information in only log₂ N quantum bits.

## Common mistakes

- **Mixing up amplitude and chance.** The amplitude 0.884 means 78%, not 88%.
- **Thinking that marking already helps.** Only the mirror step turns the sign into a larger chance.
- **Running more rounds to be safe.** More is not better here.
