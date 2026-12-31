---
number: 3909
name: "Compare Sums of Bitonic Parts"
title: "LeetCode 3909: Compare Sums of Bitonic Parts Solution"
description: "LeetCode 3909: the peak belongs to both parts and cancels out, so one signed sum decides. O(n) code in C++, Java and Python with an example."
level: "medium"
topics: ["Arrays"]
sourceTopics: ["Array"]
contest: "Biweekly Contest 181, Question 2"
leetcode: "https://leetcode.com/problems/compare-sums-of-bitonic-parts/"
published: "2027-01-01"
updated: "2027-01-01"
image: "/img/problems/3909.png"
quick: {"ask": "An array rises to a peak and then falls. The peak belongs to both parts. Return 0 if the rising part has the larger sum, 1 if the falling part has it, and -1 if they are equal.", "answer": "Go through the neighbours. While the array rises, add the left element. While it falls, subtract the right one. The sign of the result tells you which part is larger.", "insight": "The peak is counted in both sums, so it has no influence on the comparison."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Alternative: Find the Peak First", "name": "Find the Peak First", "note": "Alternative", "time": "O(n)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

The array `nums` is strictly increasing up to one largest element and strictly decreasing after it. Split it at this peak. The first part goes from the start to the peak, the second part from the peak to the end. The peak is in both parts.

Compare the sums of the two parts. Return 0 if the first one is larger, 1 if the second one is larger, and -1 if both are equal.

**Limits:** 3 ≤ length of nums ≤ 10<sup>5</sup>, 1 ≤ nums\[i] ≤ 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [5, 9, 2]`

**Output:** `0`

5 + 9 = 14 against 9 + 2 = 11.

</div>

<div class="card">

### Example 2

**Input:** `nums = [1, 8, 6, 3]`

**Output:** `1`

9 against 17.

</div>

<div class="card">

### Example 3

**Input:** `nums = [2, 3, 10, 5]`

**Output:** `-1`

15 against 15.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/compare-sums-of-bitonic-parts/)

</aside>

## Key Insight

You could find the peak, add up both parts and compare. But the peak is in both sums. If you take it out of both, the comparison stays the same.

So only the elements before the peak and the elements after it matter. Give the first ones a plus and the others a minus. One number is enough to see who wins.

<aside class="warning">

**Common mistake: mixing up the return values** 0 stands for the rising part, 1 for the falling part, and -1 for a tie. It is easy to return 0 for a tie by habit.

</aside>

## Solution

### Steps

1. Start with the balance 0.
2. Go through all neighbouring pairs from left to right.
3. If the right element is larger, the array is still rising. Add the left element.
4. Otherwise it is falling. Subtract the right element.
5. Return 0 for a positive balance, 1 for a negative one and -1 for 0.

### Code

<!-- code: 1-solution -->

### Why It Works

In the rising part, the left element of each pair is an element before the peak, and every such element is the left one of exactly one pair. In the falling part, the right elements are exactly those after the peak. So the balance is the sum before the peak minus the sum after it. This is also the difference of the two full parts, because the peak cancels out.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

The sum can reach 10<sup>14</sup>, so it needs 64 bits.

## Step-by-Step Example

Take `nums = [2, 6, 9, 7, 4, 1]`.

| Pair | Direction | Change | Balance |
| --- | --- | --- | --- |
| 2, 6 | up | +2 | 2 |
| 6, 9 | up | +6 | 8 |
| 9, 7 | down | -7 | 1 |
| 7, 4 | down | -4 | -3 |
| 4, 1 | down | -1 | -4 |

The balance is negative, so the falling part is larger. Check: 2 + 6 + 9 = 17 and 9 + 7 + 4 + 1 = 21.

## Alternative: Find the Peak First

Find the index of the largest element, cut the array there and add up both parts. This is easier to read and has the same running time. The two slices need some extra memory.

<!-- code: 2-python-version -->

**Time:** O(n). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 776 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [1, 2, 1]` | `-1` | The smallest symmetric case |
| `nums = [1, 1000000000, 999999999]` | `1` | The sums do not fit into 32 bits |
| `nums = [1, 2, 3, 2]` | `0` | 1 + 2 before the peak against 2 after it |

## FAQs

<details>
<summary>Can the peak be found with a binary search?</summary>

Yes, in O(log n) steps. But you have to add up all elements anyway, so it does not make the solution faster.

</details>

<details>
<summary>Can two neighbours be equal?</summary>

No. The array rises strictly and then falls strictly, so every pair has a clear direction.

</details>

<details>
<summary>What if the peak is the first element?</summary>

Then all elements after it are subtracted, and the falling part is larger. The code needs no special case.

</details>

## Related Problems

- [3637. Trionic Array I](/Leetcode/3637-trionic-array.html): also splits an array into rising and falling parts.
- [4118. Minimum Operations to Make Mountain Array I](/Leetcode/4118-minimum-operations-to-make-mountain-array-i.html): also deals with arrays that rise and then fall.
- [2110. Number of Smooth Descent Periods of a Stock](/Leetcode/2110-smooth-descent-periods.html): also walks along a falling part of an array.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
