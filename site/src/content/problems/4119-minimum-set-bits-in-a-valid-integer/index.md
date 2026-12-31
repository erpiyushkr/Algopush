---
number: 4119
name: "Minimum Set Bits in a Valid Integer"
title: "LeetCode 4119: Minimum Set Bits in a Valid Integer Solution"
description: "LeetCode 4119: take the AND of each window, then spread forbidden masks over all supersets to find the smallest valid y. C++, Java and Python solutions."
level: "hard"
topics: ["Bit Manipulation", "Dynamic Programming", "Sliding Window"]
sourceTopics: ["Array", "Bit Manipulation", "Bitmask", "Sliding Window"]
contest: "Biweekly Contest 196, Question 4"
leetcode: "https://leetcode.com/problems/minimum-set-bits-in-a-valid-integer/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4119.png"
quick: {"ask": "Take the bitwise AND of every window of length `k`. Find a number `y` that shares at least one bit with each of these results, using as few set bits as possible. Return that number of bits, or -1.", "answer": "The values have at most 17 bits, so there are only 131,072 possible `y`. A `y` fails if some window result lies completely inside the bits that `y` does not have. Mark all such bit sets with a subset DP, then take the smallest `y` that is left.", "insight": "`y` misses `x` exactly when all bits of `x` are among the bits missing in `y`."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(B × (n + 2<sup>B</sup>))", "space": "O(2<sup>B</sup>)"}, {"heading": "Brute Force: Test Every Number", "name": "Test Every Number", "note": "Brute force", "time": "O(n × k + n × 2<sup>B</sup>)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

You get an array and a window length `k`. Each window of `k` neighbouring elements has a bitwise AND. Call these results `x1, x2, ...`.

A positive number `y` is valid if `y AND x` is not 0 for every one of them. Return the smallest number of 1 bits that a valid `y` can have. Return -1 if there is no valid `y`.

**Limits:** 1 ≤ k ≤ n ≤ 10<sup>5</sup>, 0 ≤ nums\[i\] ≤ 10<sup>5</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [5, 4, 6], k = 1`

**Output:** `1`

All three numbers have the bit with value 4.

</div>

<div class="card">

### Example 2

**Input:** `nums = [1, 2, 4], k = 1`

**Output:** `3`

The numbers share nothing, so `y` needs all three bits.

</div>

<div class="card">

### Example 3

**Input:** `nums = [1, 1, 2], k = 2`

**Output:** `-1`

The AND of 1 and 2 is 0, and nothing shares a bit with 0.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimum-set-bits-in-a-valid-integer/)

</aside>

## Key Insight

The question "which few bits touch every result" is a hitting set problem, which is hard in general. But 10<sup>5</sup> is smaller than 2<sup>17</sup>, so only 17 bits exist and every `y` can be checked.

Checking each `y` against each window would still be too slow. Turn it around: `y` fails for `x` when `x` fits completely into the missing bits of `y`. So mark every window result, and then mark every mask that contains a marked mask. After that, one look at the missing bits tells whether `y` is valid.

<aside class="warning">

**Common mistake: choosing the most common bit first** This greedy idea looks natural but can use too many bits. The bit that touches most results may leave others that need one bit each, while two different bits would have covered everything.

</aside>

## Solution

### Steps

1. For each bit, remember the last index where it was missing. A bit survives in a window if that index lies before the window.
2. Build the AND of each window from the surviving bits and mark it in `bad`.
3. For each bit and each mask with this bit, mark the mask if the same mask without the bit is marked.
4. Go through all `y`. It is valid if the mask of its missing bits is not marked.
5. Return the smallest number of set bits, or -1 if nothing is valid.

### Code

<!-- code: 1-solution -->

### Why It Works

After the third step, `bad[m]` is true exactly when some window result uses only bits of `m`. For `m` = the missing bits of `y`, that means a result without a common bit with `y`. So `y` is valid exactly when `bad[m]` is false. Every possible `y` is tested, so the smallest one is found.

### Complexity

| Time | Space |
| --- | --- |
| O(B × (n + 2<sup>B</sup>)) | O(2<sup>B</sup>) |

B is the number of bits, 17. The DP does about 2.2 million steps, independent of `n`.

## Step-by-Step Example

Take `nums = [3, 7, 6, 5], k = 2`.

The windows give 3 AND 7 = 3, 7 AND 6 = 6 and 6 AND 5 = 4. In binary: 011, 110 and 100.

| y | Missing bits | Contains a result? | Valid |
| --- | --- | --- | --- |
| 001 | 110 | 110 and 100 | No |
| 010 | 101 | 100 | No |
| 100 | 011 | 011 | No |
| 101 | 010 | None | Yes, 2 bits |

No single bit works, so the answer is 2.

## Brute Force: Test Every Number

Calculate each window directly and compare every `y` with every result. This is the definition as code.

<!-- code: 2-python-version -->

**Time:** O(n × k + n × 2<sup>B</sup>). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 809 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [0], k = 1` | `-1` | A result of 0 can never be touched |
| `nums = [100000], k = 1` | `1` | One result, one bit is enough |
| `nums = [7, 7, 7], k = 3` | `1` | Only one window exists |

## FAQs

<details>
<summary>Why 17 bits?</summary>

2<sup>16</sup> is 65,536 and 2<sup>17</sup> is 131,072. The largest value, 100,000, lies between them and needs 17 bits.

</details>

<details>
<summary>What does the subset DP cost?</summary>

One pass over all masks for each bit, so 17 × 131,072 steps. It is often called SOS DP, sum over subsets.

</details>

<details>
<summary>Can y use bits above the 17th?</summary>

It could, but no window result has such a bit. They would only increase the count.

</details>

## Related Problems

- [898. Bitwise ORs of Subarrays](/Leetcode/898-bitwise-ors-of-subarrays.html): about the bitwise OR of neighbouring elements.
- [3882. Minimum XOR Path in a Grid](/Leetcode/3882-minimum-xor-path-in-a-grid.html): uses the small range of its values in the same way.
- [2419. Longest Subarray With Maximum Bitwise AND](/Leetcode/2419-longest-subarray-with-maximum-bitwise-and.html): about the bitwise AND of neighbouring elements.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
