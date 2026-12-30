---
number: 4113
name: "Game of Divisible Sums"
title: "LeetCode 4113: Game of Divisible Sums Solution"
description: "LeetCode 4113 in O(n) time: a backward game DP where the sign flips only when the turn changes. Tested C++, Java and Python solutions with examples."
level: "medium"
topics: ["Arrays", "Dynamic Programming", "Mathematics"]
sourceTopics: ["Array", "Dynamic Programming", "Game Theory"]
contest: "Weekly Contest 528, Question 3"
leetcode: "https://leetcode.com/problems/game-of-divisible-sums/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4113.png"
quick: {"ask": "Two players take values from the front of `nums`. Return Alice’s score minus Bob’s.", "answer": "Let `best[i]` be the score lead the current player can get from index `i` onwards. After taking a sum, add the next lead if the player keeps the turn, or subtract it if the turn passes.", "insight": "What matters at any point is the index of the first remaining value."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Brute Force: Play Both Scores", "name": "Brute Force: Play Both Scores", "time": "O(2ⁿ)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

Two players take values from the front of `nums`. On a turn, a player takes one or two values and adds them to their own score.

If the sum just taken is divisible by 3, the other player goes next. Otherwise the same player goes again. Alice starts and both play as well as possible. Return Alice’s score minus Bob’s.

**Limits:** 1 ≤ n ≤ 10<sup>5</sup>, 1 ≤ nums\[i\] ≤ 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [1, 3]`

**Output:** `4`

Alice takes both. The sum is 4 and the game is over.

</div>

<div class="card">

### Example 2

**Input:** `nums = [3, 5]`

**Output:** `8`

Taking both gives 8. Taking only the 3 would hand the turn, and the 5, to Bob.

</div>

<div class="card">

### Example 3

**Input:** `nums = [6, 3, 2]`

**Output:** `7`

Alice must hand over the turn. Taking 6 and 3 leaves only the 2 for Bob.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/game-of-divisible-sums/)

</aside>

## Key Insight

What matters at any point is the index of the first remaining value. Who earned what earlier has no effect on the best play from here.

Measure the result as a lead: the current player’s score minus the other player’s. If the turn passes, the other player gets the best lead from the next index, so it counts against us and we subtract it. If we keep the turn, that lead is ours and we add it.

<aside class="warning">

**Common mistake: always subtracting the next state** Most two-player DP solutions subtract every time because turns always alternate. Here the turn passes only when the sum is divisible by 3. Subtracting every time gives the wrong answer even for \[1, 1, 1\].

</aside>

## Solution

### Steps

1. Set `best[n] = 0`.
2. Go from the last index to the first.
3. Option one: take `nums[i]` and combine it with `best[i + 1]`.
4. Option two: if possible, take two values and combine the sum with `best[i + 2]`.
5. Combine with minus when the sum is divisible by 3 and with plus otherwise. Keep the larger option.

### Code

<!-- code: 1-solution -->

### Why It Works

The total of all values is fixed, so making your own score as large as possible is the same as making your lead as large as possible. That turns two goals into one number.

Each state depends only on later indices, so computing from right to left always has the values it needs.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

Only the next two states are needed, so two variables replace the full array. Sums reach 10<sup>14</sup>, so use 64-bit integers.

## Step-by-Step Example

Take `nums = [3,3,2]` and work from the right.

| i | Take one | Take two | best\[i\] |
| --- | --- | --- | --- |
| 2 | 2, keep the turn: 2 | Not possible | 2 |
| 1 | 3, turn passes: 3 - 2 = 1 | 5, keep the turn: 5 | 5 |
| 0 | 3, turn passes: 3 - 5 = -2 | 6, turn passes: 6 - 2 = 4 | 4 |

## Brute Force: Play Both Scores

This version tracks each player’s score separately and lets the current player maximise their own. It is exponential without memory, but it copies the rules exactly.

<!-- code: 2-python-version -->

**Time:** O(2ⁿ). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,249 small inputs and checked against a separate brute-force solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [3]` | `3` | The turn passes, but nothing is left |
| `nums = [1, 1, 1]` | `3` | Alice can keep the turn and take everything |
| `nums = [3, 3, 4, 5]` | `-3` | Every first move passes the turn, so Alice ends behind |
| `nums = [1000000000, 1000000000, 1000000000]` | `3000000000` | The total is over the 32-bit limit |

## FAQs

<details>
<summary>Why is maximising the lead the same as maximising the score?</summary>

The two scores always add up to the sum of the array. If yours goes up, the other goes down by the same amount.

</details>

<details>
<summary>Do I need a separate state for whose turn it is?</summary>

No. The lead is measured from the view of the player to move, so one value per index is enough.

</details>

<details>
<summary>Can the answer be negative?</summary>

Yes. If every first move passes the turn, Bob may collect more.

</details>

<details>
<summary>Would recursion with memory work?</summary>

Yes, but 100,000 levels of recursion can overflow the stack in Python and Java. The loop avoids that.

</details>

## Related Problems

- [4112. Maximize Score After Zeroing Subtrees](/Leetcode/4112-maximize-score-after-zeroing-subtrees.html): another bottom-up DP, on a tree.
- [4141. Longest Subsequence With Prime Differences II](/Leetcode/4141-longest-subsequence-with-prime-differences-ii.html): an array DP with a condition between neighbours.
- [4127. Maximum Billboard Revenue](/Leetcode/4127-maximum-billboard-revenue.html): a DP that joins the best plans on two sides.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
