---
number: 4116
name: "Assign Umbrella on Rainy Days"
title: "LeetCode 4116: Assign Umbrella on Rainy Days Solution"
description: "LeetCode 4116: check who needs the umbrella each day, then compare two counters. One pass, O(n), with C++, Java and Python code and worked examples."
level: "easy"
topics: ["Arrays", "Simulation"]
sourceTopics: ["Array", "Simulation"]
contest: "Biweekly Contest 196, Question 1"
leetcode: "https://leetcode.com/problems/assign-umbrella-on-rainy-days/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4116.png"
quick: {"ask": "Alice needs the umbrella if it rains today and tomorrow. Bob needs it if it rains today. If both need it, the one who had it less often gets it, and Alice wins ties. Return who gets it each day.", "answer": "Go through the days with two counters. No rain means nobody. Rain today but not tomorrow means Bob. Two rainy days in a row mean both need it, so compare the counters.", "insight": "Whenever Alice needs the umbrella, Bob needs it too."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

Two people share one umbrella. `rain[i]` is 1 if it rains on day `i`. Alice wants the umbrella on day `i` when it rains on day `i` and on day `i + 1`. Bob wants it on every rainy day.

If only one of them wants it, that person gets it. If both want it, it goes to the one who has received it fewer times until now, and to Alice when the numbers are equal.

Return an array with "Alice", "Bob" or "None" for each day.

**Limits:** 1 ≤ n ≤ 100, rain\[i\] is 0 or 1.

<div class="cards">

<div class="card">

### Example 1

**Input:** `rain = [1, 1, 1]`

**Output:** `["Alice", "Bob", "Bob"]`

On day 1 Alice has had it once and Bob never. On the last day only Bob needs it.

</div>

<div class="card">

### Example 2

**Input:** `rain = [1, 0]`

**Output:** `["Bob", "None"]`

It does not rain on two days in a row.

</div>

<div class="card">

### Example 3

**Input:** `rain = [1, 0, 1, 1]`

**Output:** `["Bob", "None", "Alice", "Bob"]`

Bob is ahead on day 2, so Alice gets it.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/assign-umbrella-on-rainy-days/)

</aside>

## Key Insight

The two conditions overlap: Alice needs rain today and tomorrow, Bob only needs rain today. So there is no day when Alice wants the umbrella and Bob does not.

That leaves three cases instead of four: nobody, only Bob, or both. Only the last case needs the counters.

<aside class="warning">

**Common mistake: giving the last day to Alice** There is no day after the last one, so Alice never needs the umbrella there. Check the index before you read `rain[i + 1]`.

</aside>

## Solution

### Steps

1. Start with `alice = 0` and `bob = 0`.
2. If it does not rain, write "None".
3. If it also rains tomorrow and `alice <= bob`, give the umbrella to Alice and increase her counter.
4. In every other rainy case give it to Bob and increase his counter.

### Code

<!-- code: 1-solution -->

### Why It Works

On a rainy day Bob always needs the umbrella. Alice gets it only if she needs it as well and is not ahead. The test `alice <= bob` covers both the smaller counter and the tie. All remaining rainy days belong to Bob.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

The output itself is not counted as extra space.

## Step-by-Step Example

Take `rain = [1, 1, 1, 0, 1, 1]`.

| Day | Rain today, tomorrow | Alice : Bob before | Gets it |
| --- | --- | --- | --- |
| 0 | 1, 1 | 0 : 0 | Alice |
| 1 | 1, 1 | 1 : 0 | Bob |
| 2 | 1, 0 | 1 : 1 | Bob |
| 3 | 0, 1 | 1 : 2 | None |
| 4 | 1, 1 | 1 : 2 | Alice |
| 5 | 1, end | 2 : 2 | Bob |

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 453 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `rain = [0]` | `["None"]` | A dry day |
| `rain = [1]` | `["Bob"]` | One rainy day has no tomorrow |
| `rain = [1, 1]` | `["Alice", "Bob"]` | Alice wins the tie on day 0 |

## FAQs

<details>
<summary>Can I store one number instead of two counters?</summary>

Yes. Only the difference matters. Add 1 when Alice gets the umbrella, subtract 1 for Bob, and give it to Alice when the difference is 0 or less.

</details>

<details>
<summary>Do dry days change the counters?</summary>

No. A counter grows only when somebody receives the umbrella.

</details>

<details>
<summary>Is this a greedy algorithm?</summary>

No. The rules leave no choice, so nothing is optimised. It is a simulation.

</details>

## Related Problems

- [4130. Time Needed to Receive Candy](/Leetcode/4130-time-needed-to-receive-candy.html): follows a small set of rules from day to day.
- [4084. Last Visited Cell in a Directional Grid](/Leetcode/4084-last-visited-cell-in-a-directional-grid.html): follows fixed rules until the end.
- [3136. Valid Word](/Leetcode/3136-valid-word.html): checks a few conditions in the right order.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
