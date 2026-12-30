---
number: 4049
name: "Count Values With Equally Spaced Occurrences II"
title: "LeetCode 4049: Count Values With Equally Spaced Occurrences II"
description: "LeetCode 4049: check in one pass whether all positions of a value are equally spaced. O(n) hash map solution in C++, Java and Python."
level: "medium"
topics: ["Arrays", "Hashing"]
sourceTopics: ["Array", "Hash Table"]
contest: "Biweekly Contest 191, Question 2"
leetcode: "https://leetcode.com/problems/count-values-with-equally-spaced-occurrences-ii/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4049.png"
quick: {"ask": "A value is special if it appears at least three times and the distance between neighbouring occurrences is always the same. Return the number of different special values.", "answer": "For every value store its last index, its gap and how often it occurred. If a new gap differs from the stored one, the value is out. Count values with at least three occurrences and a constant gap.", "insight": "We could collect all positions of each value and check them afterwards."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(n)"}, {"heading": "Alternative: Collect All Positions", "name": "Collect All Positions", "note": "Alternative", "time": "O(n)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

A value is special if it appears at least three times and the distance between neighbouring occurrences is always the same.

Return the number of different special values.

**Limits:** 3 ≤ n ≤ 10<sup>5</sup>, 1 ≤ nums\[i\] ≤ 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [2, 9, 2, 9, 2]`

**Output:** `1`

2 is at 0, 2 and 4. 9 appears only twice.

</div>

<div class="card">

### Example 2

**Input:** `nums = [5, 5, 5, 1, 5]`

**Output:** `0`

The gaps of 5 are 1, 1 and 2.

</div>

<div class="card">

### Example 3

**Input:** `nums = [1, 2, 3, 1, 2, 3, 1, 2, 3]`

**Output:** `3`

All three values appear with gap 3.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/count-values-with-equally-spaced-occurrences-ii/)

</aside>

## Key Insight

We could collect all positions of each value and check them afterwards. That works, but we do not need the full lists.

To compare neighbouring gaps, it is enough to know the last index and the gap before it. A value that fails once can never recover.

<aside class="warning">

**Common mistake: checking only the first and last position** `(last - first) / (count - 1)` can be a whole number even if the gaps differ. Positions 0, 1 and 4 with the average gap 2 are an example. Every gap must be compared.

</aside>

## Solution

### Steps

1. Keep a record per value: last index, gap, count, and whether it is still valid.
2. On the second occurrence, store the gap.
3. On later occurrences, compare the new gap with the stored one and mark the value as invalid if they differ.
4. At the end, count valid values with a count of at least 3.

### Code

<!-- code: 1-solution -->

### Why It Works

All gaps are equal exactly when every gap equals the first one. The loop compares each later gap with the first gap, so nothing is missed.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(n) |

Each element causes one hash map lookup and constant extra work.

## Step-by-Step Example

Take `nums = [7,4,7,4,7,4,4]`.

| Value | Positions | Gaps | Special? |
| --- | --- | --- | --- |
| 7 | 0, 2, 4 | 2, 2 | Yes |
| 4 | 1, 3, 5, 6 | 2, 2, 1 | No |
| Answer |  |  | 1 |

## Alternative: Collect All Positions

Group the indices first and test each group with a range. This version is closer to the definition and is also linear.

<!-- code: 2-python-version -->

**Time:** O(n). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 735 small inputs and checked against a separate brute-force solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [1, 1, 1]` | `1` | Neighbours have gap 1 |
| `nums = [1, 2, 3]` | `0` | No value appears three times |
| `nums = [1, 1, 1, 1, 1]` | `1` | More than three occurrences are fine |
| `nums = [8, 3, 3, 8, 3]` | `0` | The gap of 3 changes from 1 to 2 |

## FAQs

<details>
<summary>Do values with exactly two occurrences count?</summary>

No. Two positions always have one gap, so the rule asks for at least three occurrences.

</details>

<details>
<summary>Why use -1 for a broken gap in Java?</summary>

Real gaps are at least 1, so -1 can never match one. It marks the value as invalid without another field.

</details>

<details>
<summary>Can I stop as soon as a gap differs?</summary>

You can ignore that value from then on, but the other values still need the rest of the array.

</details>

<details>
<summary>Does the order of the values matter?</summary>

Only their positions matter. Values may be interleaved in any way.

</details>

## Related Problems

- [4094. Count Frequency Staircase Subarrays I](/Leetcode/4094-count-frequency-staircase-subarrays-i.html): counts values in order of appearance.
- [4140. Count Pairs With Equal Digit Sum and Index Gap](/Leetcode/4140-count-pairs-with-equal-digit-sum-and-index-gap.html): uses index gaps between equal digit sums.
- [3731. Find Missing Elements](/Leetcode/3731-find-missing-elements.html): finds what is missing from a sequence.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
