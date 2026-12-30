---
number: 4099
name: "Minimum Operations to Sort With Locked Indices"
title: "LeetCode 4099: Minimum Operations to Sort With Locked Indices"
description: "LeetCode 4099 explained: split the permutation into blocks, unlock only the blocks that move, then count inversions. Tested C++, Java and Python."
level: "medium"
topics: ["Arrays", "Sorting", "Trees"]
sourceTopics: ["Array", "Sorting", "Fenwick Tree"]
contest: "Weekly Contest 526, Question 3"
leetcode: "https://leetcode.com/problems/minimum-operations-to-sort-with-locked-indices/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4099.png"
quick: {"ask": "You are given a permutation of the numbers 1 to `n`. Return the smallest number of operations that sorts the permutation, or -1 if it cannot be done.", "answer": "The answer is the number of inversions plus the number of locked positions inside blocks that need sorting. If there are more than `k` such locks, the answer is -1.", "insight": "Scan from the left and remember the largest value so far."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n log n)", "space": "O(n)"}, {"heading": "Brute Force: Search All States", "name": "Brute Force: Search All States", "time": "", "space": ""}]
player: "table"
---

## The Problem in Brief

You are given a permutation of the numbers 1 to `n`. Some positions are locked. Two neighbouring values can be swapped only when both of their positions are unlocked.

A swap costs one operation. Unlocking a position also costs one operation, and at most `k` positions may be unlocked. Return the smallest number of operations that sorts the permutation, or -1 if it cannot be done.

**Limits:** 1 ≤ n ≤ 2000, 0 ≤ k ≤ n, locked contains only 0 and 1.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [1, 3, 2, 4], locked = [1, 0, 1, 1], k = 1`

**Output:** `2`

Only positions 1 and 2 have to move. Unlock position 2, then swap once.

</div>

<div class="card">

### Example 2

**Input:** `nums = [2, 1, 4, 3], locked = [0, 0, 1, 1], k = 1`

**Output:** `-1`

The second pair needs two unlocks but only one is allowed.

</div>

<div class="card">

### Example 3

**Input:** `nums = [1, 2, 3], locked = [1, 1, 1], k = 0`

**Output:** `0`

The list is already sorted, so the locks do not matter.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimum-operations-to-sort-with-locked-indices/)

</aside>

## Key Insight

Scan from the left and remember the largest value so far. Whenever that maximum equals the number of values read, those positions hold exactly the values they should hold. That is a boundary nothing has to cross.

These boundaries cut the permutation into independent blocks. A block of length 1 is already correct. In a longer block, some value must cross every gap between neighbours, so every position in the block takes part in a swap and must be unlocked.

<aside class="warning">

**Common mistake: unlocking only the misplaced values** In \[3, 2, 1\] the value 2 is already in place, yet position 1 still has to be unlocked. Values 1 and 3 can only pass each other through it.

</aside>

## Solution

### Steps

1. Walk through `nums`, tracking the largest value seen.
2. When the largest value equals `i + 1`, close the current block.
3. If the block is longer than 1, add its locked positions to `unlocks`.
4. If `unlocks > k`, return -1.
5. Count inversions with a Fenwick tree and return `unlocks + inversions`.

### Code

<!-- code: 1-solution -->

### Why It Works

Each neighbouring swap removes at most one inversion, so at least that many swaps are needed. Inside an unlocked block, bubble sort uses exactly that many.

Inversions never span two blocks, because every value in an earlier block is smaller than every value in a later one. So sorting blocks separately loses nothing.

### Complexity

| Time | Space |
| --- | --- |
| O(n log n) | O(n) |

A double loop for inversions is O(n²), which also passes for n = 2000. The Fenwick tree answers the follow-up about O(n log n).

## Step-by-Step Example

Take `nums = [2,3,1,4,6,5]`, `locked = [1,0,0,1,0,1]`, `k = 2`.

| Block | Positions | Locks inside | Inversions |
| --- | --- | --- | --- |
| \[2, 3, 1\] | 0 to 2 | 1 | 2 |
| \[4\] | 3 | Ignored, nothing moves | 0 |
| \[6, 5\] | 4 to 5 | 1 | 1 |
| Total |  | 2, within k | 3, so the answer is 5 |

## Brute Force: Search All States

A breadth-first search over every arrangement and lock state finds the true minimum for very small inputs. It is useful for testing the block argument.

<!-- code: 2-python-version -->

**Time:** Exponential. **Space:** Exponential.

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 217 small inputs and checked against a separate brute-force solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [1], locked = [1], k = 0` | `0` | One value is always sorted |
| `nums = [3, 2, 1], locked = [0, 1, 0], k = 0` | `-1` | The middle value is in place but blocks the others |
| `nums = [3, 2, 1], locked = [0, 1, 0], k = 1` | `4` | One unlock and three swaps |
| `nums = [2, 1, 3], locked = [0, 0, 1], k = 0` | `1` | The lock is outside the block that moves |

## FAQs

<details>
<summary>Why is every gap in a block crossed?</summary>

If no value crossed a gap, the values on its left would already be the smallest ones, and the scan would have ended the block there.

</details>

<details>
<summary>Is it better to unlock fewer positions and swap more?</summary>

No. Neighbouring swaps are the only way to move a value, so a locked position inside a block cannot be bypassed.

</details>

<details>
<summary>Can I count inversions with merge sort instead?</summary>

Yes. Merge sort gives the same O(n log n) time.

</details>

<details>
<summary>Does the order of unlocks and swaps matter?</summary>

Not for the cost. Unlocking everything needed first and then sorting always works.

</details>

## Related Problems

- [3587. Minimum Adjacent Swaps to Alternate Parity](/Leetcode/3587-minimum-adjacent-swaps-to-alternate-parity.html): counts neighbouring swaps to reach a target order.
- [3551. Minimum Swaps to Sort by Digit Sum](/Leetcode/3551-minimum-swaps-to-sort-by-digit-sum.html): counts free swaps by following cycles, a useful contrast.
- [4107. Count Valid Suffix Sorts I](/Leetcode/4107-count-valid-suffix-sorts-i.html): compares an array with a target after partial sorting.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
