---
number: 4012
name: "Count of Unfinished Tasks After Each Shift"
title: "LeetCode 4012: Count of Unfinished Tasks After Each Shift"
description: "LeetCode 4012: track the total work done and binary search the prefix sums after each shift. C++, Java and Python code with examples."
level: "medium"
topics: ["Arrays", "Binary Search", "Prefix Sum"]
sourceTopics: ["Array", "Binary Search", "Prefix Sum"]
contest: "Weekly Contest 513, Question 3"
leetcode: "https://leetcode.com/problems/count-of-unfinished-tasks-after-each-shift/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4012.png"
quick: {"ask": "Tasks are done in order, and shifts give working time. A task can continue in the next shift.", "answer": "Store prefix sums of the task times. Keep the time worked in the current round. After each shift, the number of prefix sums that are not larger than this time is the number of finished tasks.", "insight": "Within one round, the split into shifts does not matter."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O((n + m) log n)", "space": "O(n)"}, {"heading": "Alternative: Simulate Every Task", "name": "Simulate Every Task", "note": "Alternative", "time": "O(n × m)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

Tasks are done in order, and shifts give working time. A task can continue in the next shift. If all tasks are finished during a shift, the rest of that shift is lost and the next shift starts again with the first task.

After every shift, return how many tasks are not finished.

**Limits:** up to 10<sup>5</sup> tasks and shifts, all values from 1 to 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `tasks = [3, 3], shifts = [2, 4, 6]`

**Output:** `[2, 0, 0]`

After 2 units nothing is done. 4 more finish both. The third shift does a full new round.

</div>

<div class="card">

### Example 2

**Input:** `tasks = [5], shifts = [2, 2, 2]`

**Output:** `[1, 1, 0]`

One long task over three shifts.

</div>

<div class="card">

### Example 3

**Input:** `tasks = [1, 1, 1], shifts = [2]`

**Output:** `[1]`

Two of three tasks are finished.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/count-of-unfinished-tasks-after-each-shift/)

</aside>

## Key Insight

Within one round, the split into shifts does not matter. Only the total time worked so far counts. So we do not need to remember the current task and its remaining time.

Task `i` is finished when the total time reaches the prefix sum of the first `i + 1` tasks. Prefix sums are increasing, so binary search finds how many are reached.

<aside class="warning">

**Common mistake: carrying extra time into the next round** When all tasks are finished, the unused time of that shift is discarded. Set the time to 0. Subtracting the total instead would keep the rest and give wrong counts.

</aside>

## Solution

### Steps

1. Compute the prefix sums of `tasks`.
2. Set `worked = 0`.
3. For each shift, add its length to `worked`.
4. If `worked` is at least the total, write 0 and reset `worked` to 0.
5. Otherwise write the number of prefix sums that are larger than `worked`.

### Code

<!-- code: 1-solution -->

### Why It Works

A prefix sum larger than `worked` belongs to a task that has not been completed, including the one in progress. Since the sums increase, these are exactly the last ones, and one binary search counts them.

### Complexity

| Time | Space |
| --- | --- |
| O((n + m) log n) | O(n) |

`n` tasks and `m` shifts. The sums reach 10<sup>14</sup>, so use 64-bit integers.

## Step-by-Step Example

Take `tasks = [2,5,3]` and `shifts = [4,2,6,2]`. The prefix sums are 2, 7 and 10.

| Shift | worked | Finished | Unfinished |
| --- | --- | --- | --- |
| 4 | 4 | 1 | 2 |
| 2 | 6 | 1 | 2 |
| 6 | 12, at least 10 | All, reset to 0 | 0 |
| 2 | 2 | 1 | 2 |

## Alternative: Simulate Every Task

Keep a list of remaining task times and work through it shift by shift. One shift may finish many tasks, so this can be slow.

<!-- code: 2-python-version -->

**Time:** O(n × m). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,202 small inputs and checked against a separate brute-force solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `tasks = [1], shifts = [1, 1]` | `[0, 0]` | Every shift completes a full round |
| `tasks = [5, 5], shifts = [5]` | `[1]` | A task that ends exactly with the shift is finished |
| `tasks = [1000000000, 1000000000], shifts = [1000000000, 999999999]` | `[1, 1]` | Large values |
| `tasks = [1, 2, 3], shifts = [100]` | `[0]` | Extra time is lost |

## FAQs

<details>
<summary>Does the task in progress count as unfinished?</summary>

Yes. Only completely finished tasks are removed from the count.

</details>

<details>
<summary>Can one shift complete two rounds?</summary>

No. The shift ends as soon as all tasks are done, even if a lot of time is left.

</details>

<details>
<summary>Could two pointers replace the binary search?</summary>

Yes. The position only moves forward within a round and is reset at its end. But a new round could move it over all tasks again, up to O(n) per shift.

</details>

<details>
<summary>Which binary search is right?</summary>

Search for the first prefix sum that is strictly larger. A sum equal to the worked time means the task is finished.

</details>

## Related Problems

- [3987. Minimum Total Cost to Process All Elements](/Leetcode/3987-minimum-total-cost-to-process-all-elements.html): another process with a running resource.
- [4084. Last Visited Cell in a Directional Grid](/Leetcode/4084-last-visited-cell-in-a-directional-grid.html): a step-by-step simulation in a grid.
- [4008. Minimum Initial Strength to Defeat All Monsters](/Leetcode/4008-minimum-initial-strength-to-defeat-all-monsters.html): fights a sequence in fixed order.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
