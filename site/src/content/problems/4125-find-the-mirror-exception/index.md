---
number: 4125
name: "Find the Mirror Exception"
title: "LeetCode 4125: Find the Mirror Exception Solution"
description: "LeetCode 4125 solved with a set: reverse each number and look it up. Covers trailing zeros and duplicates, with tested C++, Java and Python code."
level: "easy"
topics: ["Arrays", "Hashing", "Mathematics"]
sourceTopics: ["Array", "Hash Table", "Math"]
contest: "Weekly Contest 530, Question 1"
leetcode: "https://leetcode.com/problems/find-the-mirror-exception/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4125.png"
quick: {"ask": "A number in `nums` is a mirror exception if you reverse its digits and the result is not in `nums`. Return it, or -1 if every number has its mirror.", "answer": "Put all numbers in a set. Then reverse the digits of each number and check whether the result is in the set. The first miss is the answer.", "insight": "The question for each number is a membership test: is its mirror somewhere in the array?"}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n × d)", "space": "O(n)"}, {"heading": "Alternative: Reverse as Text", "name": "Reverse as Text", "note": "Alternative", "time": "O(n²)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

A number in `nums` is a mirror exception if you reverse its digits and the result is not in `nums`. Zeros at the front after reversing are dropped, so 30 becomes 3.

At most one distinct value breaks the rule. Return it, or -1 if every number has its mirror.

**Limits:** 1 ≤ n ≤ 100, 1 ≤ nums\[i\] ≤ 100.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [12, 21, 45]`

**Output:** `45`

12 and 21 mirror each other. The mirror of 45 is 54, which is missing.

</div>

<div class="card">

### Example 2

**Input:** `nums = [5, 50]`

**Output:** `-1`

50 reversed is 05, which is 5, and 5 is present.

</div>

<div class="card">

### Example 3

**Input:** `nums = [33, 8]`

**Output:** `-1`

Both read the same in reverse.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/find-the-mirror-exception/)

</aside>

## Key Insight

The question for each number is a membership test: is its mirror somewhere in the array? A hash set answers that in constant time on average.

Building the number digit by digit with `rev = rev * 10 + x % 10` handles trailing zeros without extra code. For 50, `rev` is first 0 and then 5.

<aside class="warning">

**Common mistake: assuming mirrors come in pairs** Mirroring is not always two-way. 50 mirrors to 5, but 5 mirrors to 5. If you remove pairs or count matches, numbers ending in 0 give wrong results. Check each number separately.

</aside>

## Solution

### Steps

1. Store all values in a set.
2. For each `x`, build its reverse with repeated remainder and division.
3. If the reverse is not in the set, return `x`.
4. If the loop ends, return -1.

### Code

<!-- code: 1-solution -->

### Why It Works

The code applies the definition to every value. Because at most one distinct value is an exception, the first one found is the only one, and repeated copies give the same result.

### Complexity

| Time | Space |
| --- | --- |
| O(n × d) | O(n) |

`d` is the number of digits, which is at most 3 here.

## Step-by-Step Example

Take `nums = [40,4,17,71,26]`.

| Number | Reversed | In the set? |
| --- | --- | --- |
| 40 | 04 = 4 | Yes |
| 4 | 4 | Yes |
| 17 | 71 | Yes |
| 71 | 17 | Yes |
| 26 | 62 | No, so return 26 |

## Alternative: Reverse as Text

In Python, reversing the string form is shorter. Converting back with `int` removes the leading zeros. Searching the list directly is fine for 100 values.

<!-- code: 2-python-version -->

**Time:** O(n²). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,444 small inputs and checked against a separate brute-force solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [7]` | `-1` | A single digit is its own mirror |
| `nums = [10]` | `10` | 10 becomes 1, which is missing |
| `nums = [100, 1]` | `-1` | 100 becomes 1 |
| `nums = [18, 18, 18]` | `18` | Repeated values are still one exception |

## FAQs

<details>
<summary>Why is a set better than searching the array?</summary>

Each search in an array can take n steps. A set answers in constant time on average, so the whole solution stays linear.

</details>

<details>
<summary>What happens with numbers ending in 0?</summary>

Their reverse has fewer digits. The arithmetic version drops the zeros by itself.

</details>

<details>
<summary>Do duplicates need special handling?</summary>

No. All copies of a value have the same reverse, so they agree.

</details>

<details>
<summary>Could the reverse overflow?</summary>

Not here, because values are at most 100. For values near the 32-bit limit, use a 64-bit variable.

</details>

## Related Problems

- [3783. Mirror Distance of an Integer](/Leetcode/3783-mirror-distance-integer.html): uses the same digit reversal to measure a distance.
- [4140. Count Pairs With Equal Digit Sum and Index Gap](/Leetcode/4140-count-pairs-with-equal-digit-sum-and-index-gap.html): groups numbers by a digit property.
- [3622. Check Divisibility by Digit Sum and Product](/Leetcode/3622-check-divisibility-by-digit-sum-and-product.html): practises working through digits one at a time.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
