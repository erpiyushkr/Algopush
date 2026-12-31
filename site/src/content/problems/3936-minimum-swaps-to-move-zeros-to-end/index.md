---
number: 3936
name: "Minimum Swaps to Move Zeros to End"
title: "LeetCode 3936: Minimum Swaps to Move Zeros to End Solution"
description: "LeetCode 3936: count the zeros that stand in the front part, because each one needs exactly one swap. O(n) solution in C++, Java and Python."
level: "easy"
topics: ["Arrays", "Two Pointers", "Greedy"]
sourceTopics: ["Array", "Two Pointers"]
contest: "Biweekly Contest 183, Question 1"
leetcode: "https://leetcode.com/problems/minimum-swaps-to-move-zeros-to-end/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/3936.png"
quick: {"ask": "In one operation you can swap any two elements. Return the smallest number of swaps that moves all zeros to the end of the array.", "answer": "Count the other numbers, say `m`. In the end they fill the first `m` places. So every zero among the first `m` places is wrong and needs one swap. Count these zeros.", "insight": "Each wrong zero in front has a partner: a non-zero number that stands too far back."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Alternative: Two Pointers", "name": "Two Pointers", "note": "Alternative", "time": "O(n)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

You get an array `nums`. You may choose any two different positions and swap their values. The order of the numbers that are not zero does not matter.

Return the smallest number of swaps after which all zeros stand at the end.

**Limits:** 1 ≤ length of nums ≤ 100, 0 ≤ nums\[i] ≤ 100.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [0, 0, 7, 4]`

**Output:** `2`

Both zeros stand in the front half, where 7 and 4 belong.

</div>

<div class="card">

### Example 2

**Input:** `nums = [6, 0, 0, 2, 3]`

**Output:** `2`

Three numbers belong to the front. Two zeros are in their way.

</div>

<div class="card">

### Example 3

**Input:** `nums = [5, 9, 0, 0]`

**Output:** `0`

Everything is in place.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimum-swaps-to-move-zeros-to-end/)

</aside>

## Key Insight

Do not think about how to swap. Think about the final picture. If the array has 3 numbers that are not zero, the finished array has them in the first 3 places and zeros behind them.

Now compare this picture with the current array. Zeros in the first 3 places are wrong. For each of them, one non-zero number stands somewhere behind, also wrong. Swapping such a pair repairs both at once.

<aside class="warning">

**Common mistake: moving zeros by neighbouring swaps** Here any two positions can be swapped. For `[0, 1, 2, 3]` one swap of the 0 and the 3 is enough. You do not need three.

</aside>

## Solution

### Steps

1. Count the numbers that are not zero and call the result `m`.
2. Look at the first `m` places.
3. Count the zeros there.
4. Return this count.

### Code

<!-- code: 1-solution -->

### Why It Works

Let there be `w` zeros in the first `m` places. Then `w` non-zero numbers must stand behind these places. So `w` pairs exist, and `w` swaps are enough.

One swap can remove at most one zero from the front part, because it only brings one new value there. So fewer than `w` swaps are not possible.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

Two short passes over the array.

## Step-by-Step Example

Take `nums = [0, 8, 0, 0, 5, 1, 0]`.

Three numbers are not zero: 8, 5 and 1. So the first three places belong to them.

| Place | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Value | 0 | 8 | 0 | 0 | 5 | 1 | 0 |
| Front part | yes | yes | yes | no | no | no | no |
| Wrong zero | yes | no | yes | no | no | no | no |

Two zeros are wrong, so two swaps are needed.

## Alternative: Two Pointers

One pointer looks for a zero from the left, the other one for a non-zero number from the right. While the left pointer is in front of the right one, swap the two values and count. This also produces the finished array.

<!-- code: 2-python-version -->

**Time:** O(n). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 196 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [0]` | `0` | A single zero is already at the end |
| `nums = [0, 0, 0]` | `0` | Only zeros, nothing to do |
| `nums = [0, 1]` | `1` | The smallest case with a swap |

## FAQs

<details>
<summary>Does the order of the other numbers have to stay the same?</summary>

No. In this problem only the zeros matter. In the classic problem "Move Zeroes" the order must be kept.

</details>

<details>
<summary>Can the same idea sort an array with two kinds of values?</summary>

Yes. For values 0 and 1, count the wrong values in the part that belongs to the other kind.

</details>

<details>
<summary>What if only neighbours could be swapped?</summary>

Then you would count, for each number, the zeros in front of it, and add these counts.

</details>

## Related Problems

- [3994. Minimum Adjacent Swaps to Partition Array](/Leetcode/3994-minimum-adjacent-swaps-to-partition-array.html): the version with swaps of neighbours and three groups.
- [3551. Minimum Swaps to Sort by Digit Sum](/Leetcode/3551-minimum-swaps-to-sort-by-digit-sum.html): also counts the fewest swaps of any two positions.
- [3587. Minimum Adjacent Swaps to Alternate Parity](/Leetcode/3587-minimum-adjacent-swaps-to-alternate-parity.html): another problem about swaps of neighbours.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
