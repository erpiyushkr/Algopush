---
number: 4007
name: "Widest Possible Fence"
title: "LeetCode 4007: Widest Possible Fence Solution"
description: "LeetCode 4007: count planks per height and add the pairs for every possible sum. O(d²) solution in C++, Java and Python with examples."
level: "hard"
topics: ["Arrays", "Hashing"]
sourceTopics: ["Array", "Hash Table", "Counting"]
contest: "Biweekly Contest 188, Question 2"
leetcode: "https://leetcode.com/problems/widest-possible-fence/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4007.png"
quick: {"ask": "Build a fence from planks of one height. Use a plank as it is, or join two planks into one. Return the largest number of planks of equal height.", "answer": "Count how often each height occurs. For two different heights `a` and `b`, `min(count[a], count[b])` pairs reach the height `a + b`. For equal heights it is `count[a] / 2`. Add the planks that already have the height.", "insight": "Fix the target height `h`."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(d²)", "space": "O(d²)"}, {"heading": "Alternative: Two Pointers per Height", "name": "Two Pointers per Height", "note": "Alternative", "time": "O(n³)", "space": "O(n²)"}]
player: "table"
---

## The Problem in Brief

All planks of the fence must have the same height. You may use a plank as it is, or join two planks into one whose height is the sum of both.

Each original plank can be used once. Return the largest number of planks of equal height that you can build.

**Limits:** 1 ≤ n ≤ 1000, 1 ≤ planks\[i\] ≤ 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `planks = [4, 4]`

**Output:** `2`

Use both planks as they are.

</div>

<div class="card">

### Example 2

**Input:** `planks = [1, 1, 2]`

**Output:** `2`

Join the two 1s to get a second plank of height 2.

</div>

<div class="card">

### Example 3

**Input:** `planks = [9]`

**Output:** `1`

A single plank is a fence of width 1.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/widest-possible-fence/)

</aside>

## Key Insight

Fix the target height `h`. A plank of height `a` can only be joined with one of height `h - a`. So the planks fall into groups that never compete with each other.

There are too many possible heights to try them all, up to 10<sup>9</sup>. But only sums of two existing heights matter. With `d` different heights there are at most `d² / 2` sums.

<aside class="warning">

**Common mistake: reusing a plank for two pairs** For `h = 8` and three planks of height 4, only one pair is possible. The third 4 is left over. Use integer division for equal halves and the smaller count for different halves.

</aside>

## Solution

### Steps

1. Count the planks of each height.
2. Start the result for each height with its own count.
3. For every pair of different heights `a < b`, add the smaller count to the result of `a + b`.
4. For every height `a`, add `count[a] / 2` to the result of `2a`.
5. Return the largest result.

### Code

<!-- code: 1-solution -->

### Why It Works

For a fixed `h`, every plank below `h` has exactly one possible partner height. The pairs of different groups use different planks. Planks of height `h` cannot be part of a pair, since all heights are positive. So the counts can simply be added.

### Complexity

| Time | Space |
| --- | --- |
| O(d²) | O(d²) |

`d` is the number of different heights, at most 1000. Sums can reach 2 × 10<sup>9</sup>, so use 64-bit keys.

## Step-by-Step Example

Take `planks = [2,6,4,4,1,7,8]` and look at the height 8.

| Source | Planks of height 8 |
| --- | --- |
| The plank 8 itself | 1 |
| 2 + 6 | 1 |
| 4 + 4 | 1 |
| 1 + 7 | 1 |
| Total | 4, which is the best height |

## Alternative: Two Pointers per Height

Sort the planks and, for each possible height, match small and large planks from both ends. This is easy to follow but slower.

<!-- code: 2-python-version -->

**Time:** O(n³). **Space:** O(n²).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 949 small inputs and checked against a separate brute-force solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `planks = [1, 2, 3]` | `2` | 1 + 2 = 3 gives a second plank |
| `planks = [5, 5, 5]` | `3` | Three single planks beat one pair |
| `planks = [1, 1, 1, 1]` | `4` | Four planks of height 1 |
| `planks = [1000000000, 1000000000, 1]` | `2` | A sum of 2 × 10<sup>9</sup> needs 64 bits |

## FAQs

<details>
<summary>Why is it not a matching problem?</summary>

For a fixed height every plank has only one possible partner height. There is nothing to choose, so counting is enough.

</details>

<details>
<summary>Is it necessary to use all planks?</summary>

No. Planks that do not fit are left over.

</details>

<details>
<summary>Can three planks be joined?</summary>

No, exactly two. This keeps the number of possible heights small.

</details>

<details>
<summary>Is O(n²) fast enough?</summary>

Yes. With 1000 planks there are at most about 500,000 different pairs of heights.

</details>

## Related Problems

- [4066. Maximum Equal Adjacent Pairs After at Most One Replacement](/Leetcode/4066-maximum-equal-adjacent-pairs-after-at-most-one-replacement.html): counts pairs of values and picks the best.
- [4140. Count Pairs With Equal Digit Sum and Index Gap](/Leetcode/4140-count-pairs-with-equal-digit-sum-and-index-gap.html): counts matching pairs with a map.
- [3961. Maximize Sum of Device Ratings](/Leetcode/3961-maximize-sum-of-device-ratings.html): moves units between devices to raise a sum.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
