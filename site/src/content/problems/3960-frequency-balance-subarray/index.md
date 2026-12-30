---
number: 3960
name: "Frequency Balance Subarray"
title: "LeetCode 3960: Frequency Balance Subarray Solution"
description: "LeetCode 3960: count how many values have each frequency and test the rule f and 2f in constant time. C++, Java and Python, O(n²)."
level: "medium"
topics: ["Arrays", "Hashing"]
sourceTopics: ["Array", "Hash Table", "Counting"]
contest: "Weekly Contest 506, Question 2"
leetcode: "https://leetcode.com/problems/frequency-balance-subarray/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/3960.png"
quick: {"ask": "A subarray is balanced if it has only one distinct value. Return the length of the longest balanced subarray.", "answer": "For a fixed left end, keep the count of each value and the number of values with each count. If the largest count is `M`, the subarray is balanced when every value has the count `M` or `M / 2` and both occur, or when there is only one value.", "insight": "There are about 500,000 subarrays, so each test must be very fast."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n²)", "space": "O(n)"}, {"heading": "Brute Force: Check the Definition", "name": "Brute Force: Check the Definition", "time": "O(n³)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

A subarray is balanced if it has only one distinct value. It is also balanced if there is a number `f` so that every value occurs either `f` or `2f` times, and both counts really appear.

Return the length of the longest balanced subarray.

**Limits:** 1 ≤ n ≤ 1000, 1 ≤ nums\[i\] ≤ 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [7, 7, 8]`

**Output:** `3`

7 occurs twice and 8 once, so f = 1.

</div>

<div class="card">

### Example 2

**Input:** `nums = [1, 2]`

**Output:** `1`

Both occur once. The count 2 is missing.

</div>

<div class="card">

### Example 3

**Input:** `nums = [4, 4, 5, 5]`

**Output:** `3`

\[4,4,5\] is balanced. In the full array both counts are 2.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/frequency-balance-subarray/)

</aside>

## Key Insight

There are about 500,000 subarrays, so each test must be very fast. Looking at all counts again would be too slow.

The rule only mentions counts, not values. So also store how many values have a certain count. Then "all values have the count M or M / 2" becomes one addition: these two groups together must contain every distinct value.

<aside class="warning">

**Common mistake: accepting equal counts for all values** If all values occur equally often and there are at least two of them, the subarray is not balanced. Both `f` and `2f` must appear. Check that the group for `M / 2` is not empty.

</aside>

## Solution

### Steps

1. For each left end, clear `count` and `groups`, and set `M = 0`.
2. Add the next element: move its value from group `c` to group `c + 1`.
3. Update the largest count `M`.
4. The subarray is balanced if there is one distinct value.
5. It is also balanced if `M` is even, group `M / 2` is not empty, and groups `M` and `M / 2` together contain all distinct values.

### Code

<!-- code: 1-solution -->

### Why It Works

If a balanced subarray has two or more distinct values, its largest count must be `2f`, so `f = M / 2` is the only candidate. Group `M` is never empty by definition. So the test covers exactly the rule in the statement.

### Complexity

| Time | Space |
| --- | --- |
| O(n²) | O(n) |

Each step needs one hash map access and a few array operations.

## Step-by-Step Example

Take `nums = [3,3,9,3,9,3]` with the left end at index 0.

| Length | Count of 3 | Count of 9 | Balanced? |
| --- | --- | --- | --- |
| 1 | 1 | 0 | Yes, one value |
| 2 | 2 | 0 | Yes, one value |
| 3 | 2 | 1 | Yes, f = 1 |
| 4 | 3 | 1 | No |
| 5 | 3 | 2 | No |
| 6 | 4 | 2 | Yes, f = 2 |

## Brute Force: Check the Definition

Count each subarray again and look at the set of its frequencies.

<!-- code: 2-python-version -->

**Time:** O(n³). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 652 small inputs and checked against a separate brute-force solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [5]` | `1` | One element is always balanced |
| `nums = [1, 2, 3]` | `1` | All counts are 1 |
| `nums = [1, 1, 2, 2, 3]` | `5` | Counts 2, 2 and 1 are fine |
| `nums = [1, 1, 1, 1, 2]` | `4` | The count 4 does not fit to 1 |

## FAQs

<details>
<summary>Why can the largest count not be f itself?</summary>

If the largest count were f, no value would have the count 2f. Then the second condition fails, unless there is only one value.

</details>

<details>
<summary>Can this be solved faster than O(n²)?</summary>

For n = 1000 there is no need. A subarray can be balanced, then unbalanced, then balanced again, so a simple window does not work.

</details>

<details>
<summary>What does groups[half] do when most is 1?</summary>

most is odd in that case, so the test stops before groups\[0\] is used.

</details>

<details>
<summary>Does the order of values matter?</summary>

No, only their counts. That is a difference to LeetCode 4094, where the order of first appearance matters.

</details>

## Related Problems

- [4094. Count Frequency Staircase Subarrays I](/Leetcode/4094-count-frequency-staircase-subarrays-i.html): a frequency rule that depends on order.
- [4049. Count Values With Equally Spaced Occurrences II](/Leetcode/4049-count-values-with-equally-spaced-occurrences-ii.html): checks the spacing of equal values.
- [4011. Count Subarrays With Even Odd Ratio I](/Leetcode/4011-count-subarrays-with-even-odd-ratio-i.html): counts subarrays with a running balance.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
