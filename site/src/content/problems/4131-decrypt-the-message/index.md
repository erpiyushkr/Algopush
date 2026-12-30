---
number: 4131
name: "Decrypt the Message"
title: "LeetCode 4131: Decrypt the Message Solution"
description: "LeetCode 4131: decode each word#key token with a backward Caesar shift. Learn the modulo rule and see tested C++, Java and Python solutions."
level: "medium"
topics: ["Strings", "Simulation", "Mathematics"]
sourceTopics: ["String", "Simulation", "Math"]
contest: "Biweekly Contest 197, Question 2"
leetcode: "https://leetcode.com/problems/decrypt-the-message/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4131.png"
quick: {"ask": "A message contains tokens separated by single spaces. Return the decoded words separated by single spaces, without the keys.", "answer": "Read a word, then the key after `#`. Reduce the key modulo 26 and move each letter back by that amount, adding 26 before the last modulo so the result is never negative.", "insight": "Moving 26 places returns every letter to itself, so only `key % 26` matters."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(n)"}, {"heading": "Alternative: Build a Rotated Alphabet", "name": "Build a Rotated Alphabet", "note": "Alternative", "time": "O(n)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

A message contains tokens separated by single spaces. Each token looks like `word#key`. To read it, move every letter of the word `key` places back in the alphabet, wrapping from `a` to `z`.

Return the decoded words separated by single spaces, without the keys.

**Limits:** 1 ≤ s.length ≤ 10<sup>5</sup>, keys from 1 to 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `s = "khoor#3"`

**Output:** `"hello"`

Each letter moves back 3 places.

</div>

<div class="card">

### Example 2

**Input:** `s = "b#1 c#28"`

**Output:** `"a a"`

28 is the same as 2, because 26 steps return to the start.

</div>

<div class="card">

### Example 3

**Input:** `s = "a#26"`

**Output:** `"a"`

A full turn changes nothing.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/decrypt-the-message/)

</aside>

## Key Insight

Moving 26 places returns every letter to itself, so only `key % 26` matters. That turns a key of up to a billion into a number from 0 to 25.

Number the letters 0 to 25. The decoded letter is `(letter - shift + 26) % 26`. The added 26 matters because `letter - shift` can be negative.

<aside class="warning">

**Common mistake: letting the modulo go negative** In C++ and Java, `(0 - 3) % 26` is -3, not 23. Without the extra 26, the code produces characters outside the alphabet. Python returns 23, so a bug can hide there and appear only after translation.

</aside>

## Solution

### Steps

1. Move along the string. While you see letters, remember where the word starts and ends.
2. At `#`, read the digits that follow to get the key.
3. Shift the letters of the word back by `key % 26` and add them to the result.
4. If a space follows, add a space and continue with the next token.

### Code

<!-- code: 1-solution -->

### Why It Works

Each letter is changed once with the key of its own token. The modulo covers wrapping, and tokens are handled from left to right, so the order is kept.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(n) |

Every character is read a constant number of times. The space is for the result.

## Step-by-Step Example

Take `s = "fcv#2 cd#53"`.

| Token | key % 26 | Letters | Decoded |
| --- | --- | --- | --- |
| fcv#2 | 2 | f, c, v move back 2 | dat |
| cd#53 | 1 | c, d move back 1 | bc |
| Result |  |  | dat bc |

## Alternative: Build a Rotated Alphabet

Python’s `str.translate` swaps all letters of a word at once. Rotating the alphabet makes the wrap-around visible instead of hiding it in a formula.

<!-- code: 2-python-version -->

**Time:** O(n). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 678 small inputs and checked against a separate brute-force solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `s = "a#1"` | `"z"` | Wraps from a to z |
| `s = "z#25"` | `"a"` | The largest useful shift |
| `s = "abc#1000000000"` | `"opq"` | 10<sup>9</sup> leaves remainder 14 |
| `s = "x#52 y#52"` | `"x y"` | Multiples of 26 change nothing |

## FAQs

<details>
<summary>Is this a Caesar cipher?</summary>

Yes. Each word uses a Caesar cipher, but the shift can be different for every word.

</details>

<details>
<summary>Why can the key be reduced while reading digits?</summary>

The remainder of a number can be built digit by digit: (r \* 10 + digit) % 26 always equals the remainder of the digits read so far.

</details>

<details>
<summary>Does the key fit in a 32-bit integer?</summary>

Yes, 10<sup>9</sup> fits. Reducing during reading simply removes the need to think about it.

</details>

<details>
<summary>Can a decoded word be empty?</summary>

No. Every token has at least one letter.

</details>

## Related Problems

- [3775. Reverse Words With Same Vowel Count](/Leetcode/3775-reverse-words-same-vowel-count.html): also rewrites a sentence word by word.
- [4126. Count Valid K-Distance Strings](/Leetcode/4126-count-valid-k-distance-strings.html): counts strings with modulo arithmetic.
- [3335. Total Characters in String After Transformations I](/Leetcode/3335-total-characters-after-transformations.html): another problem where z wraps around.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
