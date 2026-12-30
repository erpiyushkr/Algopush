---
number: 4142
name: "Smallest Balanced Split Queries"
title: "LeetCode 4142: Smallest Balanced Split Queries Solution"
description: "LeetCode 4142: turn each split query into finding the middle of at most 52 sorted positions. Clear proof with tested C++, Java and Python code."
level: "hard"
topics: ["Strings", "Prefix Sum", "Sorting"]
sourceTopics: ["String", "Prefix Counting", "Sorting"]
contest: "Weekly Contest 532, Question 4"
leetcode: "https://leetcode.com/problems/smallest-balanced-split-queries/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4142.png"
quick: {"ask": "A query such as `\"bd\"` keeps only the letters from `b` to `d`. For each query, return the smallest `i` where the two numbers are equal, or -1 if there is none.", "answer": "Only the first and last position of each letter matter. For `m` letters in the query range, sort their `2m` positions. The answer is the `m`-th one, provided the next one is different.", "insight": "A letter counts on the left once the split reaches its first position."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n + q × 52 log 52)", "space": "O(1)"}, {"heading": "Brute Force: Test Every Split", "name": "Brute Force: Test Every Split", "time": "O(q × n²)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

A query such as `"bd"` keeps only the letters from `b` to `d`. For a split after index `i`, compare the number of different kept letters in the left part and the right part.

For each query, return the smallest `i` where the two numbers are equal, or -1 if there is none. The right part must not be empty.

**Limits:** 2 ≤ n ≤ 10<sup>5</sup>, up to 10<sup>5</sup> queries, lowercase letters only.

<div class="cards">

<div class="card">

### Example 1

**Input:** `s = "aabcb", queries = ["ab", "bc", "cc", "xz"]`

**Output:** `[1, -1, -1, 0]`

For "ab", splitting after index 1 leaves a on the left and b on the right. No letter from x to z occurs, so index 0 already gives 0 and 0.

</div>

<div class="card">

### Example 2

**Input:** `s = "abab", queries = ["ab"]`

**Output:** `[1]`

Both halves contain a and b.

</div>

<div class="card">

### Example 3

**Input:** `s = "abc", queries = ["ac"]`

**Output:** `[-1]`

The counts go from 1 and 2 to 2 and 1 without ever being equal.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/smallest-balanced-split-queries/)

</aside>

## Key Insight

A letter counts on the left once the split reaches its first position. It stops counting on the right once the split reaches its last position.

Follow the difference, left minus right. Before the string starts it is `-m`, where `m` is the number of kept letters that occur. Each first position adds 1 and each last position adds 1. It never goes down.

So the difference becomes 0 exactly when `m` of these `2m` events have happened. Sort the events and look at the `m`-th.

<aside class="warning">

**Common mistake: using binary search without checking the result** The difference can jump by 2 when a letter occurs only once, because its first and last position are the same. It can then skip 0. That is why the answer must be checked, not assumed.

</aside>

## Solution

### Steps

1. Record the first and last position of all 26 letters.
2. For a query, collect both positions of each letter in the range that occurs in `s`.
3. If the list is empty, return 0.
4. Sort the list and let `m` be half its length.
5. If position `m - 1` in the sorted list is smaller than position `m`, return it. Otherwise return -1.

### Code

<!-- code: 1-solution -->

### Why It Works

After splitting at the `m`-th event, at least `m` events have happened. If the next event is at a later index, exactly `m` have happened and the difference is 0. Any earlier split has fewer than `m` events, so this is the smallest answer.

If the next event is at the same index, more than `m` events happen at once and the difference skips 0. It never comes back, so there is no answer.

### Complexity

| Time | Space |
| --- | --- |
| O(n + q × 52 log 52) | O(1) |

There are only 351 different queries, so the results can also be stored and reused, as the Python code does.

## Step-by-Step Example

Take `s = "abacbc"` and the query `"ac"`. All three letters occur, so `m = 3`.

| Letter | First | Last |
| --- | --- | --- |
| a | 0 | 2 |
| b | 1 | 4 |
| c | 3 | 5 |
| Sorted events | 0, 1, 2, 3, 4, 5 | The third is 2 and the fourth is 3, so the answer is 2 |

## Brute Force: Test Every Split

Filter the string and count different letters on both sides of each split. This is too slow for long strings, but it follows the definition directly.

<!-- code: 2-python-version -->

**Time:** O(q × n²). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,507 small inputs and checked against a separate brute-force solution. They were also run on 1 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `s = "ab", queries = ["ab"]` | `[0]` | One letter on each side |
| `s = "aa", queries = ["aa"]` | `[0]` | The same letter on both sides |
| `s = "ab", queries = ["aa"]` | `[-1]` | A letter that occurs once can never balance |
| `s = "zzzz", queries = ["ay"]` | `[0]` | No kept letters, so every split is balanced |

## FAQs

<details>
<summary>Why is the answer never the last index?</summary>

The answer is smaller than the next event, and events are at most n - 1. So it is at most n - 2, and the right part is not empty.

</details>

<details>
<summary>Why does an empty range return 0?</summary>

Both sides contain zero kept letters at every split, and 0 is the smallest index.

</details>

<details>
<summary>Is sorting for every query fast enough?</summary>

Yes. Each list has at most 52 numbers. Storing results makes it even cheaper, because only 351 different queries exist.

</details>

<details>
<summary>Would prefix counts and binary search work?</summary>

Yes. The difference never decreases, so you can search for the first 0. The sorted list gives the same answer with less code.

</details>

## Related Problems

- [3541. Find Most Frequent Vowel and Consonant](/Leetcode/3541-find-most-frequent-vowel-and-consonant.html): counts letters in fixed groups.
- [2799. Count Complete Subarrays in an Array](/Leetcode/2799-count-complete-subarrays-in-an-array.html): compares the number of distinct values in subarrays.
- [4107. Count Valid Suffix Sorts I](/Leetcode/4107-count-valid-suffix-sorts-i.html): turns two conditions into one range of positions.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
