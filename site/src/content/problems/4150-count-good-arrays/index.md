---
number: 4150
name: "Count Good Arrays"
title: "LeetCode 4150: Count Good Arrays Solution"
description: "LeetCode 4150: count arrays by their last value. Each value v can follow v - 1, v or v + 1, which gives an O(n × M) DP in C++, Java and Python."
level: "medium"
topics: ["Arrays", "Dynamic Programming"]
sourceTopics: ["Array", "Dynamic Programming", "Combinatorics"]
contest: "Weekly Contest 533, Question 3"
leetcode: "https://leetcode.com/problems/count-good-arrays/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4150.png"
quick: {"ask": "Replace every `nums[i]` with a number from 1 to `nums[i]` so that neighbours differ by at most 1. Return the number of different arrays you can get, modulo 10<sup>9</sup> + 7.", "answer": "For each value `v`, store how many good arrays end with `v`. The next element can be `v` only if the one before it was `v - 1`, `v` or `v + 1`, so the new count is the sum of those three old counts.", "insight": "Only the last value decides what may come next."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n × M)", "space": "O(M)"}, {"heading": "Brute Force: Build Every Array", "name": "Build Every Array", "note": "Brute force", "time": "O(3<sup>n</sup> × M)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

You get an array of upper limits. Choose a whole number between 1 and `nums[i]` for every position. The result is good if the numbers at neighbouring positions are equal or differ by 1.

Return how many good arrays exist. The number can be huge, so return it modulo 10<sup>9</sup> + 7.

**Limits:** 1 ≤ n ≤ 10<sup>5</sup>, 1 ≤ nums\[i\] ≤ 100.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [2, 2]`

**Output:** `4`

1 and 2 differ by 1, so all four combinations are good.

</div>

<div class="card">

### Example 2

**Input:** `nums = [1, 3]`

**Output:** `2`

After 1 only 1 or 2 can follow. The limit 3 does not help.

</div>

<div class="card">

### Example 3

**Input:** `nums = [3, 3]`

**Output:** `7`

Of the nine combinations, only 1, 3 and 3, 1 are bad.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/count-good-arrays/)

</aside>

## Key Insight

To continue an array you do not need to know all of it. You only need its last value. Arrays that end with the same value can be continued in the same ways, so they are counted together.

There are at most 100 different last values. That makes a small table that is updated once per position.

<aside class="warning">

**Common mistake: changing the table while reading it** The new count of `v` needs the old count of `v - 1`. If you write into the same table from left to right, that value is already gone. Use a second table.

</aside>

## Solution

### Steps

1. For the first element, every value from 1 to `nums[0]` has the count 1.
2. For the next limit, build a new table.
3. For each `v` up to the limit, add the old counts of `v - 1`, `v` and `v + 1`.
4. Values above the limit get the count 0.
5. After the last element, add up the whole table.

### Code

<!-- code: 1-solution -->

### Why It Works

Every good array of length `i` that ends with `v` comes from exactly one good array of length `i - 1`: remove the last element. Its last value must be `v - 1`, `v` or `v + 1`. So the three counts together give the right number, and nothing is counted twice.

### Complexity

| Time | Space |
| --- | --- |
| O(n × M) | O(M) |

M is the largest limit, 100. That is about 10 million small additions.

## Step-by-Step Example

Take `nums = [2, 3, 2]`.

| Position | Limit | Ends with 1 | Ends with 2 | Ends with 3 |
| --- | --- | --- | --- | --- |
| 0 | 2 | 1 | 1 | 0 |
| 1 | 3 | 2 | 2 | 1 |
| 2 | 2 | 4 | 5 | 0 |

Together 4 + 5 = 9 good arrays.

## Brute Force: Build Every Array

Try all allowed values at each position and follow every choice. It is only usable for very short arrays.

<!-- code: 2-python-version -->

**Time:** O(3<sup>n</sup> × M). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 601 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [100]` | `100` | One element has no neighbours |
| `nums = [1, 1, 1]` | `1` | There is no choice at all |
| `nums = [1, 100, 1]` | `2` | The middle can be 1 or 2 |

## FAQs

<details>
<summary>Why do two extra table cells help?</summary>

With an empty cell at 0 and one at 101, the sum of three neighbours never leaves the table. No special case for 1 or 100 is needed.

</details>

<details>
<summary>Why is the modulo taken at every step?</summary>

The counts can triple with each element. Without the modulo they overflow after about 40 elements.

</details>

<details>
<summary>Could a larger limit be handled too?</summary>

Yes, but the time grows with it. In this problem the limit is only 100, and that is the hint to use one count per value.

</details>

## Related Problems

- [3335. Total Characters in String After Transformations I](/Leetcode/3335-total-characters-after-transformations.html): counts by last letter in the same way.
- [4133. Longest Mirror Subsequence](/Leetcode/4133-longest-mirror-subsequence.html): finds step by step which sums are possible.
- [3840. House Robber V](/Leetcode/3840-house-robber-v.html): a DP that also depends only on the previous choice.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
