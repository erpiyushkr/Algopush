---
number: 4067
name: "Longest Subarray With Restricted Pair Sums"
title: "LeetCode 4067: Longest Subarray With Restricted Pair Sums"
description: "LeetCode 4067: a sliding window with value counts finds the longest subarray where no two elements sum to a third. C++, Java, Python."
level: "medium"
topics: ["Arrays", "Hashing", "Sliding Window"]
sourceTopics: ["Array", "Hash Table", "Sliding Window"]
contest: "Weekly Contest 521, Question 3"
leetcode: "https://leetcode.com/problems/longest-subarray-with-restricted-pair-sums/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4067.png"
quick: {"ask": "A subarray is valid if no two of its elements add up to a third element. The three elements must be at different positions, but equal values are allowed.", "answer": "Keep a window with a count for each value. Before adding `x`, check whether two elements in the window sum to `x`, or whether `x` plus one element equals another. Shrink the window from the left until neither happens.", "insight": "If a subarray is valid, every shorter subarray inside it is valid too, because removing elements cannot create a conflict."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n × V)", "space": "O(V)"}, {"heading": "Brute Force: Test All Triples", "name": "Brute Force: Test All Triples", "time": "O(n⁵)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

A subarray is valid if no two of its elements add up to a third element. The three elements must be at different positions, but equal values are allowed.

Return the length of the longest valid subarray.

**Limits:** 1 ≤ n ≤ 1000, 1 ≤ nums\[i\] ≤ 500.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [1, 2, 4, 8]`

**Output:** `4`

No sum of two elements appears in the array.

</div>

<div class="card">

### Example 2

**Input:** `nums = [2, 2, 4, 1]`

**Output:** `3`

The first three elements break the rule: 2 + 2 = 4. \[2,4,1\] is fine.

</div>

<div class="card">

### Example 3

**Input:** `nums = [5, 5, 10]`

**Output:** `2`

Any pair is valid, because three elements are needed for a conflict.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/longest-subarray-with-restricted-pair-sums/)

</aside>

## Key Insight

If a subarray is valid, every shorter subarray inside it is valid too, because removing elements cannot create a conflict. This is the condition for a sliding window.

Values are at most 500, so a new element `x` can be tested against all values directly. It can be the sum of two elements, or it can be one of the two parts.

<aside class="warning">

**Common mistake: checking only whether x is a sum** The new element can also be a part of the sum. In `[3,5,2]` the last element is not a sum of the others, but 3 + 2 = 5 breaks the rule. Test both roles.

</aside>

## Solution

### Steps

1. Keep `count[v]` for the values in the window.
2. For a new `x`, look for `a + b = x` with both in the window. If `a = b`, two copies are needed.
3. Also look for `a + x = c` with `a` and `c` in the window.
4. While there is a conflict, remove the leftmost element.
5. Add `x` and update the best length.

### Code

<!-- code: 1-solution -->

### Why It Works

The window is valid before `x` is added, so any conflict must involve `x`. The two tests cover both roles that `x` can have. Removing elements from the left until the conflict is gone gives the longest valid subarray that ends at `x`.

### Complexity

| Time | Space |
| --- | --- |
| O(n × V) | O(V) |

`V` is the largest value, at most 500. Each element causes at most two tests on average, so there are about one million steps.

## Step-by-Step Example

Take `nums = [3,1,4,1,6]`.

| New element | Conflict | Window after | Length |
| --- | --- | --- | --- |
| 3 | None | \[3\] | 1 |
| 1 | None | \[3, 1\] | 2 |
| 4 | 3 + 1 = 4, remove 3 | \[1, 4\] | 2 |
| 1 | None | \[1, 4, 1\] | 3 |
| 6 | None | \[1, 4, 1, 6\] | 4 |

## Brute Force: Test All Triples

Check every subarray and every choice of three positions in it.

<!-- code: 2-python-version -->

**Time:** O(n⁵). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 691 small inputs and checked against a separate brute-force solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [7]` | `1` | One element is always valid |
| `nums = [1, 1, 2]` | `2` | Two equal values can form the sum |
| `nums = [1, 1, 1, 1]` | `4` | 1 + 1 = 2 never appears |
| `nums = [500, 250, 250]` | `2` | The largest value can be a sum |

## FAQs

<details>
<summary>Do equal values count as different elements?</summary>

Yes. Only the positions must differ. \[2,2,4\] breaks the rule, while \[2,4\] does not.

</details>

<details>
<summary>Why does the Python version loop over the counter?</summary>

It only visits values that are in the window. That is often fewer than 500 and needs no fixed limit.

</details>

<details>
<summary>Why can x itself be ignored in the test?</summary>

x is not in the window yet, so the counts contain only other positions. This keeps the three positions different.

</details>

<details>
<summary>Is O(n²) without the value limit possible?</summary>

Yes. A hash set of the window values gives O(n × window size) without using the limit of 500, as in the Python code.

</details>

## Related Problems

- [4032. Longest Subarray With at Most K Distinct Prime Factors](/Leetcode/4032-longest-subarray-with-at-most-k-distinct-prime-factors.html): a sliding window with prime factors.
- [4076. Longest Resilient Subarray II](/Leetcode/4076-longest-resilient-subarray-ii.html): also asks for the longest valid subarray.
- [3550. Smallest Index With Digit Sum Equal to Index](/Leetcode/3550-smallest-index-with-digit-sum-equal-to-index.html): finds an index with one simple condition.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
