---
number: 4136
name: "Minimum Operations to Make Array Palindromic"
title: "LeetCode 4136: Minimum Operations to Make Array Palindromic"
description: "LeetCode 4136 with union-find: link the two values of each mirrored pair and count successful merges. Proof with tested C++, Java and Python code."
level: "medium"
topics: ["Arrays", "Disjoint Set Union", "Graphs"]
sourceTopics: ["Array", "Union Find", "Graph"]
contest: "Weekly Contest 531, Question 3"
leetcode: "https://leetcode.com/problems/minimum-operations-to-make-array-palindromic/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4136.png"
quick: {"ask": "In one operation you choose two numbers `x` and `y` and change every `x` in the array to `y`. Find the fewest operations that make the array read the same in both directions.", "answer": "Values at mirrored positions must end up equal, so link them. Each time you join two groups that were separate, you need one operation. The answer is the number of such merges.", "insight": "For each mirrored pair, the two values must be equal at the end."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n α(n))", "space": "O(n)"}, {"heading": "Alternative: Count Groups With a Graph Search", "name": "Count Groups With a Graph Search", "note": "Alternative", "time": "O(n)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

In one operation you choose two numbers `x` and `y` and change every `x` in the array to `y`. Find the fewest operations that make the array read the same in both directions.

**Limits:** 1 ≤ n ≤ 10<sup>5</sup>, 1 ≤ nums\[i\] ≤ 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [1, 2, 3, 2, 4]`

**Output:** `1`

Only 1 and 4 need to match.

</div>

<div class="card">

### Example 2

**Input:** `nums = [1, 2, 3, 2]`

**Output:** `2`

1 must match 2, and 2 must match 3, so three values become one.

</div>

<div class="card">

### Example 3

**Input:** `nums = [1, 2, 1, 2]`

**Output:** `1`

Both pairs link the same two values.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimum-operations-to-make-array-palindromic/)

</aside>

## Key Insight

For each mirrored pair, the two values must be equal at the end. Draw an edge between them. Values joined by a chain of edges must all become the same.

A group of `g` linked values needs exactly `g - 1` operations. Each operation can remove at most one distinct value, and changing all of them to one chosen value takes exactly that many.

<aside class="warning">

**Common mistake: counting the pairs that differ** In \[1, 2, 1, 2\] two pairs differ, but both contain the same values. After changing 1 to 2, both are fixed. Counting pairs gives 2 instead of 1.

</aside>

## Solution

### Steps

1. Put each value in its own group.
2. For each `i` in the first half, find the groups of `nums[i]` and `nums[n - 1 - i]`.
3. If the groups are different, join them and add 1 to the answer.
4. If they are already the same, this pair costs nothing.

### Code

<!-- code: 1-solution -->

### Why It Works

Each successful join reduces the number of groups by one. A group that ends with `g` values was built with exactly `g - 1` joins, which matches the number of operations it needs.

Separate groups never have to match, so their costs simply add up.

### Complexity

| Time | Space |
| --- | --- |
| O(n α(n)) | O(n) |

`α(n)` is the inverse Ackermann function, which is below 5 for any realistic input.

## Step-by-Step Example

Take `nums = [5,1,7,7,3,1]`.

| Pair | Values | Groups before | Result |
| --- | --- | --- | --- |
| 0 and 5 | 5, 1 | Separate | Join, answer 1 |
| 1 and 4 | 1, 3 | Separate | Join, answer 2 |
| 2 and 3 | 7, 7 | Same | Free, final answer 2 |

## Alternative: Count Groups With a Graph Search

Build the graph directly and count its connected groups. The answer is the number of distinct values minus the number of groups.

<!-- code: 2-python-version -->

**Time:** O(n). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 721 small inputs and checked against a separate brute-force solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [9]` | `0` | One element is already a palindrome |
| `nums = [1, 2]` | `1` | One pair that differs |
| `nums = [3, 4, 3]` | `0` | Already a palindrome; the middle is free |
| `nums = [1, 2, 3, 3, 1, 4]` | `2` | A chain links 1, 2 and 4 |

## FAQs

<details>
<summary>Why is a hash map used instead of an array?</summary>

Values can be as large as 10<sup>9</sup>, but at most 100,000 of them appear. A map stores only the ones that exist.

</details>

<details>
<summary>Can changing to a value outside the array help?</summary>

No. It would add a new value without removing more than one old value.

</details>

<details>
<summary>Does the middle element matter?</summary>

No. In an array of odd length it is paired with itself.

</details>

<details>
<summary>Why does the comparison in the Java find method work?</summary>

One side is a primitive int, so Java unboxes the Integer and compares numbers, not object references.

</details>

## Related Problems

- [4135. Minimum Steps to Target Cell](/Leetcode/4135-minimum-steps-to-target-cell.html): explores connected cells with a queue.
- [3551. Minimum Swaps to Sort by Digit Sum](/Leetcode/3551-minimum-swaps-to-sort-by-digit-sum.html): also counts operations from a group structure.
- [3223. Minimum Length of String After Operations](/Leetcode/3223-minimum-length-of-string-after-operations.html): another case where equal values can be treated as one.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
