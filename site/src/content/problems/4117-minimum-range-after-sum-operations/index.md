---
number: 4117
name: "Minimum Range After Sum Operations"
title: "LeetCode 4117: Minimum Range After Sum Operations Solution"
description: "LeetCode 4117 has a one-line answer: compare the starting range with the middle value. See the proof, examples and tested C++, Java, Python code."
level: "medium"
topics: ["Mathematics", "Sorting"]
sourceTopics: ["Math", "Sorting"]
contest: "Biweekly Contest 196, Question 2"
leetcode: "https://leetcode.com/problems/minimum-range-after-sum-operations/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4117.png"
quick: {"ask": "You have three positive integers. Return the smallest range you can reach.", "answer": "Sort the three numbers as `low ≤ mid ≤ high`. The answer is the smaller of `high - low` (do nothing) and `mid` (replace the largest number once).", "insight": "After any operation, the three numbers are `x`, `y` and `x + y`."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(1)", "space": "O(1)"}, {"heading": "Brute Force: Explore Reachable Triples", "name": "Brute Force: Explore Reachable Triples", "time": "", "space": ""}]
player: "table"
---

## The Problem in Brief

You have three positive integers. In one operation, you replace one of them with the sum of the other two, and you can repeat this as often as you like.

The range is the largest number minus the smallest. Return the smallest range you can reach.

**Limits:** 1 ≤ a, b, c ≤ 100.

<div class="cards">

<div class="card">

### Example 1

**Input:** `a = 20, b = 3, c = 4`

**Output:** `4`

Replace 20 with 3 + 4 = 7. The numbers 7, 3 and 4 have range 4.

</div>

<div class="card">

### Example 2

**Input:** `a = 10, b = 12, c = 11`

**Output:** `2`

Doing nothing is best.

</div>

<div class="card">

### Example 3

**Input:** `a = 1, b = 1, c = 50`

**Output:** `1`

Replace 50 with 2, giving 1, 1 and 2.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimum-range-after-sum-operations/)

</aside>

## Key Insight

After any operation, the three numbers are `x`, `y` and `x + y`. The largest is `x + y` and the smallest is `min(x, y)`, so the range is exactly `max(x, y)`.

So one operation gives a range equal to the larger of the two numbers you keep. Keeping the two smallest numbers makes that as small as possible, and the result is the middle value.

<aside class="warning">

**Common mistake: simulating many operations** It is tempting to keep going in case the numbers settle. They cannot. Once an operation has been made, the numbers never get smaller, so extra operations only match or increase the range.

</aside>

## Solution

### Steps

1. Sort the three numbers.
2. Compute the range without any operation, `high - low`.
3. Compute the best range after one operation, `mid`.
4. Return the smaller value.

### Code

<!-- code: 1-solution -->

### Why It Works

After the first operation the numbers are `x`, `y`, `x + y`. A second operation either recreates the same three numbers or keeps `x + y` as one of the pair. In that case the new range is `x + y`, which is larger than `max(x, y)`.

So nothing beats either doing nothing or doing exactly one operation.

### Complexity

| Time | Space |
| --- | --- |
| O(1) | O(1) |

Only three numbers are sorted.

## Step-by-Step Example

Take `a = 5`, `b = 30`, `c = 9`.

| Option | Numbers | Range |
| --- | --- | --- |
| Do nothing | 5, 30, 9 | 25 |
| Replace 30 | 5, 14, 9 | 9 |
| Replace 9 | 5, 30, 35 | 30 |
| Replace 5 | 39, 30, 9 | 30 |
| Best |  | 9, the middle value |

## Brute Force: Explore Reachable Triples

Generate every triple reachable without passing a size limit and keep the smallest range. This confirms the proof without relying on it.

<!-- code: 2-python-version -->

**Time:** Depends on the limit. **Space:** Depends on the limit.

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,731 small inputs and checked against a separate brute-force solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `a = 3, b = 3, c = 3` | `0` | Already equal |
| `a = 1, b = 1, c = 2` | `1` | Doing nothing and one operation tie |
| `a = 100, b = 1, c = 100` | `99` | Replacing either 100 gives 101, so the range stays high |
| `a = 1, b = 2, c = 3` | `2` | The largest is already the sum of the others |

## FAQs

<details>
<summary>Can the range become 0 when the numbers differ?</summary>

No. After an operation the range is max(x, y), which is at least 1. Zero is only possible when all three start equal.

</details>

<details>
<summary>Why replace the largest number?</summary>

The range after an operation is the larger of the two kept numbers. Dropping the largest number minimises it.

</details>

<details>
<summary>Does the solution work for very large numbers?</summary>

Yes, because no sums are calculated. Only a subtraction and a comparison are needed.

</details>

<details>
<summary>What if zero or negative numbers were allowed?</summary>

The proof relies on positive numbers, so it would have to be worked out again.

</details>

## Related Problems

- [4130. Time Needed to Receive Candy](/Leetcode/4130-time-needed-to-receive-candy.html): another simulation that collapses into a formula.
- [4098. Minimize the Maximum Value of GCD-Connected Array](/Leetcode/4098-minimize-the-maximum-value-of-gcd-connected-array.html): a closed-form answer found by looking at the smallest step.
- [4121. Minimum Cost to Make All Array Elements Equal](/Leetcode/4121-minimum-cost-to-make-all-array-elements-equal.html): another problem about changing values at the lowest cost.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
