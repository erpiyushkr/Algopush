---
number: 4148
name: "Total Character Score"
title: "LeetCode 4148: Total Character Score Solution"
description: "LeetCode 4148: count every letter once, then take the smaller of its count and its limit. O(n) solution in C++, Java and Python with a worked example."
level: "easy"
topics: ["Strings", "Hashing"]
sourceTopics: ["String", "Hash Table", "Counting"]
contest: "Weekly Contest 533, Question 1"
leetcode: "https://leetcode.com/problems/total-character-score/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4148.png"
quick: {"ask": "Each letter `chars[i]` earns 1 point for each of its first `limits[i]` appearances in `word`. Letters that are not in `chars` earn nothing. Return the total score.", "answer": "Count how often every letter appears in `word`. A letter with a limit earns the smaller of the two numbers, its count and its limit. Add these values up.", "insight": "The order of the letters does not matter, only how many there are."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n + m)", "space": "O(1)"}, {"heading": "Alternative: Use Up the Limits", "name": "Use Up the Limits", "note": "Alternative", "time": "O(n + m)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

You get a string `word`, a string `chars` without repeated letters, and a list `limits` of the same length as `chars`.

The letter `chars[i]` earns 1 point every time it appears in `word`, but only for its first `limits[i]` appearances. Everything after that earns 0. A letter that is missing in `chars` never earns a point. Return the total.

**Limits:** 1 ≤ length of word ≤ 100, 1 ≤ length of chars ≤ 26, 1 ≤ limits\[i] ≤ 100, lowercase letters only.

<div class="cards">

<div class="card">

### Example 1

**Input:** `word = "papaya", chars = "ap", limits = [2, 5]`

**Output:** `4`

`a` appears 3 times but earns only 2 points. `p` appears twice and earns 2.

</div>

<div class="card">

### Example 2

**Input:** `word = "moon", chars = "xo", limits = [4, 1]`

**Output:** `1`

`x` is not in the word. The second `o` is over the limit.

</div>

<div class="card">

### Example 3

**Input:** `word = "sky", chars = "b", limits = [3]`

**Output:** `0`

None of the letters has a limit, so none earns a point.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/total-character-score/)

</aside>

## Key Insight

Picture a prize box for each letter with `limits[i]` coins in it. Every appearance takes one coin, until the box is empty. How many coins were taken? Either all appearances got one, or the box ran out. That is the smaller of the two numbers.

<aside class="warning">

**Common mistake: giving points to letters without a limit** A letter that is not in `chars` earns 0, not 1. If you loop over `chars` instead of `word`, this case cannot go wrong.

</aside>

## Solution

### Steps

1. Count each letter of `word` in a table with 26 entries.
2. Go through `chars` and `limits` together.
3. Add the smaller of the count and the limit to the score.
4. Return the score.

### Code

<!-- code: 1-solution -->

### Why It Works

Points of different letters do not influence each other, so each letter can be handled alone. If a letter appears `c` times and has the limit `m`, the first `m` of them earn a point. That is `m` points if `c` is larger than `m`, and `c` points otherwise.

### Complexity

| Time | Space |
| --- | --- |
| O(n + m) | O(1) |

`n` is the length of `word` and `m` the length of `chars`. The table always has 26 entries.

## Step-by-Step Example

Take `word = "banana", chars = "anx", limits = [2, 3, 1]`.

| Letter | In the word | Limit | Points |
| --- | --- | --- | --- |
| a | 3 | 2 | 2 |
| n | 2 | 3 | 2 |
| x | 0 | 1 | 0 |

The letter `b` has no limit in the list, so it is not counted at all. The score is 2 + 2 + 0 = 4.

## Alternative: Use Up the Limits

Walk through `word` and take one coin from the box of each letter. This follows the statement more closely and needs no counting before.

<!-- code: 2-python-version -->

**Time:** O(n + m). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 906 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `word = "a", chars = "a", limits = [100]` | `1` | The limit is much larger than the count |
| `word = "zzzz", chars = "z", limits = [1]` | `1` | Only the first appearance counts |
| `word = "abc", chars = "cba", limits = [1, 1, 1]` | `3` | The order in chars does not matter |

## FAQs

<details>
<summary>Can a letter appear twice in chars?</summary>

No. The statement promises that all letters in `chars` are different, so each letter has at most one limit.

</details>

<details>
<summary>Is a hash map better than a table with 26 entries?</summary>

For lowercase letters the table is shorter and faster. For any other set of characters, use a hash map.

</details>

<details>
<summary>Do I have to know which appearances earn the points?</summary>

No. The first ones earn them, but the score depends only on how many there are.

</details>

## Related Problems

- [3541. Find Most Frequent Vowel and Consonant](/Leetcode/3541-find-most-frequent-vowel-and-consonant.html): counts letters and compares the counts.
- [3941. Password Strength](/Leetcode/3941-password-strength.html): also adds up points for the characters of a string.
- [3223. Minimum Length of String After Operations](/Leetcode/3223-minimum-length-of-string-after-operations.html): another string problem that only needs the counts.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
