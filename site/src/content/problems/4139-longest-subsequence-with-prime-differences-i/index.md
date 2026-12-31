---
number: 4139
name: "Longest Subsequence With Prime Differences I"
title: "LeetCode 4139: Longest Subsequence With Prime Differences I"
description: "LeetCode 4139: the values are a distraction, only the index gaps count. The answer is (n + 1) / 2. Code in C++, Java and Python with a short proof."
level: "easy"
topics: ["Arrays", "Mathematics"]
sourceTopics: ["Array", "Math"]
contest: "Weekly Contest 532, Question 1"
leetcode: "https://leetcode.com/problems/longest-subsequence-with-prime-differences-i/"
published: "2027-01-01"
updated: "2027-01-01"
image: "/img/problems/4139.png"
quick: {"ask": "Pick elements of `nums` from left to right so that the distance between the indexes of two consecutive picks is always a prime number. Return the largest possible number of picks.", "answer": "The smallest prime is 2, so every pick needs at least two index steps. Start at index 0 and take every second element. This gives (n + 1) / 2 picks, rounded down.", "insight": "The rule talks about indexes, not about the values."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(1)", "space": "O(1)"}, {"heading": "Alternative: Dynamic Programming", "name": "Dynamic Programming", "note": "Alternative", "time": "O(n² · √n)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

You get an array `nums` with at least two elements. A subsequence keeps the original order but may leave out elements. It is good if every two elements that follow each other in it had a prime distance in the original array.

A subsequence with only one element is always good. Return the length of the longest good subsequence.

**Limits:** 2 ≤ length of nums ≤ 100, 1 ≤ nums\[i] ≤ 100.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [9, 9, 9, 9]`

**Output:** `2`

For example index 0 and index 2. The distance 1 is not prime.

</div>

<div class="card">

### Example 2

**Input:** `nums = [40, 7, 13, 2, 8]`

**Output:** `3`

The indexes 0, 2 and 4.

</div>

<div class="card">

### Example 3

**Input:** `nums = [6, 1]`

**Output:** `1`

The only distance is 1, so just one element can be taken.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/longest-subsequence-with-prime-differences-i/)

</aside>

## Key Insight

Read the rule twice. It asks for the distance of the indexes. The numbers in the array never appear in it, so two arrays of the same length always have the same answer.

Now it is a question of packing. How many picks fit into `n` places if two picks must be at least 2 apart? Take every second place.

<aside class="warning">

**Common mistake: checking the difference of the values** That is the rule of problem 4141. Here \[9, 9, 9, 9\] gives 2, although all differences between the values are 0.

</aside>

## Solution

### Steps

1. Take the length `n` of the array.
2. Return `(n + 1) / 2` with whole-number division.

### Code

<!-- code: 1-solution -->

### Why It Works

**It can be reached:** the indexes 0, 2, 4 and so on have the distance 2 each time, and 2 is prime. There are (n + 1) / 2 of them, rounded down.

**More is impossible:** 1 is not a prime number, so two consecutive picks are at least 2 apart. With `k` picks, the last one is at least 2(k - 1) places after the first. This has to fit into n - 1 steps, so `k` is at most (n - 1) / 2 + 1, which is the same number.

### Complexity

| Time | Space |
| --- | --- |
| O(1) | O(1) |

Only the length of the array is used. The array is not read at all.

## Step-by-Step Example

Take `nums = [12, 5, 30, 8, 8, 21, 4]`.

| Pick | Index | Distance to the pick before |
| --- | --- | --- |
| 1 | 0 | none |
| 2 | 2 | 2 |
| 3 | 4 | 2 |
| 4 | 6 | 2 |

The array has 7 elements, and (7 + 1) / 2 = 4.

## Alternative: Dynamic Programming

If you do not see the shortcut, let `best[i]` be the longest good subsequence that ends at index `i`. Look at all earlier indexes with a prime distance. With 100 elements this is fast, and it would also work if some distances were forbidden.

<!-- code: 2-python-version -->

**Time:** O(n² · √n). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 907 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [1, 1]` | `1` | Two neighbours have the distance 1, which is not prime |
| `nums = [5, 6, 7]` | `2` | The first and the last element |
| `nums = [3, 3, 3, 3, 3, 3]` | `3` | An even length: one place at the end stays unused |

## FAQs

<details>
<summary>Is 1 a prime number?</summary>

No. A prime number has exactly two divisors, 1 and itself. The number 1 has only one divisor.

</details>

<details>
<summary>Why does the problem give an array if only its length matters?</summary>

It hides the short solution. Many people start with dynamic programming, which also gives the correct answer.

</details>

<details>
<summary>Would a larger prime distance ever help?</summary>

No. A larger distance uses more places for the same number of picks. A distance of 3 is allowed, but never better than 2.

</details>

## Related Problems

- [4141. Longest Subsequence With Prime Differences II](/Leetcode/4141-longest-subsequence-with-prime-differences-ii.html): the version where the differences of the values must be prime.
- [3618. Split Array by Prime Indices](/Leetcode/3618-split-array-by-prime-indices.html): also works with prime indexes.
- [4140. Count Pairs With Equal Digit Sum and Index Gap](/Leetcode/4140-count-pairs-with-equal-digit-sum-and-index-gap.html): another problem with a rule about the distance of two indexes.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
