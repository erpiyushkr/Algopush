---
number: 4014
name: "Minimum Total Price After Applying Discounts"
title: "LeetCode 4014: Minimum Total Price After Applying Discounts"
description: "LeetCode 4014: sort both lists and give the biggest discount to the most expensive item. O(n log n) greedy solution in C++, Java and Python."
level: "medium"
topics: ["Arrays", "Greedy", "Sorting"]
sourceTopics: ["Array", "Two Pointers", "Greedy", "Sorting"]
contest: "Weekly Contest 514, Question 1"
leetcode: "https://leetcode.com/problems/minimum-total-price-after-applying-discounts/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4014.png"
quick: {"ask": "Every discount can be used once, and every item can take at most one. Return the smallest possible total price.", "answer": "Sort the prices and the discounts from large to small. Give the largest discount to the most expensive item, the second largest to the second most expensive, and so on until one list is used up.", "insight": "One percent of a big price is worth more than one percent of a small price."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n log n + m log m)", "space": "O(log n + log m)"}, {"heading": "Brute Force: Try Every Assignment", "name": "Try Every Assignment", "note": "Brute force", "time": "O(n! · n)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

You get the prices of some items and a list of discounts in percent. A discount of `d` percent turns the price `p` into `p × (100 - d) / 100`, without rounding. A discount can be used for one item only, and an item can take only one discount. Discounts and items may be left over.

Return the smallest total price. A difference of up to 10<sup>-5</sup> is accepted.

**Limits:** 1 ≤ number of prices and of discounts ≤ 10<sup>5</sup>, 1 ≤ prices\[i] ≤ 10<sup>5</sup>, 1 ≤ discounts\[j] ≤ 100.

<div class="cards">

<div class="card">

### Example 1

**Input:** `prices = [40, 100], discounts = [50]`

**Output:** `90.0`

The discount saves 50 on the second item, but only 20 on the first.

</div>

<div class="card">

### Example 2

**Input:** `prices = [80, 20], discounts = [10, 25]`

**Output:** `78.0`

25% on 80 and 10% on 20: 60 + 18.

</div>

<div class="card">

### Example 3

**Input:** `prices = [15], discounts = [20, 40, 5]`

**Output:** `9.0`

One item can use only one discount, so take 40%.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimum-total-price-after-applying-discounts/)

</aside>

## Key Insight

A discount of `d` percent on the price `p` saves `p × d / 100`. So we want the sum of the products `p × d` to be as large as possible.

Compare two ways to match the prices 100 and 40 with the discounts 50 and 10. Large with large saves 50 + 4 = 54. Crossed over, it saves 10 + 20 = 30. Large with large always wins or ties.

<aside class="warning">

**Common mistake: rounding every price** 21 with 50 percent becomes 10.5, not 10. Add the exact values with 100 as a common divisor and divide once at the end.

</aside>

## Solution

### Steps

1. Sort the prices from large to small.
2. Sort the discounts from large to small.
3. Match them one by one while both lists have elements.
4. Add `price × (100 - discount)` for each matched item, and `price × 100` for the rest.
5. Divide the sum by 100.

### Code

<!-- code: 1-solution -->

### Why It Works

Suppose a larger price `P` has a smaller discount `d`, and a smaller price `p` has a larger discount `D`. Swapping them changes the saving by `(P - p)(D - d)`, which is never negative. So any other matching can be turned into the sorted one without losing anything.

Using fewer discounts never helps, because every discount is at least 1 percent and every price is positive.

### Complexity

| Time | Space |
| --- | --- |
| O(n log n + m log m) | O(log n + log m) |

`n` is the number of prices and `m` the number of discounts. The sum before the division is at most 10<sup>12</sup>, so it needs 64 bits. Java and Python use more memory for sorting than shown here.

## Step-by-Step Example

Take `prices = [30, 80, 50], discounts = [20, 60]`.

| Price | Discount | Price left |
| --- | --- | --- |
| 80 | 60% | 32 |
| 50 | 20% | 40 |
| 30 | none | 30 |

32 + 40 + 30 = 102.

## Brute Force: Try Every Assignment

Add discounts of 0 percent until there are enough for all items. Then try every order. This checks the greedy rule for very small inputs.

<!-- code: 2-python-version -->

**Time:** O(n! · n). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 407 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `prices = [10], discounts = [100]` | `0.0` | A discount of 100 percent |
| `prices = [1, 1, 1], discounts = [1]` | `2.99` | A result that is not whole |
| `prices = [5, 5], discounts = [50, 50, 50]` | `5.0` | More discounts than items |

## FAQs

<details>
<summary>What happens to equal prices?</summary>

Their order does not matter. Swapping two equal prices does not change the total.

</details>

<details>
<summary>Why is this called greedy?</summary>

Each step takes the best match for the most expensive item left, and it is never changed later. The exchange argument shows that this is safe here.

</details>

<details>
<summary>Can I use a heap?</summary>

Yes, two max-heaps give the same matching. Sorting is simpler and needs the same time.

</details>

## Related Problems

- [3732. Maximum Product of Three Elements After One Replacement](/Leetcode/3732-maximum-product-of-three-elements-after-one-replacement.html): also decides which numbers to multiply.
- [3974. Maximum Total Sum of K Selected Elements](/Leetcode/3974-maximum-total-sum-of-k-selected-elements.html): also gives the largest factor to the largest value.
- [3961. Maximize Sum of Device Ratings](/Leetcode/3961-maximize-sum-of-device-ratings.html): also decides which values are worth using.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
