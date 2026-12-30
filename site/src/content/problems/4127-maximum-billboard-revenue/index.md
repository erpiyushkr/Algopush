---
number: 4127
name: "Maximum Billboard Revenue"
title: "LeetCode 4127: Maximum Billboard Revenue Solution"
description: "LeetCode 4127 solved with prefix and suffix DP: fix the digital billboard and join the best plans on both sides. Tested C++, Java, Python code."
level: "medium"
topics: ["Arrays", "Dynamic Programming", "Binary Search"]
sourceTopics: ["Array", "Dynamic Programming", "Binary Search"]
contest: "Weekly Contest 530, Question 3"
leetcode: "https://leetcode.com/problems/maximum-billboard-revenue/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4127.png"
quick: {"ask": "Cities lie on a line at increasing positions. Return the largest total revenue.", "answer": "Compute the best normal revenue for every prefix and every suffix of cities. Then try each city as the digital one and join the two plans that keep `2 * gap` away from it.", "insight": "Without the digital option this is a classic choice DP: for each city, skip it, or take it and add the best plan among cities far enough to the left."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n log n)", "space": "O(n)"}, {"heading": "Brute Force: Try Every Set of Cities", "name": "Brute Force: Try Every Set of Cities", "time": "O(2ⁿ × n³)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

Cities lie on a line at increasing positions. A normal billboard in city `i` earns `revenue[i]`. Billboards closer together than `gap` are not allowed.

At most one billboard may be digital. It earns `boost` times as much but needs double the space: nothing else may stand within a distance smaller than `2 * gap`. Return the largest total revenue.

**Limits:** 1 ≤ n ≤ 10<sup>5</sup>, all values from 1 to 10<sup>5</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `positions = [2, 5, 12], revenue = [3, 4, 6], gap = 3, boost = 3`

**Output:** `25`

Make position 12 digital for 18. Positions 2 and 5 are at least 6 away, so they add 3 + 4.

</div>

<div class="card">

### Example 2

**Input:** `positions = [1, 3], revenue = [5, 5], gap = 2, boost = 1`

**Output:** `10`

With a boost of 1 there is no gain from going digital, so build two normal billboards.

</div>

<div class="card">

### Example 3

**Input:** `positions = [1, 3], revenue = [5, 5], gap = 2, boost = 3`

**Output:** `15`

One digital billboard earns 15, more than two normal ones.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/maximum-billboard-revenue/)

</aside>

## Key Insight

Without the digital option this is a classic choice DP: for each city, skip it, or take it and add the best plan among cities far enough to the left.

A digital billboard splits the line. Everything on its left must be at least `2 * gap` away, and so must everything on its right. The two sides are then at least `4 * gap` apart, so they never affect each other and can be optimised separately.

<aside class="warning">

**Common mistake: making the best city digital in the normal plan** Finding the best normal plan first and then upgrading one city fails. The digital billboard needs more space, so its neighbours may no longer be allowed, and a city outside the normal plan can be the better choice.

</aside>

## Solution

### Steps

1. `left[i]` is the best normal revenue using only the first `i` cities.
2. `right[i]` is the best normal revenue using cities from `i` to the end.
3. Use binary search on `positions` to find the last city that is far enough to the left, or the first one far enough to the right.
4. Start the answer with `left[n]`, the plan with no digital billboard.
5. For each city, compute `boost * revenue[i]` plus the matching left and right values, and keep the maximum.

### Code

<!-- code: 1-solution -->

### Why It Works

Every plan has either no digital billboard or exactly one. The first case is `left[n]`. In the second, the digital city is one of the `n` we try, and the best partners on each side are exactly what the two tables store.

### Complexity

| Time | Space |
| --- | --- |
| O(n log n) | O(n) |

There are four binary searches per city. Totals can be larger than 10<sup>10</sup>, so use 64-bit integers.

## Step-by-Step Example

Take `positions = [1,4,8,10]`, `revenue = [2,6,5,4]`, `gap = 3`, `boost = 2`. The best plan without a digital billboard earns 13.

| Digital city | Own revenue | Best on the left | Best on the right | Total |
| --- | --- | --- | --- | --- |
| 1 | 4 | 0 | 5 | 9 |
| 4 | 12 | 0 | 4 | 16 |
| 8 | 10 | 2 | 0 | 12 |
| 10 | 8 | 8 | 0 | 16 |

## Brute Force: Try Every Set of Cities

Test every subset, with no digital billboard and with each member as the digital one. This is fine for about 12 cities.

<!-- code: 2-python-version -->

**Time:** O(2ⁿ × n³). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,497 small inputs and checked against a separate brute-force solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `positions = [5], revenue = [7], gap = 1, boost = 3` | `21` | A single city is simply digital |
| `positions = [1, 2, 3], revenue = [4, 9, 4], gap = 1, boost = 1` | `17` | A boost of 1 never helps |
| `positions = [1, 2, 3], revenue = [4, 9, 4], gap = 2, boost = 1` | `9` | Only cities 1 and 3 fit together, but 9 alone is better |
| `positions = [1, 100000], revenue = [100000, 100000], gap = 50000, boost = 100000` | `10000000000` | Large values need 64-bit integers |

## FAQs

<details>
<summary>Can a DP with two states replace the two tables?</summary>

Yes, one state for "digital used" and one for "not used" also works, but the transition after a digital billboard needs extra care. Prefix and suffix tables are easier to get right.

</details>

<details>
<summary>Why is the gap 2 * gap on both sides?</summary>

The rule applies between the digital billboard and every other one, whether it is to the left or the right.

</details>

<details>
<summary>Is a digital billboard always worth using?</summary>

No. It needs more space, so it can push out several normal ones. That is why the answer starts with the normal plan.

</details>

<details>
<summary>Can binary search be avoided?</summary>

Yes. Positions are sorted, so moving pointers would reduce the time to O(n).

</details>

## Related Problems

- [4141. Longest Subsequence With Prime Differences II](/Leetcode/4141-longest-subsequence-with-prime-differences-ii.html): an array DP that looks back at earlier choices.
- [4113. Game of Divisible Sums](/Leetcode/4113-game-of-divisible-sums.html): a DP that chooses between two moves.
- [3732. Maximum Product of Three Elements After One Replacement](/Leetcode/3732-maximum-product-of-three-elements-after-one-replacement.html): uses the best values on both sides of a choice.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
