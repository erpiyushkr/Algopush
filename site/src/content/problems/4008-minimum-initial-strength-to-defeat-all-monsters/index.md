---
number: 4008
name: "Minimum Initial Strength to Defeat All Monsters"
title: "LeetCode 4008: Minimum Initial Strength to Defeat All Monsters"
description: "LeetCode 4008: go backwards and compute the strength needed before each fight. O(n + m) with a difference array. C++, Java and Python."
level: "medium"
topics: ["Arrays", "Greedy", "Prefix Sum"]
sourceTopics: ["Array", "Greedy", "Prefix Sum"]
contest: "Biweekly Contest 188, Question 3"
leetcode: "https://leetcode.com/problems/minimum-initial-strength-to-defeat-all-monsters/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4008.png"
quick: {"ask": "You fight monsters from left to right. Return the smallest starting strength that beats all monsters.", "answer": "Add up the boosts with a difference array. Then go backwards: before monster `i` you need at least `monsters[i] - bonus`, and also enough to have the required strength left after the fight.", "insight": "Going forwards, we do not know how much strength to save."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n + m)", "space": "O(n)"}, {"heading": "Alternative: Binary Search on the Answer", "name": "Binary Search on the Answer", "note": "Alternative", "time": "O(n × m + n log S)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

You fight monsters from left to right. You can beat monster `i` if your strength plus the bonus at index `i` is at least its strength. Afterwards your own strength drops by the monster’s strength, but not below 0.

The bonus is the sum of all boosts whose range covers the index. Return the smallest starting strength that beats all monsters.

**Limits:** up to 5 × 10<sup>4</sup> monsters and boosts, all values up to 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `monsters = [4, 6], boosts = []`

**Output:** `10`

Without a boost you need the full sum.

</div>

<div class="card">

### Example 2

**Input:** `monsters = [3, 8], boosts = [[1, 1, 8]]`

**Output:** `3`

The bonus beats the second monster alone, so strength 0 is enough there.

</div>

<div class="card">

### Example 3

**Input:** `monsters = [2, 7, 4], boosts = [[1, 1, 6]]`

**Output:** `13`

The last monster needs 4 left over, so the bonus on 7 does not help.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimum-initial-strength-to-defeat-all-monsters/)

</aside>

## Key Insight

Going forwards, we do not know how much strength to save. Going backwards, we know exactly how much is needed after each fight.

Let `need` be the strength required after monster `i`. If `need` is 0, only the fight itself matters: `max(0, monsters[i] - bonus)`. If `need` is positive, we must start with at least `need + monsters[i]`, which also wins the fight.

<aside class="warning">

**Common mistake: adding need + monsters\[i\] every time** If nothing is needed afterwards, strength may drop to 0 without harm. Then `monsters[i] - bonus` is enough. Adding the full monster strength would give too large an answer.

</aside>

## Solution

### Steps

1. For each boost `[l, r, v]`, add `v` at `l` and subtract it at `r + 1` in a difference array.
2. Take prefix sums to get the bonus of each index.
3. Start with `need = 0` and go from the last monster to the first.
4. If `need > 0`, set `need = need + monsters[i]`. Otherwise set it to `max(0, monsters[i] - bonus[i])`.
5. Return `need`.

### Code

<!-- code: 1-solution -->

### Why It Works

If something is needed afterwards, the strength must not hit the limit 0, so exactly `monsters[i]` is lost and `need + monsters[i]` is the smallest possible value. Any bonus is at least 0, so this amount also wins the fight.

### Complexity

| Time | Space |
| --- | --- |
| O(n + m) | O(n) |

`m` is the number of boosts. The answer can reach 5 × 10<sup>13</sup>, so use 64-bit integers.

## Step-by-Step Example

Take `monsters = [6,9,5,8]` and `boosts = [[1,1,4],[3,3,10]]`. The bonuses are 0, 4, 0 and 10.

| i | Monster | Bonus | Needed after | Needed before |
| --- | --- | --- | --- | --- |
| 3 | 8 | 10 | 0 | max(0, 8 - 10) = 0 |
| 2 | 5 | 0 | 0 | 5 - 0 = 5 |
| 1 | 9 | 4 | 5 | 5 + 9 = 14 |
| 0 | 6 | 0 | 14 | 14 + 6 = 20 |

## Alternative: Binary Search on the Answer

More strength never hurts, so search for the smallest start that wins a simulation.

<!-- code: 2-python-version -->

**Time:** O(n × m + n log S). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,142 small inputs and checked against a separate brute-force solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `monsters = [5], boosts = [[0, 0, 9]]` | `0` | The bonus alone is enough |
| `monsters = [5], boosts = []` | `5` | No boosts at all |
| `monsters = [1, 1], boosts = [[0, 1, 1], [0, 1, 1]]` | `0` | Overlapping boosts add up |
| `monsters = [3, 9], boosts = [[1, 1, 8]]` | `4` | One unit is missing at the end |

## FAQs

<details>
<summary>Why does the bonus at index 1 not help in the walkthrough?</summary>

You must keep 5 for the next monster. So you need 14 before the fight anyway, and 14 beats a monster of 9 without a bonus.

</details>

<details>
<summary>What is a difference array?</summary>

It stores changes instead of values. A range update touches only two positions, and prefix sums give the final values.

</details>

<details>
<summary>Why is the binary search correct?</summary>

If a starting strength wins, every larger one wins too. This makes the answers switch once from no to yes.

</details>

<details>
<summary>Can the bonus be negative?</summary>

No. All boost values are at least 1, so an index without boosts has the bonus 0.

</details>

## Related Problems

- [4012. Count of Unfinished Tasks After Each Shift](/Leetcode/4012-count-of-unfinished-tasks-after-each-shift.html): processes tasks in a fixed order.
- [3914. Minimum Operations to Make Array Non Decreasing](/Leetcode/3914-minimum-operations-to-make-array-non-decreasing.html): uses differences between neighbours.
- [3964. Minimum Lights to Illuminate a Road](/Leetcode/3964-minimum-lights-to-illuminate-a-road.html): marks covered ranges with a difference array.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
