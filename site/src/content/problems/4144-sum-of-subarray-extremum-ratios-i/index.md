---
number: 4144
name: "Sum of Subarray Extremum Ratios I"
title: "LeetCode 4144: Sum of Subarray Extremum Ratios I Solution"
description: "LeetCode 4144: keep the largest and smallest value while a subarray grows, and add max / min each time. O(n²) code in C++, Java and Python."
level: "easy"
topics: ["Arrays"]
sourceTopics: ["Array", "Enumeration"]
contest: "Biweekly Contest 198, Question 1"
leetcode: "https://leetcode.com/problems/sum-of-subarray-extremum-ratios-i/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4144.png"
quick: {"ask": "The extremum ratio of a subarray is its largest value divided by its smallest. Return the sum of this ratio over all subarrays of `nums`.", "answer": "Fix the left end and move the right end one step at a time. The largest and smallest value need only one comparison each per step. Add their ratio after every step.", "insight": "A longer subarray does not have to be read again from the start."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n²)", "space": "O(1)"}, {"heading": "Brute Force: Read Every Subarray", "name": "Read Every Subarray", "note": "Brute force", "time": "O(n³)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

For every subarray of `nums`, divide its largest value by its smallest value. The division is exact, so 7 / 2 is 3.5. Return the sum of all these ratios.

An answer is accepted if it differs from the correct one by at most 10<sup>-5</sup>.

**Limits:** 1 ≤ length of nums ≤ 100, 1 ≤ nums\[i] ≤ 100.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [2, 5]`

**Output:** `4.5`

The two single values give 1 each. The pair gives 5 / 2 = 2.5.

</div>

<div class="card">

### Example 2

**Input:** `nums = [4, 1, 2]`

**Output:** `13.0`

The ratios are 1, 4, 4, 1, 2 and 1.

</div>

<div class="card">

### Example 3

**Input:** `nums = [8, 8, 8]`

**Output:** `6.0`

All 6 subarrays have the ratio 1.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/sum-of-subarray-extremum-ratios-i/)

</aside>

## Key Insight

There are about n² / 2 subarrays, only 5,050 for the largest input. So looking at each of them is fine. What you should avoid is reading each one from start to end.

When the right end moves one step, only one new value comes in. The new maximum is the old maximum or this value. The same is true for the minimum.

<aside class="warning">

**Common mistake: using integer division** In C++ and Java, 5 / 2 is 2 if both numbers are integers. Turn one of them into a `double` before dividing.

</aside>

## Solution

### Steps

1. Take every index as a left end.
2. Set the maximum and the minimum to the value at the left end.
3. Move the right end to the right, one index at a time.
4. Update the maximum and the minimum with the new value.
5. Add maximum / minimum to the sum.

### Code

<!-- code: 1-solution -->

### Why It Works

Every pair of a left and a right end is visited exactly once, so every subarray is counted exactly once. At that moment the two stored values are the largest and the smallest of everything between the two ends, because each value was compared when it came in.

### Complexity

| Time | Space |
| --- | --- |
| O(n²) | O(1) |

This is fast enough for 100 values. Problem 4149 asks for the same sum with much longer arrays and needs another idea.

## Step-by-Step Example

Take `nums = [2, 4, 1]`.

| Subarray | Largest | Smallest | Ratio |
| --- | --- | --- | --- |
| 2 | 2 | 2 | 1 |
| 2, 4 | 4 | 2 | 2 |
| 2, 4, 1 | 4 | 1 | 4 |
| 4 | 4 | 4 | 1 |
| 4, 1 | 4 | 1 | 4 |
| 1 | 1 | 1 | 1 |

The sum is 1 + 2 + 4 + 1 + 4 + 1 = 13.

## Brute Force: Read Every Subarray

Cut out each subarray and ask for its largest and smallest value. For 100 values this is still fast, but every value is read again and again.

<!-- code: 2-python-version -->

**Time:** O(n³). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 860 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [7]` | `1.0` | One subarray with one value |
| `nums = [1, 100]` | `102.0` | The largest possible ratio |
| `nums = [100, 1]` | `102.0` | The order of the two values does not matter |

## FAQs

<details>
<summary>Can the smallest value be 0?</summary>

No. All values are at least 1, so there is never a division by zero.

</details>

<details>
<summary>How large can the answer become?</summary>

At most 5,050 subarrays with a ratio of at most 100 each, so it stays below 505,000. A `double` has far more precision than needed.

</details>

<details>
<summary>How do I solve it for very long arrays?</summary>

See problem 4149. There, values are grouped with a monotonic stack instead of visiting every subarray.

</details>

## Related Problems

- [4149. Sum of Subarray Extremum Ratios III](/Leetcode/4149-sum-of-subarray-extremum-ratios-iii.html): the same sum for much longer arrays.
- [2302. Count Subarrays With Score Less Than K](/Leetcode/2302-count-subarrays-with-score-less-than-k.html): also scores every subarray.
- [3392. Count Subarrays of Length Three With a Condition](/Leetcode/3392-count-subarrays-of-length-three-with-condition.html): checks short subarrays one by one.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
