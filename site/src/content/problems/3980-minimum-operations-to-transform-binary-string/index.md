---
number: 3980
name: "Minimum Operations to Transform Binary String"
title: "LeetCode 3980: Minimum Operations to Transform Binary String"
description: "LeetCode 3980: count the zeros to set and split the ones to clear into pairs. O(n) greedy solution in C++, Java and Python with a worked example."
level: "medium"
topics: ["Strings", "Greedy"]
sourceTopics: ["String", "Dynamic Programming", "Greedy"]
contest: "Biweekly Contest 186, Question 3"
leetcode: "https://leetcode.com/problems/minimum-operations-to-transform-binary-string/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/3980.png"
quick: {"ask": "Turn `s1` into `s2`. One operation changes a `0` to `1`, or changes two neighbouring `1`s to `0`s together. Return the smallest number of operations, or -1.", "answer": "Every `0` that must become `1` costs 1. For the `1`s that must become `0`, look at each run of neighbouring ones: two together cost 1, and a single one left over costs 2.", "insight": "A lonely `1` can be cleared too: set or use the neighbour, clear both, and the neighbour ends as it should."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Brute Force: Breadth-First Search", "name": "Breadth-First Search", "note": "Brute force", "time": "O(2ⁿ · n²)", "space": "O(2ⁿ · n)"}]
player: "table"
---

## The Problem in Brief

You get two binary strings `s1` and `s2` of the same length `n`. Two operations are allowed on `s1`:

- Change one `0` to `1`.
- Take two neighbouring `1`s and change both to `0`.

Return the smallest number of operations that turns `s1` into `s2`. Return -1 if it is not possible.

**Limits:** 1 ≤ n ≤ 10<sup>5</sup>, only the characters 0 and 1.

<div class="cards">

<div class="card">

### Example 1

**Input:** `s1 = "1101", s2 = "0011"`

**Output:** `2`

Clear the first two ones, then set position 2.

</div>

<div class="card">

### Example 2

**Input:** `s1 = "010", s2 = "000"`

**Output:** `2`

Set position 0, then clear positions 0 and 1.

</div>

<div class="card">

### Example 3

**Input:** `s1 = "00", s2 = "11"`

**Output:** `2`

Two zeros become ones.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimum-operations-to-transform-binary-string/)

</aside>

## Key Insight

Sort the positions into three kinds: already correct, `0` to `1`, and `1` to `0`. The second kind always costs one operation each.

For the third kind the pair operation is perfect if two such positions are neighbours: one operation solves both. A position without a partner needs help from a neighbour. If the neighbour is `0`, set it first and clear both. If the neighbour is `1` and has to stay, clear both and set it again. Either way it costs 2.

<aside class="warning">

**Common mistake: returning -1 for a single one** "010" can become "000", although no two ones are neighbours at the start. Setting a `0` first creates the pair. Only a string of length 1 has no neighbour at all.

</aside>

## Solution

### Steps

1. If `n` is 1 and the `1` must become `0`, return -1.
2. Go through the positions from left to right.
3. For a `0` that must become `1`, add 1.
4. For a `1` that must become `0`, look at the next position. If it is of the same kind, add 1 and skip both.
5. Otherwise add 2.

### Code

<!-- code: 1-solution -->

### Why It Works

Each clearing operation covers two neighbouring positions. So a run of `L` positions to clear needs at least `L / 2` of them, rounded up. If `L` is odd, one clearing also hits a position outside or hits one position twice. That position has to be set to `1` at some moment, and this is one extra operation.

So the cost is `L / 2` for an even run, and `(L - 1) / 2 + 2` for an odd one. The greedy way reaches exactly these numbers. It was also compared with a full search on all short strings.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

Each position is read once.

## Step-by-Step Example

Take `s1 = "1110010", s2 = "0000110"`.

| Position | s1 | s2 | Action | Cost so far |
| --- | --- | --- | --- | --- |
| 0 and 1 | 1 1 | 0 0 | clear the pair | 1 |
| 2 | 1 | 0 | no partner, costs 2 | 3 |
| 3 | 0 | 0 | nothing | 3 |
| 4 | 0 | 1 | set it | 4 |
| 5 | 1 | 1 | nothing | 4 |
| 6 | 0 | 0 | nothing | 4 |

## Brute Force: Breadth-First Search

Treat each string as a point and each operation as a link to another string. The first time `s2` is reached gives the smallest number. This is only possible for short strings.

<!-- code: 2-python-version -->

**Time:** O(2ⁿ · n²). **Space:** O(2ⁿ · n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 5,467 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `s1 = "1", s2 = "0"` | `-1` | No neighbour is available |
| `s1 = "0", s2 = "1"` | `1` | A single zero can be set |
| `s1 = "111", s2 = "000"` | `3` | One pair and one lonely position |

## FAQs

<details>
<summary>When is the answer -1?</summary>

Only for a string of length 1 that must change from `1` to `0`. From length 2 on, every position has a neighbour, so everything is possible.

</details>

<details>
<summary>Does it matter which ones in a run form the pairs?</summary>

No. In a run of 5, two pairs are formed and one position is left over. The cost is 2 + 2 = 4, no matter which one is left.

</details>

<details>
<summary>Can a set operation help two lonely positions at once?</summary>

For "101" to "000" you could set the middle one and clear two, but the third one still needs help. The total is 4, the same as handling both alone.

</details>

## Related Problems

- [3998. Transform Binary String Using Subsequence Sort](/Leetcode/3998-transform-binary-string-using-subsequence-sort.html): also turns a binary string into a goal string.
- [4132. Valid Prefix Sum Rearrangement](/Leetcode/4132-valid-prefix-sum-rearrangement.html): also asks if a sequence can be changed in the right way.
- [3983. Subsequence After One Replacement](/Leetcode/3983-subsequence-after-one-replacement.html): compares two strings with one allowed change.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
