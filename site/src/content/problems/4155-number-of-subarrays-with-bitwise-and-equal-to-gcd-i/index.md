---
number: 4155
name: "Number of Subarrays With Bitwise AND Equal to GCD I"
title: "LeetCode 4155: Number of Subarrays With Bitwise AND Equal to GCD I"
description: "LeetCode 4155: for each right end, keep the few different AND and GCD values with their counts. O(n log² M) solution in C++, Java and Python with proof."
level: "medium"
topics: ["Arrays", "Bit Manipulation", "Mathematics"]
sourceTopics: ["Array", "Bit Manipulation", "Number Theory"]
contest: "Weekly Contest 534, Question 3"
leetcode: "https://leetcode.com/problems/number-of-subarrays-with-bitwise-and-equal-to-gcd-i/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4155.png"
quick: {"ask": "Count the subarrays whose bitwise AND of all elements equals their greatest common divisor.", "answer": "Go through the right ends. For all subarrays that end there, AND and GCD take only a few different values, so keep them as groups with a count. Add the size of every group whose two values are equal.", "insight": "When a subarray grows, its AND can only lose bits and its GCD can only drop to a divisor."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n log² M)", "space": "O(log M)"}, {"heading": "Brute Force: Check Every Subarray", "name": "Check Every Subarray", "note": "Brute force", "time": "O(n² log M)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

You get an array of positive integers. For a subarray, calculate the bitwise AND of all its elements and their greatest common divisor.

Return how many subarrays have the same result for both.

**Limits:** 1 ≤ n ≤ 10<sup>5</sup>, 1 ≤ nums\[i\] ≤ 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [4, 6]`

**Output:** `2`

Both single elements count. Together the AND is 4 but the GCD is 2.

</div>

<div class="card">

### Example 2

**Input:** `nums = [6, 10]`

**Output:** `3`

Here 6 AND 10 is 2, and the GCD is 2 as well.

</div>

<div class="card">

### Example 3

**Input:** `nums = [5, 5]`

**Output:** `3`

Equal elements always work.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/number-of-subarrays-with-bitwise-and-equal-to-gcd-i/)

</aside>

## Key Insight

Fix the right end and let the left end move away from it. The AND can only lose bits, so it changes at most 30 times. The GCD always changes to a proper divisor, which is at most half as big, so it also changes at most 30 times.

This means that all subarrays with the same right end fall into at most about 60 groups with the same pair of values. We keep the groups and their sizes instead of the subarrays.

<aside class="warning">

**Common mistake: expecting the common value to be the minimum** In `[6, 10]` both results are 2, and 2 is not in the array. A solution that searches for the smallest element misses such subarrays.

</aside>

## Solution

### Steps

1. Keep a list of groups (AND, GCD, count) for the subarrays that end at the previous element.
2. For a new element `x`, update every group: AND with `x`, GCD with `x`.
3. Join neighbouring groups that now have the same two values.
4. Add the new subarray that contains only `x`.
5. Add the counts of all groups where AND equals GCD.

### Code

<!-- code: 1-solution -->

### Why It Works

Every subarray that ends at `x` is either `x` alone or an older subarray with `x` added, so the list always covers all of them exactly once. Joining groups changes only how they are stored, not how many subarrays they stand for.

### Complexity

| Time | Space |
| --- | --- |
| O(n log² M) | O(log M) |

M is the largest value. There are O(log M) groups per element, and each needs one GCD.

## Step-by-Step Example

Take `nums = [6, 10, 2, 8]`.

| Element | Groups (AND, GCD) × count | Equal pairs | Total |
| --- | --- | --- | --- |
| 6 | (6, 6) × 1 | 1 | 1 |
| 10 | (2, 2) × 1, (10, 10) × 1 | 2 | 3 |
| 2 | (2, 2) × 3 | 3 | 6 |
| 8 | (0, 2) × 3, (8, 8) × 1 | 1 | 7 |

At the last element three subarrays share one group and are rejected together.

## Brute Force: Check Every Subarray

Fix the left end and extend to the right while updating both values. This is fine for about a thousand elements, but not for 100,000.

<!-- code: 2-python-version -->

**Time:** O(n² log M). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 818 small inputs and checked against a separate simple solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [7]` | `1` | A single element equals both results |
| `nums = [1, 2]` | `2` | The AND is 0, and a GCD is never 0 |
| `nums = [3, 3, 3, 3]` | `10` | All subarrays count |

## FAQs

<details>
<summary>Can AND and GCD be equal if the AND is 0?</summary>

No. All numbers are positive, so the GCD is at least 1. Groups with AND 0 can never count again, but they can stay in the list without harm.

</details>

<details>
<summary>Why is it enough to join neighbouring groups?</summary>

Both values only go down as the left end moves away. Equal pairs therefore always stand next to each other.

</details>

<details>
<summary>Does the answer fit into 32 bits?</summary>

Not always. With 100,000 equal elements there are about 5 × 10<sup>9</sup> subarrays, so use a 64-bit number.

</details>

## Related Problems

- [898. Bitwise ORs of Subarrays](/Leetcode/898-bitwise-ors-of-subarrays.html): groups the OR values of subarrays in the same way.
- [2419. Longest Subarray With Maximum Bitwise AND](/Leetcode/2419-longest-subarray-with-maximum-bitwise-and.html): asks for the longest subarray with the largest AND.
- [4089. Count Subarrays With Loose Bounds](/Leetcode/4089-count-subarrays-with-loose-bounds.html): counts subarrays by their right end.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
