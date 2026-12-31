---
number: 4050
name: "Minimum Days to Score Exactly N Points"
title: "LeetCode 4050: Minimum Days to Score Exactly N Points"
description: "LeetCode 4050: split n into triangular numbers with a rest day between streaks. DP with an early stop that makes it fast. C++, Java and Python code."
level: "medium"
topics: ["Mathematics", "Dynamic Programming"]
sourceTopics: ["Math", "Dynamic Programming"]
contest: "Biweekly Contest 191, Question 3"
leetcode: "https://leetcode.com/problems/minimum-days-to-score-exactly-n-points/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4050.png"
quick: {"ask": "On day 1 of a streak you earn 1 point, on day 2 you earn 2, and so on. A skipped day resets the streak. Return the fewest days to reach exactly `n` points.", "answer": "A streak of `k` days earns 1 + 2 + ... + k points. Give every streak one extra rest day and look for the cheapest way to build `n` from such streaks. In the end, take away the rest day after the last streak.", "insight": "It is a coin problem: the coins are triangular numbers and the price is `k + 1` days."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n√n)", "space": "O(n)"}, {"heading": "Brute Force: Try Every First Streak", "name": "Try Every First Streak", "note": "Brute force", "time": "Exponential", "space": "O(√n)"}]
player: "table"
---

## The Problem in Brief

You start with 0 points. Each day you either earn points or skip the day. Earning on the first day of a streak gives 1 point, on the second day 2 points, on the third day 3 points. A skipped day gives nothing, and the next streak starts again with 1 point.

Return the smallest number of days, with the skipped ones, after which you have exactly `n` points.

**Limits:** 1 ≤ n ≤ 10<sup>5</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `n = 3`

**Output:** `2`

1 + 2 in one streak.

</div>

<div class="card">

### Example 2

**Input:** `n = 4`

**Output:** `4`

Two days for 3 points, one day off, then 1 point.

</div>

<div class="card">

### Example 3

**Input:** `n = 5`

**Output:** `6`

1 + 2, a day off, 1, a day off and 1 again.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimum-days-to-score-exactly-n-points/)

</aside>

## Key Insight

Only the lengths of the streaks matter. A streak of `k` days earns `k(k + 1) / 2` points. Between two streaks there is exactly one skipped day, because a longer break is a waste.

So a plan with the streaks 3 and 2 takes 3 + 1 + 2 days. If every streak pays for one rest day after it, the total is always one day too high. That makes all streaks independent of each other, and the problem turns into making change with coins.

<aside class="warning">

**Common mistake: always taking the longest streak** For 12 points the longest streak is 4 days for 10 points. The remaining 2 points need two more streaks: 4 + 1 + 1 + 1 + 1 = 8 days. Two streaks of 3 days need only 7.

</aside>

## Solution

### Steps

1. Let `days[s]` be the lowest price for exactly `s` points, with a rest day after each streak. `days[0]` is 0.
2. For every `s`, try the length `k` of one streak, from the longest possible down to 1.
3. The price is `days[s - k(k + 1) / 2] + k + 1`.
4. Stop as soon as `2s / k` is not better than the best price so far.
5. Return `days[n] - 1`.

### Code

<!-- code: 1-solution -->

### Why It Works

Some streak is the longest one in a best plan, and the loop tries its length unless it has stopped before. The stop is safe: a streak of length `j` costs `j + 1` days for `j(j + 1) / 2` points, which is `2 / j` days for each point. If no streak is longer than `k`, then `s` points cost at least `2s / k`. Once this is not better than the best price, shorter streaks cannot help.

### Complexity

| Time | Space |
| --- | --- |
| O(n√n) | O(n) |

Without the early stop there are about 30 million steps for the largest input. With it, only a few lengths are tried for each `s`.

## Step-by-Step Example

Take `n = 12`.

| Longest streak | Points | Rest | Price with rest days |
| --- | --- | --- | --- |
| 4 | 10 | 2 | 5 + 4 = 9 |
| 3 | 6 | 6 | 4 + 4 = 8 |
| 2 | 3 | 9 | Stop, because 24 / 2 = 12 is not better than 8 |

The lowest price is 8. Without the rest day at the end it is 7 days.

## Brute Force: Try Every First Streak

Choose the length of the first streak and solve the rest in the same way, without storing any result. The same rests are solved again and again.

<!-- code: 2-python-version -->

**Time:** Exponential. **Space:** O(√n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 407 small inputs and checked against a separate simple solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `n = 1` | `1` | One day |
| `n = 2` | `3` | One point, a day off, one point |
| `n = 10` | `4` | One streak: 1 + 2 + 3 + 4 |

## FAQs

<details>
<summary>Is there always a solution?</summary>

Yes. In the worst case you earn 1 point every second day.

</details>

<details>
<summary>Why is the last rest day removed?</summary>

It is only there to keep the formula simple. After the last streak you are finished and do not have to rest.

</details>

<details>
<summary>Can the result be stored for many inputs?</summary>

Yes. The table for 100,000 contains the answers for all smaller n, so it can be built once and used again.

</details>

## Related Problems

- [3942. Minimum Operations to Sort a Permutation](/Leetcode/3942-minimum-operations-to-sort-a-permutation.html): another smallest number of operations.
- [3840. House Robber V](/Leetcode/3840-house-robber-v.html): also builds the best total step by step.
- [4130. Time Needed to Receive Candy](/Leetcode/4130-time-needed-to-receive-candy.html): also about points in time and repeated rounds.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
