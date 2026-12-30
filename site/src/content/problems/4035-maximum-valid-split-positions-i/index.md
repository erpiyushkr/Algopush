---
number: 4035
name: "Maximum Valid Split Positions I"
title: "LeetCode 4035: Maximum Valid Split Positions I Solution"
description: "LeetCode 4035: every valid split has the gcd of the whole array on both sides. Remove each element once, O(n²). C++, Java, Python."
level: "medium"
topics: ["Arrays", "Mathematics"]
sourceTopics: ["Array", "Math", "Number Theory"]
contest: "Biweekly Contest 190, Question 2"
leetcode: "https://leetcode.com/problems/maximum-valid-split-positions-i/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4035.png"
quick: {"ask": "You may remove one element from the array. Then count the split positions where the left part and the right part have the same greatest common divisor.", "answer": "If both sides of a split have the same gcd, it must be the gcd `g` of the whole array. Find the first index where the prefix gcd is `g` and the last index where the suffix gcd is `g`. The distance is the score.", "insight": "The gcd of the whole array is the gcd of the two side gcds."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n² + n log M)", "space": "O(n)"}, {"heading": "Brute Force: Compute Both Gcds", "name": "Brute Force: Compute Both Gcds", "time": "O(n³)", "space": "O(n²)"}]
player: "table"
---

## The Problem in Brief

You may remove one element from the array. Then count the split positions where the left part and the right part have the same greatest common divisor.

Return the largest possible count.

**Limits:** 2 ≤ n ≤ 1000, 1 ≤ nums\[i\] ≤ 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [6, 3, 9, 3]`

**Output:** `2`

With all elements, the splits after 3 and after 9 both have the gcd 3 on each side.

</div>

<div class="card">

### Example 2

**Input:** `nums = [5, 5, 5]`

**Output:** `2`

Every split works.

</div>

<div class="card">

### Example 3

**Input:** `nums = [4, 6]`

**Output:** `0`

The two gcds are 4 and 6.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/maximum-valid-split-positions-i/)

</aside>

## Key Insight

The gcd of the whole array is the gcd of the two side gcds. If those are equal to some `d`, the whole gcd is `d` as well. So both sides must have the gcd `g` of the whole array.

A prefix gcd can only shrink as the prefix grows. Once it reaches `g`, it stays there. The same holds for suffixes from the right. So the valid splits form one block.

<aside class="warning">

**Common mistake: comparing neighbouring gcds without the removal** Removing one element can change the score completely. `[6,6,9,12]` has no valid split, but without the 9 the first split has the gcd 6 on both sides.

</aside>

## Solution

### Steps

1. Write a function that computes the score of an array.
2. Find `g`, the gcd of all its elements.
3. Find `p`, the first index where the prefix gcd equals `g`.
4. Find `q`, the last index where the suffix gcd equals `g`.
5. The score is `max(0, q - p)`. Try the full array and every array with one element removed.

### Code

<!-- code: 1-solution -->

### Why It Works

A split after index `i` is valid exactly when `i ≥ p` and `i + 1 ≤ q`. These are the indices from `p` to `q - 1`, so there are `q - p` of them if `q > p`.

### Complexity

| Time | Space |
| --- | --- |
| O(n² + n log M) | O(n) |

There are n + 1 arrays, and each is scanned a constant number of times. `M` is the largest value.

## Step-by-Step Example

Take `nums = [6,6,9,12]`.

| Removed | Array | g | p | q | Score |
| --- | --- | --- | --- | --- | --- |
| Nothing | 6, 6, 9, 12 | 3 | 2 | 2 | 0 |
| One 6 | 6, 9, 12 | 3 | 1 | 1 | 0 |
| 9 | 6, 6, 12 | 6 | 0 | 1 | 1 |
| 12 | 6, 6, 9 | 3 | 2 | 1 | 0 |
| Best |  |  |  |  | 1 |

## Brute Force: Compute Both Gcds

For every array and every split, calculate the gcd of each side from scratch.

<!-- code: 2-python-version -->

**Time:** O(n³). **Space:** O(n²).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,065 small inputs and checked against a separate brute-force solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [7, 7]` | `1` | The only split has equal gcds |
| `nums = [2, 3]` | `0` | One element is left after a removal, so the score is 0 |
| `nums = [4, 4, 1, 4, 4]` | `3` | Removing the 1 helps a lot |
| `nums = [1, 1, 1, 1]` | `3` | All gcds are 1 |

## FAQs

<details>
<summary>Why is the score never larger than the number of elements minus one?</summary>

An array with m elements has only m - 1 split positions.

</details>

<details>
<summary>Are gcd calls expensive here?</summary>

No. While a running gcd is unchanged, each call takes constant time. It can only shrink about 30 times, because each change at least halves it.

</details>

<details>
<summary>How would a faster solution work?</summary>

LeetCode has a harder version of this problem. There you store prefix and suffix gcds and use the fact that they change only a few times.

</details>

<details>
<summary>Can removing an element lower the score?</summary>

Yes, so the array without a removal must be tested too.

</details>

## Related Problems

- [4090. Count Magical Substring Pairs I](/Leetcode/4090-count-magical-substring-pairs-i.html): combines counts on both sides of a cut.
- [4098. Minimize the Maximum Value of GCD-Connected Array](/Leetcode/4098-minimize-the-maximum-value-of-gcd-connected-array.html): builds an array with gcd conditions.
- [4076. Longest Resilient Subarray II](/Leetcode/4076-longest-resilient-subarray-ii.html): uses the gcd to find valid lengths.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
