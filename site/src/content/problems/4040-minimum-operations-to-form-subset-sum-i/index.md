---
number: 4040
name: "Minimum Operations to Form Subset Sum I"
title: "LeetCode 4040: Minimum Operations to Form Subset Sum I"
description: "LeetCode 4040: list the prices of all values each element can become, then run a grouped knapsack. C++, Java and Python code with an example."
level: "medium"
topics: ["Arrays", "Dynamic Programming"]
sourceTopics: ["Array", "Dynamic Programming"]
contest: "Weekly Contest 517, Question 3"
leetcode: "https://leetcode.com/problems/minimum-operations-to-form-subset-sum-i/"
published: "2027-01-01"
updated: "2027-01-01"
image: "/img/problems/4040.png"
quick: {"ask": "One operation doubles an element or halves it, rounded down. For each element, all doublings must come before all halvings. Return the fewest operations so that some of the elements add up to exactly `sum`, or -1.", "answer": "An element can become `x × 2^t` or `x / 2^t` for a price of `t`. Mixing both never helps. Now each element offers a small list of values with prices, and a knapsack picks at most one from each list.", "insight": "Doubling and then halving gives back the same number, so it only wastes operations."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n · S · log M)", "space": "O(S)"}, {"heading": "Brute Force: Try Every Menu Entry", "name": "Try Every Menu Entry", "note": "Brute force", "time": "exponential", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

You get an array `nums` and a target `sum`. In one operation you replace an element `x` by `2x` or by `x / 2`, rounded down. If you use both kinds on the same element, all doublings have to come first.

After the operations, you choose a subset of the array. Its elements must add up to exactly `sum`. Return the smallest number of operations, or -1 if it cannot be done.

**Limits:** 1 ≤ length of nums ≤ 100, 1 ≤ nums\[i] ≤ 500, 1 ≤ sum ≤ 5000.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [9, 4], sum = 8`

**Output:** `1`

Double the 4, or halve the 9 to 4 and take both.

</div>

<div class="card">

### Example 2

**Input:** `nums = [3, 8], sum = 11`

**Output:** `0`

Both elements are already right.

</div>

<div class="card">

### Example 3

**Input:** `nums = [5], sum = 7`

**Output:** `-1`

The 5 can become 1, 2, 5, 10 and so on, but never 7.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimum-operations-to-form-subset-sum-i/)

</aside>

## Key Insight

What can happen to a single element? Suppose you double it `a` times and then halve it `b` times. The doubled number can be divided by 2 exactly `a` times, so the first halvings just undo the doublings. What remains is either only doublings or only halvings.

So for each element there is a short menu: the value itself for 0, its double for 1, its half for 1, and so on. From each menu you take one entry or nothing. This is a knapsack with groups.

<aside class="warning">

**Common mistake: using two entries from one menu** An element has only one final value. So the table for the new element must be filled from the old table, not from the one you are changing.

</aside>

## Solution

### Steps

1. Let `cost[s]` be the fewest operations to reach the sum `s`. At the start `cost[0] = 0` and all others are unreachable.
2. For each element, make its menu: halve it until it is 0, and double it while it is at most `sum`.
3. Copy `cost`. For each menu entry with the value `v` and the price `p`, compare `cost[s - v] + p` with the copy at `s`.
4. Use the copy as the new `cost`.
5. Return `cost[sum]`, or -1 if it is unreachable.

### Code

<!-- code: 1-solution -->

### Why It Works

The menu contains every useful final value with its lowest price, because other orders of operations only cost more. After each element, `cost[s]` is the best result for the elements seen so far: either the new element is not in the subset, then the old value stays, or it is in it with one of its menu entries. All cases are compared.

### Complexity

| Time | Space |
| --- | --- |
| O(n · S · log M) | O(S) |

`S` is the target `sum`, and `M` is the larger of the largest element and `sum`. A menu has at most about 13 entries, so there are about 6.5 million steps in the worst case.

## Step-by-Step Example

Take `nums = [6, 5], sum = 7`.

| Element | Menu (value for price) |
| --- | --- |
| 6 | 6 for 0, 3 for 1, 1 for 2 |
| 5 | 5 for 0, 2 for 1, 1 for 2 |

The doubled values 12 and 10 are larger than 7. Now look for a partner for each entry of the 6:

| From 6 | From 5 | Operations |
| --- | --- | --- |
| 6 for 0 | 1 for 2 | 2 |
| 3 for 1 | 4 is not in the menu | not possible |
| 1 for 2 | 6 is not in the menu | not possible |

So halve the 5 twice and take 6 + 1 = 7. Two operations are needed.

## Brute Force: Try Every Menu Entry

Go through the elements one by one. For each one, try to leave it out or to use any entry of its menu. The recursion is short, but the number of combinations explodes for many elements.

<!-- code: 2-python-version -->

**Time:** exponential. **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 594 small inputs and checked against a separate simple solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [1], sum = 5000` | `-1` | 5000 is not a power of 2 |
| `nums = [500], sum = 1` | `8` | 500, 250, 125, 62, 31, 15, 7, 3, 1 |
| `nums = [2, 2, 2], sum = 6` | `0` | All three elements are used as they are |

## FAQs

<details>
<summary>Why must the doublings come first?</summary>

If you could halve first, 5 could become 2 and then 4. With the rule of the statement, 4 cannot be made from 5.

</details>

<details>
<summary>Can an element become 0?</summary>

Yes, but it is not useful. A 0 adds nothing to the sum, so you can simply leave the element out for free.

</details>

<details>
<summary>Does every element have to be changed or used?</summary>

No. Elements outside the subset cost nothing.

</details>

## Related Problems

- [3946. Maximum Number of Items From Sale I](/Leetcode/3946-maximum-number-of-items-from-sale-i.html): also uses a knapsack table.
- [4050. Minimum Days to Score Exactly N Points](/Leetcode/4050-minimum-days-to-score-exactly-n-points.html): also asks for the cheapest way to reach an exact sum.
- [3566. Partition Array into Two Equal Product Subsets](/Leetcode/3566-partition-array-into-two-equal-product-subsets.html): also splits off a subset with an exact property.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
