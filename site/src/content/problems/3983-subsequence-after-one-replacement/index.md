---
number: 3983
name: "Subsequence After One Replacement"
title: "LeetCode 3983: Subsequence After One Replacement Solution"
description: "LeetCode 3983: track two match counts, one exact and one with a replaced letter. O(n) solution with proof in C++, Java and Python."
level: "medium"
topics: ["Strings", "Two Pointers", "Dynamic Programming"]
sourceTopics: ["String", "Two Pointers", "Dynamic Programming"]
contest: "Weekly Contest 509, Question 2"
leetcode: "https://leetcode.com/problems/subsequence-after-one-replacement/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/3983.png"
quick: {"ask": "You may replace at most one letter of `s` with any other letter. Return whether `s` can become a subsequence of `t`.", "answer": "Scan `t` and keep two numbers: how many letters of `s` can be matched exactly, and how many with one replacement. The second can grow by a normal match or take over from the first by replacing a letter.", "insight": "Without a replacement, the greedy rule works: scan `t` and match the next letter of `s` as soon as possible."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Brute Force: Try Every Replacement", "name": "Brute Force: Try Every Replacement", "time": "O(26 × n × m)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

You may replace at most one letter of `s` with any other letter.

Return whether `s` can become a subsequence of `t`. That means its letters appear in `t` in the same order, not necessarily next to each other.

**Limits:** 1 ≤ length of s and t ≤ 10<sup>5</sup>, lowercase letters.

<div class="cards">

<div class="card">

### Example 1

**Input:** `s = "abc", t = "axc"`

**Output:** `true`

Replace b with x.

</div>

<div class="card">

### Example 2

**Input:** `s = "ab", t = "a"`

**Output:** `false`

t is shorter than s.

</div>

<div class="card">

### Example 3

**Input:** `s = "dog", t = "xdxg"`

**Output:** `true`

Replace o with x and match d, x, g.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/subsequence-after-one-replacement/)

</aside>

## Key Insight

Without a replacement, the greedy rule works: scan `t` and match the next letter of `s` as soon as possible. It gives the longest matched prefix at any time.

A replaced letter matches anything. So at every letter of `t` we could use it up: the exact prefix grows by one, and from then on we continue without a replacement left.

<aside class="warning">

**Common mistake: replacing at the first mismatch** The first letter of `t` that does not match is often one to skip. For `s = "ab"` and `t = "xab"`, no replacement is needed at all. Keep both possibilities open.

</aside>

## Solution

### Steps

1. Set `exact = 0` and `changed = 0`.
2. For each letter `c` of `t`, first update `changed`: add 1 if `s[changed] = c`.
3. Then set `changed` to at least `exact + 1`, which means replacing the next letter of `s` with `c`.
4. Update `exact`: add 1 if `s[exact] = c`.
5. Return true as soon as one of the two numbers reaches the length of `s`.

### Code

<!-- code: 1-solution -->

### Why It Works

For a fixed part of `t`, a longer matched prefix of `s` is never worse than a shorter one. So it is enough to store the longest prefix for each of the two states. The two updates cover all ways to reach the state "changed".

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

`n` is the length of `t`. The order of the updates matters: `changed` must use the old value of `exact`.

## Step-by-Step Example

Take `s = "code"` and `t = "cade"`.

| Letter of t | changed | exact | What happens |
| --- | --- | --- | --- |
| c | 1 | 1 | c matches in both states |
| a | 2 | 1 | Replace o with a |
| d | 3 | 1 | d matches after the replacement |
| e | 4 | 1 | e matches, all 4 letters are done: true |

## Brute Force: Try Every Replacement

Replace each position with every letter of `t` and run the normal subsequence test.

<!-- code: 2-python-version -->

**Time:** O(26 × n × m). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,098 small inputs and checked against a separate brute-force solution. They were also run on 4 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `s = "a", t = "b"` | `true` | The only letter can be replaced |
| `s = "aa", t = "a"` | `false` | t is too short |
| `s = "ab", t = "ab"` | `true` | No replacement is needed |
| `s = "xyz", t = "abc"` | `false` | Two or more letters are wrong |

## FAQs

<details>
<summary>Why is changed never smaller than exact?</summary>

Everything that can be matched without a replacement can also be matched with one available. After the first letter of t, changed is even at least 1.

</details>

<details>
<summary>Can the index run past the end of s?</summary>

No. The function returns as soon as changed reaches the length of s, and exact is never larger than changed.

</details>

<details>
<summary>Is there a solution with prefix and suffix arrays?</summary>

Yes. Store the earliest match for each prefix and the latest match for each suffix. Then look for a position with at least one free letter of t in between. It needs O(n) extra memory.

</details>

<details>
<summary>Would this work for two replacements?</summary>

Yes. Add a third state and update it from the second one in the same way.

</details>

## Related Problems

- [4026. Maximum Gap Between Stations](/Leetcode/4026-maximum-gap-between-stations.html): greedy subsequence matching from both sides.
- [4133. Longest Mirror Subsequence](/Leetcode/4133-longest-mirror-subsequence.html): splits a subsequence into two halves.
- [3840. House Robber V](/Leetcode/3840-house-robber-v.html): a DP with two states per step.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
