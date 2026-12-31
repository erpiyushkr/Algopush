---
number: 4020
name: "Elevator Requests I"
title: "LeetCode 4020: Elevator Requests I Solution"
description: "LeetCode 4020: add the distance between each floor and the one before it, starting at floor 0. O(m) solution in C++, Java and Python with an example."
level: "easy"
topics: ["Arrays", "Simulation"]
sourceTopics: ["Array", "Simulation"]
contest: "Biweekly Contest 189, Question 1"
leetcode: "https://leetcode.com/problems/elevator-requests-i/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4020.png"
quick: {"ask": "An elevator starts at floor 0 and serves the requested floors in the given order. It needs one second per floor. Return the total time.", "answer": "Remember the current floor, starting with 0. For each request, add the distance `|request - current|` to the time and make the request the new current floor.", "insight": "The order is fixed, so there is nothing to plan."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(m)", "space": "O(1)"}, {"heading": "Brute Force: Move Floor by Floor", "name": "Move Floor by Floor", "note": "Brute force", "time": "O(m · n)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

A building has the floors 0 to `n - 1`. The elevator waits at floor 0. The list `requests` contains the floors it has to visit, one after the other. Moving by one floor takes one second. Stops take no time, and a request for the current floor costs nothing.

Return the number of seconds until the last request is served.

**Limits:** 1 ≤ n ≤ 100, 1 ≤ number of requests ≤ 100, 0 ≤ requests\[i] ≤ n - 1.

<div class="cards">

<div class="card">

### Example 1

**Input:** `n = 6, requests = [5, 2]`

**Output:** `8`

Five floors up and three floors down.

</div>

<div class="card">

### Example 2

**Input:** `n = 4, requests = [3, 3, 3]`

**Output:** `3`

Only the first request needs a ride.

</div>

<div class="card">

### Example 3

**Input:** `n = 1, requests = [0, 0]`

**Output:** `0`

There is only one floor.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/elevator-requests-i/)

</aside>

## Key Insight

Follow the elevator with your finger. From one stop to the next, the time is the difference between the two floors. It does not matter whether the ride goes up or down, so take the absolute value.

The value `n` is not needed. It only tells you that all floors in the list exist.

<aside class="warning">

**Common mistake: starting at the first request** The elevator starts at floor 0. For `requests = [4]` the answer is 4, not 0.

</aside>

## Solution

### Steps

1. Set the current floor and the time to 0.
2. Take the next request.
3. Add the absolute difference between the request and the current floor.
4. Make the request the current floor.
5. Return the time after the last request.

### Code

<!-- code: 1-solution -->

### Why It Works

The requests have to be served in the given order, and the direct way between two floors is the shortest one. So the time for each part of the trip is fixed, and the total is their sum.

### Complexity

| Time | Space |
| --- | --- |
| O(m) | O(1) |

`m` is the number of requests.

## Step-by-Step Example

Take `n = 8, requests = [3, 7, 6, 6, 1]`.

| From | To | Seconds | Total |
| --- | --- | --- | --- |
| 0 | 3 | 3 | 3 |
| 3 | 7 | 4 | 7 |
| 7 | 6 | 1 | 8 |
| 6 | 6 | 0 | 8 |
| 6 | 1 | 5 | 13 |

## Brute Force: Move Floor by Floor

Let the elevator really move one floor per step and count the steps. This is slower, but it follows the statement word by word.

<!-- code: 2-python-version -->

**Time:** O(m · n). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 754 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `n = 5, requests = [0]` | `0` | The elevator is already there |
| `n = 100, requests = [99, 0, 99]` | `297` | The longest rides |
| `n = 2, requests = [1, 0, 1, 0]` | `4` | Up and down again and again |

## FAQs

<details>
<summary>What happens if the elevator passes a requested floor?</summary>

Nothing. In this version the requests are served strictly in order, so floors on the way are not served early.

</details>

<details>
<summary>How long can the total time be?</summary>

At most 100 rides of 99 floors each, which is 9,900 seconds.

</details>

<details>
<summary>What if I could choose the order?</summary>

Then you would go straight up to the highest requested floor and serve everything on the way.

</details>

## Related Problems

- [3986. Number of Elapsed Seconds Between Two Times](/Leetcode/3986-number-of-elapsed-seconds-between-two-times.html): also asks for a time in seconds.
- [4024. Nearest Available Drone](/Leetcode/4024-nearest-available-drone.html): also adds up absolute differences.
- [3968. Maximum Manhattan Distance After All Moves](/Leetcode/3968-maximum-manhattan-distance-after-all-moves.html): also follows a list of moves.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
