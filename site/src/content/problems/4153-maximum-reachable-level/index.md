---
number: 4153
name: "Maximum Reachable Level"
title: "LeetCode 4153: Maximum Reachable Level Solution"
description: "LeetCode 4153: buy the cheap levels below 70 first, then the slow ones up to 100. Two divisions give the answer in O(1), with C++, Java and Python code."
level: "easy"
topics: ["Mathematics", "Greedy"]
sourceTopics: ["Math", "Simulation"]
contest: "Weekly Contest 534, Question 1"
leetcode: "https://leetcode.com/problems/maximum-reachable-level/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4153.png"
quick: {"ask": "You start at level `x` with `t` minutes. A level costs `fastRate` minutes below 70 and `slowRate` minutes from 70 on. Return the highest level you can reach, at most 100.", "answer": "There are only two prices. Divide the time by `fastRate` to see how many levels up to 70 you can pay for. If you arrive at 70, divide what is left by `slowRate` and stop at 100.", "insight": "The price changes only once, so two divisions replace the whole climb."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(1)", "space": "O(1)"}, {"heading": "Alternative: Climb One Level at a Time", "name": "Climb One Level at a Time", "note": "Alternative", "time": "O(100 - x)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

You are at level `x` and have `t` minutes. Going one level up takes `fastRate` minutes while the level is below 70, and `slowRate` minutes once it is 70 or more. A level that is only partly paid does not count, and level 100 is the end.

Return the highest level you can reach.

**Limits:** 1 ≤ x ≤ 100, 1 ≤ fastRate ≤ slowRate ≤ 100, 1 ≤ t ≤ 1000.

<div class="cards">

<div class="card">

### Example 1

**Input:** `x = 65, fastRate = 3, slowRate = 10, t = 11`

**Output:** `68`

Three fast levels cost 9 minutes. The last 2 minutes are not enough for a fourth.

</div>

<div class="card">

### Example 2

**Input:** `x = 99, fastRate = 1, slowRate = 4, t = 50`

**Output:** `100`

One slow level is enough. After level 100 nothing more can be gained.

</div>

<div class="card">

### Example 3

**Input:** `x = 69, fastRate = 5, slowRate = 8, t = 21`

**Output:** `72`

One fast level for 5 minutes, then two slow ones for 16.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/maximum-reachable-level/)

</aside>

## Key Insight

Levels must be taken in order, so there is no choice to make. What looks like a simulation is really a bill with two prices.

At most `70 - x` levels are sold at the fast price. Everything after that is sold at the slow price, and at most 30 of those exist.

<aside class="warning">

**Common mistake: using the leftover minutes at the wrong price** If the climb stops at level 68 with a few minutes left, those minutes are lost. Only divide by `slowRate` when level 70 has really been reached.

</aside>

## Solution

### Steps

1. Work out how many fast levels exist: `70 - x`, or 0 if `x` is already 70 or more.
2. Buy as many of them as the time allows, `t / fastRate` at most.
3. Take their cost away from `t`.
4. If the level is now at least 70, add `t / slowRate`.
5. Never return more than 100.

### Code

<!-- code: 1-solution -->

### Why It Works

Every reachable level needs all levels before it. The fast levels come first, and we buy the largest number the time can pay for. The slow part starts only if all fast levels are done, and the same argument holds there.

### Complexity

| Time | Space |
| --- | --- |
| O(1) | O(1) |

The number of steps does not depend on `x` or `t`.

## Step-by-Step Example

Take `x = 66, fastRate = 2, slowRate = 6, t = 22`.

| Part | Levels sold | Can pay for | Bought | Minutes left |
| --- | --- | --- | --- | --- |
| Fast, 2 minutes | 4 | 11 | 4 | 14 |
| Slow, 6 minutes | 30 | 2 | 2 | 2 |

The climb ends at level 66 + 4 + 2 = 72. The last 2 minutes stay unused.

## Alternative: Climb One Level at a Time

At most 99 levels can be gained, so a plain loop is also fast enough here. It follows the statement word by word, which makes it a good way to check the formula.

<!-- code: 2-python-version -->

**Time:** O(100 - x). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 907 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `x = 100, fastRate = 1, slowRate = 1, t = 1000` | `100` | The climb is over before it starts |
| `x = 70, fastRate = 1, slowRate = 9, t = 8` | `70` | Level 70 already costs the slow price |
| `x = 1, fastRate = 1, slowRate = 1, t = 1000` | `100` | More time than levels |

## FAQs

<details>
<summary>Does going from 69 to 70 cost the fast price?</summary>

Yes. The price depends on the level you leave, and 69 is below 70.

</details>

<details>
<summary>Can a higher level ever be reached by waiting?</summary>

No. There is nothing to wait for, because both prices stay the same all the time.

</details>

<details>
<summary>Would the formula work with three prices?</summary>

Yes, with one more block of the same shape. For many prices, a loop over the price list is easier to read.

</details>

## Related Problems

- [4130. Time Needed to Receive Candy](/Leetcode/4130-time-needed-to-receive-candy.html): another small time calculation.
- [4008. Minimum Initial Strength to Defeat All Monsters](/Leetcode/4008-minimum-initial-strength-to-defeat-all-monsters.html): asks how strong you must be at the start.
- [3965. Finish Time of Tasks I](/Leetcode/3965-finish-time-of-tasks-i.html): adds up working times in a tree of tasks.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
