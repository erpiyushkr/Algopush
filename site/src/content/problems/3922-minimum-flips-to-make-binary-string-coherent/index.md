---
number: 3922
name: "Minimum Flips to Make Binary String Coherent"
title: "LeetCode 3922: Minimum Flips to Make Binary String Coherent"
description: "LeetCode 3922: only three kinds of strings are coherent, so compare the cost of each. O(n) solution in C++, Java and Python with a proof."
level: "medium"
topics: ["Strings", "Greedy"]
sourceTopics: ["String"]
contest: "Biweekly Contest 182, Question 2"
leetcode: "https://leetcode.com/problems/minimum-flips-to-make-binary-string-coherent/"
published: "2027-01-01"
updated: "2027-01-01"
image: "/img/problems/3922.png"
quick: {"ask": "A binary string is coherent if neither `011` nor `110` appears in it as a subsequence. Return the smallest number of flips that makes `s` coherent.", "answer": "A coherent string has only ones, or at most one 1, or exactly two ones at the two ends. Calculate the flips for each of these forms and take the smallest number.", "insight": "A zero can have at most one 1 on its left and at most one 1 on its right."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Brute Force: Try All Targets", "name": "Try All Targets", "note": "Brute force", "time": "O(2^n · n)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

You get a string of zeros and ones. A subsequence is made by leaving out characters without changing the order. The string is coherent if you cannot get `011` and cannot get `110` in this way.

One operation flips a single character from 0 to 1 or from 1 to 0. Return the smallest number of operations after which the string is coherent.

**Limits:** 1 ≤ length of s ≤ 10<sup>5</sup>, only the characters 0 and 1.

<div class="cards">

<div class="card">

### Example 1

**Input:** `s = "01101"`

**Output:** `2`

Flip both zeros, and only ones are left.

</div>

<div class="card">

### Example 2

**Input:** `s = "1001"`

**Output:** `0`

Each zero has one 1 on each side, which is allowed.

</div>

<div class="card">

### Example 3

**Input:** `s = "00110"`

**Output:** `1`

Flip one of the ones, and a single 1 is left.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimum-flips-to-make-binary-string-coherent/)

</aside>

## Key Insight

Look at a single zero in a coherent string. If two ones followed it, we would have `011`. If two ones came before it, we would have `110`. So every zero has at most one 1 on each side.

This leaves very few strings. If there is a zero, there are at most two ones in total. If there are exactly two, every zero lies between them, so they are the first and the last character.

<aside class="warning">

**Common mistake: forgetting the form 1 0 ... 0 1** For "10101" you need one flip in the middle, which gives 10001. With the forms "all ones" and "at most one 1" alone you would get 2.

</aside>

## Solution

### Steps

1. Count the ones and the zeros.
2. All ones: this costs one flip for each zero.
3. At most one 1: this costs one flip for each 1 except one.
4. If the first and the last character are both 1, and they are not the same character, keep both. This saves one more flip.
5. Return the smallest cost.

### Code

<!-- code: 1-solution -->

### Why It Works

The insight shows that there is no other coherent form, and it is easy to see that all three are coherent. For the third form, it is enough to look at strings that already have a 1 at both ends. If one end is 0, you would have to flip it to 1 first, and then the cost is at least the number of ones. Keeping just a single 1 is cheaper.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

The string is read once, and only two counters are needed.

## Step-by-Step Example

Take `s = "1010111"`.

| Form | Example | Flips |
| --- | --- | --- |
| Only ones | 1111111 | 2 |
| At most one 1 | 1000000 | 4 |
| Two ones at the ends | 1000001 | 3 |

The string has 5 ones and 2 zeros. The cheapest way is to flip the two zeros.

## Brute Force: Try All Targets

Go through all binary strings of the same length, keep the coherent ones and count the differences to `s`. This only works for short strings, but it needs no knowledge about their form.

<!-- code: 2-python-version -->

**Time:** O(2^n · n). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,029 small inputs and checked against a separate simple solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `s = "0"` | `0` | One character is always coherent |
| `s = "11"` | `0` | Two ones without a zero |
| `s = "0000"` | `0` | No ones at all |

## FAQs

<details>
<summary>Do 011 and 110 have to stand together?</summary>

No. They are subsequences, so there may be other characters between them. In "0101" you find 011 by leaving out the second 0.

</details>

<details>
<summary>Why is the case of two equal ends only for length 2 or more?</summary>

In the string "1" the first and the last character are the same one. It must not be counted twice.

</details>

<details>
<summary>Is an all-zero string always a good target?</summary>

It is coherent, but keeping one 1 is always cheaper if there is a 1. So this case is contained in "at most one 1".

</details>

## Related Problems

- [3980. Minimum Operations to Transform Binary String](/Leetcode/3980-minimum-operations-to-transform-binary-string.html): also changes a binary string with few operations.
- [3998. Transform Binary String Using Subsequence Sort](/Leetcode/3998-transform-binary-string-using-subsequence-sort.html): also works with ones and zeros in a fixed order.
- [3784. Minimum Deletion Cost to Make All Characters Equal](/Leetcode/3784-minimum-deletion-cost-equal-characters.html): also makes a string uniform for the lowest cost.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
