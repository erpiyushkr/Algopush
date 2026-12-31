---
number: 3951
name: "Minimum Energy to Maintain Brightness"
title: "LeetCode 3951: Minimum Energy to Maintain Brightness"
description: "LeetCode 3951: one bulb lights three places, so split the task into bulbs per second and merged time. O(m log m) code in C++, Java and Python."
level: "medium"
topics: ["Arrays", "Sorting", "Mathematics"]
sourceTopics: ["Array", "Sorting"]
contest: "Biweekly Contest 184, Question 2"
leetcode: "https://leetcode.com/problems/minimum-energy-to-maintain-brightness/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/3951.png"
quick: {"ask": "A row of `n` bulbs must light at least `brightness` positions during all given time intervals. A bulb lights its own place and both neighbours. Return the smallest total energy.", "answer": "At every moment `brightness / 3` bulbs are needed, rounded up. Merge the time intervals to find how many moments are covered. Multiply the two numbers.", "insight": "The number of bulbs and the time have nothing to do with each other."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(m log m)", "space": "O(log m)"}, {"heading": "Brute Force: Mark Every Moment", "name": "Mark Every Moment", "note": "Brute force", "time": "O(T)", "space": "O(T)"}]
player: "table"
---

## The Problem in Brief

There are `n` bulbs in a row. A bulb that is on lights up its own position and the positions directly next to it, if they exist. Each lit position counts once.

Each entry `[start, end]` in `intervals` is a time span, with both ends included. At every whole moment inside at least one span, at least `brightness` positions must be lit. A bulb that is on uses 1 unit of energy per moment. Return the smallest total energy.

**Limits:** 1 ≤ brightness ≤ n ≤ 10<sup>6</sup>, 1 ≤ number of intervals ≤ 10<sup>5</sup>, 0 ≤ start ≤ end ≤ 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `n = 6, brightness = 4, intervals = [[2, 4]]`

**Output:** `6`

Two bulbs for 3 moments.

</div>

<div class="card">

### Example 2

**Input:** `n = 9, brightness = 3, intervals = [[0, 1], [5, 5]]`

**Output:** `3`

One bulb in the middle lights 3 places. There are 3 moments.

</div>

<div class="card">

### Example 3

**Input:** `n = 5, brightness = 5, intervals = [[1, 5], [3, 8]]`

**Output:** `16`

Two bulbs, and the moments 1 to 8.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimum-energy-to-maintain-brightness/)

</aside>

## Key Insight

Look at a single moment first. One bulb lights at most 3 positions, so `b` bulbs light at most `3b`. For a brightness of 7 you need 3 bulbs. Placing them with two dark bulbs between them reaches this maximum.

The same number of bulbs is needed at every covered moment. So the only other thing to find is how many moments are covered. If two intervals overlap, the common moments count only once.

<aside class="warning">

**Common mistake: adding the lengths of all intervals** The intervals \[1, 5\] and \[3, 8\] have the lengths 5 and 6, but together they cover only 8 moments, not 11.

</aside>

## Solution

### Steps

1. Calculate the bulbs per moment: `(brightness + 2) / 3` with whole-number division.
2. Sort the intervals by their start.
3. Remember the last covered moment, `last`.
4. For each interval, count only the moments after `last`.
5. Multiply the number of moments by the number of bulbs.

### Code

<!-- code: 1-solution -->

### Why It Works

Fewer than `brightness / 3` bulbs cannot light enough positions. With the rounded-up number it always works, because the bulbs can be placed so that their groups of three do not overlap, and only the last group may be cut off or moved at the border of the row.

After sorting, every interval starts at or after the earlier ones. So everything up to `last` that belongs to it is already counted, and the rest is new.

### Complexity

| Time | Space |
| --- | --- |
| O(m log m) | O(log m) |

`m` is the number of intervals. The result can reach about 3.3 × 10<sup>14</sup>, so it needs 64 bits.

## Step-by-Step Example

Take `n = 8, brightness = 7, intervals = [[4, 6], [1, 3], [5, 9], [12, 12]]`.

Seven positions need 3 bulbs, because 2 bulbs light at most 6.

| Interval | Last before | New moments | Total |
| --- | --- | --- | --- |
| 1 to 3 | none | 3 | 3 |
| 4 to 6 | 3 | 3 | 6 |
| 5 to 9 | 6 | 3 | 9 |
| 12 to 12 | 9 | 1 | 10 |

10 moments with 3 bulbs each need 30 units.

## Brute Force: Mark Every Moment

Put every covered moment into a set and count its elements. `T` is the sum of all interval lengths, so this is only possible for small times.

<!-- code: 2-python-version -->

**Time:** O(T). **Space:** O(T).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 502 small inputs and checked against a separate simple solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `n = 1, brightness = 1, intervals = [[0, 0]]` | `1` | One bulb for one moment |
| `n = 2, brightness = 2, intervals = [[3, 3], [3, 3]]` | `1` | The same interval twice counts once |
| `n = 4, brightness = 4, intervals = [[0, 1000000000]]` | `2000000002` | Two bulbs, and the result is larger than 32 bits |

## FAQs

<details>
<summary>Why is n not used in the solution?</summary>

It does not change the number of bulbs. Since `brightness` is at most `n`, the rounded-up number of bulbs always fits into the row.

</details>

<details>
<summary>Can a bulb at the end of the row be a problem?</summary>

A bulb at the first place lights only 2 positions. But you are free to choose the places, so start with the second bulb and leave gaps of two.

</details>

<details>
<summary>Do intervals like [1, 3] and [4, 6] have to be merged?</summary>

They share no moment, so counting them one after the other gives the correct sum. Merging is only needed for overlaps.

</details>

## Related Problems

- [3964. Minimum Lights to Illuminate a Road](/Leetcode/3964-minimum-lights-to-illuminate-a-road.html): also lights up a row with as few lamps as possible.
- [3975. Filter Occupied Intervals](/Leetcode/3975-filter-occupied-intervals.html): also merges time intervals.
- [4057. Number of Intersecting Interval Pairs II](/Leetcode/4057-number-of-intersecting-interval-pairs-ii.html): also sorts intervals to handle overlaps.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
