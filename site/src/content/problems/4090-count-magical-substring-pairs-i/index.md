---
number: 4090
name: "Count Magical Substring Pairs I"
title: "LeetCode 4090: Count Magical Substring Pairs I Solution"
description: "LeetCode 4090: count neighbouring substrings with the same number of distinct letters by grouping them at each cut. C++, Java and Python."
level: "medium"
topics: ["Strings", "Hashing", "Simulation"]
sourceTopics: ["String", "Counting", "Enumeration"]
contest: "Biweekly Contest 194, Question 3"
leetcode: "https://leetcode.com/problems/count-magical-substring-pairs-i/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4090.png"
quick: {"ask": "Choose two substrings that touch: the second starts right after the first ends. Return the number of magical pairs.", "answer": "For each cut, count substrings that end just before it and substrings that start just after it, grouped by number of distinct letters. Multiply equal groups and add the products.", "insight": "Trying all start, middle and end positions gives about 1.3 billion triples for n = 2000."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n² + 26n)", "space": "O(26n)"}, {"heading": "Brute Force: Try All Triples", "name": "Brute Force: Try All Triples", "time": "O(n⁴)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

Choose two substrings that touch: the second starts right after the first ends. The pair is magical if both contain the same number of distinct letters.

Return the number of magical pairs.

**Limits:** 2 ≤ n ≤ 2000, lowercase letters only.

<div class="cards">

<div class="card">

### Example 1

**Input:** `s = "abb"`

**Output:** `3`

"a" with "b", "a" with "bb", and the first "b" with the second.

</div>

<div class="card">

### Example 2

**Input:** `s = "ab"`

**Output:** `1`

The only pair is "a" and "b".

</div>

<div class="card">

### Example 3

**Input:** `s = "abca"`

**Output:** `4`

Three pairs of single letters, plus "ab" with "ca".

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/count-magical-substring-pairs-i/)

</aside>

## Key Insight

Trying all start, middle and end positions gives about 1.3 billion triples for n = 2000. But once the cut is fixed, the two sides are independent.

There are only 26 possible numbers of distinct letters. If 5 substrings on the left and 3 on the right have 2 distinct letters, they form 5 × 3 pairs. So we only need group sizes.

<aside class="warning">

**Common mistake: recounting distinct letters for each substring** Building a set for every substring makes the counting step cubic. Extend each substring by one letter instead, and update a bit mask of the letters seen.

</aside>

## Solution

### Steps

1. For every start `l`, extend the end `r` and keep a mask of letters seen.
2. With `d` distinct letters, add 1 to `starts[l][d]` and to `ends[r][d]`.
3. For each cut after index `j`, multiply `ends[j][d]` by `starts[j + 1][d]` for all `d`.
4. Return the sum of all products.

### Code

<!-- code: 1-solution -->

### Why It Works

Each pair has exactly one cut `j` and one shared number `d`. It is counted once in the product for that `j` and `d`, because every left substring can be combined with every right substring.

### Complexity

| Time | Space |
| --- | --- |
| O(n² + 26n) | O(26n) |

The two tables hold 27 numbers per index. The answer is below 1.4 × 10<sup>9</sup>, so it fits in a 32-bit integer.

## Step-by-Step Example

Take `s = "abca"`. There are three possible cuts.

| Cut after | Left substrings | Right substrings | Pairs |
| --- | --- | --- | --- |
| index 0 | a (1) | b (1), bc (2), bca (3) | 1 × 1 = 1 |
| index 1 | b (1), ab (2) | c (1), ca (2) | 1 + 1 = 2 |
| index 2 | c (1), bc (2), abc (3) | a (1) | 1 |
| Total |  |  | 4 |

## Brute Force: Try All Triples

Test every start, cut and end with Python sets. This is only useful for short strings.

<!-- code: 2-python-version -->

**Time:** O(n⁴). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 782 small inputs and checked against a separate brute-force solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `s = "aa"` | `1` | The shortest string with equal letters |
| `s = "aaaa"` | `10` | Everything has one distinct letter, so every triple counts |
| `s = "abcd"` | `4` | All letters are different |
| `s = "aabb"` | `6` | Two blocks of equal letters |

## FAQs

<details>
<summary>What do the numbers in brackets mean in the walkthrough?</summary>

They are the numbers of distinct letters. Only substrings with the same number can be paired.

</details>

<details>
<summary>Can the answer overflow a 32-bit integer?</summary>

No. For n = 2000 there are at most 1,333,333,000 triples, which is below the limit of about 2.1 billion.

</details>

<details>
<summary>Is there a faster method?</summary>

Yes. For each index, the number of distinct letters changes at most 26 times, so the groups can be found in O(26n). LeetCode uses that for the harder version of this problem.

</details>

<details>
<summary>Do overlapping or distant substrings count?</summary>

No. The second substring must start directly after the first one ends.

</details>

## Related Problems

- [4035. Maximum Valid Split Positions I](/Leetcode/4035-maximum-valid-split-positions-i.html): compares a prefix and a suffix at each split.
- [4142. Smallest Balanced Split Queries](/Leetcode/4142-smallest-balanced-split-queries.html): compares letter counts on both sides of a split.
- [2799. Count Complete Subarrays in an Array](/Leetcode/2799-count-complete-subarrays-in-an-array.html): counts subarrays by their distinct values.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
