---
number: 4006
name: "Count Valid Prefixes"
title: "LeetCode 4006: Count Valid Prefixes Solution"
description: "LeetCode 4006: a prefix can alternate if its zeros and ones differ by at most one. O(n) counting solution in C++, Java and Python with an example."
level: "easy"
topics: ["Strings", "Prefix Sum"]
sourceTopics: ["String", "Counting"]
contest: "Biweekly Contest 188, Question 1"
leetcode: "https://leetcode.com/problems/count-valid-prefixes/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4006.png"
quick: {"ask": "Count the prefixes of a binary string whose characters can be put into an order without two equal neighbours.", "answer": "Keep one balance: add 1 for every `1` and subtract 1 for every `0`. After each character the prefix is valid if the balance is -1, 0 or 1.", "insight": "The order inside the prefix is free, so only the two counts matter."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Alternative: Count Both Characters", "name": "Count Both Characters", "note": "Alternative", "time": "O(n²)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

You get a string `s` made of `0` and `1`. Take a prefix, that means the first characters up to some point, and rearrange them in any order. The prefix is valid if you can reach an alternating string such as `0101` or `10101`, where no two neighbours are equal.

Return the number of valid prefixes.

**Limits:** 1 ≤ length of s ≤ 100, only the characters 0 and 1.

<div class="cards">

<div class="card">

### Example 1

**Input:** `s = "0110"`

**Output:** `4`

"011" can become "101", and "0110" can become "0101".

</div>

<div class="card">

### Example 2

**Input:** `s = "001"`

**Output:** `2`

"00" cannot alternate, but "001" can become "010".

</div>

<div class="card">

### Example 3

**Input:** `s = "11100"`

**Output:** `2`

Only "1" and "11100" are valid.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/count-valid-prefixes/)

</aside>

## Key Insight

In an alternating string the characters take turns. So their numbers are equal, or one of them appears once more than the other. With 3 zeros and 1 one, two zeros must stand next to each other, no matter how you arrange them.

The other direction works too: if the difference is 0 or 1, start with the more frequent character and take turns.

<aside class="warning">

**Common mistake: checking whether the prefix itself alternates** The prefix "0011" does not alternate, but its characters can be rearranged to "0101". It is valid.

</aside>

## Solution

### Steps

1. Start with the balance 0 and the count 0.
2. Read the next character. Add 1 for a `1`, subtract 1 for a `0`.
3. If the balance is between -1 and 1, increase the count.
4. Repeat until the end of the string.

### Code

<!-- code: 1-solution -->

### Why It Works

The balance is the number of ones minus the number of zeros in the current prefix. An alternating arrangement exists exactly if these numbers differ by at most 1. So the check after each character decides about exactly one prefix.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

One pass with a single counter.

## Step-by-Step Example

Take `s = "1110001"`.

| Prefix | Balance | Valid |
| --- | --- | --- |
| 1 | 1 | yes |
| 11 | 2 | no |
| 111 | 3 | no |
| 1110 | 2 | no |
| 11100 | 1 | yes |
| 111000 | 0 | yes |
| 1110001 | 1 | yes |

## Alternative: Count Both Characters

Cut out each prefix and count the zeros and ones in it. This is closer to the statement and still fast for 100 characters.

<!-- code: 2-python-version -->

**Time:** O(n²). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 123 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `s = "0"` | `1` | A single character always alternates |
| `s = "1111"` | `1` | Only the first prefix is valid |
| `s = "010101"` | `6` | Every prefix is valid |

## FAQs

<details>
<summary>Is the answer ever 0?</summary>

No. The first prefix has only one character and is always valid.

</details>

<details>
<summary>Would this work for more than two different characters?</summary>

Not in this form. With more characters, a string can be rearranged without equal neighbours if the most frequent one fills at most half of the places, rounded up.

</details>

<details>
<summary>Is the full string a prefix too?</summary>

Yes. The prefixes have the lengths 1 to `n`.

</details>

## Related Problems

- [4132. Valid Prefix Sum Rearrangement](/Leetcode/4132-valid-prefix-sum-rearrangement.html): also asks which prefixes are valid.
- [4011. Count Subarrays With Even Odd Ratio I](/Leetcode/4011-count-subarrays-with-even-odd-ratio-i.html): also compares two counts, but for subarrays.
- [2348. Number of Zero-Filled Subarrays](/Leetcode/2348-number-of-zero-filled-subarrays.html): also counts inside one pass.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
