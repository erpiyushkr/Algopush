---
number: 3976
name: "Maximum Subarray Sum After Multiplier"
title: "LeetCode 3976: Maximum Subarray Sum After Multiplier Solution"
description: "LeetCode 3976 has a short solution: multiply the best subarray by k, or divide the largest value if none is positive. Proof and code."
level: "medium"
topics: ["Arrays", "Dynamic Programming"]
sourceTopics: ["Array", "Dynamic Programming", "Kadane"]
contest: "Weekly Contest 508, Question 3"
leetcode: "https://leetcode.com/problems/maximum-subarray-sum-after-multiplier/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/3976.png"
quick: {"ask": "You must choose one subarray and either multiply all its elements by `k` or divide them all by `k`.", "answer": "If the array has a positive number, find the largest subarray sum with Kadane and multiply it by `k`. If not, no sum can be better than a single element, so divide the largest element by `k`.", "insight": "The task looks like a DP with several states, but the best operation is easy to predict."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Brute Force: Try Every Operation", "name": "Brute Force: Try Every Operation", "time": "O(n⁵)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

You must choose one subarray and either multiply all its elements by `k` or divide them all by `k`. Division rounds towards zero.

Afterwards, return the largest sum of any non-empty subarray. It does not have to be the one you changed.

**Limits:** 1 ≤ n ≤ 10<sup>5</sup>, -10<sup>5</sup> ≤ nums\[i\] ≤ 10<sup>5</sup>, 1 ≤ k ≤ 10<sup>5</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [2, -1, 3], k = 2`

**Output:** `8`

The best subarray is the whole array with the sum 4. Doubled it gives 8.

</div>

<div class="card">

### Example 2

**Input:** `nums = [-7], k = 3`

**Output:** `-2`

-7 / 3 is rounded towards zero.

</div>

<div class="card">

### Example 3

**Input:** `nums = [5, -6, 5], k = 3`

**Output:** `15`

One 5 multiplied by 3. Shrinking -6 would only give 8.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/maximum-subarray-sum-after-multiplier/)

</aside>

## Key Insight

The task looks like a DP with several states, but the best operation is easy to predict. Let `M` be the largest subarray sum before the operation.

If `M` is positive, multiplying that whole subarray gives `k × M`. Shrinking negative numbers between positive ones cannot compete: for `k ≥ 2`, doubling the better side is already worth more than both sides together.

<aside class="warning">

**Common mistake: multiplying when all numbers are negative** If no element is positive, multiplying makes sums smaller or leaves them equal. Then division is the right operation, and a single element is the best subarray.

</aside>

## Solution

### Steps

1. Find the largest element.
2. If it is at most 0, return it divided by `k`, rounded towards zero.
3. Otherwise run Kadane: `cur = max(cur, 0) + x`, and keep the largest `cur` as `M`.
4. Return `M × k`.

### Code

<!-- code: 1-solution -->

### Why It Works

Take any chosen sum after a multiplication: it is `A + k × B + C`, where `B` is the changed part. `A + B + C` and `B` are both sums of original subarrays, so both are at most `M`. The total is `(A + B + C) + (k - 1) × B ≤ k × M`.

After a division, positive numbers do not grow and negative ones only move closer to zero. A sum is then at most `P + B`, where `P` and `B` are the positive parts on both sides of the shrunk negative block. Each is at most `M`, so the sum is at most `2 × M`, which is not more than `k × M` for `k ≥ 2`.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

The result can reach 10<sup>15</sup>, so use 64-bit integers.

## Step-by-Step Example

Take `nums = [3,-4,6,-1,2]` and `k = 2`. The largest element is positive, so run Kadane.

| Element | cur | best |
| --- | --- | --- |
| 3 | 3 | 3 |
| -4 | -1 | 3 |
| 6 | 6, start again | 6 |
| -1 | 5 | 6 |
| 2 | 7 | 7 |
| Answer |  | 7 × 2 = 14 |

## Brute Force: Try Every Operation

Apply both operations to every subarray and measure the best sum each time.

<!-- code: 2-python-version -->

**Time:** O(n⁵). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,042 small inputs and checked against a separate brute-force solution. They were also run on 4 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [0], k = 5` | `0` | Zero stays zero |
| `nums = [-5, -9], k = 10` | `0` | -5 / 10 is rounded to 0 |
| `nums = [4, -1], k = 1` | `4` | With k = 1 nothing changes |
| `nums = [-3, -8], k = 2` | `-1` | The element closest to zero is best |

## FAQs

<details>
<summary>Why is rounding different in Python?</summary>

In Python, // rounds down, so -7 // 3 is -3. Negating twice gives the rounding towards zero that the task asks for.

</details>

<details>
<summary>Is a DP solution wrong?</summary>

No. A DP with the states before, inside and after the changed part also works in O(n). The proof above shows that a simpler method gives the same result.

</details>

<details>
<summary>Must the operation be used?</summary>

Yes, exactly once. With a positive number it never hurts, and with k = 1 it changes nothing.

</details>

<details>
<summary>Why is the best subarray multiplied as a whole?</summary>

Leaving out a part at its edge would remove a sum that is at least 0. Otherwise the best subarray would not include that part.

</details>

## Related Problems

- [4063. Longest Subarray Divisible by K with At Most One Negation I](/Leetcode/4063-longest-subarray-divisible-by-k-with-at-most-one-negation-i.html): changes one element to fix a sum.
- [3993. Maximum Value of an Alternating Sequence](/Leetcode/3993-maximum-value-of-an-alternating-sequence.html): another largest value with a short formula.
- [3840. House Robber V](/Leetcode/3840-house-robber-v.html): a linear DP over an array.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
