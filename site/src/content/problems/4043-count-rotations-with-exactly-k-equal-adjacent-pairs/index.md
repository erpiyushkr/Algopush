---
number: 4043
name: "Count Rotations With Exactly K Equal Adjacent Pairs"
title: "LeetCode 4043: Count Rotations With Exactly K Equal Adjacent Pairs"
description: "LeetCode 4043: close the string into a ring, count equal neighbours once, and read the answer from that number. O(n) code in C++, Java and Python."
level: "easy"
topics: ["Strings", "Mathematics"]
sourceTopics: ["String", "Sliding Window", "Enumeration"]
contest: "Weekly Contest 518, Question 1"
leetcode: "https://leetcode.com/problems/count-rotations-with-exactly-k-equal-adjacent-pairs/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4043.png"
quick: {"ask": "Move a prefix of `s` to its end to get a rotation. The score of a rotation is its number of equal neighbours. Return how many of the `n` rotations have the score `k`.", "answer": "Write the string as a ring and count its equal neighbours, `c`. Every rotation cuts the ring at one place. A cut between equal letters gives the score `c - 1`, any other cut gives `c`.", "insight": "Only two different scores are possible, so one count answers the question."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Brute Force: Build Every Rotation", "name": "Build Every Rotation", "note": "Brute force", "time": "O(n²)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

A rotation of `s` is made by taking the first 0 to `n - 1` letters away and adding them at the end. There are always `n` rotations, even if some of them look the same.

The score of a rotation is the number of places where two neighbouring letters are equal. Return the number of rotations with a score of exactly `k`.

**Limits:** 2 ≤ length of s ≤ 100, 0 ≤ k ≤ n - 1, lowercase letters only.

<div class="cards">

<div class="card">

### Example 1

**Input:** `s = "xxyy", k = 1`

**Output:** `2`

The scores are 2, 1, 2 and 1.

</div>

<div class="card">

### Example 2

**Input:** `s = "xyx", k = 1`

**Output:** `2`

"yxx" and "xxy" have the score 1, "xyx" has the score 0.

</div>

<div class="card">

### Example 3

**Input:** `s = "zz", k = 1`

**Output:** `2`

Both rotations look like "zz". Both are counted.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/count-rotations-with-exactly-k-equal-adjacent-pairs/)

</aside>

## Key Insight

Lay the letters around a circle, so that the last letter touches the first. A circle with `n` letters has `n` places where two letters touch. No rotation changes this circle. It only decides where to cut it open.

The cut removes exactly one of these places. If the two letters there were equal, the score drops by 1. If they were different, nothing is lost.

<aside class="warning">

**Common mistake: forgetting the place between the last and the first letter** In "xyx" no neighbours are equal, but the last and the first `x` touch in the circle. After a rotation they stand next to each other.

</aside>

## Solution

### Steps

1. Count the places in the circle where two equal letters touch. Call it `c`.
2. There are `c` cuts between equal letters. They give the score `c - 1`.
3. There are `n - c` other cuts. They give the score `c`.
4. If `k` is `c`, return `n - c`. If `k` is `c - 1`, return `c`. Otherwise return 0.

### Code

<!-- code: 1-solution -->

### Why It Works

The rotation that starts at index `i` cuts the circle between the letters `i - 1` and `i`. Different starts give different cuts, so the `n` rotations and the `n` places match one to one. Each score is `c` minus 1 or `c` minus 0, depending on the place of the cut.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

One pass over the string. The remainder operator closes the circle.

## Step-by-Step Example

Take `s = "aabba", k = 2`.

| Place | Letters | Equal | Score if cut here |
| --- | --- | --- | --- |
| 0 and 1 | a a | yes | 2 |
| 1 and 2 | a b | no | 3 |
| 2 and 3 | b b | yes | 2 |
| 3 and 4 | b a | no | 3 |
| 4 and 0 | a a | yes | 2 |

The circle has `c = 3` equal places. Three rotations have the score 2, and two have the score 3.

## Brute Force: Build Every Rotation

Create each rotation and count its equal neighbours. With at most 100 letters this is only 10,000 steps, so it passes as well.

<!-- code: 2-python-version -->

**Time:** O(n²). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 653 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `s = "ab", k = 0` | `2` | No equal letters anywhere |
| `s = "aaaa", k = 3` | `4` | Every cut removes one equal place |
| `s = "aaaa", k = 2` | `0` | A score that no rotation has |

## FAQs

<details>
<summary>Do rotations that look the same count more than once?</summary>

Yes. The rotations are counted by their starting position, so there are always `n` of them.

</details>

<details>
<summary>What happens if c is 0?</summary>

Then no letters in the circle are equal. All `n` rotations have the score 0.

</details>

<details>
<summary>Can c be exactly 1?</summary>

Yes, for example in "aab". One rotation, "aba", then has the score 0, and the two others have the score 1.

</details>

## Related Problems

- [4044. Count Good Cyclic Rotations](/Leetcode/4044-count-good-cyclic-rotations.html): also counts the rotations with a certain property.
- [2348. Number of Zero-Filled Subarrays](/Leetcode/2348-number-of-zero-filled-subarrays.html): counts runs of equal neighbours.
- [4021. Minimum Operations to Make a Rotated Palindrome I](/Leetcode/4021-minimum-operations-to-make-a-rotated-palindrome-i.html): another problem about rotated strings.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
