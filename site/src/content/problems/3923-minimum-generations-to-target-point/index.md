---
number: 3923
name: "Minimum Generations to Target Point"
title: "LeetCode 3923: Minimum Generations to Target Point Solution"
description: "LeetCode 3923: only 343 points exist, so build the generations one by one and stop when nothing is new. C++, Java and Python code explained."
level: "medium"
topics: ["Simulation", "Hashing"]
sourceTopics: ["Array", "Hash Table", "Simulation"]
contest: "Biweekly Contest 182, Question 3"
leetcode: "https://leetcode.com/problems/minimum-generations-to-target-point/"
published: "2027-01-01"
updated: "2027-01-01"
image: "/img/problems/3923.png"
quick: {"ask": "Every pair of different points creates its midpoint, rounded down, in the next generation. Return the first generation that contains `target`, 0 if it is there from the beginning, or -1.", "answer": "Simulate it. Keep the set of all known points, and combine the new points of the last round with all known ones. Stop when the target appears or when a round brings nothing new.", "insight": "The coordinates go from 0 to 6, so there are at most 7 × 7 × 7 points."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(C²)", "space": "O(C)"}, {"heading": "Alternative: Combine All Pairs Again", "name": "Combine All Pairs Again", "note": "Alternative", "time": "O(R · C²)", "space": "O(C)"}]
player: "table"
---

## The Problem in Brief

The given points in space are generation 0. For the next generation, take every pair of two different points that exist so far. Add their coordinates, divide by 2 and round down. All these new points appear at the same time and can be used from the next generation on.

Return the number of the first generation that contains the target. Return -1 if it never appears.

**Limits:** 1 ≤ number of points ≤ 20, all coordinates from 0 to 6, no point is given twice.

<div class="cards">

<div class="card">

### Example 1

**Input:** `points = [[2, 0, 0], [4, 0, 0]], target = [3, 0, 0]`

**Output:** `1`

The midpoint of the two points.

</div>

<div class="card">

### Example 2

**Input:** `points = [[0, 0, 0], [6, 0, 0]], target = [4, 0, 0]`

**Output:** `2`

First 3 appears, then (3 + 6) / 2 = 4.

</div>

<div class="card">

### Example 3

**Input:** `points = [[1, 1, 1], [2, 2, 2]], target = [0, 0, 0]`

**Output:** `-1`

A midpoint is never below both points.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimum-generations-to-target-point/)

</aside>

## Key Insight

At first this looks as if the number of points could explode. But a midpoint always lies between two existing points, so its coordinates stay between 0 and 6. There are only 343 different points in this range.

So the process has to come to an end soon. Every round either brings at least one new point or changes nothing any more. In the second case you can stop, because all later rounds would be the same.

<aside class="warning">

**Common mistake: using new points too early** All points of a generation appear at the same time. If you put a new point into the set at once and combine it in the same round, the target can seem to appear too early.

</aside>

## Solution

### Steps

1. Put all given points into the set `known` and into the list `fresh`.
2. If the target is known, return the number of the current round.
3. Combine every point in `fresh` with every known point. Collect the midpoints that are not known yet.
4. If there are none, return -1.
5. Add them to `known`, make them the new `fresh`, and go on with the next round.

### Code

<!-- code: 1-solution -->

### Why It Works

A pair of two old points was already combined in an earlier round, and its midpoint is known. So only pairs with at least one new point can bring something new. The rounds follow the statement exactly, so the first round that contains the target is the answer.

A point combined with itself gives the same point again. It is known, so this case does no harm.

### Complexity

| Time | Space |
| --- | --- |
| O(C²) | O(C) |

`C` is the number of possible points, 343. Each pair is combined at most twice, so there are fewer than 120,000 combinations in total.

## Step-by-Step Example

Take `points = [[0, 0, 0], [6, 2, 0]], target = [1, 0, 0]`.

| Generation | Pair | New point |
| --- | --- | --- |
| 1 | (0, 0, 0) and (6, 2, 0) | (3, 1, 0) |
| 2 | (0, 0, 0) and (3, 1, 0) | (1, 0, 0) |
| 2 | (6, 2, 0) and (3, 1, 0) | (4, 1, 0) |

In generation 2, 3 / 2 is rounded down to 1 and 1 / 2 to 0. This is the target.

## Alternative: Combine All Pairs Again

Do not remember which points are new. In every round, combine all pairs of known points. `R` is the number of rounds. This does some work again and again, but with 343 points it is still fast.

<!-- code: 2-python-version -->

**Time:** O(R · C²). **Space:** O(C).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 304 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `points = [[5, 5, 5]], target = [5, 5, 5]` | `0` | The target is given |
| `points = [[5, 5, 5]], target = [5, 5, 4]` | `-1` | One point alone creates nothing |
| `points = [[0, 0, 0], [1, 1, 1]], target = [1, 1, 0]` | `-1` | The midpoint is rounded down to an old point |

## FAQs

<details>
<summary>Do I have to round each coordinate separately?</summary>

Yes. Each coordinate is added, divided by 2 and rounded down on its own.

</details>

<details>
<summary>How can I store a point in a set?</summary>

Turn it into a single number, for example 49x + 7y + z. In Python a tuple works directly.

</details>

<details>
<summary>Is this a breadth-first search?</summary>

It is similar. Points are found round by round. But a new point needs two parents, so it is not a path in a normal graph.

</details>

## Related Problems

- [4122. Earliest Signal Activation Times](/Leetcode/4122-earliest-signal-activation-times.html): also computes when something happens for the first time.
- [4134. K-Step Array Simulation](/Leetcode/4134-k-step-array-simulation.html): also simulates rounds that happen all at once.
- [838. Push Dominoes](/Leetcode/838-push-dominoes.html): also simulates simultaneous changes.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
