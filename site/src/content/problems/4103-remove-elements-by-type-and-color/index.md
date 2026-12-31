---
number: 4103
name: "Remove Elements by Type and Color"
title: "LeetCode 4103: Remove Elements by Type and Color Solution"
description: "LeetCode 4103: push equal neighbours as counted blocks on a stack and pop a block when it is full. O(n) in C++, Java and Python with a step animation."
level: "medium"
topics: ["Arrays", "Simulation"]
sourceTopics: ["Array", "Stack", "Simulation"]
contest: "Biweekly Contest 195, Question 2"
leetcode: "https://leetcode.com/problems/remove-elements-by-type-and-color/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4103.png"
quick: {"ask": "Each element has a type and a color. You may remove exactly `groupSize[t]` neighbours that all have type `t` and the same color. Return whether the whole array can be removed.", "answer": "Read from left to right and keep blocks of equal elements on a stack, each with its count. When a block reaches the group size of its type, remove it. The blocks around it can then grow together. The answer is true if the stack is empty at the end.", "insight": "It never hurts to remove a full group at once."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(n)"}, {"heading": "Brute Force: Remove and Search Again", "name": "Remove and Search Again", "note": "Brute force", "time": "O(n²)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

Every element has a type and a color. A group of type `t` can be removed if it has exactly `groupSize[t]` neighbouring elements, all of type `t` and all of the same color. After a removal the rest moves together, so new neighbours can appear.

Return true if everything can be removed.

**Limits:** 1 ≤ n, m ≤ 10<sup>5</sup>, 0 ≤ types\[i\] < m, 1 ≤ groupSize\[t\] ≤ n.

<div class="cards">

<div class="card">

### Example 1

**Input:** `types = [0, 0, 0, 0], colors = [1, 1, 1, 1], groupSize = [2]`

**Output:** `true`

Two groups of two.

</div>

<div class="card">

### Example 2

**Input:** `types = [0, 0], colors = [1, 2], groupSize = [2]`

**Output:** `false`

Same type, but the colors differ.

</div>

<div class="card">

### Example 3

**Input:** `types = [0, 1, 0], colors = [4, 4, 4], groupSize = [2, 1]`

**Output:** `true`

Remove the middle element first. Then the two outer ones are neighbours.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/remove-elements-by-type-and-color/)

</aside>

## Key Insight

This works like matching brackets. An element in the middle can only disappear if everything around it fits, and the outer parts have to wait. A stack keeps the waiting parts in the right order.

Store blocks instead of single elements: the type, the color and how many are waiting. If the next element matches the top block, the block grows by one. When it is full, it goes away, and the block below is on top again.

<aside class="warning">

**Common mistake: forgetting that blocks can join again** After a removal, the element that comes next may belong to the block that is now on top. Always compare with the current top, not with the previous element of the input.

</aside>

## Solution

### Steps

1. Start with an empty stack of blocks (type, color, count).
2. If the top block has the same type and color as the element, add 1 to its count.
3. Otherwise push a new block with count 1.
4. If the count of the top block equals the group size of its type, pop it.
5. At the end, return whether the stack is empty.

### Code

<!-- code: 1-solution -->

### Why It Works

In a run of equal elements it makes no difference which of them are removed together, because they all look the same. Removing a full group early leaves the same elements as removing it later, and it brings the outer parts together sooner. So the immediate removal can never block a solution.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(n) |

Each element is pushed or counted once, and each block is popped at most once.

## Step-by-Step Example

Take `types = [0, 1, 1, 0, 0, 1], colors = [2, 5, 5, 2, 2, 5], groupSize = [3, 2]`.

| Element | Stack after it |
| --- | --- |
| type 0, color 2 | (0, 2) × 1 |
| type 1, color 5 | (0, 2) × 1, (1, 5) × 1 |
| type 1, color 5 | (0, 2) × 1, because the pair is removed |
| type 0, color 2 | (0, 2) × 2 |
| type 0, color 2 | Empty, because the group of 3 is removed |
| type 1, color 5 | (1, 5) × 1 |

One element is left over, so the answer is false.

## Brute Force: Remove and Search Again

Search for any removable group, cut it out and start again until nothing can be removed. It copies the rules, but it scans the array again for every group.

<!-- code: 2-python-version -->

**Time:** O(n²). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 509 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `types = [0], colors = [9], groupSize = [1]` | `true` | A group can have size 1 |
| `types = [0, 0, 0], colors = [1, 1, 1], groupSize = [2]` | `false` | One element is left over |
| `types = [0, 1], colors = [1, 1], groupSize = [2, 2]` | `false` | Same color, but the types differ |

## FAQs

<details>
<summary>Why must both type and color be compared?</summary>

The rule asks for one type and one color in a group. Two elements with the same type but different colors can never be removed together.

</details>

<details>
<summary>Can a block become larger than its group size?</summary>

No. It is popped at the moment when it reaches this size.

</details>

<details>
<summary>Do I need to look at groupSize for types that do not appear?</summary>

No. The array may contain sizes for unused types, and they have no effect.

</details>

## Related Problems

- [3638. Maximum Balanced Shipments](/Leetcode/3638-maximum-balanced-shipments.html): closes groups while reading from left to right.
- [1957. Delete Characters to Make Fancy String](/Leetcode/1957-delete-characters-to-make-fancy-string.html): keeps a count of equal neighbours.
- [4036. Lexicographically Largest String After Pair Transformations](/Leetcode/4036-lexicographically-largest-string-after-pair-transformations.html): builds a string from letters that can be merged.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
