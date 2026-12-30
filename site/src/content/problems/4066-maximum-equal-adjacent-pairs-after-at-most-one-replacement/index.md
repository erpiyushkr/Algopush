---
number: 4066
name: "Maximum Equal Adjacent Pairs After at Most One Replacement"
title: "LeetCode 4066: Maximum Equal Adjacent Pairs After at Most One Replacement"
description: "LeetCode 4066: count equal neighbours, then add the most common pair of different neighbours. O(n) hash map code in C++, Java and Python."
level: "medium"
topics: ["Arrays", "Hashing"]
sourceTopics: ["Array", "Hash Table", "Counting"]
contest: "Weekly Contest 521, Question 2"
leetcode: "https://leetcode.com/problems/maximum-equal-adjacent-pairs-after-at-most-one-replacement/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4066.png"
quick: {"ask": "You may choose two values `x` and `y` once and replace every `x` in the array with `y`. Return the largest possible number of neighbouring positions that hold equal values.", "answer": "Replacing all `x` with `y` keeps every equal neighbour pair and makes each neighbouring `x`, `y` pair equal. So the answer is the number of equal pairs plus the most frequent unequal pair, ignoring order.", "insight": "The replacement never destroys an equal pair."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(n)"}, {"heading": "Brute Force: Try Every Replacement", "name": "Brute Force: Try Every Replacement", "time": "", "space": ""}]
player: "table"
---

## The Problem in Brief

You may choose two values `x` and `y` once and replace every `x` in the array with `y`.

Return the largest possible number of neighbouring positions that hold equal values.

**Limits:** 2 ≤ n ≤ 10<sup>5</sup>, 1 ≤ nums\[i\] ≤ 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [4, 4, 7]`

**Output:** `2`

One pair is equal already. Replacing 7 with 4 adds another.

</div>

<div class="card">

### Example 2

**Input:** `nums = [5, 5]`

**Output:** `1`

There is only one pair, and it is equal.

</div>

<div class="card">

### Example 3

**Input:** `nums = [1, 2, 3, 1, 2]`

**Output:** `2`

1 and 2 meet twice. Merging them gives two equal pairs.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/maximum-equal-adjacent-pairs-after-at-most-one-replacement/)

</aside>

## Key Insight

The replacement never destroys an equal pair. If both elements were `x`, both become `y`.

A pair of different neighbours becomes equal only if it consists of exactly `x` and `y`. So each unordered pair of values has its own gain: how often the two are neighbours.

<aside class="warning">

**Common mistake: counting (x, y) and (y, x) separately** The array `[1,2,1]` contains the pairs 1, 2 and 2, 1. Merging 1 and 2 fixes both of them. Sort the two values before using them as a key.

</aside>

## Solution

### Steps

1. Go through all neighbouring positions.
2. If the two values are equal, increase `equal`.
3. Otherwise use the smaller and the larger value as a key and count it.
4. Return `equal` plus the largest count, or just `equal` if no such pair exists.

### Code

<!-- code: 1-solution -->

### Why It Works

After merging `x` and `y`, the equal pairs are the old equal pairs plus the pairs made of `x` and `y`. Every other pair keeps two different values. So choosing the most common unordered pair is optimal.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(n) |

There are at most n - 1 different keys in the hash map.

## Step-by-Step Example

Take `nums = [3,8,3,3,5,8]`.

| Neighbours | Key | Effect |
| --- | --- | --- |
| 3, 8 | (3, 8) | Count 1 |
| 8, 3 | (3, 8) | Count 2 |
| 3, 3 | Equal | equal = 1 |
| 3, 5 | (3, 5) | Count 1 |
| 5, 8 | (5, 8) | Count 1 |
| Answer |  | 1 + 2 = 3 |

## Brute Force: Try Every Replacement

Replace each value with every other value and count equal neighbours each time.

<!-- code: 2-python-version -->

**Time:** O(d² × n) for d different values. **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 769 small inputs and checked against a separate brute-force solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [9, 9, 9]` | `2` | No unequal pair exists |
| `nums = [1, 2]` | `1` | One merge makes the only pair equal |
| `nums = [1, 2, 3, 4]` | `1` | All pairs are equally good |
| `nums = [1000000000, 1, 1000000000]` | `2` | Large values need a safe key |

## FAQs

<details>
<summary>Is it allowed to do no replacement?</summary>

Yes, the operation is optional. If all values are equal, no replacement is needed and the count is already n - 1.

</details>

<details>
<summary>Does it matter whether x becomes y or y becomes x?</summary>

No. In both cases the two groups end up with the same value.

</details>

<details>
<summary>How does the 64-bit key work?</summary>

The smaller value is moved 32 bits to the left and the larger one fills the lower bits. Both are below 2^30, so different pairs always get different keys.

</details>

<details>
<summary>Is itertools.pairwise always available?</summary>

It was added in Python 3.10. In older versions use zip(nums, nums\[1:\]).

</details>

## Related Problems

- [4093. Maximize Sum After At Most K Digit Rearrangements](/Leetcode/4093-maximize-sum-after-at-most-k-digit-rearrangements.html): also picks the change with the largest gain.
- [4049. Count Values With Equally Spaced Occurrences II](/Leetcode/4049-count-values-with-equally-spaced-occurrences-ii.html): groups positions by value.
- [4007. Widest Possible Fence](/Leetcode/4007-widest-possible-fence.html): counts how values can be combined.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
