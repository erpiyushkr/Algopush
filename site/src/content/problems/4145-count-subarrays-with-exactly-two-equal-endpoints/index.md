---
number: 4145
name: "Count Subarrays With Exactly Two Equal Endpoints"
title: "LeetCode 4145: Count Subarrays With Exactly Two Equal Endpoints"
description: "LeetCode 4145: each repeated value pairs with its previous copy only, so the answer is n minus the number of different values. C++, Java and Python code."
level: "medium"
topics: ["Arrays", "Hashing", "Mathematics"]
sourceTopics: ["Array", "Hash Table", "Counting"]
contest: "Biweekly Contest 198, Question 2"
leetcode: "https://leetcode.com/problems/count-subarrays-with-exactly-two-equal-endpoints/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4145.png"
quick: {"ask": "Count the subarrays that start and end with the same value, where this value appears exactly twice in the subarray.", "answer": "Such a subarray connects an element with the nearest equal element before it. Every element except the first copy of each value has exactly one. So the answer is `n` minus the number of different values.", "insight": "Each repeat closes exactly one good subarray."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(n)"}, {"heading": "Brute Force: Look for the Next Copy", "name": "Look for the Next Copy", "note": "Brute force", "time": "O(n²)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

A subarray is valid if its first and its last element are equal and no other element inside it has that value. Other values may appear inside as often as they like.

Return the number of valid subarrays.

**Limits:** 1 ≤ n ≤ 10<sup>5</sup>, 1 ≤ nums\[i\] ≤ 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [4, 9, 4]`

**Output:** `1`

The whole array starts and ends with 4.

</div>

<div class="card">

### Example 2

**Input:** `nums = [8, 8, 8, 8]`

**Output:** `3`

Only neighbouring copies form a pair. A longer subarray has three or four 8s.

</div>

<div class="card">

### Example 3

**Input:** `nums = [1, 2, 2, 1]`

**Output:** `2`

The pair of 2s, and the whole array for the 1s.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/count-subarrays-with-exactly-two-equal-endpoints/)

</aside>

## Key Insight

Fix the right end of a valid subarray. The left end must have the same value, and there must be no copy in between. That leaves only one candidate: the closest equal element to the left.

So an element closes one valid subarray if its value was seen before, and none if it is the first copy. The number of first copies is the number of different values.

<aside class="warning">

**Common mistake: counting all pairs of equal elements** For `[8,8,8]` there are three pairs, but the pair of the first and the last 8 has another 8 in the middle. Only 2 subarrays are valid.

</aside>

## Solution

### Steps

1. Put all values into a set.
2. Subtract the size of the set from the length of the array.
3. Return the result.

### Code

<!-- code: 1-solution -->

### Why It Works

Each valid subarray is fixed by its right end, because its left end must be the previous copy. Each element that has a previous copy gives one valid subarray. There are `n` elements, and exactly one copy of each value has no earlier copy.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(n) |

The set can hold up to `n` values. Sorting instead needs less extra memory but O(n log n) time.

## Step-by-Step Example

Take `nums = [3, 1, 3, 3, 1, 6]`.

| Element | Seen before? | Valid subarrays so far |
| --- | --- | --- |
| 3 | No | 0 |
| 1 | No | 0 |
| 3 | Yes, at index 0 | 1 |
| 3 | Yes, at index 2 | 2 |
| 1 | Yes, at index 1 | 3 |
| 6 | No | 3 |

The formula agrees: 6 elements minus 3 different values is 3.

## Brute Force: Look for the Next Copy

From every element, walk to the right until the same value appears. That is one valid subarray, and the search for this left end can stop.

<!-- code: 2-python-version -->

**Time:** O(n²). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 705 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [5]` | `0` | One element cannot be both ends |
| `nums = [1, 2, 3, 4]` | `0` | Nothing repeats |
| `nums = [1000000000, 1000000000]` | `1` | Large values are no problem for a set |

## FAQs

<details>
<summary>Is a single element valid?</summary>

No. Its value appears once, but it has to appear exactly twice.

</details>

<details>
<summary>Why does the content between the two ends not matter?</summary>

The rule talks only about the value at the ends. Other values can repeat freely.

</details>

<details>
<summary>What if the value had to appear exactly three times?</summary>

Then each element pairs with the copy two places back in its own list of positions. A value with c copies gives c - 2 subarrays.

</details>

## Related Problems

- [4049. Count Values With Equally Spaced Occurrences II](/Leetcode/4049-count-values-with-equally-spaced-occurrences-ii.html): looks at the positions of equal values.
- [1695. Maximum Erasure Value](/Leetcode/1695-maximum-erasure-value.html): also depends on where a value was seen last.
- [3487. Maximum Unique Subarray Sum After Deletion](/Leetcode/3487-maximum-unique-subarray-sum-after-deletion.html): another answer that comes from the set of values.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
