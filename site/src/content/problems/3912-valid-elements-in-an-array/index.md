---
number: 3912
name: "Valid Elements in an Array"
title: "LeetCode 3912: Valid Elements in an Array Solution"
description: "LeetCode 3912: one pass from each side marks the elements above everything before them. O(n) solution in C++, Java and Python with an example."
level: "easy"
topics: ["Arrays"]
sourceTopics: ["Array"]
contest: "Weekly Contest 499, Question 1"
leetcode: "https://leetcode.com/problems/valid-elements-in-an-array/"
published: "2027-01-01"
updated: "2027-01-01"
image: "/img/problems/3912.png"
quick: {"ask": "Keep the elements that are strictly greater than everything on their left, or strictly greater than everything on their right. The first and the last element always stay. Return them in their old order.", "answer": "Go from left to right and mark each new maximum. Then do the same from right to left. Return all marked elements.", "insight": "The comparison with \"everything on the left\" is a comparison with one number, the largest one."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(n)"}, {"heading": "Brute Force: Check Both Sides Directly", "name": "Check Both Sides Directly", "note": "Brute force", "time": "O(n²)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

An element of `nums` is valid if it is strictly greater than all elements before it, or strictly greater than all elements after it. One of the two is enough.

The first element has nothing before it and the last one nothing after it, so both are always valid. Return all valid elements in the order in which they stand in `nums`.

**Limits:** 1 ≤ length of nums ≤ 100, 1 ≤ nums\[i] ≤ 100.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [4, 1, 3, 2]`

**Output:** `[4, 3, 2]`

1 has a larger value on both sides. 3 is above the 2 on its right.

</div>

<div class="card">

### Example 2

**Input:** `nums = [6, 6, 6]`

**Output:** `[6, 6]`

The middle 6 is not strictly greater than any of the others.

</div>

<div class="card">

### Example 3

**Input:** `nums = [1, 5, 9]`

**Output:** `[1, 5, 9]`

Each value is above everything on its left.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/valid-elements-in-an-array/)

</aside>

## Key Insight

Think of a row of houses. From the left end of the street you see every house that is taller than all the houses in front of it. From the right end it is the same in the other direction. The valid elements are the houses that can be seen from at least one end.

To know whether you see a house, you only have to remember the tallest one so far.

<aside class="warning">

**Common mistake: adding an element twice** The largest element is often visible from both ends. Mark the elements first and collect them afterwards, then each one appears once.

</aside>

## Solution

### Steps

1. Create a list of marks, all `false`.
2. Go from left to right with the largest value so far. If an element is greater, mark it and update the largest value.
3. Do the same from right to left, with a new largest value.
4. Return all marked elements from left to right.

### Code

<!-- code: 1-solution -->

### Why It Works

In the first pass, the stored value is the maximum of all elements before the current one. An element is greater than this maximum exactly when it is greater than each of them. The second pass does the same for the right side. As the stored value starts below all numbers, the first and the last element are always marked.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(n) |

Two passes and one mark per element.

## Step-by-Step Example

Take `nums = [3, 7, 2, 5, 5, 4]`.

| Index | Value | Seen from the left | Seen from the right |
| --- | --- | --- | --- |
| 0 | 3 | yes | no |
| 1 | 7 | yes | yes |
| 2 | 2 | no | no |
| 3 | 5 | no | no |
| 4 | 5 | no | yes |
| 5 | 4 | no | yes |

The first 5 is hidden by the equal 5 behind it. The result is \[3, 7, 5, 4\].

## Brute Force: Check Both Sides Directly

For each element, compare it with all elements on its left and with all on its right. With 100 elements this is fast enough and needs no idea.

<!-- code: 2-python-version -->

**Time:** O(n²). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 813 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [8]` | `[8]` | First and last element at the same time |
| `nums = [2, 2]` | `[2, 2]` | Both are ends of the array |
| `nums = [5, 4, 3]` | `[5, 4, 3]` | All are visible from the right |

## FAQs

<details>
<summary>What about equal values?</summary>

The comparison is strict. If the same value stands further outside, the inner one is hidden from that side.

</details>

<details>
<summary>Does the largest value always belong to the result?</summary>

Yes. Its first copy is greater than everything on its left, and its last copy is greater than everything on its right. Copies between them are not valid.

</details>

<details>
<summary>Can it be done with one pass?</summary>

Partly. Building a stack from left to right gives the elements visible from the right. But two simple passes are easier to read and just as fast.

</details>

## Related Problems

- [4088. Difference Between Peaks and Valleys](/Leetcode/4088-difference-between-peaks-and-valleys.html): also compares elements with those around them.
- [4054. Count Shadow Pairs I](/Leetcode/4054-count-shadow-pairs-i.html): also asks which elements are blocked by others.
- [3904. Smallest Stable Index II](/Leetcode/3904-smallest-stable-index-ii.html): also uses the largest value from the left and a value from the right.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
