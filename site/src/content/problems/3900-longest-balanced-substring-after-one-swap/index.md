---
number: 3900
name: "Longest Balanced Substring After One Swap"
title: "LeetCode 3900: Longest Balanced Substring After One Swap"
description: "LeetCode 3900: a swap can repair a difference of two, so look for prefix sums that differ by 0 or 2. O(n) C++, Java and Python code explained."
level: "medium"
topics: ["Strings", "Prefix Sum", "Hashing"]
sourceTopics: ["Hash Table", "String", "Prefix Sum"]
contest: "Weekly Contest 497, Question 3"
leetcode: "https://leetcode.com/problems/longest-balanced-substring-after-one-swap/"
published: "2027-01-01"
updated: "2027-01-01"
image: "/img/problems/3900.png"
quick: {"ask": "You may swap two characters of a binary string once. Return the length of the longest substring that can then have equally many zeros and ones.", "answer": "Count +1 for a 1 and -1 for a 0. A substring works if its sum is 0, or if it is 2 or -2 and the missing character exists outside of it. Find the longest one with the first positions of each prefix sum.", "insight": "A swap with a character outside changes the sum of a substring by 2."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(n)"}, {"heading": "Brute Force: Try Every Swap", "name": "Try Every Swap", "note": "Brute force", "time": "O(n⁴)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

You get a string `s` of zeros and ones. You may choose any two characters and swap them, but only once, or not at all. After that you pick a substring with the same number of zeros and ones. The empty substring is allowed too.

Return the greatest length you can reach.

**Limits:** 1 ≤ length of s ≤ 10<sup>5</sup>, only the characters 0 and 1.

<div class="cards">

<div class="card">

### Example 1

**Input:** `s = "0001"`

**Output:** `2`

There is only a single 1, so the length cannot be more than 2.

</div>

<div class="card">

### Example 2

**Input:** `s = "110100"`

**Output:** `6`

The whole string is balanced already.

</div>

<div class="card">

### Example 3

**Input:** `s = "11101000"`

**Output:** `8`

Four ones and four zeros, no swap needed.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/longest-balanced-substring-after-one-swap/)

</aside>

## Key Insight

Let a 1 count as +1 and a 0 as -1. A substring is balanced if its sum is 0. A swap inside the substring changes nothing. A swap with the outside can replace a 1 by a 0, which lowers the sum by 2, or the other way round.

So a substring can be repaired if its sum is 2 and there is a 0 outside, or if its sum is -2 and there is a 1 outside. With prefix sums, the sum of a substring is a difference of two numbers. For each end we look for the earliest start with the right prefix sum.

<aside class="warning">

**Common mistake: forgetting that the missing character must exist** In "0001" the substring 000 is not a candidate, but 00 has the sum -2 and there is a 1 outside. In "0111" the whole string has the sum 2, but there is no 0 outside to swap in.

</aside>

## Solution

### Steps

1. Count all zeros and ones. A balanced substring cannot be longer than `2 × min(zeros, ones)`. Call this `limit`.
2. Go through the string with the prefix sum `p`. For each prefix sum, store its first two positions.
3. At each position, look up the prefix sums `p`, `p - 2` and `p + 2`.
4. For each one, take the earliest stored start whose length is at most `limit`. The first start can be too far away by one step, then the second one is used.
5. Return the greatest length found.

### Code

<!-- code: 1-solution -->

### Why It Works

For the sum 0 no swap is needed. Take a substring of length `L` with the sum 2. It has (L - 2) / 2 zeros. A zero outside exists exactly when this is less than the number of all zeros, which means that `L` is at most twice this number. The same is true for -2 with the ones. So the rule "length at most `limit`" is the same as "the missing character exists".

If the earliest start gives a length above `limit`, all zeros are already inside, so `L` is exactly `limit + 2`. Every later start with the same prefix sum is at least 2 positions further, so the second one always fits.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(n) |

Each position is stored at most once, and three look-ups are made per character.

## Step-by-Step Example

Take `s = "1110110"`.

There are 2 zeros and 5 ones, so `limit` is 4.

| Position | Character | Prefix sum | Best length that ends here |
| --- | --- | --- | --- |
| 0 | | 0 | |
| 1 | 1 | 1 | 0 |
| 2 | 1 | 2 | 2 |
| 3 | 1 | 3 | 2 |
| 4 | 0 | 2 | 4 |
| 5 | 1 | 3 | 4 |
| 6 | 1 | 4 | 4 |
| 7 | 0 | 3 | 4 |

For example, 1110 at the front has the sum 2. Swap one of its ones with the 0 at the end of the string, and it is balanced.

## Brute Force: Try Every Swap

Make every possible swap and look for the longest balanced substring each time. This is only possible for short strings, but it follows the statement directly.

<!-- code: 2-python-version -->

**Time:** O(n⁴). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 667 small inputs and checked against a separate simple solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `s = "0"` | `0` | Only the empty substring is balanced |
| `s = "10"` | `2` | Already balanced |
| `s = "0111"` | `2` | One 0 can balance only one 1 |

## FAQs

<details>
<summary>Can a swap repair a sum of 4?</summary>

No. One swap brings in a single character from outside. This changes the sum by at most 2.

</details>

<details>
<summary>Why do two positions per prefix sum suffice?</summary>

The first one gives the longest substring. It fails only if it contains all copies of the rarer character. The next start with the same prefix sum is at least two places later, and that is enough.

</details>

<details>
<summary>Is the answer always even?</summary>

Yes. A balanced string has as many zeros as ones, so its length is even.

</details>

## Related Problems

- [4006. Count Valid Prefixes](/Leetcode/4006-count-valid-prefixes.html): also follows a running balance through a string.
- [4063. Longest Subarray Divisible by K with At Most One Negation I](/Leetcode/4063-longest-subarray-divisible-by-k-with-at-most-one-negation-i.html): also uses the first position of a prefix value.
- [3998. Transform Binary String Using Subsequence Sort](/Leetcode/3998-transform-binary-string-using-subsequence-sort.html): also moves ones and zeros in a binary string.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
