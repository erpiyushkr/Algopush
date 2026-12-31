---
number: 3889
name: "Mirror Frequency Distance"
title: "LeetCode 3889: Mirror Frequency Distance Solution"
description: "LeetCode 3889: there are only 18 mirror pairs, 13 of letters and 5 of digits, so count once and compare. O(n) C++, Java and Python code."
level: "medium"
topics: ["Strings", "Hashing"]
sourceTopics: ["Hash Table", "String", "Counting"]
contest: "Weekly Contest 496, Question 1"
leetcode: "https://leetcode.com/problems/mirror-frequency-distance/"
published: "2027-01-01"
updated: "2027-01-01"
image: "/img/problems/3889.png"
quick: {"ask": "Each letter has a mirror letter from the other end of the alphabet, and each digit a mirror digit from the other end of 0 to 9. Add up the differences between the counts of all mirror pairs.", "answer": "Count every character. Then go through the 13 letter pairs a-z, b-y, ... and the 5 digit pairs 0-9, 1-8, ... and add the absolute difference of the two counts.", "insight": "Going through the pairs from one side counts each of them once."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Alternative: Use a Set for Finished Pairs", "name": "Use a Set for Finished Pairs", "note": "Alternative", "time": "O(n)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

The mirror of `a` is `z`, the mirror of `b` is `y`, and so on. For digits, the mirror of 0 is 9, the mirror of 1 is 8, and so on. A letter and its mirror form one pair, no matter which of the two you start with.

For each pair of which at least one character is in `s`, take the difference between the two counts, without its sign. Return the sum of these differences.

**Limits:** 1 ≤ length of s ≤ 5 × 10<sup>5</sup>, lowercase letters and digits only.

<div class="cards">

<div class="card">

### Example 1

**Input:** `s = "zoo9"`

**Output:** `4`

z without a gives 1, two o without l give 2, 9 without 0 gives 1.

</div>

<div class="card">

### Example 2

**Input:** `s = "a0z9"`

**Output:** `0`

Every character has its mirror.

</div>

<div class="card">

### Example 3

**Input:** `s = "aaz"`

**Output:** `1`

Two a against one z.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/mirror-frequency-distance/)

</aside>

## Key Insight

The statement speaks of the different characters in `s` and warns that a pair must not be counted twice. You can avoid this problem completely. There are only 26 letters, so there are 13 letter pairs, and only 5 digit pairs. Go through these 18 pairs directly.

If a pair does not appear in `s`, both counts are 0 and the difference is 0. So it does no harm.

<aside class="warning">

**Common mistake: counting a pair from both sides** If you go through all characters of `s`, the pair a and z is found twice. Then "aaz" gives 2 instead of 1.

</aside>

## Solution

### Steps

1. Count how often each character appears.
2. For `i` from 0 to 12, add the difference between the counts of the letters number `i` and `25 - i`.
3. For `i` from 0 to 4, add the difference between the counts of the digits `i` and `9 - i`.
4. Return the sum.

### Code

<!-- code: 1-solution -->

### Why It Works

Letter number `i` has the mirror number `25 - i`. For `i` from 0 to 12 the mirror is in the second half, so every letter belongs to exactly one of the 13 pairs. The same is true for the digits with `9 - i`. No character is its own mirror, because 25 and 9 are odd. So every pair is counted exactly once.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

After counting, there are always 18 comparisons.

## Step-by-Step Example

Take `s = "maze2na77"`.

| Pair | Counts | Difference |
| --- | --- | --- |
| a, z | 2 and 1 | 1 |
| e, v | 1 and 0 | 1 |
| m, n | 1 and 1 | 0 |
| 2, 7 | 1 and 2 | 1 |

All other pairs have the counts 0 and 0. The sum is 1 + 1 + 0 + 1 = 3.

## Alternative: Use a Set for Finished Pairs

Follow the statement: go through the different characters, find the mirror of each one and skip it if its pair is already finished. This needs a function for the mirror and a set, but it also works for character sets of any kind.

<!-- code: 2-python-version -->

**Time:** O(n). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 864 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `s = "q"` | `1` | A single character without its mirror |
| `s = "mn"` | `0` | The two letters in the middle are a pair |
| `s = "0123456789"` | `0` | All five digit pairs are complete |

## FAQs

<details>
<summary>How do I calculate the mirror of a letter?</summary>

In C++ and Java use `'a' + 'z' - c`. In Python use `chr(ord("a") + ord("z") - ord(c))`. For digits use '0' + '9' - c.

</details>

<details>
<summary>Can a character be its own mirror?</summary>

No. There is an even number of letters and an even number of digits, so there is no middle character.

</details>

<details>
<summary>How large can the answer be?</summary>

At most the length of the string, 500,000. This happens if no character has its mirror in the string.

</details>

## Related Problems

- [3442. Maximum Difference Between Even and Odd Frequency I](/Leetcode/3442-maximum-difference-even-odd-frequency.html): also compares how often letters appear.
- [4148. Total Character Score](/Leetcode/4148-total-character-score.html): also counts all letters of a string first.
- [4125. Find the Mirror Exception](/Leetcode/4125-find-the-mirror-exception.html): also asks whether the mirror of an element is there.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
