---
number: 3994
name: "Minimum Adjacent Swaps to Partition Array"
title: "LeetCode 3994: Minimum Adjacent Swaps to Partition Array"
description: "LeetCode 3994: sort the values into three groups and count the pairs in the wrong order. O(n) one-pass solution in C++, Java and Python."
level: "medium"
topics: ["Arrays", "Greedy"]
sourceTopics: ["Array", "Greedy"]
contest: "Biweekly Contest 187, Question 3"
leetcode: "https://leetcode.com/problems/minimum-adjacent-swaps-to-partition-array/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/3994.png"
quick: {"ask": "Swap neighbours until all values below `a` stand first, the values from `a` to `b` in the middle, and the values above `b` last. Return the smallest number of swaps, modulo 10<sup>9</sup> + 7.", "answer": "Each value belongs to group 1, 2 or 3. Go from left to right and count, for each value, how many values of a higher group came before it. The sum of these numbers is the answer.", "insight": "Each swap of neighbours can repair only one wrong pair."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Brute Force: Compare All Pairs", "name": "Compare All Pairs", "note": "Brute force", "time": "O(n²)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

You get an array `nums` and two numbers `a < b`. The array is good if it consists of three parts in this order: values smaller than `a`, values from `a` to `b`, and values larger than `b`. A part may be empty. Inside a part any order is allowed.

One operation swaps two neighbours. Return the smallest number of operations, modulo 10<sup>9</sup> + 7.

**Limits:** 1 ≤ length of nums ≤ 10<sup>5</sup>, 1 ≤ nums\[i] ≤ 10<sup>9</sup>, 1 ≤ a < b ≤ 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [8, 2, 5], a = 4, b = 6`

**Output:** `2`

The 8 has to pass the 2 and the 5.

</div>

<div class="card">

### Example 2

**Input:** `nums = [5, 4, 6, 5], a = 4, b = 6`

**Output:** `0`

All values are in the middle group.

</div>

<div class="card">

### Example 3

**Input:** `nums = [9, 8, 1], a = 3, b = 7`

**Output:** `2`

The 1 has to pass two values. 9 and 8 may stay in this order.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimum-adjacent-swaps-to-partition-array/)

</aside>

## Key Insight

The exact values are not important, only their group. Replace each value by 1, 2 or 3. The array 8, 2, 5 becomes 3, 1, 2, and the goal is 1, 2, 3.

A pair is wrong if the higher group stands on the left. When two neighbours change places, only the order of these two changes. So one swap can remove at most one wrong pair.

<aside class="warning">

**Common mistake: sorting the whole array** Values of the same group do not have to be sorted. With `a = 3` and `b = 7`, the array 9, 8 is already good. Counting this pair would give a result that is too large.

</aside>

## Solution

### Steps

1. Keep two counters: `mid` for values of group 2 and `high` for values of group 3 seen so far.
2. For a value below `a`, add `mid + high` to the answer.
3. For a value from `a` to `b`, add `high` and increase `mid`.
4. For a value above `b`, increase `high`.
5. Return the answer modulo 10<sup>9</sup> + 7.

### Code

<!-- code: 1-solution -->

### Why It Works

At least one swap is needed per wrong pair, because a swap repairs at most one. And as long as a wrong pair exists, there are also two neighbours in the wrong order. Swapping them repairs exactly one pair. So the number of wrong pairs is the exact answer.

The loop counts each wrong pair once, namely when its right element is read.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

The largest possible sum is about 3.3 × 10<sup>9</sup>, so it needs 64 bits before the modulo.

## Step-by-Step Example

Take `nums = [6, 9, 2, 5, 1], a = 4, b = 7`.

| Value | Group | mid, high before | Added |
| --- | --- | --- | --- |
| 6 | 2 | 0, 0 | 0 |
| 9 | 3 | 1, 0 | 0 |
| 2 | 1 | 1, 1 | 2 |
| 5 | 2 | 1, 1 | 1 |
| 1 | 1 | 2, 1 | 3 |

The sum is 0 + 0 + 2 + 1 + 3 = 6.

## Brute Force: Compare All Pairs

Turn the values into groups and count every pair with a higher group on the left. It is the same idea without the two counters, but too slow for 100,000 values.

<!-- code: 2-python-version -->

**Time:** O(n²). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 500 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [5], a = 1, b = 2` | `0` | One value is always good |
| `nums = [3, 2, 1], a = 2, b = 3` | `2` | Only the 1 has to move. 3 and 2 are in the same group |
| `nums = [4, 7], a = 4, b = 7` | `0` | Both borders belong to the middle group |

## FAQs

<details>
<summary>What is an inversion?</summary>

A pair of elements in the wrong order. The number of inversions is the smallest number of neighbour swaps that sorts a list. Here only three different values are sorted.

</details>

<details>
<summary>Why is there no need for a Fenwick tree?</summary>

With many different values you need one to count the larger elements on the left. With three groups, two counters do the same job.

</details>

<details>
<summary>When should I take the modulo?</summary>

At the end is enough in this problem, because the sum fits into 64 bits.

</details>

## Related Problems

- [3936. Minimum Swaps to Move Zeros to End](/Leetcode/3936-minimum-swaps-to-move-zeros-to-end.html): also moves values into groups, but with any swaps.
- [3587. Minimum Adjacent Swaps to Alternate Parity](/Leetcode/3587-minimum-adjacent-swaps-to-alternate-parity.html): also asks for the fewest swaps of neighbours.
- [3998. Transform Binary String Using Subsequence Sort](/Leetcode/3998-transform-binary-string-using-subsequence-sort.html): ones may move only in one direction there.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
