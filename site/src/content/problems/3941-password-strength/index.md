---
number: 3941
name: "Password Strength"
title: "LeetCode 3941: Password Strength Solution"
description: "LeetCode 3941: put all characters into a set, then add 1, 2, 3 or 5 points for each one. O(n) solution in C++, Java and Python with an example."
level: "medium"
topics: ["Strings", "Hashing"]
sourceTopics: ["Hash Table", "String"]
contest: "Weekly Contest 503, Question 2"
leetcode: "https://leetcode.com/problems/password-strength/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/3941.png"
quick: {"ask": "Each different character of a password gives points: 1 for a lowercase letter, 2 for an uppercase letter, 3 for a digit and 5 for one of `!@#$`. Return the sum.", "answer": "Put all characters into a set, so that repeated ones disappear. Then go through the set and add the points for the kind of each character.", "insight": "Only the first appearance of a character counts, and this is exactly what a set stores."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Alternative: Ask for Each Possible Character", "name": "Ask for Each Possible Character", "note": "Alternative", "time": "O(66 · n)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

You get a string `password`. Every distinct character adds points to its strength:

- lowercase letter: 1 point
- uppercase letter: 2 points
- digit: 3 points
- one of the characters `!`, `@`, `#`, `$`: 5 points

A character that appears several times counts only once. Return the strength.

**Limits:** 1 ≤ length of password ≤ 10<sup>5</sup>, only the characters listed above.

<div class="cards">

<div class="card">

### Example 1

**Input:** `password = "code42"`

**Output:** `10`

Four letters and two digits: 4 + 6.

</div>

<div class="card">

### Example 2

**Input:** `password = "aAaA"`

**Output:** `3`

`a` gives 1 and `A` gives 2. They are different characters.

</div>

<div class="card">

### Example 3

**Input:** `password = "$$$"`

**Output:** `5`

One special character, counted once.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/password-strength/)

</aside>

## Key Insight

There are only 66 characters that can appear: 26 lowercase letters, 26 uppercase letters, 10 digits and 4 special ones. No matter how long the password is, the set never holds more than that.

So the work has two parts. First collect which characters appear. Then add their points. Doing it in this order means you never have to ask "did I count this one already?".

<aside class="warning">

**Common mistake: treating a and A as the same character** Uppercase and lowercase letters are different characters with different points. Do not change the password to lowercase first.

</aside>

## Solution

### Steps

1. Put every character of the password into a set.
2. For each character of the set, find out its kind.
3. Add 1, 2, 3 or 5 points.
4. Return the sum.

### Code

<!-- code: 1-solution -->

### Why It Works

The set contains each character of the password exactly once. The four kinds do not overlap, and every allowed character belongs to one of them. So each distinct character adds its points exactly once.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

The set has at most 66 entries, so the space does not grow with the password.

## Step-by-Step Example

Take `password = "Banana7#7"`.

| Character | Kind | Points |
| --- | --- | --- |
| B | uppercase | 2 |
| a | lowercase | 1 |
| n | lowercase | 1 |
| 7 | digit | 3 |
| # | special | 5 |

The strength is 2 + 1 + 1 + 3 + 5 = 12.

## Alternative: Ask for Each Possible Character

Go through the 66 possible characters and check whether each one appears in the password. The points follow directly from the group. This is short, but it reads the password up to 66 times.

<!-- code: 2-python-version -->

**Time:** O(66 · n). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 846 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `password = "a"` | `1` | The weakest password |
| `password = "!@#$"` | `20` | All four special characters |
| `password = "0000000001"` | `6` | Two different digits |

## FAQs

<details>
<summary>Is this a good way to rate a real password?</summary>

No. It ignores the length and common words. A real check should prefer long passwords that nobody uses, and passwords should be stored only as slow, salted hashes.

</details>

<details>
<summary>What is the highest possible strength?</summary>

26 + 52 + 30 + 20 = 128, if all 66 characters appear.

</details>

<details>
<summary>Can I use an array instead of a set?</summary>

Yes. An array with 128 true or false values, one per ASCII code, does the same and is faster in C++ and Java.

</details>

## Related Problems

- [3136. Valid Word](/Leetcode/3136-valid-word.html): also checks the kinds of characters in a string.
- [4148. Total Character Score](/Leetcode/4148-total-character-score.html): also adds points for the characters of a string.
- [3541. Find Most Frequent Vowel and Consonant](/Leetcode/3541-find-most-frequent-vowel-and-consonant.html): also separates characters into groups.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
