---
number: 3946
name: "Maximum Number of Items From Sale I"
title: "LeetCode 3946: Maximum Number of Items From Sale I Solution"
description: "LeetCode 3946: only the first copy of an item brings gifts, so combine a 0/1 knapsack with the cheapest price. Code in C++, Java and Python."
level: "medium"
topics: ["Arrays", "Dynamic Programming", "Mathematics"]
sourceTopics: ["Array", "Dynamic Programming", "Greedy"]
contest: "Weekly Contest 504, Question 2"
leetcode: "https://leetcode.com/problems/maximum-number-of-items-from-sale-i/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/3946.png"
quick: {"ask": "Every item type you buy once gives you a free copy of each other item whose factor is a multiple of its factor. Return the largest number of copies you can have with the given budget.", "answer": "The first copy of item `i` counts as 1 plus its gifts. Any further copy counts as only 1. So choose the first copies with a 0/1 knapsack, and spend the rest of the money on the cheapest item.", "insight": "After the first copy, all items are worth the same. Then only the price matters."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n² + n · B)", "space": "O(B)"}, {"heading": "Brute Force: Try All Amounts", "name": "Try All Amounts", "note": "Brute force", "time": "exponential", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

Each item has a `factor` and a `price`, and you can buy any number of copies while the total price stays within `budget`.

If you buy item `i` at least once, you get one free copy of every other item `j` where `factor[i]` divides `factor[j]`. Buying more copies of `i` gives no more gifts. The same item can be a gift from several different items.

Return the largest possible number of copies, bought and free ones together.

**Limits:** 1 ≤ number of items ≤ 1000, 1 ≤ factor, price ≤ 1500, 1 ≤ budget ≤ 1500.

<div class="cards">

<div class="card">

### Example 1

**Input:** `items = [[1, 5], [4, 2]], budget = 7`

**Output:** `3`

Buy both. The first item also gives a free copy of the second one.

</div>

<div class="card">

### Example 2

**Input:** `items = [[2, 3], [2, 4]], budget = 6`

**Output:** `3`

Two copies of the first item, and one gift, since 2 divides 2.

</div>

<div class="card">

### Example 3

**Input:** `items = [[5, 9]], budget = 8`

**Output:** `0`

The budget is too small for anything.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/maximum-number-of-items-from-sale-i/)

</aside>

## Key Insight

Split what you buy into two kinds. A **first copy** costs its price and brings 1 plus the number of gifts. Each item has only one first copy. An **extra copy** brings exactly 1.

For extra copies it would be silly to buy anything but the cheapest item. So the problem becomes a well-known one: a knapsack where each first copy can be taken or left, plus change that is spent on the cheapest item.

<aside class="warning">

**Common mistake: counting the gifts for every copy** Two copies of the same item do not double the gifts. This is why the first copy and the extra copies have to be handled separately.

</aside>

## Solution

### Steps

1. For each item, count the other items whose factor is a multiple of its factor.
2. Create a table `best`, where `best[b]` is the largest number of copies from first copies that cost at most `b`.
3. Add the items one by one and go through the table from high to low, so that no first copy is used twice.
4. For every amount `b`, add `(budget - b) / cheapest` extra copies.
5. Return the largest sum.

### Code

<!-- code: 1-solution -->

### Why It Works

Every purchase can be split into first copies and extra copies. Replacing each extra copy by the cheapest item does not cost more and brings the same.

One question is left: an extra copy of the cheapest item needs its first copy. If the first copy was not bought, call one of the extra copies the first one. It costs the same and brings at least as much, so the result is never too large.

### Complexity

| Time | Space |
| --- | --- |
| O(n² + n · B) | O(B) |

`n` is the number of items and `B` the budget. For the largest input this is about 2.5 million small steps.

## Step-by-Step Example

Take `items = [[1, 5], [2, 3], [6, 2]], budget = 8`.

| Item | Gifts | First copy brings | Price |
| --- | --- | --- | --- |
| factor 1 | factors 2 and 6 | 3 | 5 |
| factor 2 | factor 6 | 2 | 3 |
| factor 6 | none | 1 | 2 |

The first copies of the factors 1 and 2 cost 8 and bring 3 + 2 = 5. Every other choice brings at most 4. For example, the factors 2 and 6 cost 5, and the other 3 coins buy one more copy of the cheapest item.

## Brute Force: Try All Amounts

For each item, try to buy 0, 1, 2 or more copies and count everything directly. This works for a few items and a small budget.

<!-- code: 2-python-version -->

**Time:** exponential. **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 501 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `items = [[1, 1]], budget = 5` | `5` | One item without gifts |
| `items = [[3, 2], [3, 2], [3, 2]], budget = 2` | `3` | Equal factors divide each other |
| `items = [[1, 10], [2, 1]], budget = 10` | `10` | Ten cheap copies are better than one gift |

## FAQs

<details>
<summary>Why does the inner loop go from high to low?</summary>

`best[b]` uses the older value at `b - price`. Going down, this value does not contain the current item yet. Going up, the same first copy could be used again.

</details>

<details>
<summary>Do items with the same factor give each other as gifts?</summary>

Yes. A number divides itself, and the rule only asks for a different item, not for a different factor.

</details>

<details>
<summary>What changes in the second version, problem 3947?</summary>

There, each bought copy gives at most one gift. The budget is also far too large for a table, so a different, greedy solution is needed.

</details>

## Related Problems

- [3927. Minimize Array Sum Using Divisible Replacements](/Leetcode/3927-minimize-array-sum-using-divisible-replacements.html): also asks which numbers divide each other.
- [4079. Prime Subset Selection I](/Leetcode/4079-prime-subset-selection-i.html): also decides which elements to select.
- [4010. Maximize Pair Strength Using GCD](/Leetcode/4010-maximize-pair-strength-using-gcd.html): also uses the common divisors of numbers.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
