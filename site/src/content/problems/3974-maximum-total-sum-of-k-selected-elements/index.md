---
number: 3974
name: "Maximum Total Sum of K Selected Elements"
title: "LeetCode 3974: Maximum Total Sum of K Selected Elements"
description: "LeetCode 3974: take the k largest values and use them in falling order while the factor shrinks. O(n log n) greedy code in C++, Java and Python."
level: "medium"
topics: ["Arrays", "Greedy", "Sorting"]
sourceTopics: ["Array", "Greedy", "Sorting"]
contest: "Weekly Contest 508, Question 1"
leetcode: "https://leetcode.com/problems/maximum-total-sum-of-k-selected-elements/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/3974.png"
quick: {"ask": "Choose `k` elements and process them in any order. Each one is added as it is or multiplied by the current `mul`. After every element `mul` drops by 1. Return the largest total.", "answer": "Take the `k` largest elements and process them from large to small. Multiply each one by the current factor, but never by less than 1. Adding the plain value is the same as using the factor 1.", "insight": "The two choices together mean \"multiply by the larger of `mul` and 1\"."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n log n)", "space": "O(log n)"}, {"heading": "Brute Force: Try Every Order", "name": "Try Every Order", "note": "Brute force", "time": "O(n! · k)", "space": "O(k)"}]
player: "table"
---

## The Problem in Brief

You get an array `nums`, the number `k` and a factor `mul`. Pick exactly `k` elements and handle them one after the other, in an order you like. For each element you either add its value to the total, or you add its value times the current `mul`.

After every element, `mul` becomes smaller by 1, whichever option you took. It may become 0 or negative. Return the largest possible total.

**Limits:** 1 ≤ k ≤ length of nums ≤ 10<sup>5</sup>, 1 ≤ nums\[i] ≤ 10<sup>5</sup>, 1 ≤ mul ≤ 10<sup>5</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [5, 1, 8], k = 2, mul = 3`

**Output:** `34`

8 × 3 + 5 × 2 = 34.

</div>

<div class="card">

### Example 2

**Input:** `nums = [2, 7, 4], k = 3, mul = 2`

**Output:** `20`

7 × 2 + 4 × 1 + 2. For the last one the factor is 0, so the value is added.

</div>

<div class="card">

### Example 3

**Input:** `nums = [6], k = 1, mul = 1`

**Output:** `6`

Both options give the same result.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/maximum-total-sum-of-k-selected-elements/)

</aside>

## Key Insight

The factors are fixed before you start: `mul`, `mul - 1`, `mul - 2` and so on, and every factor below 1 can be replaced by 1. So the real question is which element gets which factor.

That is easy to answer. The largest element should get the largest factor. If a smaller element had it, swapping the two would never make the total smaller.

<aside class="warning">

**Common mistake: multiplying by 0 or by a negative factor** After a few elements the factor can be 0 or less. From then on add the plain values. Use the larger of the factor and 1.

</aside>

## Solution

### Steps

1. Sort the array from large to small.
2. Go through the first `k` elements.
3. Add `value × max(mul, 1)` to the total.
4. Reduce `mul` by 1.
5. Return the total.

### Code

<!-- code: 1-solution -->

### Why It Works

All factors are at least 1 and all values are positive, so replacing a chosen element by a larger one never hurts. That is why the `k` largest are taken.

For two elements `A ≥ B` and two factors `F ≥ G`, the total `A × F + B × G` is at least `A × G + B × F`, because the difference is `(A - B)(F - G) ≥ 0`. So the falling order is optimal.

### Complexity

| Time | Space |
| --- | --- |
| O(n log n) | O(log n) |

The total can reach about 5 × 10<sup>14</sup>, so it needs 64 bits. Java and Python use more memory for sorting than shown here.

## Step-by-Step Example

Take `nums = [4, 9, 3, 6, 5], k = 4, mul = 3`.

| Value | Factor | Used | Total |
| --- | --- | --- | --- |
| 9 | 3 | 3 | 27 |
| 6 | 2 | 2 | 39 |
| 5 | 1 | 1 | 44 |
| 4 | 0 | 1 | 48 |

The 3 is not chosen. The total is 48.

## Brute Force: Try Every Order

Try every ordered choice of `k` elements and take the better option for each one. This confirms the greedy rule on tiny inputs.

<!-- code: 2-python-version -->

**Time:** O(n! · k). **Space:** O(k).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 471 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [3, 3, 3], k = 2, mul = 1` | `6` | Only the first factor is above 0 |
| `nums = [1, 2], k = 2, mul = 5` | `14` | 2 × 5 + 1 × 4 |
| `nums = [100000], k = 1, mul = 100000` | `10000000000` | The result needs 64 bits |

## FAQs

<details>
<summary>Is it ever better to add an element without multiplying?</summary>

Yes, as soon as the factor is 0 or negative. With the factor 1 both options are equal, and with 2 or more multiplying is better.

</details>

<details>
<summary>Do I need to sort the whole array?</summary>

No. It is enough to find the `k` largest elements, for example with a heap. That takes O(n log k) time.

</details>

<details>
<summary>Why does the factor drop even if I only add?</summary>

The statement says so. Otherwise you could keep a high factor for later.

</details>

## Related Problems

- [4014. Minimum Total Price After Applying Discounts](/Leetcode/4014-minimum-total-price-after-applying-discounts.html): also gives the largest percentage to the largest price.
- [3732. Maximum Product of Three Elements After One Replacement](/Leetcode/3732-maximum-product-of-three-elements-after-one-replacement.html): also uses the largest numbers for a product.
- [4093. Maximize Sum After At Most K Digit Rearrangements](/Leetcode/4093-maximize-sum-after-at-most-k-digit-rearrangements.html): also spends a limited number of steps where they help most.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
