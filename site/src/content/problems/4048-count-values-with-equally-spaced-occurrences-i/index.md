---
number: 4048
name: "Count Values With Equally Spaced Occurrences I"
title: "LeetCode 4048: Count Values With Equally Spaced Occurrences I"
description: "LeetCode 4048: collect the positions of every value and test the ones with exactly three for equal gaps. O(n) code in C++, Java and Python."
level: "easy"
topics: ["Arrays", "Hashing"]
sourceTopics: ["Array", "Hash Table"]
contest: "Biweekly Contest 191, Question 1"
leetcode: "https://leetcode.com/problems/count-values-with-equally-spaced-occurrences-i/"
published: "2027-01-01"
updated: "2027-01-01"
image: "/img/problems/4048.png"
quick: {"ask": "A value is special if it appears exactly three times in `nums` and the gap between the first two positions equals the gap between the last two. Return the number of special values.", "answer": "Store the list of indexes for each value. For every list with exactly three entries, check whether the middle index is exactly halfway between the other two.", "insight": "Three positions a, b, c are equally spaced when a + c = 2b."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(n)"}, {"heading": "Alternative: Start from the Middle", "name": "Start from the Middle", "note": "Alternative", "time": "O(n²)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

Look at all places where a value `x` appears in `nums`. The value is special if there are exactly three places and they are equally spaced, for example the indexes 1, 4 and 7.

Return how many different values are special. A value that appears twice or four times never counts, no matter how it is spaced.

**Limits:** 3 ≤ length of nums ≤ 100, 1 ≤ nums\[i] ≤ 100.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [4, 4, 4]`

**Output:** `1`

The indexes 0, 1 and 2 have the gaps 1 and 1.

</div>

<div class="card">

### Example 2

**Input:** `nums = [6, 2, 6, 2, 2, 6]`

**Output:** `0`

6 has the gaps 2 and 3. 2 has the gaps 2 and 1.

</div>

<div class="card">

### Example 3

**Input:** `nums = [3, 9, 9, 3, 9, 5, 3]`

**Output:** `1`

3 has the gaps 3 and 3. 9 has the gaps 1 and 2.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/count-values-with-equally-spaced-occurrences-i/)

</aside>

## Key Insight

The question is about positions, so turn the array around: instead of asking "which value is at index 5?", ask "at which indexes is the value 9?". One pass through the array collects these lists for all values.

After that, each value can be judged by its own list, without looking at the array again.

<aside class="warning">

**Common mistake: accepting more than three appearances** \[8, 8, 8, 8\] has equal gaps, but 8 appears four times. The statement asks for exactly three.

</aside>

## Solution

### Steps

1. Create a list of positions for every value.
2. Go through `nums` and add each index to the list of its value.
3. For every list with exactly three indexes `a`, `b`, `c`, check whether `a + c == 2 * b`.
4. Return the number of lists that pass.

### Code

<!-- code: 1-solution -->

### Why It Works

The indexes are added from left to right, so each list is already sorted. The gaps are `b - a` and `c - b`. They are equal exactly when `a + c = 2b`. Each value has one list, so it is counted at most once.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(n) |

Every index is stored in exactly one list.

## Step-by-Step Example

Take `nums = [5, 2, 7, 5, 7, 2, 5, 7]`.

| Value | Positions | Gaps | Special |
| --- | --- | --- | --- |
| 5 | 0, 3, 6 | 3 and 3 | yes |
| 2 | 1, 5 | only two positions | no |
| 7 | 2, 4, 7 | 2 and 3 | no |

Only the value 5 is special.

## Alternative: Start from the Middle

Take each index as the middle one. Search for equal distances to both sides with the same value. Then check that this value appears exactly three times. It is slower, but it shows the symmetry around the middle.

<!-- code: 2-python-version -->

**Time:** O(n²). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 710 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [1, 2, 3]` | `0` | No value appears three times |
| `nums = [1, 1, 1, 1]` | `0` | Four appearances are too many |
| `nums = [1, 2, 1, 2, 1, 2]` | `2` | Both values are special |

## FAQs

<details>
<summary>Do I need a hash map?</summary>

Not here. The values are at most 100, so an array of 101 lists is enough. A hash map is useful when the values are large.

</details>

<details>
<summary>Can a value be counted twice?</summary>

No. The answer counts different values, and every value has only one list.

</details>

<details>
<summary>What changes in the second version of the problem?</summary>

In problem 4049 a value may appear three times or more, and all gaps must be equal.

</details>

## Related Problems

- [4049. Count Values With Equally Spaced Occurrences II](/Leetcode/4049-count-values-with-equally-spaced-occurrences-ii.html): the version with three or more appearances.
- [4038. Count Integers Appearing in a Single Block](/Leetcode/4038-count-integers-appearing-in-a-single-block.html): also checks where the copies of a value stand.
- [3591. Check if Any Element Has Prime Frequency](/Leetcode/3591-check-if-any-element-has-prime-frequency.html): also decides by how often each value appears.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
