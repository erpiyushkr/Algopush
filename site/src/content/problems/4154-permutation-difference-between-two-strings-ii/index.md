---
number: 4154
name: "Permutation Difference Between Two Strings II"
title: "LeetCode 4154: Permutation Difference Between Two Strings II"
description: "LeetCode 4154: pair equal letters in order, or just count how many are still waiting at each position. O(n) time and O(1) space in C++, Java and Python."
level: "medium"
topics: ["Strings", "Greedy", "Prefix Sum"]
sourceTopics: ["String", "Hash Table", "Greedy"]
contest: "Weekly Contest 534, Question 2"
leetcode: "https://leetcode.com/problems/permutation-difference-between-two-strings-ii/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4154.png"
quick: {"ask": "`t` is a rearrangement of `s`. Pair every letter of `s` with an equal letter of `t`. A pair costs the distance between its two positions. Return the smallest total cost.", "answer": "Equal letters should be paired in order: first with first, second with second. You do not need the pairs themselves. At every position, count the letters still waiting for a partner and add that number to the answer.", "insight": "A pair with distance 3 waits during exactly 3 positions."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Alternative: Store the Positions", "name": "Store the Positions", "note": "Alternative", "time": "O(n)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

You get two strings of the same length, and `t` contains the same letters as `s` in another order. Match every position `i` of `s` with a position `j` of `t` that holds the same letter. Every position is used once.

The cost of a matching is the sum of all distances `|i - j|`. Return the lowest possible cost.

**Limits:** 1 ≤ length ≤ 5 × 10<sup>5</sup>, lowercase letters only.

<div class="cards">

<div class="card">

### Example 1

**Input:** `s = "aba", t = "aab"`

**Output:** `2`

The first `a` stays. The second `a` moves 1 place and `b` moves 1 place.

</div>

<div class="card">

### Example 2

**Input:** `s = "xyz", t = "zxy"`

**Output:** `4`

`x` and `y` move 1 place each, `z` moves 2.

</div>

<div class="card">

### Example 3

**Input:** `s = "mmm", t = "mmm"`

**Output:** `0`

Every letter is paired with itself.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/permutation-difference-between-two-strings-ii/)

</aside>

## Key Insight

Two pairs of the same letter that cross each other can always be uncrossed without raising the cost. So the best matching keeps the order: the first `a` of `s` goes with the first `a` of `t`, and so on.

Now walk along both strings at once. For every letter keep the difference between how often it appeared in `s` and in `t`. That difference is the number of its letters still waiting. A pair with positions 2 and 5 waits after positions 2, 3 and 4, which is three times: exactly its distance.

<aside class="warning">

**Common mistake: adding all 26 differences at every position** It gives the right answer but does 13 million steps for the longest input. Only two letters change per position, so keep the total and correct just those two.

</aside>

## Solution

### Steps

1. Keep `diff` for all 26 letters and `waiting`, the sum of their absolute values.
2. At each position, add 1 to the difference of the letter in `s`.
3. Subtract 1 from the difference of the letter in `t`.
4. Update `waiting` after each of the two changes.
5. Add `waiting` to the answer.

### Code

<!-- code: 1-solution -->

### Why It Works

In the order-keeping matching all waiting letters of one kind are on the same side, so the size of the difference is the number of open pairs. A pair is open between its two positions and nowhere else. Adding the open pairs over all positions therefore adds up all distances.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

The answer can pass 2<sup>31</sup>, so it needs 64 bits.

## Step-by-Step Example

Take `s = "abcab", t = "cabba"`.

| Position | Letters | Differences after it | Waiting |
| --- | --- | --- | --- |
| 0 | a, c | a +1, c −1 | 2 |
| 1 | b, a | b +1, c −1 | 2 |
| 2 | c, b | none | 0 |
| 3 | a, b | a +1, b −1 | 2 |
| 4 | b, a | none | 0 |

The waiting letters add up to 2 + 2 + 0 + 2 + 0 = 6.

## Alternative: Store the Positions

Write down the positions of each letter in both strings and pair them in order. It is easier to understand at first, but it stores every position.

<!-- code: 2-python-version -->

**Time:** O(n). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 400 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `s = "a", t = "a"` | `0` | One letter that is already in place |
| `s = "ab", t = "ba"` | `2` | Both letters move |
| `s = "aaab", t = "baaa"` | `6` | Three letters move 1 place, one moves 3 |

## FAQs

<details>
<summary>Why is pairing in order the best choice?</summary>

Take two equal letters at positions 1 and 4 in one string and 2 and 6 in the other. Pairing 1 with 6 and 4 with 2 costs 7, while 1 with 2 and 4 with 6 costs 3. Uncrossing never costs more.

</details>

<details>
<summary>What if a letter waits in t instead of s?</summary>

The difference becomes negative. The absolute value still counts the waiting letters.

</details>

<details>
<summary>How is this different from Permutation Difference I?</summary>

There every letter appears only once, so no choice exists. Here a letter can repeat, and you must decide who is paired with whom.

</details>

## Related Problems

- [3775. Reverse Words With Same Vowel Count](/Leetcode/3775-reverse-words-same-vowel-count.html): works with words and their letters.
- [4126. Count Valid K-Distance Strings](/Leetcode/4126-count-valid-k-distance-strings.html): keeps equal letters away from each other.
- [3223. Minimum Length of String After Operations](/Leetcode/3223-minimum-length-of-string-after-operations.html): counts letters instead of moving them.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
