---
number: 3964
name: "Minimum Lights to Illuminate a Road"
title: "LeetCode 3964: Minimum Lights to Illuminate a Road Solution"
description: "LeetCode 3964: mark lit positions with a difference array, then place a bulb for every three dark positions. C++, Java and Python code."
level: "medium"
topics: ["Arrays", "Greedy", "Prefix Sum"]
sourceTopics: ["Array", "Greedy", "Prefix Sum"]
contest: "Biweekly Contest 185, Question 2"
leetcode: "https://leetcode.com/problems/minimum-lights-to-illuminate-a-road/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/3964.png"
quick: {"ask": "A bulb with the value `v > 0` lights all positions up to `v` steps away on both sides. Return the smallest number of new bulbs needed to light the whole road.", "answer": "Mark the ranges of all working bulbs with a difference array. Then scan from the left. At the first dark position `i`, place a bulb at `i + 1`, which lights `i` to `i + 2`, and continue at `i + 3`.", "insight": "First find out which positions are dark."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(n)"}, {"heading": "Brute Force: Try Every Placement", "name": "Brute Force: Try Every Placement", "time": "O(2ⁿ × n)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

A bulb with the value `v > 0` lights all positions up to `v` steps away on both sides. A value of 0 means there is no working bulb.

A new bulb lights its own position and both neighbours. Return the smallest number of new bulbs needed to light the whole road.

**Limits:** 1 ≤ n ≤ 10<sup>5</sup>, 0 ≤ lights\[i\] ≤ n.

<div class="cards">

<div class="card">

### Example 1

**Input:** `lights = [0, 1, 0, 0, 0]`

**Output:** `1`

Positions 0 to 2 are lit. One bulb covers 3 and 4.

</div>

<div class="card">

### Example 2

**Input:** `lights = [3]`

**Output:** `0`

The only position is lit.

</div>

<div class="card">

### Example 3

**Input:** `lights = [0]`

**Output:** `1`

One dark position needs one bulb.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimum-lights-to-illuminate-a-road/)

</aside>

## Key Insight

First find out which positions are dark. A bulb can cover a long range, so marking each position one by one is too slow. A difference array handles each bulb with two updates.

Then cover the dark positions from left to right. The leftmost dark position must be lit by some new bulb. The best one reaches as far to the right as possible.

<aside class="warning">

**Common mistake: dividing the number of dark positions by 3** Dark positions can be split into several groups. Two single dark positions far apart need two bulbs, although `2 / 3` rounds up to 1.

</aside>

## Solution

### Steps

1. For every `lights[i] = v > 0`, add 1 at `max(0, i - v)` and subtract 1 after `min(n - 1, i + v)`.
2. Take prefix sums. A position with the sum 0 is dark.
3. Scan from `i = 0`. If position `i` is lit, go to `i + 1`.
4. If it is dark, count a new bulb and go to `i + 3`.
5. Return the count.

### Code

<!-- code: 1-solution -->

### Why It Works

The leftmost dark position `i` can only be lit from `i - 1`, `i` or `i + 1`. A bulb at `i + 1` covers everything the other two cover to the right of `i`, and more. So this choice is never worse, and the same argument applies to the rest. At the right end, a bulb at `n - 1` does the same job.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(n) |

Two passes over the array are enough.

## Step-by-Step Example

Take `lights = [0,0,0,0,0,1,0]`. The bulb at 5 lights the positions 4 to 6.

| Position | Lit? | Action |
| --- | --- | --- |
| 0 | No | New bulb at 1 lights 0, 1, 2. Go to 3 |
| 3 | No | New bulb at 4 lights 3, 4, 5. Go to 6 |
| 6 | Yes | Go on |
| Answer |  | 2 bulbs |

## Brute Force: Try Every Placement

Test all sets of new bulbs, from small to large, until everything is lit.

<!-- code: 2-python-version -->

**Time:** O(2ⁿ × n). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 400 small inputs and checked against a separate brute-force solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `lights = [0, 0, 0]` | `1` | One bulb in the middle is enough |
| `lights = [0, 0, 0, 0]` | `2` | A fourth position needs a second bulb |
| `lights = [1, 1, 1]` | `0` | Everything is lit already |
| `lights = [0, 0, 0, 0, 9]` | `0` | One strong bulb covers the whole road |

## FAQs

<details>
<summary>What if i + 1 is outside the road?</summary>

Then i is the last position, and a bulb placed at i lights it. The count is the same, so no special case is needed.

</details>

<details>
<summary>Can I count each dark group separately?</summary>

Yes. A group of length d needs ceil(d / 3) bulbs. The greedy scan does the same in one loop.

</details>

<details>
<summary>Can a new bulb help two dark groups?</summary>

A working bulb inside the road lights at least three neighbouring positions, so two groups are too far apart for one new bulb.

</details>

<details>
<summary>Does lights[i] = 0 mean that position i is dark?</summary>

Not always. It has no bulb of its own, but a bulb nearby can still light it.

</details>

## Related Problems

- [4008. Minimum Initial Strength to Defeat All Monsters](/Leetcode/4008-minimum-initial-strength-to-defeat-all-monsters.html): adds up overlapping ranges the same way.
- [4025. Minimize the Maximum Waiting Time at Synchronized Traffic Lights](/Leetcode/4025-minimize-the-maximum-waiting-time-at-synchronized-traffic-lights.html): finds the best light for every car.
- [3587. Minimum Adjacent Swaps to Alternate Parity](/Leetcode/3587-minimum-adjacent-swaps-to-alternate-parity.html): another linear greedy scan.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
