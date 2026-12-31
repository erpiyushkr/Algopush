---
number: 3940
name: "Limit Occurrences in Sorted Array"
title: "LeetCode 3940: Limit Occurrences in Sorted Array Solution"
description: "LeetCode 3940: compare each value with the one k places back in the result. O(n) in-place two-pointer solution in C++, Java and Python."
level: "easy"
topics: ["Arrays", "Two Pointers"]
sourceTopics: ["Array", "Two Pointers"]
contest: "Weekly Contest 503, Question 1"
leetcode: "https://leetcode.com/problems/limit-occurrences-in-sorted-array/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/3940.png"
quick: {"ask": "The array `nums` is sorted. Return it with at most `k` copies of each value, in the same order.", "answer": "Write the kept values one after the other to the front of the array. A new value may be written if fewer than `k` values are there, or if it differs from the value `k` places before the writing position.", "insight": "In a sorted array, looking back exactly `k` places tells you if `k` copies are already kept."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Alternative: Count Each Value", "name": "Count Each Value", "note": "Alternative", "time": "O(n)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

You get a sorted array `nums` and a number `k`. Every value may appear at most `k` times in the result. If it appears more often, exactly `k` copies stay. The order does not change.

An extra question asks for a solution inside the same array, without extra memory.

**Limits:** 1 ≤ length of nums ≤ 100, 1 ≤ nums\[i] ≤ 100, 1 ≤ k ≤ length of nums.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [4, 4, 4, 4, 9], k = 1`

**Output:** `[4, 9]`

One copy of each value.

</div>

<div class="card">

### Example 2

**Input:** `nums = [1, 1, 2, 2, 2, 5], k = 2`

**Output:** `[1, 1, 2, 2, 5]`

One of the three 2s is removed.

</div>

<div class="card">

### Example 3

**Input:** `nums = [3, 3], k = 2`

**Output:** `[3, 3]`

Nothing has to go.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/limit-occurrences-in-sorted-array/)

</aside>

## Key Insight

Since the array is sorted, equal values stand together. Suppose the result so far ends with 2, 2 and `k` is 2. May another 2 be added? Look two places back from the writing position. There stands a 2, so both allowed copies are used. A 5 is different from it, so it may be added.

No counter is needed, and it works for every `k`.

<aside class="warning">

**Common mistake: looking back in the original positions** Compare with the kept values, not with `nums[i - k]` of the original array. When you overwrite the array in place, the old positions may already hold other values.

</aside>

## Solution

### Steps

1. Set the writing position `w` to 0.
2. Read the values from left to right.
3. If `w` is smaller than `k`, or the value at `w - k` is different, write the value to position `w` and increase `w`.
4. Otherwise skip the value.
5. Return the first `w` values.

### Code

<!-- code: 1-solution -->

### Why It Works

The kept part is sorted too. If the value at `w - k` is equal to the new value, then all `k` values from there to `w - 1` are equal to it, so `k` copies are already kept. If it is different, fewer than `k` copies are there and one more is allowed.

Writing is safe, because `w` is never larger than the reading position. No unread value is overwritten.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

The returned array is not counted as extra space. In Java, the result has to be copied once, because arrays cannot be shortened.

## Step-by-Step Example

Take `nums = [2, 2, 2, 5, 5, 7, 7, 7], k = 2`.

| Value | Two places back | Kept |
| --- | --- | --- |
| 2 | none | yes |
| 2 | none | yes |
| 2 | 2 | no |
| 5 | 2 | yes |
| 5 | 2 | yes |
| 7 | 5 | yes |
| 7 | 5 | yes |
| 7 | 7 | no |

## Alternative: Count Each Value

Count how often each value appears and write it `min(count, k)` times. This is simple, but it needs a map and a new array.

<!-- code: 2-python-version -->

**Time:** O(n). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 648 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [8], k = 1` | `[8]` | One value |
| `nums = [6, 6, 6], k = 3` | `[6, 6, 6]` | Exactly at the limit |
| `nums = [1, 2, 3], k = 3` | `[1, 2, 3]` | All values are different |

## FAQs

<details>
<summary>Does this work for an array that is not sorted?</summary>

No. Equal values must stand together. For an unsorted array, use a map with counters.

</details>

<details>
<summary>What do I get for k = 1?</summary>

All duplicates are removed. That is the well-known problem "Remove Duplicates from Sorted Array".

</details>

<details>
<summary>Why are the first k values always kept?</summary>

Among `k` values no value can appear more than `k` times, so none of them can break the rule.

</details>

## Related Problems

- [1957. Delete Characters to Make Fancy String](/Leetcode/1957-delete-characters-to-make-fancy-string.html): allows at most two equal letters in a row.
- [4083. Minimum Deletions to Make Array Sharp](/Leetcode/4083-minimum-deletions-to-make-array-sharp.html): allows only one of several equal neighbours.
- [3545. Minimum Deletions for At Most K Distinct Characters](/Leetcode/3545-minimum-deletions-for-at-most-k-distinct-characters.html): also removes elements to keep within a limit.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
