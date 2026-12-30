---
number: 3919
name: "Minimum Cost to Move Between Indices"
title: "LeetCode 3919: Minimum Cost to Move Between Indices Solution"
description: "LeetCode 3919: moving step by step is always optimal, so two prefix sums answer each query in O(1). C++, Java and Python with examples."
level: "medium"
topics: ["Arrays", "Prefix Sum", "Greedy"]
sourceTopics: ["Array", "Prefix Sum", "Greedy"]
contest: "Weekly Contest 500, Question 3"
leetcode: "https://leetcode.com/problems/minimum-cost-to-move-between-indices/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/3919.png"
quick: {"ask": "The array is strictly increasing. For each query `[l, r]`, return the smallest cost to get from `l` to `r`.", "answer": "It is never worse to move from neighbour to neighbour. A step costs 1 if it goes to the closest index, otherwise the difference of the values. Build one prefix sum for moving right and one for moving left.", "insight": "A long jump costs the difference of the values."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n + q)", "space": "O(n)"}, {"heading": "Brute Force: Shortest Paths", "name": "Brute Force: Shortest Paths", "time": "O(n³ + q)", "space": "O(n²)"}]
player: "table"
---

## The Problem in Brief

The array is strictly increasing. From an index you can jump to any other index for the difference of the two values, or to your closest neighbour for 1. If both neighbours are equally close, the left one is the closest.

For each query `[l, r]`, return the smallest cost to get from `l` to `r`.

**Limits:** 2 ≤ n ≤ 10<sup>5</sup>, up to 10<sup>5</sup> queries, -10<sup>9</sup> ≤ nums\[i\] ≤ 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [1, 4, 5, 9], queries = [[0, 3], [3, 0]]`

**Output:** `[6, 5]`

To the right: 1 + 1 + 4. To the left: 1 + 1 + 3.

</div>

<div class="card">

### Example 2

**Input:** `nums = [2, 9], queries = [[0, 1], [1, 0]]`

**Output:** `[1, 1]`

With two elements each is the closest of the other.

</div>

<div class="card">

### Example 3

**Input:** `nums = [0, 3, 6], queries = [[1, 2], [1, 0]]`

**Output:** `[3, 1]`

Both neighbours are 3 away, so the left one counts as closest.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimum-cost-to-move-between-indices/)

</aside>

## Key Insight

A long jump costs the difference of the values. In a sorted array this is the sum of all differences in between. So a jump can be replaced by single steps for the same price, and some of these steps may cost only 1.

The cost of a step depends on its direction. Index 1 may be the closest of index 0, while the closest of index 1 is index 2. So we need separate sums for both directions.

<aside class="warning">

**Common mistake: using one prefix sum for both directions** Moving from `i` to `i + 1` can cost 1 while the way back costs more. The two directions have different answers, as the first example shows.

</aside>

## Solution

### Steps

1. For each index find its closest neighbour. A tie goes to the left.
2. `right[i + 1] = right[i] + cost(i → i + 1)`, where the cost is 1 if `i + 1` is the closest of `i`, otherwise the difference.
3. `left[i + 1] = left[i] + cost(i + 1 → i)` in the same way.
4. For `l ≤ r`, the answer is `right[r] - right[l]`. Otherwise it is `left[l] - left[r]`.

### Code

<!-- code: 1-solution -->

### Why It Works

To get from `l` to `r`, every gap between neighbours has to be crossed at least once in that direction. A jump pays the full difference for each gap, and a closest move pays 1 for one gap. The cheapest way to cross a gap is therefore the step cost, and walking directly pays it exactly once per gap.

### Complexity

| Time | Space |
| --- | --- |
| O(n + q) | O(n) |

The total of all differences is at most 2 × 10<sup>9</sup>, so it fits into a signed 32-bit integer.

## Step-by-Step Example

Take `nums = [1,4,5,9]`. The closest indices are 1, 2, 1 and 2.

| Gap | Difference | Cost to the right | Cost to the left |
| --- | --- | --- | --- |
| 0 and 1 | 3 | 1 | 3 |
| 1 and 2 | 1 | 1 | 1 |
| 2 and 3 | 4 | 4 | 1 |
| Total |  | 6 | 5 |

## Brute Force: Shortest Paths

Build the full table of direct costs and improve it with Floyd-Warshall. It makes no assumption about the best route.

<!-- code: 2-python-version -->

**Time:** O(n³ + q). **Space:** O(n²).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 807 small inputs and checked against a separate brute-force solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [1, 2], queries = [[0, 0]]` | `[0]` | Start and target are equal |
| `nums = [1, 3, 5], queries = [[1, 2]]` | `[2]` | A tie goes to the left, so moving right costs 2 |
| `nums = [-5, 0, 1], queries = [[0, 2]]` | `[2]` | Negative values |
| `nums = [1, 2, 3], queries = [[0, 2], [2, 0]]` | `[2, 2]` | With differences of 1 the direction does not matter |

## FAQs

<details>
<summary>Why is gap < used on one side and gap <= on the other?</summary>

It is the tie rule. If both neighbours are equally far away, the smaller index is the closest. So going left wins a tie and going right loses it.

</details>

<details>
<summary>Can a detour in the wrong direction help?</summary>

No. It crosses extra gaps and still has to cross all gaps between l and r.

</details>

<details>
<summary>Why does the first index always go right for 1?</summary>

It has only one neighbour, so that neighbour is its closest index. The same holds for the last index going left.

</details>

<details>
<summary>What is Floyd-Warshall?</summary>

It is an algorithm for shortest paths between all pairs of nodes. It tests every node as a middle stop.

</details>

## Related Problems

- [3970. Shortest Path With At Most K Consecutive Identical Characters](/Leetcode/3970-shortest-path-with-at-most-k-consecutive-identical-characters.html): finds the cheapest valid route in a graph.
- [3914. Minimum Operations to Make Array Non Decreasing](/Leetcode/3914-minimum-operations-to-make-array-non-decreasing.html): adds up differences of neighbours.
- [3542. Minimum Operations to Convert All Elements to Zero](/Leetcode/3542-minimum-operations-to-convert-all-elements-to-zero.html): uses the order of neighbouring values.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
