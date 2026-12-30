---
number: 4036
name: "Lexicographically Largest String After Pair Transformations"
title: "LeetCode 4036: Lexicographically Largest String After Pair Transformations"
description: "LeetCode 4036: merging equal letters is binary carrying, so the bits of x give the best string. C++, Java and Python code with a walkthrough."
level: "medium"
topics: ["Greedy", "Bit Manipulation", "Strings"]
sourceTopics: ["Greedy", "Bit Manipulation", "String"]
contest: "Biweekly Contest 190, Question 3"
leetcode: "https://leetcode.com/problems/lexicographically-largest-string-after-pair-transformations/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4036.png"
quick: {"ask": "For a number `x`, start with `x` letters a. For each number, return the largest string in dictionary order that can be reached.", "answer": "A letter is worth twice the letter before it: a = 1, b = 2, c = 4, up to z = 2^25. Build the string from large letters to small ones. Only z may be used more than once.", "insight": "Give the letter a the value 1 and double it with each letter."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(26n)", "space": "O(26n)"}, {"heading": "Brute Force: Explore All Strings", "name": "Brute Force: Explore All Strings", "time": "", "space": ""}]
player: "table"
---

## The Problem in Brief

For a number `x`, start with `x` letters a. Two equal neighbouring letters may be replaced by one copy of the next letter. Two z cannot be merged.

For each number, return the largest string in dictionary order that can be reached.

**Limits:** 1 ≤ n ≤ 10<sup>5</sup>, 1 ≤ nums\[i\] ≤ 10<sup>8</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [6]`

**Output:** `["cb"]`

6 = 4 + 2, so c and b.

</div>

<div class="card">

### Example 2

**Input:** `nums = [1, 4]`

**Output:** `["a", "c"]`

One a stays. Four a become two b and then one c.

</div>

<div class="card">

### Example 3

**Input:** `nums = [67108865]`

**Output:** `["zza"]`

2^26 + 1 needs two z, because z cannot be merged.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/lexicographically-largest-string-after-pair-transformations/)

</aside>

## Key Insight

Give the letter a the value 1 and double it with each letter. Merging two equal letters keeps the total value the same, so every reachable string has the value `x`.

A string is larger in dictionary order when its first letter is larger. So we want the largest letter that fits into `x`, then the largest one that fits into the rest. That is exactly how a number is written in binary.

<aside class="warning">

**Common mistake: allowing a letter beyond z** For `x = 2^26` the binary form has a bit above z. There is no such letter, so the string is `zz`. Count how many z fit and treat the smaller bits as usual.

</aside>

## Solution

### Steps

1. Append `x / 2^25` copies of z.
2. Keep the remainder `x % 2^25`.
3. Go from y down to a. If the bit of the letter is set, append it.
4. Store the string and continue with the next number.

### Code

<!-- code: 1-solution -->

### Why It Works

The first letter cannot be worth more than `x`, so the greedy choice is the best possible first letter. The same argument holds for the rest. The string can really be built: merge the a from the left in blocks of a power of two, which is always possible because all letters in a block are equal.

### Complexity

| Time | Space |
| --- | --- |
| O(26n) | O(26n) |

With `x` up to 10<sup>8</sup> there are at most two z, and at most 25 further letters.

## Step-by-Step Example

Take `x = 11`, which is 1011 in binary.

| Letter | Value | Fits into the rest? | Rest |
| --- | --- | --- | --- |
| d | 8 | Yes, 11 - 8 | 3 |
| c | 4 | No | 3 |
| b | 2 | Yes, 3 - 2 | 1 |
| a | 1 | Yes, 1 - 1 | 0 |
| Result |  | dba |  |

## Brute Force: Explore All Strings

Start with `x` letters a and apply every possible merge. The largest string seen is the answer. This works for about 15 letters per number.

<!-- code: 2-python-version -->

**Time:** Exponential in x. **Space:** Exponential in x.

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 268 small inputs and checked against a separate brute-force solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [1]` | `["a"]` | A single a cannot be merged |
| `nums = [33554432]` | `["z"]` | Exactly 2^25 gives one z |
| `nums = [33554431]` | `["yxwvutsrqponmlkjihgfedcba"]` | One less uses every letter from y to a |
| `nums = [100000000]` | `["zzyxwvusqponi"]` | The largest input still gives only two z |

## FAQs

<details>
<summary>Is a longer string better than a shorter one?</summary>

Only if one is the beginning of the other. Here the first different letter decides, and larger letters always win.

</details>

<details>
<summary>Why can the letters always be merged in the right order?</summary>

All letters start equal. Take the first 8 of 11 letters: they form 4 b, then 2 c, then one d. The other letters are not touched.

</details>

<details>
<summary>How many merges are needed?</summary>

Each merge removes one letter. So the number of merges is x minus the length of the final string.

</details>

<details>
<summary>Is this the same as counting set bits?</summary>

Almost. For x below 2^26 the string has exactly one letter per set bit.

</details>

## Related Problems

- [4022. K-th Digit in Infinite String](/Leetcode/4022-k-th-digit-in-infinite-string.html): builds long strings from numbers.
- [4021. Minimum Operations to Make a Rotated Palindrome I](/Leetcode/4021-minimum-operations-to-make-a-rotated-palindrome-i.html): changes letters at the lowest cost.
- [3542. Minimum Operations to Convert All Elements to Zero](/Leetcode/3542-minimum-operations-to-convert-all-elements-to-zero.html): reduces an array with repeated operations.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
