---
number: 4083
name: "Minimum Deletions to Make Array Sharp"
title: "LeetCode 4083: Minimum Deletions to Make Array Sharp"
description: "LeetCode 4083: the XOR of two numbers is 0 only if they are equal, so count equal neighbours. O(n) solution in C++, Java and Python with an example."
level: "easy"
topics: ["Arrays", "Bit Manipulation", "Greedy"]
sourceTopics: ["Array", "Bit Manipulation"]
contest: "Weekly Contest 524, Question 1"
leetcode: "https://leetcode.com/problems/minimum-deletions-to-make-array-sharp/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4083.png"
quick: {"ask": "An array is sharp if the XOR of every two neighbours is not 0. Return the smallest number of elements you have to delete to make `nums` sharp.", "answer": "Two numbers have the XOR 0 only if they are equal. So an array is sharp if no two neighbours are equal. Count the positions where an element equals the one before it.", "insight": "In each run of equal values, exactly one can stay."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Alternative: Build the Sharp Array", "name": "Build the Sharp Array", "note": "Alternative", "time": "O(n)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

You may delete elements of `nums`, and the rest keeps its order. The result is sharp if `a[i] XOR a[i + 1]` is different from 0 for all neighbours. An array with no element or one element is always sharp.

Return the smallest number of deletions.

**Limits:** 2 ≤ length of nums ≤ 100, 1 ≤ nums\[i] ≤ 100.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [7, 7, 7]`

**Output:** `2`

Only one of the three can stay.

</div>

<div class="card">

### Example 2

**Input:** `nums = [3, 8, 3, 8]`

**Output:** `0`

Equal values are fine as long as they are not neighbours.

</div>

<div class="card">

### Example 3

**Input:** `nums = [2, 2, 9, 9, 2]`

**Output:** `2`

One 2 and one 9 have to go. The last 2 stands alone.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimum-deletions-to-make-array-sharp/)

</aside>

## Key Insight

XOR compares two numbers bit by bit and writes a 1 where they differ. The result is 0 only if no bit differs, and then the numbers are equal. So the word XOR is a disguise for a simple rule: no two equal neighbours.

Now split the array into runs of equal values. From a run of length 4, three elements must go. That is one deletion for every element that is equal to its left neighbour.

<aside class="warning">

**Common mistake: deleting all copies of a value** The array 3, 8, 3 is already sharp. Only neighbours are compared, so a value may appear many times.

</aside>

## Solution

### Steps

1. Start with 0 deletions.
2. Go through the array from the second element on.
3. If an element is equal to the one before it, add 1.
4. Return the count.

### Code

<!-- code: 1-solution -->

### Why It Works

Fewer deletions are impossible: if two elements of the same run stay, either they are neighbours, or everything between them was deleted or is also equal. In both cases there are two equal neighbours in the end.

It is also enough. After keeping one element per run, the neighbours come from two neighbouring runs, and these have different values.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

One pass with one comparison per element.

## Step-by-Step Example

Take `nums = [5, 5, 5, 2, 7, 7]`.

| Value | Value before | XOR | Deletions |
| --- | --- | --- | --- |
| 5 |  |  | 0 |
| 5 | 5 | 0 | 1 |
| 5 | 5 | 0 | 2 |
| 2 | 5 | 7 | 2 |
| 7 | 2 | 5 | 2 |
| 7 | 7 | 0 | 3 |

The array 5, 2, 7 is left after 3 deletions.

## Alternative: Build the Sharp Array

Keep a list and add an element only if it differs from the last one in the list. The number of deletions is the difference between the two lengths. This version also gives you the final array.

<!-- code: 2-python-version -->

**Time:** O(n). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 612 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [1, 1]` | `1` | The shortest array with a conflict |
| `nums = [1, 2]` | `0` | 1 XOR 2 is 3, so nothing has to go |
| `nums = [4, 4, 4, 4, 4]` | `4` | One single run |

## FAQs

<details>
<summary>Is the XOR of two different numbers ever 0?</summary>

No. Different numbers differ in at least one bit, and this bit is 1 in the XOR.

</details>

<details>
<summary>Does it matter which element of a run stays?</summary>

No. All of them have the same value, so the final array looks the same.

</details>

<details>
<summary>Can deleting an element create a new conflict?</summary>

It could, for example deleting the 8 in 3, 8, 3. The solution never deletes a whole run, so this does not happen.

</details>

## Related Problems

- [1957. Delete Characters to Make Fancy String](/Leetcode/1957-delete-characters-to-make-fancy-string.html): removes letters so that no three in a row are equal.
- [3784. Minimum Deletion Cost to Make All Characters Equal](/Leetcode/3784-minimum-deletion-cost-equal-characters.html): asks for the cheapest deletions among equal neighbours.
- [1829. Maximum XOR for Each Query - Optimized Solution](/Leetcode/1829-maximum-xor-for-each-query.html): uses XOR on a running value.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
