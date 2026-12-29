---
number: 4062
name: "Transform Array Using Pair Operations"
title: "LeetCode 4062: Transform Array Using Pair Operations Solution"
description: "LeetCode 4062: the operation never changes the total, and any array with the same total is reachable. Proof and C++, Java, Python code."
level: "medium"
topics: ["Arrays", "Mathematics"]
sourceTopics: ["Array", "Math", "Brainteaser"]
contest: "Biweekly Contest 192, Question 2"
leetcode: "https://leetcode.com/problems/transform-array-using-pair-operations/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/components/logo.png"
quick: {"ask": "An operation picks two positions `i` and `j` and any integer `delta`. Return whether `source` can be turned into `target` with any number of operations.", "answer": "An operation only moves value between two positions, so the total never changes. With the same total, every target can be reached. Compare the two sums.", "insight": "Before the operation the two positions hold `a + b`."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Alternative: Perform the Operations", "name": "Perform the Operations", "note": "Alternative", "time": "O(n)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

An operation picks two positions `i` and `j` and any integer `delta`. Position `j` becomes `delta`, and position `i` receives whatever is needed to keep the sum of the two the same.

Return whether `source` can be turned into `target` with any number of operations.

**Limits:** 2 ≤ n ≤ 10<sup>5</sup>, -10<sup>9</sup> ≤ values ≤ 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `source = [4, 1], target = [2, 3]`

**Output:** `true`

Both arrays have the sum 5.

</div>

<div class="card">

### Example 2

**Input:** `source = [1, 1], target = [1, 2]`

**Output:** `false`

The sums are 2 and 3.

</div>

<div class="card">

### Example 3

**Input:** `source = [7, 7, 7], target = [0, 0, 21]`

**Output:** `true`

All the value moves to the last position.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/transform-array-using-pair-operations/)

</aside>

## Key Insight

Before the operation the two positions hold `a + b`. Afterwards they hold `(a + b - delta) + delta`, which is the same. So the total of the whole array is an invariant: a quantity that no operation can change.

Because `delta` can be any integer, one operation can set a position to exactly the value we want. The difference moves to another position.

<aside class="warning">

**Common mistake: comparing sorted arrays or single values** The operation is much more powerful than a swap. `[4,1]` and `[2,3]` share no value, but one operation is enough. Only the totals decide.

</aside>

## Solution

### Steps

1. Add up all values of `source` in a 64-bit integer.
2. Add up all values of `target`.
3. Return whether the two sums are equal.

### Code

<!-- code: 1-solution -->

### Why It Works

If the sums differ, the invariant shows that the target is out of reach. If they are equal, fix the positions from left to right: set position `i` to `target[i]` and let position `i + 1` take the difference. After `n - 1` operations all positions except the last are correct. The last one is correct as well, because the totals match.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

The sums can reach 10<sup>14</sup> in absolute value, so 32-bit integers are not enough.

## Step-by-Step Example

Take `source = [3,8,2]` and `target = [6,1,6]`. Both sums are 13.

| Operation | Array after it |
| --- | --- |
| Start | \[3, 8, 2\] |
| Set index 0 to 6, index 1 takes 3 + 8 - 6 = 5 | \[6, 5, 2\] |
| Set index 1 to 1, index 2 takes 5 + 2 - 1 = 6 | \[6, 1, 6\] |
| Compare | Equal to target, so return true |

## Alternative: Perform the Operations

This version really carries out the `n - 1` operations from the proof. It fixes one position at a time and checks the last one.

<!-- code: 2-python-version -->

**Time:** O(n). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,078 small inputs and checked against a separate brute-force solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `source = [5, 5], target = [5, 5]` | `true` | Zero operations are allowed |
| `source = [0, 0], target = [-3, 3]` | `true` | Values can become negative |
| `source = [1000000000, 1000000000], target = [1000000000, 999999999]` | `false` | The sums differ by 1 only |
| `source = [1, 2, 3], target = [3, 2, 1]` | `true` | A permutation always works |

## FAQs

<details>
<summary>What is an invariant?</summary>

It is a value that stays the same whatever operations you perform. If start and goal have different invariants, the goal is impossible.

</details>

<details>
<summary>Is the equal sum also sufficient?</summary>

Yes, and that needs its own argument. The step-by-step construction above shows how to reach any target with the same sum.

</details>

<details>
<summary>How many operations are needed at most?</summary>

n - 1. Each one fixes a position for good, and the last position then fits automatically.

</details>

<details>
<summary>Why does the array need at least two elements?</summary>

An operation needs two different indices. With one element nothing could change, and the arrays would have to be equal.

</details>

## Related Problems

- [4132. Valid Prefix Sum Rearrangement](/Leetcode/4132-valid-prefix-sum-rearrangement.html): also reasons about sums after moving values.
- [3024. Type of Triangle](/Leetcode/3024-type-of-triangle.html): reasoning about three numbers with a sort.
- [3914. Minimum Operations to Make Array Non Decreasing](/Leetcode/3914-minimum-operations-to-make-array-non-decreasing.html): finds the lowest cost to reach a goal.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
