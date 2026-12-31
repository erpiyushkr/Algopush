---
number: 4065
name: "Rearrange Array by Removing Distinct Values"
title: "LeetCode 4065: Rearrange Array by Removing Distinct Values"
description: "LeetCode 4065: the k-th copy of a value leaves in round k, so sort by round and then by value. Simple O(n log n) code in C++, Java and Python."
level: "easy"
topics: ["Arrays", "Hashing", "Sorting"]
sourceTopics: ["Array", "Hash Table", "Sorting"]
contest: "Weekly Contest 521, Question 1"
leetcode: "https://leetcode.com/problems/rearrange-array-by-removing-distinct-values/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4065.png"
quick: {"ask": "Again and again, take one copy of every value that is still in the array and write them down in rising order. Return the full list.", "answer": "The first copy of a value leaves in round 1, the second in round 2, and so on. Give every element its round number and sort by round, then by value.", "insight": "The number of earlier copies tells you the round."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n log n)", "space": "O(n)"}, {"heading": "Alternative: Play the Rounds", "name": "Play the Rounds", "note": "Alternative", "time": "O(r × d log d)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

You start with an array and an empty list. In each round you look at the different values that are left in the array. You remove one copy of each and add them to the list from small to large. The rounds go on until the array is empty.

Return the list.

**Limits:** 1 ≤ n ≤ 100, 1 ≤ nums\[i\] ≤ 100.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [5, 2, 5]`

**Output:** `[2, 5, 5]`

Round 1 takes 2 and 5. Round 2 takes the other 5.

</div>

<div class="card">

### Example 2

**Input:** `nums = [9, 8, 7]`

**Output:** `[7, 8, 9]`

One round is enough, so this is plain sorting.

</div>

<div class="card">

### Example 3

**Input:** `nums = [1, 1, 1]`

**Output:** `[1, 1, 1]`

Three rounds with one value each.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/rearrange-array-by-removing-distinct-values/)

</aside>

## Key Insight

A value with three copies takes part in the rounds 1, 2 and 3, and then it is gone. So you do not have to play the rounds. For each element, count how many equal elements came before it. That number is its round.

Inside a round the values are sorted. So the list is just the array, sorted by the pair (round, value).

<aside class="warning">

**Common mistake: removing elements while looping over the array** Deleting from a list during a loop skips elements in most languages. Count the copies instead, and leave the array as it is.

</aside>

## Solution

### Steps

1. Go through the array and count the copies of each value.
2. For each element, make the pair (number of earlier copies, value).
3. Sort all pairs.
4. Return only the values.

### Code

<!-- code: 1-solution -->

### Why It Works

In each round exactly one copy of every remaining value leaves. A value with `c` copies is present in the first `c` rounds, so its copies get the rounds 0 to `c - 1`. Those are exactly the numbers of earlier copies. Equal elements look the same, so it does not matter which copy gets which round.

### Complexity

| Time | Space |
| --- | --- |
| O(n log n) | O(n) |

With values up to 100 you could also count and loop, which takes O(n + 100 × rounds).

## Step-by-Step Example

Take `nums = [4, 2, 4, 9, 2, 4]`.

| Element | Earlier copies | Pair |
| --- | --- | --- |
| 4 | 0 | (0, 4) |
| 2 | 0 | (0, 2) |
| 4 | 1 | (1, 4) |
| 9 | 0 | (0, 9) |
| 2 | 1 | (1, 2) |
| 4 | 2 | (2, 4) |

Sorted, the pairs give 2, 4, 9 for round 0, then 2, 4 for round 1 and 4 for round 2.

## Alternative: Play the Rounds

Count the copies, then repeat the rounds as described. Here `r` is the number of rounds and `d` the number of different values. It is just as good for these small limits.

<!-- code: 2-python-version -->

**Time:** O(r × d log d). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 740 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [6]` | `[6]` | One element, one round |
| `nums = [3, 3, 1]` | `[1, 3, 3]` | The small value leaves only once |
| `nums = [100, 1, 100, 1]` | `[1, 100, 1, 100]` | Two full rounds |

## FAQs

<details>
<summary>Does the original order of the array matter?</summary>

No. Only the number of copies of each value is important.

</details>

<details>
<summary>Do I need a stable sort?</summary>

No. Two different pairs are never equal, because the same value never gets the same round twice.

</details>

<details>
<summary>Can this be done without sorting?</summary>

Yes. Use an array of 101 counters and go through the values from 1 to 100 in each round.

</details>

## Related Problems

- [4093. Maximize Sum After At Most K Digit Rearrangements](/Leetcode/4093-maximize-sum-after-at-most-k-digit-rearrangements.html): sorts to find the best changes.
- [2094. Finding 3-Digit Even Numbers](/Leetcode/2094-finding-3-digit-even-numbers.html): also counts copies of small numbers.
- [4049. Count Values With Equally Spaced Occurrences II](/Leetcode/4049-count-values-with-equally-spaced-occurrences-ii.html): also counts the copies of each value.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
