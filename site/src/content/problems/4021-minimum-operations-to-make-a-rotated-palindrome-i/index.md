---
number: 4021
name: "Minimum Operations to Make a Rotated Palindrome I"
title: "LeetCode 4021: Minimum Operations to Make a Rotated Palindrome I"
description: "LeetCode 4021: try every rotation and add the cheapest circular letter changes for each mirrored pair. O(n²) in C++, Java and Python."
level: "medium"
topics: ["Strings", "Mathematics", "Simulation"]
sourceTopics: ["String", "Math", "Enumeration"]
contest: "Biweekly Contest 189, Question 2"
leetcode: "https://leetcode.com/problems/minimum-operations-to-make-a-rotated-palindrome-i/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4021.png"
quick: {"ask": "One operation either moves the first letter to the end or changes one letter to the next one in the alphabet, with z going to a. Return the smallest number of operations that makes the string a palindrome.", "answer": "Rotating by `r` costs `r`. For a fixed rotation, each mirrored pair of letters costs `min(d, 26 - d)`, where `d` is their distance in the alphabet. Try all rotations and keep the best total.", "insight": "The order of the operations does not matter: a letter change moves along with its letter."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n²)", "space": "O(1)"}, {"heading": "Brute Force: Breadth-First Search", "name": "Brute Force: Breadth-First Search", "time": "", "space": ""}]
player: "table"
---

## The Problem in Brief

One operation either moves the first letter to the end or changes one letter to the next one in the alphabet, with z going to a.

Return the smallest number of operations that makes the string a palindrome.

**Limits:** 2 ≤ n ≤ 2000, lowercase letters.

<div class="cards">

<div class="card">

### Example 1

**Input:** `s = "aa"`

**Output:** `0`

It is a palindrome already.

</div>

<div class="card">

### Example 2

**Input:** `s = "az"`

**Output:** `1`

z becomes a with one step.

</div>

<div class="card">

### Example 3

**Input:** `s = "aamm"`

**Output:** `1`

One rotation gives "amma".

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimum-operations-to-make-a-rotated-palindrome-i/)

</aside>

## Key Insight

The order of the operations does not matter: a letter change moves along with its letter. So we can rotate first and change letters afterwards.

Rotating `n` times gives the original string again, so only rotations 0 to `n - 1` are useful. After the rotation, the mirrored pairs are independent of each other.

<aside class="warning">

**Common mistake: using the plain letter distance** Letters only move forwards, and z is followed by a. For z and b the cheap way is z → a → b with 2 steps, not 24. Take the shorter way around the circle.

</aside>

## Solution

### Steps

1. For each rotation `r` from 0 to `n - 1`, start with the cost `r`.
2. Compare letter `(r + i) % n` with letter `(r + n - 1 - i) % n` for the first half.
3. With `d` as the distance of the two letters, add `min(d, 26 - d)`.
4. Stop early if the cost is already too high.
5. Return the smallest cost.

### Code

<!-- code: 1-solution -->

### Why It Works

For one pair, either the first letter is moved forward to the second or the other way round. These two ways cost `d` and `26 - d`. Moving both letters to a third one costs at least as much. Adding the best cost of all pairs is optimal, because no letter is in two pairs.

### Complexity

| Time | Space |
| --- | --- |
| O(n²) | O(1) |

For n = 2000 there are two million pair checks.

## Step-by-Step Example

Take `s = "aamm"`. The letters a and m are 12 apart.

| Rotation | String | Letter changes | Total |
| --- | --- | --- | --- |
| 0 | aamm | 12 + 12 = 24 | 24 |
| 1 | amma | 0 + 0 = 0 | 1 |
| 2 | mmaa | 12 + 12 = 24 | 26 |
| 3 | maam | 0 + 0 = 0 | 3 |
| Answer |  |  | 1 |

## Brute Force: Breadth-First Search

Apply both operations step by step until a palindrome appears. This only works for very short strings with small distances.

<!-- code: 2-python-version -->

**Time:** Exponential. **Space:** Exponential.

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 193 small inputs and checked against a separate brute-force solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `s = "ab"` | `1` | One change is enough |
| `s = "an"` | `13` | a and n are 13 apart, the largest distance |
| `s = "abc"` | `2` | The middle letter is free |
| `s = "zzaa"` | `1` | z and a are neighbours in the circle |

## FAQs

<details>
<summary>Why write the string twice?</summary>

Every rotation is then a window of the doubled string. This avoids the modulo operation in the inner loop.

</details>

<details>
<summary>Is a rotation to the right useful?</summary>

It is not an allowed operation. One step to the right would cost n - 1 rotations to the left.

</details>

<details>
<summary>Why does the start value 13n work in Python?</summary>

A pair costs at most 13 changes, and there are at most n / 2 pairs. So the first rotation always beats 13n.

</details>

<details>
<summary>Can the early stop break the result?</summary>

No. The cost only grows, so once it reaches the best value, this rotation cannot win.

</details>

## Related Problems

- [4071. Minimum Rotations to Dial a Number II](/Leetcode/4071-minimum-rotations-to-dial-a-number-ii.html): uses circular distances on a dial.
- [4136. Minimum Operations to Make Array Palindromic](/Leetcode/4136-minimum-operations-to-make-array-palindromic.html): makes an array palindromic with merges.
- [4053. Minimum Operations to Make Every Element Palindromic](/Leetcode/4053-minimum-operations-to-make-every-element-palindromic.html): moves numbers to the nearest palindrome.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
