---
number: 4025
name: "Minimize the Maximum Waiting Time at Synchronized Traffic Lights"
title: "LeetCode 4025: Minimize the Maximum Waiting Time at Synchronized Traffic Lights"
description: "LeetCode 4025: all lights share one cycle, so the longest green light is best for every car. O(n + m) solution in C++, Java and Python."
level: "medium"
topics: ["Arrays", "Greedy", "Mathematics"]
sourceTopics: ["Array", "Greedy", "Math"]
contest: "Weekly Contest 515, Question 2"
leetcode: "https://leetcode.com/problems/minimize-the-maximum-waiting-time-at-synchronized-traffic-lights/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4025.png"
quick: {"ask": "All traffic lights start a new cycle at the same time, every `period` seconds. Return that time.", "answer": "All cycles start together, so a car waits at a red light until the next cycle, whichever light it is. The light with the longest green phase is therefore best for everyone. Compute the largest waiting time at that light.", "insight": "Only the moment inside the cycle matters: `r = arrival % period`."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n + m)", "space": "O(1)"}, {"heading": "Brute Force: Try Every Light", "name": "Brute Force: Try Every Light", "time": "O(n × m × period)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

All traffic lights start a new cycle at the same time, every `period` seconds. Light `i` is green for the first `lights[i]` seconds of each cycle. Cars do not block each other.

Assign each car to a light so that the longest waiting time is as small as possible. Return that time.

**Limits:** 2 ≤ period ≤ 10<sup>9</sup>, up to 10<sup>4</sup> lights and 10<sup>5</sup> cars.

<div class="cards">

<div class="card">

### Example 1

**Input:** `period = 10, lights = [4, 7], arrivalTime = [3, 8, 19]`

**Output:** `2`

With the 7-second light the waiting times are 0, 2 and 1.

</div>

<div class="card">

### Example 2

**Input:** `period = 6, lights = [5], arrivalTime = [4, 10]`

**Output:** `0`

Both cars arrive at second 4 of a cycle, while it is green.

</div>

<div class="card">

### Example 3

**Input:** `period = 7, lights = [3], arrivalTime = [3, 13]`

**Output:** `4`

The first car arrives just as the light turns red and waits 4 seconds.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimize-the-maximum-waiting-time-at-synchronized-traffic-lights/)

</aside>

## Key Insight

Only the moment inside the cycle matters: `r = arrival % period`. If the light is green at `r`, there is no wait. Otherwise the car waits until the cycle ends, which takes `period - r` seconds.

The waiting time at a red light does not depend on which light it is. The choice only decides whether the light is green at `r`. The longest green phase includes all shorter ones.

<aside class="warning">

**Common mistake: balancing cars between the lights** Many cars may pass the same light at once, so there is no reason to spread them. The problem looks like scheduling, but each car can be handled alone.

</aside>

## Solution

### Steps

1. Find `green`, the largest value in `lights`.
2. For each car, compute `r = arrival % period`.
3. If `r < green`, the car does not wait.
4. Otherwise its waiting time is `period - r`.
5. Return the largest waiting time.

### Code

<!-- code: 1-solution -->

### Why It Works

For every single car, the longest light gives the smallest possible waiting time. The maximum over all cars is then as small as possible too.

### Complexity

| Time | Space |
| --- | --- |
| O(n + m) | O(1) |

`n` is the number of lights and `m` the number of cars.

## Step-by-Step Example

Take `period = 12`, `lights = [5,8]` and `arrivalTime = [6,9,20,23]`. The longest green phase is 8.

| Arrival | r | Green? | Waiting time |
| --- | --- | --- | --- |
| 6 | 6 | Yes | 0 |
| 9 | 9 | No | 3 |
| 20 | 8 | No | 4 |
| 23 | 11 | No | 1 |
| Answer |  |  | 4 |

## Brute Force: Try Every Light

Wait second by second at every light and take the best light for each car.

<!-- code: 2-python-version -->

**Time:** O(n × m × period). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,202 small inputs and checked against a separate brute-force solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `period = 5, lights = [2], arrivalTime = [5]` | `0` | A new cycle starts exactly at the arrival |
| `period = 5, lights = [4, 1], arrivalTime = [4]` | `1` | The last second is red for every light |
| `period = 1000000000, lights = [1], arrivalTime = [1]` | `999999999` | Almost a whole period to wait |
| `period = 9, lights = [3, 3, 3], arrivalTime = [1, 2]` | `0` | Every car meets a green light |

## FAQs

<details>
<summary>Why does Python use the smallest late position?</summary>

The waiting time is period - r. It is largest for the smallest r that meets a red light.

</details>

<details>
<summary>What happens at the exact second when the light turns red?</summary>

The light is green for r from 0 to green - 1. A car with r equal to green has to wait.

</details>

<details>
<summary>Would the answer change if cars blocked each other?</summary>

Yes, completely. Then the cars would influence each other and the problem would need real scheduling.

</details>

<details>
<summary>Is binary search on the penalty needed?</summary>

No. It is a common first idea for "minimise the maximum", but here the best light is the same for every car.

</details>

## Related Problems

- [4026. Maximum Gap Between Stations](/Leetcode/4026-maximum-gap-between-stations.html): assigns workers to stations.
- [4130. Time Needed to Receive Candy](/Leetcode/4130-time-needed-to-receive-candy.html): another waiting time that has a formula.
- [3964. Minimum Lights to Illuminate a Road](/Leetcode/3964-minimum-lights-to-illuminate-a-road.html): covers positions with a greedy choice.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
