---
number: 3947
name: "Maximum Number of Items From Sale II"
title: "LeetCode 3947: Maximum Number of Items From Sale II"
description: "LeetCode 3947: buy cheap copies that bring a gift first, then spend the rest on the cheapest item. Greedy C++, Java and Python code explained."
level: "medium"
topics: ["Arrays", "Greedy", "Sorting"]
sourceTopics: ["Array", "Greedy", "Sorting", "Heap (Priority Queue)"]
contest: "Weekly Contest 504, Question 3"
leetcode: "https://leetcode.com/problems/maximum-number-of-items-from-sale-ii/"
published: "2027-01-01"
updated: "2027-01-01"
image: "/img/problems/3947.png"
quick: {"ask": "Each purchased copy of item `i` can bring one free copy of another item whose factor is a multiple of its factor, once per pair of items. Return the largest number of copies you can own with the given budget.", "answer": "Count for each item how many gifts it can bring. A copy with a gift is worth 2. Buy these from cheap to expensive while the price is at most twice the lowest price. Spend the rest on the cheapest item.", "insight": "One copy with a gift competes with two copies of the cheapest item."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n log n)", "space": "O(n)"}, {"heading": "Alternative: Knapsack for Small Budgets", "name": "Knapsack for Small Budgets", "note": "Alternative", "time": "O(n · budget²)", "space": "O(budget)"}]
player: "table"
---

## The Problem in Brief

Each item has a factor and a price, and you may buy as many copies as you like. Every copy you buy can give you at most one gift: a copy of a different item `j`, if the factor of the bought item divides the factor of `j`.

For each ordered pair of items, this gift can be used only once. So an item with 3 possible gifts brings a gift for its first 3 copies, and nothing for later ones. Return the largest total of bought and free copies.

**Limits:** 1 ≤ number of items ≤ 10<sup>5</sup>, 1 ≤ factor ≤ number of items, 1 ≤ price, budget ≤ 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `items = [[1, 5], [2, 3]], budget = 11`

**Output:** `4`

Buy item 0 once with a gift, then item 1 twice.

</div>

<div class="card">

### Example 2

**Input:** `items = [[1, 4], [1, 4]], budget = 8`

**Output:** `4`

The factors are equal, so each item brings the other one.

</div>

<div class="card">

### Example 3

**Input:** `items = [[1, 2]], budget = 9`

**Output:** `4`

A single item cannot bring any gift. Buy it 4 times.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/maximum-number-of-items-from-sale-ii/)

</aside>

## Key Insight

Forget the names of the items for a moment. There are only two kinds of purchases. A copy with a gift gives 2 copies for its price. A copy without a gift gives 1, and then of course you take the lowest price `low`.

So a copy with a gift is worth its price as long as it costs at most `2 × low`. For more money, two copies of the cheapest item are at least as good.

<aside class="warning">

**Common mistake: counting the item itself as a gift** Every factor divides itself, so a simple count of multiples includes the item itself. Subtract 1. Other items with the same factor do count.

</aside>

## Solution

### Steps

1. Count how many items have each factor.
2. For each factor `f`, add up the counts of all its multiples. The number of gifts for an item with this factor is this sum minus 1.
3. Sort the items by price. `low` is the first price.
4. Go through the items while the price is at most `2 * low`. Buy as many copies with a gift as the item allows and the budget pays for. Each one adds 2.
5. Spend the remaining money on the cheapest item. Each copy adds 1.

### Code

<!-- code: 1-solution -->

### Why It Works

Take a copy with a gift for the price `q ≤ 2 × low` that you can afford. Spending `q` on copies of the cheapest item would give at most 2 copies, so taking the gift copy is never worse. Among the gift copies, the cheaper ones leave more money, so they come first.

If `q` is greater than `2 × low`, the same money pays for at least 2 cheap copies. So such a gift copy can be replaced without a loss.

### Complexity

| Time | Space |
| --- | --- |
| O(n log n) | O(n) |

Going through all multiples of all factors takes about n × (1 + 1/2 + 1/3 + ...) steps, which is O(n log n).

## Step-by-Step Example

Take `items = [[1, 6], [2, 4], [4, 9], [3, 3]], budget = 20`.

The lowest price is 3, so gift copies may cost up to 6.

| Item | Factor | Price | Gifts |
| --- | --- | --- | --- |
| 3 | 3 | 3 | 0 |
| 1 | 2 | 4 | 1 |
| 0 | 1 | 6 | 3 |
| 2 | 4 | 9 | 0 |

Buy item 1 once for 4 and get 2 copies. Buy item 0 twice for 12 and get 4 copies. Now 4 is left, which pays for one more copy of item 3. The total is 2 + 4 + 1 = 7.

## Alternative: Knapsack for Small Budgets

Let `best[b]` be the most copies for the money `b`. For each item, try every number of copies. This needs no greedy argument, but it is only possible for small budgets.

<!-- code: 2-python-version -->

**Time:** O(n · budget²). **Space:** O(budget).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 886 small inputs and checked against a separate simple solution. They were also run on 4 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `items = [[1, 5]], budget = 4` | `0` | The budget is too small for anything |
| `items = [[1, 1]], budget = 1000000000` | `1000000000` | One item without gifts |
| `items = [[1, 9], [2, 4]], budget = 9` | `2` | The gift copy costs more than 2 × 4, but both ways give 2 |

## FAQs

<details>
<summary>Can I receive the same item as a gift more than once?</summary>

Yes, from different items. Each ordered pair of items counts once, so two different bought items can both bring you item `j`.

</details>

<details>
<summary>How large can the answer be?</summary>

With the price 1 and enough gifts, 10<sup>9</sup> purchases bring 2 × 10<sup>9</sup> copies. This still fits into a signed 32-bit integer.

</details>

<details>
<summary>What is the difference to the first version?</summary>

In problem 3946 only the first copy of an item brings gifts, but it brings all of them at once. There you need a knapsack.

</details>

## Related Problems

- [3946. Maximum Number of Items From Sale I](/Leetcode/3946-maximum-number-of-items-from-sale-i.html): the first version, where one copy brings all gifts at once.
- [4014. Minimum Total Price After Applying Discounts](/Leetcode/4014-minimum-total-price-after-applying-discounts.html): also matches prices in sorted order.
- [3974. Maximum Total Sum of K Selected Elements](/Leetcode/3974-maximum-total-sum-of-k-selected-elements.html): also takes the best offers first.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
