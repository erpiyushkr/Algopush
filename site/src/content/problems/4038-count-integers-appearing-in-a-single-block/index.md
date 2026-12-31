---
number: 4038
name: "Count Integers Appearing in a Single Block"
title: "LeetCode 4038: Count Integers Appearing in a Single Block"
description: "LeetCode 4038: count how many blocks each value starts and keep the values with exactly one block. One pass, O(n), in C++, Java and Python with tests."
level: "easy"
topics: ["Arrays", "Hashing"]
sourceTopics: ["Array", "Hash Table", "Counting"]
contest: "Weekly Contest 517, Question 1"
leetcode: "https://leetcode.com/problems/count-integers-appearing-in-a-single-block/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4038.png"
quick: {"ask": "Count the different values whose copies all stand next to each other in the array, in one block.", "answer": "A new block starts wherever an element differs from the one before it. Count for each value how many blocks it starts. The answer is the number of values with exactly one.", "insight": "Count the starts of blocks, not the elements."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(n)"}, {"heading": "Alternative: Compare Length and Count", "name": "Compare Length and Count", "note": "Alternative", "time": "O(n × d)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

A value is special if all of its copies in the array form one block without anything else in between. A value that appears only once is always special.

Return the number of different special values.

**Limits:** 1 ≤ n ≤ 100, 1 ≤ nums\[i\] ≤ 100.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [6, 6, 6]`

**Output:** `1`

One value, one block.

</div>

<div class="card">

### Example 2

**Input:** `nums = [1, 2, 1]`

**Output:** `1`

2 is special. The two 1s are separated.

</div>

<div class="card">

### Example 3

**Input:** `nums = [4, 4, 5, 7, 7]`

**Output:** `3`

All three values stay together.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/count-integers-appearing-in-a-single-block/)

</aside>

## Key Insight

Reading from left to right, a block begins at the first element and at every element that is different from its left neighbour. A value with copies in two places begins two blocks.

So you do not have to compare positions or lengths. One counter for each value is enough.

<aside class="warning">

**Common mistake: comparing only the first and the last position with the count** This works, but it needs three pieces of information for each value: first position, last position and number of copies. The number of block starts gives the same answer with one.

</aside>

## Solution

### Steps

1. Go through the array.
2. If an element is the first one or differs from the element before it, add 1 to the counter of its value.
3. Count the values whose counter is exactly 1.

### Code

<!-- code: 1-solution -->

### Why It Works

Each block has exactly one first element, so the counter of a value is the number of its blocks. A value is special when all its copies are in one block, and that is the same as a counter of 1.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(n) |

With values up to 100 the counters fit into a small array, so the extra space is constant.

## Step-by-Step Example

Take `nums = [3, 3, 8, 5, 5, 3, 9]`.

| Element | Starts a block? | Blocks of this value |
| --- | --- | --- |
| 3 | Yes | 1 |
| 3 | No | 1 |
| 8 | Yes | 1 |
| 5 | Yes | 1 |
| 5 | No | 1 |
| 3 | Yes | 2 |
| 9 | Yes | 1 |

8, 5 and 9 have one block. The value 3 has two.

## Alternative: Compare Length and Count

Find the first and the last position of each value. The copies form one block if the distance between them fits the number of copies. Here `d` is the number of different values.

<!-- code: 2-python-version -->

**Time:** O(n × d). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 730 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [1]` | `1` | One element is one block |
| `nums = [1, 2, 1, 2]` | `0` | Both values are split |
| `nums = [2, 2, 1, 2, 2]` | `1` | Two long blocks still make 2 not special |

## FAQs

<details>
<summary>Does the length of a block matter?</summary>

No. A block can have one element or a hundred.

</details>

<details>
<summary>Can I remove repeated neighbours first?</summary>

Yes. After that every element stands for one block, and you count the values that appear once. In Python, itertools.groupby does this.

</details>

<details>
<summary>Is sorting useful here?</summary>

No. Sorting puts all equal values together and destroys the information you need.

</details>

## Related Problems

- [4049. Count Values With Equally Spaced Occurrences II](/Leetcode/4049-count-values-with-equally-spaced-occurrences-ii.html): checks where the copies of a value stand.
- [2348. Number of Zero-Filled Subarrays](/Leetcode/2348-number-of-zero-filled-subarrays.html): also works with blocks of equal elements.
- [1957. Delete Characters to Make Fancy String](/Leetcode/1957-delete-characters-to-make-fancy-string.html): looks at runs of equal letters.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
