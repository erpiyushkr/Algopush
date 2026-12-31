---
number: 4074
name: "Maximum Product Pair With Target Sum"
title: "LeetCode 4074: Maximum Product Pair With Target Sum"
description: "LeetCode 4074: with a fixed sum, the closest two numbers have the largest product. O(n) hash map solution in C++, Java and Python with an example."
level: "easy"
topics: ["Arrays", "Hashing", "Mathematics"]
sourceTopics: ["Array", "Hash Table", "Two Pointers"]
contest: "Biweekly Contest 193, Question 1"
leetcode: "https://leetcode.com/problems/maximum-product-pair-with-target-sum/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4074.png"
quick: {"ask": "Find two indexes `i` and `j` with `nums[i] + nums[j] == target` and `nums[i] > nums[j]` whose product is as large as possible. Return `[-1, -1]` if there are none.", "answer": "For a fixed sum, the product is largest when the two numbers are as close as possible. So look for the smallest value above half of `target` whose partner is also in the array.", "insight": "You never have to calculate a product."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(n)"}, {"heading": "Brute Force: Try All Pairs", "name": "Try All Pairs", "note": "Brute force", "time": "O(n²)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

You get an array `nums` and a number `target`. A pair of indexes `(i, j)` is valid if the two values add up to `target` and `nums[i]` is strictly larger than `nums[j]`.

Return the valid pair with the largest product. If several pairs reach it, any of them is accepted. If there is no valid pair, return `[-1, -1]`.

**Limits:** 2 ≤ length of nums ≤ 100, -100 ≤ nums\[i], target ≤ 100.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [9, 4, 1, 6], target = 10`

**Output:** `[3, 1]`

9 × 1 = 9 and 6 × 4 = 24. The second pair is better.

</div>

<div class="card">

### Example 2

**Input:** `nums = [5, 5, 2], target = 10`

**Output:** `[-1, -1]`

5 + 5 is 10, but the first value must be larger than the second.

</div>

<div class="card">

### Example 3

**Input:** `nums = [-4, 7, 3, 0], target = 3`

**Output:** `[2, 3]`

7 × (-4) = -28 and 3 × 0 = 0. Zero is larger.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/maximum-product-pair-with-target-sum/)

</aside>

## Key Insight

Take the sum 10. The products are 9 × 1 = 9, 8 × 2 = 16, 7 × 3 = 21 and 6 × 4 = 24. The closer the two numbers are, the larger the product.

This is always true. If both numbers have the distance `d` from the middle `m`, their product is `(m + d)(m - d) = m² - d²`. A smaller `d` gives a larger product, also for negative numbers.

<aside class="warning">

**Common mistake: allowing two equal values** With `target = 10`, two fives give the product 25, but `nums[i] > nums[j]` is required. The larger number must be strictly above half of the target.

</aside>

## Solution

### Steps

1. Store the first index of every value in a hash map.
2. Go through all elements `x` with `2x > target`.
3. Check if `target - x` is in the map.
4. Among all hits, keep the smallest `x`.
5. Return the index of this `x` and the index of its partner.

### Code

<!-- code: 1-solution -->

### Why It Works

In a valid pair the larger number is above half of the target. The smaller it is, the closer it lies to the middle, and the larger the product is. Two different values of `x` can never give the same product, so ties exist only between copies of the same values.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(n) |

One pass fills the map and one pass uses it.

## Step-by-Step Example

Take `nums = [6, -1, 3, 2, 8, 5], target = 7`.

| Value | Above 3.5 | Partner | Found |
| --- | --- | --- | --- |
| 6 | yes | 1 | no |
| -1 | no |  |  |
| 3 | no |  |  |
| 2 | no |  |  |
| 8 | yes | -1 | yes, product -8 |
| 5 | yes | 2 | yes, product 10 |

5 is smaller than 8, so 5 and 2 are the better pair. Their indexes are 5 and 3.

## Brute Force: Try All Pairs

Test each pair and remember the best product. With 100 elements there are only 9,900 ordered pairs, so this passes too.

<!-- code: 2-python-version -->

**Time:** O(n²). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 907 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [1, 2], target = 3` | `[1, 0]` | The larger value stands second |
| `nums = [0, 0], target = 0` | `[-1, -1]` | Equal values are not allowed |
| `nums = [-1, -2, -3], target = -4` | `[0, 2]` | Only negative numbers |

## FAQs

<details>
<summary>Does the rule about close numbers hold for negative numbers?</summary>

Yes. The formula m² - d² does not care about signs. For the target -4, the pair -1 and -3 gives 3, and the pair 0 and -4 gives 0.

</details>

<details>
<summary>Why do I store the first index of a value?</summary>

Any copy is allowed. Taking the first one just makes the result the same in every run.

</details>

<details>
<summary>Can two pointers solve this too?</summary>

Yes. Sort the values with their indexes and move from both ends to the middle. The last pair you find is the best one. The time is O(n log n).

</details>

## Related Problems

- [1. Two Sum](/Leetcode/1-two-sum.html): the classic problem about two numbers with a given sum.
- [3979. Maximum Valid Pair Sum](/Leetcode/3979-maximum-valid-pair-sum.html): also looks for the best valid pair.
- [4010. Maximize Pair Strength Using GCD](/Leetcode/4010-maximize-pair-strength-using-gcd.html): also searches for the best pair of numbers.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
