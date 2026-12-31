---
number: 4102
name: "Count Valid Substrings I"
title: "LeetCode 4102: Count Valid Substrings I Solution"
description: "LeetCode 4102: remember where the last abc started. Every later start gives a valid substring. O(n) solution in C++, Java and Python with an example."
level: "medium"
topics: ["Strings", "Sliding Window"]
sourceTopics: ["String", "Enumeration"]
contest: "Biweekly Contest 195, Question 1"
leetcode: "https://leetcode.com/problems/count-valid-substrings-i/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4102.png"
quick: {"ask": "Return how many substrings of `s` do not contain `\"abc\"`. The string has only the letters `a`, `b` and `c`.", "answer": "Go through the string and treat each position as the right end. If the last `\"abc\"` so far started at index `last`, only the starts after `last` are valid. Add `i - last` for each right end `i`.", "insight": "For a fixed right end, one single number separates the valid starts from the invalid ones."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Brute Force: Test Every Substring", "name": "Test Every Substring", "note": "Brute force", "time": "O(n³)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

A string is valid if `"abc"` does not appear anywhere in it. You get a string `s` made of `a`, `b` and `c`. Count its valid substrings. Equal substrings at different places are counted separately.

**Limits:** 1 ≤ length of s ≤ 10<sup>5</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `s = "abcc"`

**Output:** `8`

There are 10 substrings. Only "abc" and "abcc" contain `abc`.

</div>

<div class="card">

### Example 2

**Input:** `s = "cba"`

**Output:** `6`

`abc` never appears, so all 6 substrings are valid.

</div>

<div class="card">

### Example 3

**Input:** `s = "abcabc"`

**Output:** `14`

Seven of the 21 substrings contain at least one `abc`.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/count-valid-substrings-i/)

</aside>

## Key Insight

Fix the right end. If you move the left end further to the right, the substring gets shorter and can only lose an `abc`, never gain one. So the valid starts are a block at the right, and the invalid ones are a block at the left.

The border is the start of the last complete `abc`. Any substring that begins at or before it contains this `abc`. Any substring that begins later contains none.

<aside class="warning">

**Common mistake: counting only the occurrences** One `abc` can make many substrings invalid. In "aaabc" it appears once, but three substrings contain it.

</aside>

## Solution

### Steps

1. Set `last` to -1, because no `abc` was seen yet.
2. Go through all indexes `i` as right ends.
3. If the three letters that end at `i` are `abc`, set `last` to `i - 2`.
4. Add `i - last` to the answer.

### Code

<!-- code: 1-solution -->

### Why It Works

The number of starts after `last` and up to `i` is `i - last`. By the argument above, exactly these starts are valid. Every substring has one right end, so adding over all right ends counts each valid substring once.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

The answer can reach about 5 × 10<sup>9</sup>, so it needs 64 bits.

## Step-by-Step Example

Take `s = "aabcab"`.

| Right end | Letter | Last abc starts at | Valid starts |
| --- | --- | --- | --- |
| 0 | a | none | 1 |
| 1 | a | none | 2 |
| 2 | b | none | 3 |
| 3 | c | 1 | 2 |
| 4 | a | 1 | 3 |
| 5 | b | 1 | 4 |

The sum is 1 + 2 + 3 + 2 + 3 + 4 = 15.

## Brute Force: Test Every Substring

Cut out each substring and search for `abc` in it. This is useful for checking small cases, but far too slow for 100,000 letters.

<!-- code: 2-python-version -->

**Time:** O(n³). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 544 small inputs and checked against a separate simple solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `s = "a"` | `1` | Shorter than the pattern |
| `s = "abc"` | `5` | Only the whole string is invalid |
| `s = "aaabc"` | `12` | One abc makes three substrings invalid |

## FAQs

<details>
<summary>Can two occurrences of abc overlap?</summary>

No. They would need a common letter that is at two different places of the pattern, but all three letters are different.

</details>

<details>
<summary>Is this a sliding window?</summary>

It is the same thought. The left border only moves to the right, and it jumps when a new `abc` is completed.

</details>

<details>
<summary>Can I count the invalid substrings instead?</summary>

Yes. For each right end there are `last + 1` invalid starts. Subtract their sum from `n(n + 1) / 2`.

</details>

## Related Problems

- [4104. Count Valid Substrings II](/Leetcode/4104-count-valid-substrings-ii.html): the second version with a harder rule.
- [2962. Count Subarrays Where Max Element Appears at Least K Times](/Leetcode/2962-count-subarrays-where-max-element-appears-at-least-k-times.html): also finds the valid starts for each right end.
- [3392. Count Subarrays of Length Three With a Condition](/Leetcode/3392-count-subarrays-of-length-three-with-condition.html): also looks at three neighbours at a time.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
