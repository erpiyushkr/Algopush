---
number: 3890
name: "Integers With Multiple Sum of Two Cubes"
title: "LeetCode 3890: Integers With Multiple Sum of Two Cubes"
description: "LeetCode 3890: build all sums of two cubes and keep those that appear twice. C++, Java and Python code, with the famous taxi number 1729."
level: "medium"
topics: ["Mathematics", "Hashing", "Sorting"]
sourceTopics: ["Hash Table", "Sorting", "Counting", "Enumeration"]
contest: "Weekly Contest 496, Question 2"
leetcode: "https://leetcode.com/problems/integers-with-multiple-sum-of-two-cubes/"
published: "2027-01-01"
updated: "2027-01-01"
image: "/img/problems/3890.png"
quick: {"ask": "Return all integers up to `n`, in increasing order, that can be written as a sum of two positive cubes in at least two different ways.", "answer": "Go through all pairs `a ≤ b` with `a³ + b³ ≤ n` and count how often each sum appears. Keep the sums with a count of at least 2 and sort them.", "insight": "Cubes grow so fast that no number above 1000 is needed for the largest `n`."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n^(2/3))", "space": "O(n^(2/3))"}, {"heading": "Alternative: Sort All Sums", "name": "Sort All Sums", "note": "Alternative", "time": "O(P log P)", "space": "O(P)"}]
player: "table"
---

## The Problem in Brief

A number `x` is good if there are at least two different pairs `(a, b)` of positive integers with `a ≤ b` and `x = a³ + b³`. The condition `a ≤ b` makes sure that swapping the two numbers does not count as a new pair.

Return a sorted list of all good numbers that are at most `n`. The list can be empty.

**Limits:** 1 ≤ n ≤ 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `n = 2000`

**Output:** `[1729]`

1 + 1728 and 729 + 1000.

</div>

<div class="card">

### Example 2

**Input:** `n = 14000`

**Output:** `[1729, 4104, 13832]`

13832 is 2<sup>3</sup> + 24<sup>3</sup> and 18<sup>3</sup> + 20<sup>3</sup>.

</div>

<div class="card">

### Example 3

**Input:** `n = 100`

**Output:** `[]`

Every sum up to 100 has only one way.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/integers-with-multiple-sum-of-two-cubes/)

</aside>

## Key Insight

Testing each `x` up to a billion is hopeless. Turn the question around: do not look for pairs for a given sum, but create all sums from the pairs.

How many pairs are there? The cube of 1000 is already a billion, so `a` and `b` are below 1000. That gives fewer than half a million pairs. Each one produces one sum. A sum that is produced twice is good.

<aside class="warning">

**Common mistake: counting (a, b) and (b, a) as two ways** Then every sum of two different cubes would appear twice, for example 9 = 1 + 8. Let `b` start at `a` to avoid this.

</aside>

## Solution

### Steps

1. Create an empty hash map for the counts.
2. For each `a` starting at 1, go through `b = a, a + 1, ...` as long as `a³ + b³` is at most `n`.
3. Increase the count of this sum.
4. Collect all sums with a count of at least 2.
5. Sort them and return them.

### Code

<!-- code: 1-solution -->

### Why It Works

Every pair with `a ≤ b` and a sum of at most `n` is visited exactly once. So the count of `x` is the number of different ways to write it. The good numbers are exactly those with a count of 2 or more.

### Complexity

| Time | Space |
| --- | --- |
| O(n^(2/3)) | O(n^(2/3)) |

For the largest `n` there are about 440,000 pairs. Only a small part of the sums is good, so the sorting at the end hardly matters.

## Step-by-Step Example

Take `n = 4200`.

| Pair | Cubes | Sum |
| --- | --- | --- |
| 1, 12 | 1 + 1728 | 1729 |
| 9, 10 | 729 + 1000 | 1729 |
| 2, 16 | 8 + 4096 | 4104 |
| 9, 15 | 729 + 3375 | 4104 |

All other sums up to 4200 appear only once.

## Alternative: Sort All Sums

Put all `P` sums into a list and sort it. Equal sums stand next to each other, so a single pass finds them. This needs no hash map, and the result is sorted automatically.

<!-- code: 2-python-version -->

**Time:** O(P log P). **Space:** O(P).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 302 small inputs and checked against a separate simple solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `n = 1` | `[]` | The smallest sum is 1 + 1 = 2 |
| `n = 1728` | `[]` | Just below the first good number |
| `n = 1729` | `[1729]` | The limit itself is included |

## FAQs

<details>
<summary>Why is 1729 famous?</summary>

The mathematician Hardy once told Ramanujan that his taxi had the boring number 1729. Ramanujan answered that it is the smallest number that is a sum of two cubes in two ways.

</details>

<details>
<summary>Can a³ + b³ overflow?</summary>

Not if you stop in time. With values up to 1000, each cube is at most 10<sup>9</sup>, and the sum of two is below 2<sup>31</sup>.

</details>

<details>
<summary>Can a number have three ways?</summary>

Yes, but the first one is 87,539,319. That is inside the limits, so do not test for exactly 2.

</details>

## Related Problems

- [3932. Count K-th Roots in a Range](/Leetcode/3932-count-k-th-roots-in-a-range.html): also uses the fact that powers grow quickly.
- [4078. Three Fibonacci Sum](/Leetcode/4078-three-fibonacci-sum.html): also asks whether a number is a special sum.
- [869. Reordered Power of 2](/Leetcode/869-reordered-power-of-2.html): also creates all candidates instead of testing every number.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
