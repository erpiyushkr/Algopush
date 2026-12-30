---
number: 4111
name: "Count Consistent Subarrays I"
title: "LeetCode 4111: Count Consistent Subarrays I Solution"
description: "LeetCode 4111 solved in O(n²): extend each subarray while updating its bitwise AND and minimum together. Tested C++, Java and Python code."
level: "easy"
topics: ["Arrays", "Bit Manipulation", "Simulation"]
sourceTopics: ["Array", "Bit Manipulation", "Enumeration"]
contest: "Weekly Contest 528, Question 1"
leetcode: "https://leetcode.com/problems/count-consistent-subarrays-i/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4111.png"
quick: {"ask": "Call a subarray consistent when the bitwise AND of all its values equals its smallest value. Count the consistent subarrays of `nums`.", "answer": "Fix the left end and move the right end. Both the bitwise AND and the minimum can be updated in constant time, so no subarray has to be scanned again.", "insight": "The bitwise AND of a group can never be larger than its minimum, because AND only removes bits."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n²)", "space": "O(1)"}, {"heading": "Alternative: Check the Bits of the Minimum", "name": "Check the Bits of the Minimum", "note": "Alternative", "time": "O(n³)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

Call a subarray consistent when the bitwise AND of all its values equals its smallest value. Count the consistent subarrays of `nums`.

**Limits:** 1 ≤ n ≤ 100, 0 ≤ nums\[i\] ≤ 100.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [6, 2, 3]`

**Output:** `6`

All six subarrays work. The AND of 6, 2 and 3 is 2, which is also the minimum.

</div>

<div class="card">

### Example 2

**Input:** `nums = [4, 3]`

**Output:** `2`

Only the single values work, because 4 AND 3 is 0 and the minimum is 3.

</div>

<div class="card">

### Example 3

**Input:** `nums = [7, 5, 6]`

**Output:** `4`

The three single values and \[7, 5\] work. Both \[5, 6\] and the full array have AND 4 but minimum 5.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/count-consistent-subarrays-i/)

</aside>

## Key Insight

The bitwise AND of a group can never be larger than its minimum, because AND only removes bits.

The two are equal exactly when every bit of the minimum is present in every other value. For 2 (binary 10), the values 6 (110) and 3 (11) both contain that bit, so the group is consistent.

<aside class="warning">

**Common mistake: stopping at the first failure** A subarray that fails can become consistent again when it grows. For \[2, 1\], the AND is 0 and the minimum is 1, so it fails. Add a 0 and both become 0. Always check every right end.

</aside>

## Solution

### Steps

1. For each left end `l`, start with `both = nums[l]` and `low = nums[l]`.
2. For each right end `r` from `l`, set `both &= nums[r]` and `low = min(low, nums[r])`.
3. Add 1 to the answer when `both == low`.

### Code

<!-- code: 1-solution -->

### Why It Works

Every subarray is visited once, identified by its two ends. AND and minimum are both built one value at a time, so the running values are always exact for the current subarray.

### Complexity

| Time | Space |
| --- | --- |
| O(n²) | O(1) |

With n = 100 there are only 5,050 subarrays.

## Step-by-Step Example

Take `nums = [6,5,4]`. In binary these are 110, 101 and 100.

| Subarray | AND | Minimum | Consistent? |
| --- | --- | --- | --- |
| \[6\] | 6 | 6 | Yes |
| \[6, 5\] | 4 | 5 | No |
| \[6, 5, 4\] | 4 | 4 | Yes |
| \[5\] | 5 | 5 | Yes |
| \[5, 4\] | 4 | 4 | Yes |
| \[4\] | 4 | 4 | Yes, total 5 |

## Alternative: Check the Bits of the Minimum

This version uses the insight directly. It takes each subarray, finds the minimum and tests that its bits appear in every value. It is slower, but still fast enough for 100 values.

<!-- code: 2-python-version -->

**Time:** O(n³). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,204 small inputs and checked against a separate brute-force solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [0]` | `1` | Zero equals its own AND and minimum |
| `nums = [2, 1, 0]` | `5` | \[2, 1\] fails, but adding 0 makes it consistent |
| `nums = [3, 3, 3]` | `6` | Equal values are always consistent |
| `nums = [1, 2, 4]` | `3` | No shared bits, so only single values count |

## FAQs

<details>
<summary>Can the AND ever be greater than the minimum?</summary>

No. AND can only clear bits of a value, so it is never above any value in the group.

</details>

<details>
<summary>Does this solution work for the harder version, 4114?</summary>

The idea is the same but the array is much larger there, so an O(n²) loop is too slow. You would need to group equal AND values or use a stack.

</details>

<details>
<summary>Why does every single value count?</summary>

For one value, the AND and the minimum are both that value.

</details>

<details>
<summary>Can a sliding window solve it?</summary>

Not directly. Growing a window can break the condition and then restore it, so there is no simple rule for when to shrink.

</details>

## Related Problems

- [2419. Longest Subarray With Maximum Bitwise AND](/Leetcode/2419-longest-subarray-with-maximum-bitwise-and.html): finds the longest subarray with the largest possible AND.
- [898. Bitwise ORs of Subarrays](/Leetcode/898-bitwise-ors-of-subarrays.html): shows why running OR values change only a few times.
- [4107. Count Valid Suffix Sorts I](/Leetcode/4107-count-valid-suffix-sorts-i.html): counts valid positions from a pair of simple conditions.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
