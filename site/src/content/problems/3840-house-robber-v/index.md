---
number: 3840
name: "House Robber V"
title: "LeetCode 3840: House Robber V Solution"
description: "LeetCode 3840, House Robber V: a DP with take and skip where neighbours clash only with the same colour. C++, Java and Python in O(1) space."
level: "medium"
topics: ["Arrays", "Dynamic Programming"]
sourceTopics: ["Array", "Dynamic Programming"]
contest: "Biweekly Contest 176, Question 3"
leetcode: "https://leetcode.com/problems/house-robber-v/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/3840.png"
quick: {"ask": "Each house has an amount of money and a colour. Return the largest total amount.", "answer": "Keep two values per house: the best total if it is robbed, and the best total if it is not. After a neighbour with the same colour you must come from \"skip\". With a different colour you may come from either one.", "insight": "The rule only connects neighbours."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Brute Force: Try Every Set of Houses", "name": "Brute Force: Try Every Set of Houses", "time": "O(2ⁿ × n)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

Each house has an amount of money and a colour. You may not rob two neighbouring houses if they have the same colour.

Return the largest total amount.

**Limits:** 1 ≤ n ≤ 10<sup>5</sup>, all values from 1 to 10<sup>5</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [2, 7, 4], colors = [1, 1, 1]`

**Output:** `7`

All colours are equal, so this is the classic problem. 7 beats 2 + 4.

</div>

<div class="card">

### Example 2

**Input:** `nums = [2, 7, 4], colors = [1, 2, 3]`

**Output:** `13`

No neighbours share a colour. Rob every house.

</div>

<div class="card">

### Example 3

**Input:** `nums = [5, 6], colors = [3, 3]`

**Output:** `6`

Only one of the two houses can be robbed.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/house-robber-v/)

</aside>

## Key Insight

The rule only connects neighbours. So for the decision at house `i`, we only need to know whether house `i - 1` was robbed.

That gives two states, `take` and `skip`. The colour decides which previous states are allowed when we take the current house.

<aside class="warning">

**Common mistake: splitting the street by colour and forgetting the skip** When the colours differ, both previous states are allowed, not only `take`. The house before may have been skipped to protect the one before it. Use the maximum of both.

</aside>

## Solution

### Steps

1. Start with `take = 0` and `skip = 0` before the first house.
2. For each house, the new `skip` is `max(take, skip)`.
3. If the colour equals the previous one, the new `take` is `skip + nums[i]`.
4. Otherwise the new `take` is `max(take, skip) + nums[i]`.
5. Return `max(take, skip)` after the last house.

### Code

<!-- code: 1-solution -->

### Why It Works

Every valid choice either contains house `i` or not. The best total for both cases depends only on the best totals of the previous house and on whether the colours match. So by moving from house to house, both values stay optimal.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

The total can reach 10<sup>10</sup>, so use a 64-bit integer.

## Step-by-Step Example

Take `nums = [4,9,3,8]` and `colors = [1,1,2,2]`.

| House | Same colour as before? | take | skip |
| --- | --- | --- | --- |
| 0 | - | 4 | 0 |
| 1 | Yes | 0 + 9 = 9 | 4 |
| 2 | No | 9 + 3 = 12 | 9 |
| 3 | Yes | 9 + 8 = 17 | 12 |
| Answer |  | 17 |  |

## Brute Force: Try Every Set of Houses

Test all subsets and reject those with two robbed neighbours of the same colour.

<!-- code: 2-python-version -->

**Time:** O(2ⁿ × n). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,093 small inputs and checked against a separate brute-force solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [7], colors = [1]` | `7` | One house |
| `nums = [1, 1, 1, 1], colors = [5, 5, 5, 5]` | `2` | Same colours: every second house |
| `nums = [3, 3, 3], colors = [1, 2, 1]` | `9` | Equal colours only matter for neighbours |
| `nums = [100000, 1, 100000], colors = [2, 2, 2]` | `200000` | Skip the cheap house in the middle |

## FAQs

<details>
<summary>Which houses are robbed in the walkthrough?</summary>

Houses 1 and 3 with 9 + 8 = 17. They are not neighbours, so their colours do not matter.

</details>

<details>
<summary>How does this differ from the first House Robber?</summary>

There, neighbours always block each other. If all colours are equal, this problem is exactly the classic one.

</details>

<details>
<summary>Can I solve each colour block separately?</summary>

Yes. Blocks of equal colours do not affect each other, so you can run the classic DP on each block and add the results.

</details>

<details>
<summary>Can several houses in a row be skipped?</summary>

Yes. The value skip takes the best of both earlier states, so it also covers longer pauses.

</details>

## Related Problems

- [4127. Maximum Billboard Revenue](/Leetcode/4127-maximum-billboard-revenue.html): chooses positions with a minimum distance.
- [3979. Maximum Valid Pair Sum](/Leetcode/3979-maximum-valid-pair-sum.html): picks two elements that are far enough apart.
- [4133. Longest Mirror Subsequence](/Leetcode/4133-longest-mirror-subsequence.html): a DP over subsequences.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
