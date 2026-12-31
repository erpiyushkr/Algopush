---
number: 4045
name: "Count Robot Groups"
title: "LeetCode 4045: Count Robot Groups Solution"
description: "LeetCode 4045: join close robots first, then scan from the right and count the ones that are not faster than the group ahead. O(n) in three languages."
level: "medium"
topics: ["Arrays", "Monotonic Stack"]
sourceTopics: ["Array", "Monotonic Stack", "Simulation"]
contest: "Weekly Contest 518, Question 3"
leetcode: "https://leetcode.com/problems/count-robot-groups/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4045.png"
quick: {"ask": "Robots move to the right at fixed speeds. When two come within `distance` of each other they become one group that moves like its rightmost robot. Return how many groups are left at the end.", "answer": "First join all robots that are close at the start. Each group is then represented by its rightmost robot. Go from right to left: a group that is faster than the group ahead will catch it, and all others stay separate.", "insight": "A group ahead can only be reached if it is slower."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Brute Force: Play the Merges in Order", "name": "Play the Merges in Order", "note": "Brute force", "time": "O(n²)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

You get the start positions of robots on a line, in rising order, and their speeds. All of them move to the right without stopping. As soon as the gap between two neighbours is at most `distance`, they merge. The merged group takes the position and the speed of the robot in front, the rightmost one.

Return the number of groups after all merges.

**Limits:** 1 ≤ n ≤ 10<sup>5</sup>, all positions, speeds and `distance` are between 1 and 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `position = [1, 10], speed = [5, 2], distance = 1`

**Output:** `1`

The robot behind is faster and gets there after some time.

</div>

<div class="card">

### Example 2

**Input:** `position = [1, 10], speed = [2, 5], distance = 1`

**Output:** `2`

The gap only grows.

</div>

<div class="card">

### Example 3

**Input:** `position = [1, 2, 10], speed = [9, 1, 3], distance = 1`

**Output:** `2`

The first two merge at once. The group has the speed 1, so the fast robot is slowed down.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/count-robot-groups/)

</aside>

## Key Insight

There are two kinds of merges. Some happen at time 0, because the robots already stand close together. All later ones happen because a faster group comes from behind.

After the first kind, every group moves like its rightmost robot. For the second kind, the exact times do not matter. A faster group behind a slower one always arrives at some point, since nothing stops the time. A group that is not faster never closes the gap.

<aside class="warning">

**Common mistake: skipping the merges at the start** In the third example the first robot has the speed 9 and would catch the last one. But it merges at time 0 with a robot of speed 1, and from then on the group is slow.

</aside>

## Solution

### Steps

1. Start with the last robot. It leads the first group, and `slowest` is its speed.
2. Go to the left, robot by robot.
3. If the gap to the next robot on the right is at most `distance`, the robot is swallowed at time 0. Skip it.
4. Otherwise it leads a group. If its speed is at most `slowest`, it stays separate: count it and set `slowest` to its speed.
5. If it is faster, it will merge with the group ahead, so nothing changes.

### Code

<!-- code: 1-solution -->

### Why It Works

After the start, only the leaders of the close groups matter. Look at a leader and the nearest separate group on its right. That group has the speed `slowest`, because every group in between is faster and merges into it. If our leader is faster than `slowest`, it catches this group at the latest. If not, it can never come closer to it, and its own speed becomes the new limit for the robots behind.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

Only two numbers are stored, because the stack is never needed as a whole.

## Step-by-Step Example

Take `position = [2, 9, 11, 20, 30], speed = [6, 8, 3, 7, 5], distance = 2`.

| Robot | Gap to the right | Speed | slowest | Result |
| --- | --- | --- | --- | --- |
| 30 |  | 5 | 5 | First group |
| 20 | 10 | 7 | 5 | Faster, merges later |
| 11 | 9 | 3 | 3 | Second group |
| 9 | 2 | 8 | 3 | Merges at the start |
| 2 | 7 | 6 | 3 | Faster, merges later |

## Brute Force: Play the Merges in Order

Find the next moment at which two neighbouring groups meet, merge them and repeat. Exact fractions avoid rounding errors in the times.

<!-- code: 2-python-version -->

**Time:** O(n²). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 903 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `position = [5], speed = [1], distance = 3` | `1` | One robot is one group |
| `position = [1, 5, 9], speed = [4, 4, 4], distance = 1` | `3` | Equal speeds keep the gaps |
| `position = [1, 3, 5], speed = [1, 9, 1], distance = 2` | `1` | All merge at the start |

## FAQs

<details>
<summary>Can a merge change who catches whom?</summary>

It can change the time, but not the final result. A group that catches another one is faster than it, so a robot behind that is faster than the first is also faster than the second.

</details>

<details>
<summary>Is this the Car Fleet problem?</summary>

It is a close relative. There the road has an end, so the arrival times decide. Here the road never ends, so only the speeds matter.

</details>

<details>
<summary>Why is no stack in the code?</summary>

A stack would hold the speeds of the separate groups, but only its top is ever read. One variable does the same job.

</details>

## Related Problems

- [3638. Maximum Balanced Shipments](/Leetcode/3638-maximum-balanced-shipments.html): also counts groups while scanning an array.
- [4057. Number of Intersecting Interval Pairs II](/Leetcode/4057-number-of-intersecting-interval-pairs-ii.html): another problem about positions on a line.
- [4026. Maximum Gap Between Stations](/Leetcode/4026-maximum-gap-between-stations.html): looks at the gaps between stations.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
