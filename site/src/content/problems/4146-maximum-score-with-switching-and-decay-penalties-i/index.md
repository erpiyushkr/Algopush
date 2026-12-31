---
number: 4146
name: "Maximum Score With Switching and Decay Penalties I"
title: "LeetCode 4146: Maximum Score With Switching and Decay Penalties I"
description: "LeetCode 4146: keep the best score for each state and each run length. An O(n²) DP with 3 states, explained step by step with C++, Java and Python code."
level: "medium"
topics: ["Arrays", "Dynamic Programming"]
sourceTopics: ["Array", "Dynamic Programming"]
contest: "Biweekly Contest 198, Question 3"
leetcode: "https://leetcode.com/problems/maximum-score-with-switching-and-decay-penalties-i/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4146.png"
quick: {"ask": "At each of `n` steps you are in one of 3 states and earn its points. Switching costs a fixed price, and staying costs more the longer you have stayed. Return the best total score.", "answer": "The next penalty depends on two facts: the current state and how long you have been in it. Store the best score for each such pair. Staying makes the run one longer, and switching starts a new run of length 1.", "insight": "State plus run length is all the past you need."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n²)", "space": "O(n)"}, {"heading": "Brute Force: Try All State Sequences", "name": "Try All State Sequences", "note": "Brute force", "time": "O(3<sup>n</sup>)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

There are `n` steps and three states: 0, 1 and 2. Being in state `s` at step `i` earns `events[i][s]` points. The first state is free to choose. After that, every step has one penalty:

- If you change from state `p` to state `s`, you pay `transitionCost[p][s]`.
- If you stay in state `s`, you pay `decay[s]` times the number of steps you have already spent there without a break.

Return the highest possible score. It can be negative.

**Limits:** 1 ≤ n ≤ 1000, −10<sup>5</sup> ≤ points ≤ 10<sup>5</sup>, 0 ≤ transition cost ≤ 10<sup>9</sup>, 0 ≤ decay ≤ 10<sup>5</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `events = [[3, 1, 2]], transitionCost = [[0, 1, 1], [1, 0, 1], [1, 1, 0]], decay = [1, 1, 1]`

**Output:** `3`

One step has no penalty. Take the best points.

</div>

<div class="card">

### Example 2

**Input:** `events = [[4, 0, 0], [4, 3, 0]], transitionCost = [[0, 2, 2], [2, 0, 2], [2, 2, 0]], decay = [5, 1, 1]`

**Output:** `5`

Staying gives 4 − 5 = −1 more. Switching to state 1 gives 3 − 2 = 1 more.

</div>

<div class="card">

### Example 3

**Input:** `events = [[-2, -7, -7], [-2, -7, -7]], transitionCost = [[0, 9, 9], [9, 0, 9], [9, 9, 0]], decay = [0, 0, 0]`

**Output:** `-4`

Every choice loses points. Staying in state 0 loses the least.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/maximum-score-with-switching-and-decay-penalties-i/)

</aside>

## Key Insight

A table with only the current state is too small. Two ways can arrive in state 0 with the same score, but one has been there for one step and the other for ten. Their next penalties differ.

So add the length of the current run. For 1000 steps and 3 states that is at most 3000 entries, and each of them is updated in constant time.

<aside class="warning">

**Common mistake: keeping only the best score per state** The best score can belong to a long run that is expensive to continue. A slightly lower score with a fresh run may win later. Both must stay in the table.

</aside>

## Solution

### Steps

1. At step 0, every state has a run of length 1 and earns its points.
2. For each next step, first find the best way to enter each state from the other two.
3. For staying, move every run of length `r` to `r + 1`. Subtract `decay[s] × r` and add the points.
4. Put the result of entering at run length 1.
5. Remember the best score of each state for the next step, and return the best one at the end.

### Code

<!-- code: 1-solution -->

### Why It Works

Two histories with the same state and the same run length have the same future, whatever happened before. Only the better one can be part of a best answer, so it is safe to forget the other. The table covers every state and every possible run length, so no history is missed.

### Complexity

| Time | Space |
| --- | --- |
| O(n²) | O(n) |

Step `i` updates `3 × i` entries. For 1000 steps that is about 1.5 million updates.

## Step-by-Step Example

Take `events = [[6, 1, 1], [6, 1, 1], [6, 5, 1]], transitionCost = [[0, 1, 9], [1, 0, 9], [9, 9, 0]], decay = [3, 1, 1]`.

State 2 is never useful here, so the table shows only the states 0 and 1.

| Step | State 0, score by run length | State 1, score by run length |
| --- | --- | --- |
| 0 | length 1: 6 | length 1: 1 |
| 1 | length 1: 6, length 2: 9 | length 1: 6, length 2: 1 |
| 2 | length 1: 11, length 2: 9, length 3: 9 | length 1: 13, length 2: 10, length 3: 4 |

The best score is 13, with the states 0, 0, 1.

## Brute Force: Try All State Sequences

Follow all three choices at every step. It is a direct copy of the rules and good for testing, but it is hopeless beyond about 15 steps.

<!-- code: 2-python-version -->

**Time:** O(3<sup>n</sup>). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 906 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `events = [[-1, -1, -1]], transitionCost = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], decay = [0, 0, 0]` | `-1` | A state must be chosen even if it loses points |
| `events = [[1, 5, 1], [1, 5, 1]], transitionCost = [[0, 9, 9], [9, 0, 9], [9, 9, 0]], decay = [9, 0, 9]` | `10` | No decay in state 1, so staying is free |

## FAQs

<details>
<summary>Is k the length of the run before this step?</summary>

Yes. After two steps in state 0, a third one costs decay × 2, and a fourth one costs decay × 3.

</details>

<details>
<summary>Why can the inner loop run backwards?</summary>

The new value for length r + 1 needs the old value for length r. Going from long to short means that the old value has not been overwritten yet.

</details>

<details>
<summary>Is there a faster way?</summary>

Yes, for example with a line container for each state, because each run is a quadratic function of its length. For n up to 1000 the simple table is enough.

</details>

## Related Problems

- [3840. House Robber V](/Leetcode/3840-house-robber-v.html): chooses under a rule about neighbours.
- [3970. Shortest Path With At Most K Consecutive Identical Characters](/Leetcode/3970-shortest-path-with-at-most-k-consecutive-identical-characters.html): also needs the length of a run in its state.
- [3882. Minimum XOR Path in a Grid](/Leetcode/3882-minimum-xor-path-in-a-grid.html): a DP with an extra piece of information in each cell.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
