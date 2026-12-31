---
number: 3955
name: "Valid Binary Strings With Cost Limit"
title: "LeetCode 3955: Valid Binary Strings With Cost Limit"
description: "LeetCode 3955: build the string character by character and only place a 1 when both rules allow it. Backtracking code in C++, Java and Python."
level: "medium"
topics: ["Strings", "Recursion", "Bit Manipulation"]
sourceTopics: ["String", "Backtracking", "Bit Manipulation", "Enumeration"]
contest: "Weekly Contest 505, Question 2"
leetcode: "https://leetcode.com/problems/valid-binary-strings-with-cost-limit/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/3955.png"
quick: {"ask": "List all binary strings of length `n` without two neighbouring `1`s whose cost is at most `k`. The cost is the sum of the positions that hold a `1`, starting at 0.", "answer": "Build the strings from left to right. A `0` is always allowed. A `1` is allowed at position `i` only if the character before is not a `1` and `i` still fits into the remaining cost.", "insight": "Both rules can be checked at once, so no wrong string is ever finished."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n · A)", "space": "O(n)"}, {"heading": "Brute Force: Test All Numbers", "name": "Test All Numbers", "note": "Brute force", "time": "O(n · 2ⁿ)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

You get two numbers `n` and `k`. A binary string of length `n` is valid if

- it has no two `1`s next to each other, and
- the sum of all positions with a `1` is at most `k`.

The first position is 0, so a `1` there costs nothing. Return all valid strings in any order.

**Limits:** 1 ≤ n ≤ 12, 0 ≤ k ≤ n(n - 1) / 2.

<div class="cards">

<div class="card">

### Example 1

**Input:** `n = 2, k = 1`

**Output:** `["00", "01", "10"]`

"11" has two neighbouring ones.

</div>

<div class="card">

### Example 2

**Input:** `n = 3, k = 0`

**Output:** `["000", "100"]`

Only position 0 is free of cost.

</div>

<div class="card">

### Example 3

**Input:** `n = 3, k = 3`

**Output:** `["000", "001", "010", "100", "101"]`

All strings without neighbouring ones fit.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/valid-binary-strings-with-cost-limit/)

</aside>

## Key Insight

Think of a walk with a decision at every position: `0` or `1`. For a `1` you need two permissions. The last character must not be a `1`, and the position must not cost more than you have left.

If one of them is missing, that branch is not entered. So no time is spent on strings that would be thrown away later. When a branch is finished, the program goes back one position and tries the other character. This is called backtracking.

<aside class="warning">

**Common mistake: counting the positions from 1** The first position is 0. The string "100" costs 0, not 1. With the wrong start, valid strings are missing.

</aside>

## Solution

### Steps

1. Start with an empty string and the full budget `k`.
2. If the string has the length `n`, add it to the result.
3. Otherwise add a `0` and continue.
4. If the last character is not `1` and the position fits into the budget, also try a `1` with a smaller budget.
5. Remove the added character before going back.

### Code

<!-- code: 1-solution -->

### Why It Works

Every string of length `n` belongs to exactly one sequence of decisions, so no string can appear twice. A decision is refused only if the string already breaks a rule. Later characters cannot repair this, because the cost never falls and two neighbouring ones stay neighbours. So no valid string is lost.

### Complexity

| Time | Space |
| --- | --- |
| O(n · A) | O(n) |

`A` is the number of strings in the result, at most 377 for `n = 12`. A `0` can always follow, so every started branch ends in a valid string. The space does not include the result.

## Step-by-Step Example

Take `n = 4, k = 2`.

| String | Cost | Why it is in the list |
| --- | --- | --- |
| 0000 | 0 | no ones |
| 0010 | 2 | the budget is used up |
| 0100 | 1 | one unit left |
| 1000 | 0 | position 0 is free |
| 1010 | 2 | 0 + 2 |

"0001" costs 3, which is too much. "1100" has neighbouring ones.

## Brute Force: Test All Numbers

Write every number from 0 to 2ⁿ - 1 in binary and check both rules. For `n = 12` these are only 4,096 strings, so this passes as well.

<!-- code: 2-python-version -->

**Time:** O(n · 2ⁿ). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 305 small inputs and checked against a separate simple solution.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `n = 1, k = 0` | `["0", "1"]` | Position 0 costs nothing |
| `n = 2, k = 0` | `["00", "10"]` | A one at position 1 is too expensive |
| `n = 4, k = 3` | `["0000", "0001", "0010", "0100", "1000", "1001", "1010"]` | "0101" would cost 4 |

## FAQs

<details>
<summary>Does the order of the result matter?</summary>

No. Any order is accepted. This solution tries `0` first, so its result is sorted.

</details>

<details>
<summary>How many strings have no neighbouring ones?</summary>

They follow the Fibonacci numbers: 2, 3, 5, 8, 13 and so on. For `n = 12` there are 377.

</details>

<details>
<summary>Why remove the character again?</summary>

C++ and Java use one shared string for all branches. If the character stayed, the next branch would start with a wrong string.

</details>

## Related Problems

- [4079. Prime Subset Selection I](/Leetcode/4079-prime-subset-selection-i.html): also decides for each element whether to take it.
- [4002. Count Valid Sequences](/Leetcode/4002-count-valid-sequences.html): also builds sequences under fixed rules.
- [4119. Minimum Set Bits in a Valid Integer](/Leetcode/4119-minimum-set-bits-in-a-valid-integer.html): also deals with numbers and their ones in binary.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
