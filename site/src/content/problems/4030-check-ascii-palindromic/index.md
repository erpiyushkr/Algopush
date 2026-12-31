---
number: 4030
name: "Check ASCII Palindromic"
title: "LeetCode 4030: Check ASCII Palindromic Solution"
description: "LeetCode 4030: build the 8-bit string and compare both ends, or notice that only f, n and v can ever work. Code and tests in C++, Java and Python."
level: "easy"
topics: ["Strings", "Two Pointers", "Bit Manipulation"]
sourceTopics: ["String", "Two Pointers", "Bit Manipulation"]
contest: "Weekly Contest 516, Question 1"
leetcode: "https://leetcode.com/problems/check-ascii-palindromic/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4030.png"
quick: {"ask": "Replace each letter with the 8 bits of its ASCII value. Return whether the long string of bits reads the same from both ends.", "answer": "For the bits to be a palindrome, the first letter must be the last letter with its bits reversed, and so on towards the middle. Compare letters from both ends: one must equal the reversed bits of the other.", "insight": "Among the lowercase letters, only `f`, `n` and `v` have a partner."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Alternative: Build the Bit String", "name": "Build the Bit String", "note": "Alternative", "time": "O(n)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

You get a word of lowercase letters. Each letter is written as its ASCII value with exactly 8 bits. For example, `a` is 97 and becomes `01100001`. The bits of all letters are joined in order.

Return true if the result is a palindrome.

**Limits:** 1 ≤ s.length ≤ 100.

<div class="cards">

<div class="card">

### Example 1

**Input:** `s = "f"`

**Output:** `true`

01100110 is the same in both directions.

</div>

<div class="card">

### Example 2

**Input:** `s = "nv"`

**Output:** `true`

01101110 followed by 01110110. Each one is the other in reverse.

</div>

<div class="card">

### Example 3

**Input:** `s = "aa"`

**Output:** `false`

The word is a palindrome, but its bits are not.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/check-ascii-palindromic/)

</aside>

## Key Insight

Read the bit string from the end. You first see the last letter with its bits in reverse, then the letter before it in reverse, and so on. So the string is a palindrome exactly when letter `i` equals the reversed letter `n - 1 - i`.

All lowercase letters start with the bits `011`. A reversed letter must start with `011` as well, so the letter itself must end with `110`. Only `f` (01100110), `n` (01101110) and `v` (01110110) do. Reversed, `f` stays `f`, `n` becomes `v` and `v` becomes `n`.

<aside class="warning">

**Common mistake: checking whether the word is a palindrome** That is a different question. "nn" reads the same in both directions but fails here, and "nv" is not a palindrome but passes.

</aside>

## Solution

### Steps

1. Put one pointer at the start of the word and one at the end.
2. Reverse the 8 bits of the left letter.
3. If the result is not the right letter, return false.
4. Move both pointers towards the middle. In a word of odd length, the middle letter is compared with itself.
5. Return true if all pairs fit.

### Code

<!-- code: 1-solution -->

### Why It Works

The bit at place `b` of letter `i` has its mirror image at place `7 - b` of letter `n - 1 - i`. Comparing all 8 places at once is the same as comparing one letter with the reversed other one. If this holds for every pair of letters, it holds for every pair of bits.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

Reversing 8 bits takes a fixed number of steps.

## Step-by-Step Example

Take `s = "vfn"`.

| Left | Bits | Reversed | Right |
| --- | --- | --- | --- |
| v | 01110110 | 01101110 = n | n, fits |
| f | 01100110 | 01100110 = f | f, the middle letter fits |

## Alternative: Build the Bit String

Write all bits into one string and compare it with its reverse. With at most 800 bits this is completely fine, and it is the shortest solution.

<!-- code: 2-python-version -->

**Time:** O(n). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 292 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `s = "n"` | `false` | Alone, `n` needs to be its own partner |
| `s = "ffff"` | `true` | `f` fits everywhere |
| `s = "vn"` | `true` | The partners in the other order |

## FAQs

<details>
<summary>Why are leading zeros important?</summary>

Every letter must have 8 bits. Without the leading zero, `f` would be 1100110 and the string would lose its symmetry.

</details>

<details>
<summary>Can I solve it with a table of three letters?</summary>

Yes. Map f to f, n to v and v to n, and return false for any other letter. It is the same check with the reversal done in advance.

</details>

<details>
<summary>How do I reverse 8 bits?</summary>

Take the lowest bit, append it to the result and shift the number to the right. Repeat this 8 times.

</details>

## Related Problems

- [4136. Minimum Operations to Make Array Palindromic](/Leetcode/4136-minimum-operations-to-make-array-palindromic.html): another palindrome question.
- [4021. Minimum Operations to Make a Rotated Palindrome I](/Leetcode/4021-minimum-operations-to-make-a-rotated-palindrome-i.html): finds the cheapest way to make a palindrome.
- [4131. Decrypt the Message](/Leetcode/4131-decrypt-the-message.html): also turns letters into something else.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
