---
number: 4024
name: "Nearest Available Drone"
title: "LeetCode 4024: Nearest Available Drone Solution"
description: "LeetCode 4024: test the range of each drone and keep the closest one that can reach the target. O(n) solution in C++, Java and Python with a worked example."
level: "easy"
topics: ["Arrays", "Mathematics"]
sourceTopics: ["Array", "Enumeration"]
contest: "Weekly Contest 515, Question 1"
leetcode: "https://leetcode.com/problems/nearest-available-drone/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4024.png"
quick: {"ask": "Each drone has a position and a range. Return the index of the nearest drone that can reach the target, or -1 if none can. If two are equally near, take the smaller index.", "answer": "Calculate the distance of each drone to the target. Skip a drone if the distance is larger than its range. Replace the best drone only if the new one is strictly closer.", "insight": "\"Strictly closer\" solves the tie rule without extra code."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Alternative: Take the Smallest Pair", "name": "Take the Smallest Pair", "note": "Alternative", "time": "O(n)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

Each entry `drones[i] = [x, y, range]` describes one drone on a grid. The target is `[tx, ty]`. The distance is counted in steps along the grid: `|x - tx| + |y - ty|`. This is the Manhattan distance.

A drone reaches the target if the distance is not larger than its range. Return the index of the closest drone that reaches it. On a tie return the smallest index, and return -1 if no drone reaches the target.

**Limits:** 1 ≤ number of drones ≤ 100, coordinates from -25 to 25, 1 ≤ range ≤ 100.

<div class="cards">

<div class="card">

### Example 1

**Input:** `drones = [[1, 1, 2], [6, 0, 9]], target = [3, 2]`

**Output:** `1`

Drone 0 is closer, but it needs 3 steps and can fly only 2.

</div>

<div class="card">

### Example 2

**Input:** `drones = [[0, 3, 5], [3, 0, 5]], target = [0, 0]`

**Output:** `0`

Both have the distance 3, so the smaller index wins.

</div>

<div class="card">

### Example 3

**Input:** `drones = [[-5, -5, 4]], target = [5, 5]`

**Output:** `-1`

The distance is 20.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/nearest-available-drone/)

</aside>

## Key Insight

There are two rules, and the order matters: first "can it reach the target?", then "is it the nearest?". The nearest drone of all is useless if its range is too short.

So every drone goes through a gate first. Only the ones that pass it take part in the comparison.

<aside class="warning">

**Common mistake: choosing the nearest drone first** If you find the nearest drone and check its range only at the end, you return -1 although a drone further away could do the job.

</aside>

## Solution

### Steps

1. Start with the answer -1 and an endless best distance.
2. Calculate the Manhattan distance of the next drone.
3. If it is larger than the range of this drone, skip the drone.
4. If it is smaller than the best distance, save the distance and the index.
5. Return the saved index.

### Code

<!-- code: 1-solution -->

### Why It Works

Every drone that can reach the target is compared with the best one so far, so at the end the smallest distance is stored. The index changes only for a strictly smaller distance. Therefore the first of several equally near drones stays, and this is the one with the smallest index.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

One pass with a few additions per drone.

## Step-by-Step Example

Take `drones = [[2, 2, 1], [4, 4, 6], [1, 3, 9], [3, 1, 4]], target = [3, 3]`.

| Drone | Distance | Range | Decision |
| --- | --- | --- | --- |
| 0 | 2 | 1 | too far |
| 1 | 2 | 6 | new best |
| 2 | 2 | 9 | a tie, keep drone 1 |
| 3 | 2 | 4 | a tie, keep drone 1 |

All four have the distance 2, but drone 0 cannot fly that far. The answer is 1.

## Alternative: Take the Smallest Pair

Build the pair (distance, index) for every drone that passes the range test, and take the smallest pair. Pairs are compared by distance first and by index second, which is exactly the rule.

<!-- code: 2-python-version -->

**Time:** O(n). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 905 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `drones = [[7, 7, 1]], target = [7, 7]` | `0` | The drone is already there |
| `drones = [[0, 0, 5]], target = [2, 3]` | `0` | The distance is equal to the range |
| `drones = [[0, 0, 1], [9, 9, 1]], target = [4, 4]` | `-1` | No drone reaches the target |

## FAQs

<details>
<summary>Why not the straight-line distance?</summary>

The statement asks for the Manhattan distance. It counts the steps along the grid lines, not the direct way.

</details>

<details>
<summary>What if distance and range are equal?</summary>

Then the drone just reaches the target. The rule is "less than or equal".

</details>

<details>
<summary>Do I need to sort the drones?</summary>

No. You need only one winner, and one pass finds it. Sorting would be slower and would lose the original indexes.

</details>

## Related Problems

- [3968. Maximum Manhattan Distance After All Moves](/Leetcode/3968-maximum-manhattan-distance-after-all-moves.html): also works with the Manhattan distance.
- [4135. Minimum Steps to Target Cell](/Leetcode/4135-minimum-steps-to-target-cell.html): also asks about the distance to a target cell.
- [3731. Find Missing Elements](/Leetcode/3731-find-missing-elements.html): also searches an array once.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
