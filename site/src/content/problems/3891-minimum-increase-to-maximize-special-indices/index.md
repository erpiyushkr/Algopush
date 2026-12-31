---
number: 3891
name: "Minimum Increase to Maximize Special Indices"
title: "LeetCode 3891: Minimum Increase to Maximize Special Indices"
description: "LeetCode 3891: with an even length there is exactly one place to shift the peaks, so try them all with a running sum. C++, Java, Python code."
level: "medium"
topics: ["Arrays", "Greedy", "Prefix Sum"]
sourceTopics: ["Array", "Dynamic Programming", "Greedy", "Prefix Sum"]
contest: "Weekly Contest 496, Question 3"
leetcode: "https://leetcode.com/problems/minimum-increase-to-maximize-special-indices/"
published: "2027-01-01"
updated: "2027-01-01"
image: "/img/problems/3891.png"
quick: {"ask": "An inner element is special if it is greater than both neighbours. You may raise elements by 1. Make as many elements special as possible with the fewest raises, and return their number.", "answer": "For an odd length, the peaks must be at the indexes 1, 3, 5 and so on. For an even length, start with the odd indexes and move the peaks one after the other, from the right, to the next even index. Take the cheapest total.", "insight": "Two peaks can never be neighbours, so there is almost no choice."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Brute Force: Try All Sets of Peaks", "name": "Try All Sets of Peaks", "note": "Brute force", "time": "O(2^n · n)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

An index that is not the first or the last one is special if its value is strictly greater than both values next to it. One operation raises any element by 1.

First of all, the number of special indexes has to be as large as possible. Among all ways to reach this number, find the one with the fewest operations. Return the number of operations.

**Limits:** 3 ≤ length of nums ≤ 10<sup>5</sup>, 1 ≤ nums\[i] ≤ 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [4, 4, 4]`

**Output:** `1`

The middle element becomes 5.

</div>

<div class="card">

### Example 2

**Input:** `nums = [1, 5, 5, 1]`

**Output:** `1`

Only one peak is possible. Raise either 5 to 6.

</div>

<div class="card">

### Example 3

**Input:** `nums = [3, 1, 3, 1, 3]`

**Output:** `6`

Both 1s have to become 4.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimum-increase-to-maximize-special-indices/)

</aside>

## Key Insight

Two neighbours cannot both be greater than each other. So between two special indexes there is at least one normal index. This limits the number: among `n - 2` inner places, at most every second one can be special.

If `n` is odd, only the indexes 1, 3, 5 and so on reach this number. If `n` is even, there is one place more than needed. So exactly once, the gap between two peaks (or at one end) is one longer. Before it the peaks stand on odd indexes, after it on even ones.

<aside class="warning">

**Common mistake: choosing the cheapest peaks without counting** It is not allowed to make fewer peaks to save operations. The largest number of peaks comes first, the costs only decide between equal numbers.

</aside>

## Solution

### Steps

1. The cost of a peak at index `i` is `max(0, max(nums[i - 1], nums[i + 1]) + 1 - nums[i])`.
2. Add up the costs of the indexes 1, 3, 5 and so on, up to `n - 2` or `n - 3`.
3. If `n` is odd, return this sum.
4. If `n` is even, go through these indexes from right to left. Move each peak from `i` to `i + 1`: subtract the old cost and add the new one.
5. Return the smallest sum that appeared.

### Code

<!-- code: 1-solution -->

### Why It Works

The neighbours of a peak are never peaks, so nobody raises them. Raising them would only make the peak more expensive. So each peak has the fixed cost from step 1, and the costs can be added.

For an even length, a set of peaks with the largest size is described by the place where the odd indexes end and the even ones begin. There are n / 2 such places. Moving the peaks one by one from the right visits every one of them.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

The sum can be larger than 32 bits, so use a 64-bit number.

## Step-by-Step Example

Take `nums = [2, 5, 4, 6, 7, 3]`.

Two peaks are possible. The costs are 0 for index 1, 3 for index 2, 2 for index 3 and 0 for index 4.

| Peaks at | Costs | Sum |
| --- | --- | --- |
| 1 and 3 | 0 + 2 | 2 |
| 1 and 4 | 0 + 0 | 0 |
| 2 and 4 | 3 + 0 | 3 |

The peaks at 1 and 4 are already there, so nothing has to be raised.

## Brute Force: Try All Sets of Peaks

Go through all sets of inner indexes without neighbours. Keep the largest size, and among these the lowest cost. This shows that the rule about odd and even indexes loses nothing.

<!-- code: 2-python-version -->

**Time:** O(2^n · n). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 389 small inputs and checked against a separate simple solution. They were also run on 4 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [1, 2, 1]` | `0` | The peak exists already |
| `nums = [1000000000, 1, 1000000000]` | `1000000000` | One very expensive peak |
| `nums = [1, 1, 1, 1]` | `1` | One peak at index 1 or 2 |

## FAQs

<details>
<summary>Can raising a neighbour be useful?</summary>

No. A neighbour of a peak is not a peak itself, and a higher neighbour only makes the peak more expensive.

</details>

<details>
<summary>Can lowering be used?</summary>

No. The operation only raises elements. So the cost of a peak depends only on its higher neighbour.

</details>

<details>
<summary>Is this dynamic programming?</summary>

It can be solved that way, with states for the number of skipped places. The running sum does the same with less code.

</details>

## Related Problems

- [4088. Difference Between Peaks and Valleys](/Leetcode/4088-difference-between-peaks-and-valleys.html): also looks for elements above both neighbours.
- [4118. Minimum Operations to Make Mountain Array I](/Leetcode/4118-minimum-operations-to-make-mountain-array-i.html): also shapes an array with few operations.
- [3587. Minimum Adjacent Swaps to Alternate Parity](/Leetcode/3587-minimum-adjacent-swaps-to-alternate-parity.html): also tries the two possible patterns of an array.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
