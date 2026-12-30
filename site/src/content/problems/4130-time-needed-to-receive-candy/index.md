---
number: 4130
name: "Time Needed to Receive Candy"
title: "LeetCode 4130: Time Needed to Receive Candy Solution"
description: "LeetCode 4130: simulate the two queues, then see why the answer is just two ceiling divisions. Tested C++, Java and Python code with examples."
level: "medium"
topics: ["Mathematics", "Simulation", "Queue"]
sourceTopics: ["Math", "Simulation", "Queue"]
contest: "Biweekly Contest 197, Question 1"
leetcode: "https://leetcode.com/problems/time-needed-to-receive-candy/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4130.png"
quick: {"ask": "A shop opens a bag of 12 candies at time 0 and again every 5 minutes. Return the time at which he gets his candy.", "answer": "Bob is child number `numChildren + 1`. He is served in round `min(ceil((c + 1) / 8), ceil((a + c + 1) / 12))`, and the first round starts at time 0.", "insight": "As long as Bob is waiting behind at least 8 children, the children use all of their candies."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(1)", "space": "O(1)"}, {"heading": "Simulation: Follow the Queues", "name": "Simulation: Follow the Queues", "time": "O(c)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

A shop opens a bag of 12 candies at time 0 and again every 5 minutes. Each bag gives 8 candies to the children’s queue and 4 to the adults’ queue. If one queue is too short to use its share, the rest goes to the other queue.

Everyone takes one candy and leaves. Bob is the last child. Return the time at which he gets his candy.

**Limits:** 0 ≤ numAdults, numChildren ≤ 100.

<div class="cards">

<div class="card">

### Example 1

**Input:** `numAdults = 0, numChildren = 20`

**Output:** `5`

With no adults, all 12 candies go to children. Bob is number 21 and gets one from the second bag.

</div>

<div class="card">

### Example 2

**Input:** `numAdults = 50, numChildren = 20`

**Output:** `10`

There are always at least 4 adults, so 8 children are served per bag. Bob needs the third bag.

</div>

<div class="card">

### Example 3

**Input:** `numAdults = 3, numChildren = 8`

**Output:** `0`

One adult candy is left over, so the first bag serves 9 children.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/time-needed-to-receive-candy/)

</aside>

## Key Insight

As long as Bob is waiting behind at least 8 children, the children use all of their candies. Extra candies can only come from the adults’ share.

After `r` bags, adults have taken `min(a, 4r)` candies and children the rest, `12r - min(a, 4r)`. That equals the larger of `8r` and `12r - a`. Bob is served when this number reaches `c + 1`.

<aside class="warning">

**Common mistake: always dividing by 8** Using only `ceil((c + 1) / 8)` ignores the candies adults leave behind. With no adults and 20 children it predicts 10 minutes, but the answer is 5.

</aside>

## Solution

### Steps

1. Let `need = numChildren + 1`, Bob’s place in the queue.
2. Find the bags needed at 8 children per bag: `ceil(need / 8)`.
3. Find the bags needed if everyone shares every candy: `ceil((numAdults + need) / 12)`.
4. Take the smaller number of bags, subtract 1 and multiply by 5.

### Code

<!-- code: 1-solution -->

### Why It Works

Bob is served after `r` bags when `8r ≥ need` or `12r - a ≥ need`. The first condition gives the first ceiling, and the second gives the other. Either one is enough, so the smaller `r` wins.

### Complexity

| Time | Space |
| --- | --- |
| O(1) | O(1) |

The simulation below takes about 13 rounds at most, so both versions pass easily.

## Step-by-Step Example

Take 6 adults and 20 children, so Bob is child number 21.

| Time | Adults waiting | Candies for children | Children left, with Bob |
| --- | --- | --- | --- |
| 0 | 6 | 8 | 21 - 8 = 13 |
| 5 | 2 | 8 + 2 = 10 | 13 - 10 = 3 |
| 10 | 0 | 12 | Bob is served, answer 10 |

## Simulation: Follow the Queues

This is the version to write first in a contest. In each round, work out how many children can be served. If Bob is among them, stop.

<!-- code: 2-python-version -->

**Time:** O(c). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 10,201 small inputs and checked against a separate brute-force solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `numAdults = 0, numChildren = 0` | `0` | Bob is alone and served at once |
| `numAdults = 100, numChildren = 7` | `0` | Bob is the 8th child, so he makes the first bag |
| `numAdults = 4, numChildren = 8` | `5` | Four adults use their full share, so child 9 waits |
| `numAdults = 100, numChildren = 100` | `60` | The largest input |

## FAQs

<details>
<summary>What if the children do not use their 8 candies?</summary>

Then every waiting child has been served, including Bob, so the process is already over for us.

</details>

<details>
<summary>Why subtract 1 from the number of bags?</summary>

The first bag opens at time 0, the second at 5, and so on. Bag number r opens at 5 × (r - 1).

</details>

<details>
<summary>How does (need + 7) / 8 round up?</summary>

Adding 7 before an integer division by 8 pushes every incomplete group up to the next whole number.

</details>

<details>
<summary>Which version is better in an interview?</summary>

Start with the simulation because it is easy to explain. Then offer the formula and show that both agree.

</details>

## Related Problems

- [4117. Minimum Range After Sum Operations](/Leetcode/4117-minimum-range-after-sum-operations.html): another process that turns into a formula.
- [2138. Divide a String Into Groups of Size k](/Leetcode/2138-divide-a-string-into-groups-of-size-k.html): splits items into groups of a fixed size.
- [4132. Valid Prefix Sum Rearrangement](/Leetcode/4132-valid-prefix-sum-rearrangement.html): shows how one careful adjustment replaces a search.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
