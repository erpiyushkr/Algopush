---
number: 4132
name: "Valid Prefix Sum Rearrangement"
title: "LeetCode 4132: Valid Prefix Sum Rearrangement Solution"
description: "LeetCode 4132 in O(n): with positive numbers at most one prefix sum can equal k, so one swap is enough. Proof plus tested C++, Java, Python code."
level: "medium"
topics: ["Arrays", "Prefix Sum", "Greedy"]
sourceTopics: ["Array", "Prefix Sum", "Greedy"]
contest: "Biweekly Contest 197, Question 3"
leetcode: "https://leetcode.com/problems/valid-prefix-sum-rearrangement/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4132.png"
quick: {"ask": "Rearrange `nums` so that no prefix sum equals `k`. Return any arrangement that works, or an empty array if there is none.", "answer": "All numbers are positive, so prefix sums keep growing and at most one can equal `k`. Find it and fix it with a single swap of two different values.", "insight": "Because every number is at least 1, prefix sums strictly increase."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Brute Force: Try Every Order", "name": "Brute Force: Try Every Order", "time": "O(n! × n)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

Rearrange `nums` so that no prefix sum equals `k`. A prefix sum is the total of the first few elements, and the sum of the whole array counts too.

Return any arrangement that works, or an empty array if there is none.

**Limits:** 1 ≤ n ≤ 10<sup>5</sup>, 1 ≤ nums\[i\] ≤ 10<sup>9</sup>, 1 ≤ k ≤ 10<sup>14</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [2, 3, 4], k = 5`

**Output:** `[2, 4, 3]`

The original order hits 5 after two elements. The new prefix sums are 2, 6 and 9.

</div>

<div class="card">

### Example 2

**Input:** `nums = [1, 2], k = 3`

**Output:** `[]`

The whole array always sums to 3.

</div>

<div class="card">

### Example 3

**Input:** `nums = [2, 2, 2], k = 4`

**Output:** `[]`

All values are equal, so every order gives the prefix sums 2, 4 and 6.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/valid-prefix-sum-rearrangement/)

</aside>

## Key Insight

Because every number is at least 1, prefix sums strictly increase. So at most one prefix, ending at some index `i`, can equal `k`.

If that is the full array, nothing can be done. Otherwise, change the sum of the first `i + 1` elements by swapping one of them with a different value from further right.

<aside class="warning">

**Common mistake: sorting and hoping** Sorted order can hit `k` just like any other. For \[1, 2, 3, 4\] with `k = 6`, ascending order gives 1, 3, 6. Descending order has the same problem for other values of `k`. You need a repair step, not a fixed order.

</aside>

## Solution

### Steps

1. If the total equals `k`, return an empty array.
2. Find index `i` where the prefix sum equals `k`. If there is none, return `nums` unchanged.
3. Look right of `i` for the first value different from `nums[i]` and swap the two.
4. If all values on the right equal `nums[i]`, look left for a different value and swap it with `nums[i + 1]`.
5. If every value is the same, return an empty array.

### Code

<!-- code: 1-solution -->

### Why It Works

**Swap to the right.** Let `x = nums[i]` and let `y` be the first different value after it. The sum up to `i` becomes `k - x + y`, which is not `k`. All values between them equal `x`, so the next prefix sum is `k + y`, already above `k`. The prefix before `i` is still `k - x`.

**Swap from the left.** A smaller or larger `y` moves to position `i + 1` and `x` takes its place. The sum up to `i` becomes `k - y + x`, not `k`. The one before it is `k - y`, below `k`, and the next is `k + x`, above it.

In both cases, sums only increase, so no other prefix can equal `k`.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

One pass finds the problem index and another finds the swap. Totals reach 10<sup>14</sup>, so use 64-bit integers.

## Step-by-Step Example

Take `nums = [1,3,3]` and `k = 4`. Here the first search finds nothing, so the second one is needed.

| Step | What happens |
| --- | --- |
| Prefix sums | 1, 4, 7. The sum hits 4 at index 1 |
| Look right | Index 2 is also 3, so no different value |
| Look left | Index 0 holds 1, which is different |
| Swap index 0 with index 2 | \[3, 3, 1\] |
| New prefix sums | 3, 6, 7. None is 4 |

## Brute Force: Try Every Order

Go through all permutations and return the first valid one. Its answer can differ from the fast version, so a test should check that both agree on whether an answer exists and that the fast answer is valid.

<!-- code: 2-python-version -->

**Time:** O(n! × n). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 789 small inputs and checked against a separate brute-force solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [5], k = 5` | `[]` | One element equal to k |
| `nums = [5], k = 3` | `[5]` | k is never reached |
| `nums = [1, 1, 1, 1], k = 2` | `[]` | All equal and k is a multiple |
| `nums = [2, 2, 2], k = 3` | `[2, 2, 2]` | All equal, but the sums jump over 3 |

## FAQs

<details>
<summary>Why does the proof need positive numbers?</summary>

With zeros or negative numbers, several prefixes could equal k and one swap might not be enough.

</details>

<details>
<summary>Will LeetCode accept a different order from the example?</summary>

Yes. The problem accepts any valid arrangement.

</details>

<details>
<summary>Why swap with the first different value and not any different value?</summary>

If you skipped to a later one, a smaller y could make a later prefix equal k. Choosing the first one guarantees that the values between are all equal to x.

</details>

<details>
<summary>Is the empty array ever returned by mistake?</summary>

Only two cases have no answer: the total equals k, or all values are equal and k is a multiple of that value within the array.

</details>

## Related Problems

- [4107. Count Valid Suffix Sorts I](/Leetcode/4107-count-valid-suffix-sorts-i.html): compares arrays through their prefixes.
- [3566. Partition Array into Two Equal Product Subsets](/Leetcode/3566-partition-array-into-two-equal-product-subsets.html): splits numbers to reach an exact target.
- [3432. Count Partitions with Even Sum Difference](/Leetcode/3432-count-partitions-with-even-sum-difference.html): uses the total to settle every split at once.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
