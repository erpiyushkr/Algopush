---
number: 3998
name: "Transform Binary String Using Subsequence Sort"
title: "LeetCode 3998: Transform Binary String Using Subsequence Sort"
description: "LeetCode 3998: sorting only moves ones to the right, so put the missing ones into the last question marks. O(n) per string in C++, Java and Python."
level: "medium"
topics: ["Strings", "Greedy", "Prefix Sum"]
sourceTopics: ["Array", "Two Pointers", "String", "Greedy"]
contest: "Weekly Contest 511, Question 3"
leetcode: "https://leetcode.com/problems/transform-binary-string-using-subsequence-sort/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/3998.png"
quick: {"ask": "You may sort any subsequence of the binary string `s`, as often as you like. For each pattern with `0`, `1` and `?`, decide if `s` can become a string that fits the pattern.", "answer": "Sorting moves ones to the right and never to the left. So fill the question marks with zeros first and ones last, until the number of ones is right. The pattern works if no prefix has more ones than the same prefix of `s`.", "insight": "Ones can only move to the right, so they should be placed as far to the right as possible."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n · q)", "space": "O(1)"}, {"heading": "Brute Force: Try Every Swap", "name": "Try Every Swap", "note": "Brute force", "time": "O(2ⁿ · n²)", "space": "O(2ⁿ · n)"}]
player: "table"
---

## The Problem in Brief

You get a binary string `s` and a list `strs` of patterns with the same length. In one operation you choose any positions of `s`, sort the characters at these positions, and put them back at the same positions. You can repeat this.

For each pattern, every `?` may become `0` or `1`. Return a list with `true` where `s` can be turned into a string that fits the pattern, and `false` otherwise.

**Limits:** 1 ≤ length of s ≤ 2000, 1 ≤ number of patterns ≤ 2000, all patterns are as long as s.

<div class="cards">

<div class="card">

### Example 1

**Input:** `s = "110", strs = ["0??", "1?1", "??1"]`

**Output:** `[true, true, true]`

The results can be "011", "101" and "011" or "101".

</div>

<div class="card">

### Example 2

**Input:** `s = "011", strs = ["1??", "0?1"]`

**Output:** `[false, true]`

A one can never move to the front.

</div>

<div class="card">

### Example 3

**Input:** `s = "10", strs = ["00", "11", "??"]`

**Output:** `[false, false, true]`

The number of ones never changes.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/transform-binary-string-using-subsequence-sort/)

</aside>

## Key Insight

Sorting a subsequence puts its zeros first and its ones last. The simplest useful case has two positions: a 1 on the left and a 0 on the right change places. So a 1 moves to the right and a 0 moves to the left. The other way round never happens.

This gives two rules. The number of ones stays the same. And if you count the ones from the left, no prefix may get more ones than it had before.

<aside class="warning">

**Common mistake: filling the question marks from the left** If you need one more 1 in "??", then "10" may be impossible while "01" is fine. A 1 that stands later is always at least as good.

</aside>

## Solution

### Steps

1. Count the ones in `s` and the fixed ones in the pattern. The difference must be filled into the question marks.
2. If the difference is negative or larger than the number of question marks, the answer is false.
3. Go from left to right. Turn the first question marks into 0 and the last ones into 1.
4. Keep the number of ones in the prefix of `s` minus the ones in the prefix of the pattern.
5. If this difference ever becomes negative, the answer is false. Otherwise it is true.

### Code

<!-- code: 1-solution -->

### Why It Works

Both rules are necessary, because sorting never moves a 1 to the left. They are also sufficient: if every prefix of the goal has at most as many ones, the first 1 of the goal is not left of the first 1 of `s`, the second not left of the second, and so on. Each 1 can then be moved to its place by swaps, starting with the last one.

Placing ones later makes every prefix count as small as possible. So if this filling fails, every other one fails too.

### Complexity

| Time | Space |
| --- | --- |
| O(n · q) | O(1) |

`n` is the length of `s` and `q` the number of patterns. The space does not include the answer.

## Step-by-Step Example

Take `s = "110100", strs = ["?1?0?0"]`.

There are three ones in `s` and one fixed one in the pattern. Two of the three question marks must become ones, so the first becomes 0.

| Position | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| s | 1 | 1 | 0 | 1 | 0 | 0 |
| Pattern | ? | 1 | ? | 0 | ? | 0 |
| Filled | 0 | 1 | 1 | 0 | 1 | 0 |
| Ones in s | 1 | 2 | 2 | 3 | 3 | 3 |
| Ones in pattern | 0 | 1 | 2 | 2 | 3 | 3 |

The lower number is never larger than the upper one, so the answer is true.

## Brute Force: Try Every Swap

Collect all strings that can be reached from `s` by exchanging a 1 with a later 0. Then compare each of them with the pattern. This works only for short strings.

<!-- code: 2-python-version -->

**Time:** O(2ⁿ · n²). **Space:** O(2ⁿ · n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 292 small inputs and checked against a separate simple solution. They were also run on 1 large input, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `s = "0", strs = ["?", "1"]` | `[true, false]` | The shortest strings |
| `s = "111", strs = ["???", "1?1"]` | `[true, true]` | Without zeros nothing can move |
| `s = "01", strs = ["10"]` | `[false]` | A sorted string cannot be unsorted |

## FAQs

<details>
<summary>Why is it enough to look at swaps of two characters?</summary>

Sorting a longer subsequence can be done with several swaps of a 1 and a later 0. So both ways reach the same strings.

</details>

<details>
<summary>Do the patterns influence each other?</summary>

No. Each one starts again from the original `s`.

</details>

<details>
<summary>Can I store the prefix counts of s once?</summary>

Yes. That saves a little work per pattern, but the time stays O(n) for each of them.

</details>

## Related Problems

- [3994. Minimum Adjacent Swaps to Partition Array](/Leetcode/3994-minimum-adjacent-swaps-to-partition-array.html): also moves elements past each other in one direction.
- [4006. Count Valid Prefixes](/Leetcode/4006-count-valid-prefixes.html): compares the numbers of zeros and ones in prefixes.
- [3980. Minimum Operations to Transform Binary String](/Leetcode/3980-minimum-operations-to-transform-binary-string.html): also turns one binary string into another.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
