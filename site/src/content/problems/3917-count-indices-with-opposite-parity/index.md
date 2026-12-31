---
number: 3917
name: "Count Indices With Opposite Parity"
title: "LeetCode 3917: Count Indices With Opposite Parity Solution"
description: "LeetCode 3917: walk from right to left and keep two counters, one for even and one for odd values. O(n) code in C++, Java and Python."
level: "easy"
topics: ["Arrays"]
sourceTopics: ["Array"]
contest: "Weekly Contest 500, Question 1"
leetcode: "https://leetcode.com/problems/count-indices-with-opposite-parity/"
published: "2027-01-01"
updated: "2027-01-01"
image: "/img/problems/3917.png"
quick: {"ask": "For each index `i`, count the later elements that are odd if `nums[i]` is even, or even if `nums[i]` is odd. Return all counts.", "answer": "Go from right to left with two counters, for even and odd values seen so far. The answer for an element is the counter of the other kind. Then add the element to its own counter.", "insight": "From the right side, \"all later elements\" are the ones you have already seen."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Brute Force: Count for Every Index", "name": "Count for Every Index", "note": "Brute force", "time": "O(n²)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

Two numbers have a different parity if one is even and the other is odd. For each index `i` of `nums`, look at all elements to its right and count how many have a different parity than `nums[i]`.

Return an array with one count for each index.

**Limits:** 1 ≤ length of nums ≤ 100, 1 ≤ nums\[i] ≤ 100.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [2, 7, 7]`

**Output:** `[2, 0, 0]`

Both 7s are odd and come after the 2.

</div>

<div class="card">

### Example 2

**Input:** `nums = [8, 6, 4]`

**Output:** `[0, 0, 0]`

All elements are even.

</div>

<div class="card">

### Example 3

**Input:** `nums = [5, 4, 3, 2]`

**Output:** `[2, 1, 1, 0]`

The 5 is followed by the even numbers 4 and 2.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/count-indices-with-opposite-parity/)

</aside>

## Key Insight

For the first element you need the whole rest of the array, for the second one the rest without one element, and so on. Counting each time from the start repeats the same work.

If you begin at the right end, the rest grows by just one element per step. Two counters are enough to remember everything that matters about it: how many even and how many odd values it contains.

<aside class="warning">

**Common mistake: adding the element before reading the counter** The element itself does not belong to its own rest. Here it would not change the result, because it has the same parity as itself. But in similar problems this order causes wrong answers, so read first and add afterwards.

</aside>

## Solution

### Steps

1. Create an array `answer` and two counters `seen[0]` for even and `seen[1]` for odd values.
2. Go through the indexes from the last to the first.
3. With `p = nums[i] % 2`, set `answer[i] = seen[1 - p]`.
4. Increase `seen[p]` by 1.

### Code

<!-- code: 1-solution -->

### Why It Works

When the loop arrives at index `i`, the counters contain exactly the elements to the right of `i`. The elements with the other parity are counted in `seen[1 - p]`, so this number is the score of `i`.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

Without the result array, only two counters are stored.

## Step-by-Step Example

Take `nums = [4, 9, 6, 1, 3, 8]`.

| Index | Value | Even to the right | Odd to the right | Score |
| --- | --- | --- | --- | --- |
| 5 | 8 | 0 | 0 | 0 |
| 4 | 3 | 1 | 0 | 1 |
| 3 | 1 | 1 | 1 | 1 |
| 2 | 6 | 1 | 2 | 2 |
| 1 | 9 | 2 | 2 | 2 |
| 0 | 4 | 2 | 3 | 3 |

Read from the bottom to the top, the result is \[3, 2, 2, 1, 1, 0\].

## Brute Force: Count for Every Index

For each index, go through all later elements and count those with a different parity. With at most 100 elements this is also accepted.

<!-- code: 2-python-version -->

**Time:** O(n²). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 886 small inputs and checked against a separate simple solution. They were also run on 1 large input, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [1]` | `[0]` | Nothing comes after the only element |
| `nums = [1, 2]` | `[1, 0]` | The last score is always 0 |
| `nums = [3, 3, 3, 4]` | `[1, 1, 1, 0]` | One even value counts for all odd ones before it |

## FAQs

<details>
<summary>How do I test the parity?</summary>

`x % 2` is 0 for even and 1 for odd positive numbers. `x & 1` does the same.

</details>

<details>
<summary>Can I go from left to right?</summary>

Yes. Count all even and odd values first. Then remove each element from its counter as you pass it. The counters again describe the rest.

</details>

<details>
<summary>Why is seen[1 - p] the other parity?</summary>

`p` is 0 or 1. So `1 - p` turns 0 into 1 and 1 into 0.

</details>

## Related Problems

- [3587. Minimum Adjacent Swaps to Alternate Parity](/Leetcode/3587-minimum-adjacent-swaps-to-alternate-parity.html): also depends on the parity of the elements.
- [4011. Count Subarrays With Even Odd Ratio I](/Leetcode/4011-count-subarrays-with-even-odd-ratio-i.html): also counts even and odd elements.
- [4140. Count Pairs With Equal Digit Sum and Index Gap](/Leetcode/4140-count-pairs-with-equal-digit-sum-and-index-gap.html): also counts partners further right in the array.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
