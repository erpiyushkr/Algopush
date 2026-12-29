---
number: 3487
name: "Maximum Unique Subarray Sum After Deletion"
title: "LeetCode 3487 | Maximum Unique Subarray Sum After Deletion"
description: "Optimal O(n) solution with distinct positives approach. Learn multiple methods to solve the maximum unique subarray sum problem after deletion."
level: "easy"
topics: ["Arrays", "Hashing", "Sliding Window"]
sourceTopics: ["Array", "Hash Set", "Sliding Window"]
companies: ["Amazon", "Google", "Microsoft"]
leetcode: "https://leetcode.com/problems/maximum-unique-subarray-sum-after-deletion/"
published: "2025-07-26"
updated: "2026-12-26"
image: "/Leetcode/Images/3487.png"
imageAlt: "Array deletion visualization"
quick: {"ask": "You are given an integer array. Delete any elements, but not all. Then return the largest sum of a subarray in which all elements are unique.", "answer": "The most efficient approach leverages the insight that the maximum sum comes from all distinct positive numbers:", "insight": "The problem requires maximizing the sum of a contiguous subarray with unique elements after deletion."}
recommended: 1
approaches: [{"heading": "Approach 1: Distinct Positives (Optimal)", "name": "Distinct Positives", "note": "Optimal", "time": "O(n)", "space": "O(n)"}, {"heading": "Approach 2: Sort and Skip Duplicates", "name": "Sort and Skip Duplicates", "time": "O(n log n)", "space": "O(1)"}]
---

<aside class="tip">

**Pro Tip:** When dealing with array deletion problems, always consider what elements are beneficial to keep. Positive numbers increase your sum, while duplicates and negatives typically reduce it.

</aside>

## Problem Statement

You're given an integer array `nums`. You can delete any number of elements (but not all). After deletion, select a contiguous subarray of the remaining elements where:

1. All elements in the subarray are unique
2. The sum of elements is maximized

Return the maximum possible sum of such a subarray.

<div class="cards">

<div class="card">

#### Example 1

**Input:** nums = \[1,2,3,4,5\]

**Output:** 15

**Explanation:** Keep the entire array (all elements are unique) and the sum is 1+2+3+4+5=15.

</div>

<div class="card">

#### Example 2

**Input:** nums = \[1,1,0,1,1\]

**Output:** 1

**Explanation:** Delete all but one 1. The subarray \[1\] has the maximum sum of 1.

</div>

<div class="card">

#### Example 3

**Input:** nums = \[1,2,-1,-2,1,0,-1\]

**Output:** 3

**Explanation:** Delete negatives and duplicates to get \[2,1\] with sum 3.

</div>

</div>

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/maximum-unique-subarray-sum-after-deletion/)

</aside>

## Key Insight

The problem requires maximizing the sum of a contiguous subarray with unique elements after deletion. The key insights are:

1. **Negative numbers reduce the sum** - They never increase the maximum sum, so we should delete them
2. **Duplicates can't coexist** - Only one instance of each number can be included in the subarray
3. **Positive distinct values are optimal** - The maximum sum comes from including all distinct positive numbers
4. **Contiguous arrangement is possible** - By deleting non-essential elements, we can make distinct positives contiguous

<div class="grid-container">
<div class="grid-item positive">10</div>
<div class="grid-item negative">-5</div>
<div class="grid-item positive">20</div>
<div class="grid-item negative">-3</div>
<div class="grid-item positive">30</div>
</div>

<aside class="note">

After deleting negatives and duplicates, we can form a contiguous subarray \[10,20,30\] with sum 60

</aside>

<aside class="warning">

**Important:** When there are no positive numbers, the solution is the maximum element (which will be negative or zero).

</aside>

## Approach 1: Distinct Positives (Optimal)

The most efficient approach leverages the insight that the maximum sum comes from all distinct positive numbers:

### Algorithm Steps

1. Create a set to store distinct positive numbers
2. Iterate through the array:
   - Add positive numbers to the set (duplicates automatically handled)
3. Sum all distinct positive numbers
4. If the sum is positive, return it
5. Otherwise, return the maximum element in the array

### Why This Works

By deleting all negative numbers and duplicates, we can form a contiguous subarray containing all distinct positive numbers. Since positives increase the sum and duplicates/negatives reduce it, this approach guarantees maximum sum. For arrays with no positives, the best we can do is select the largest element (least negative or zero).

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(n) |

Where `n` is the length of the array. We traverse the array once and store distinct positives.

<!-- code: 1-distinct-positives-solution -->

<aside class="note">

**Implementation Note:** This approach efficiently solves the problem in O(n) time and O(n) space. It handles all edge cases including all-negative arrays and arrays with zeros.

</aside>

## Approach 2: Sort and Skip Duplicates

Sorting puts equal values next to each other and the best values first, so no hash set is needed:

### Algorithm Steps

1. Sort the array in descending order
2. Start with the largest element, because at least one element must be kept
3. Add each following element while it is positive, skipping any value equal to the one before it
4. Return the sum

### Why Not Check Subarrays of the Original Array?

Scanning only the contiguous subarrays of the original array gives wrong answers, because deletions can join elements that were apart. For \[10, -1, 20\], the best original subarray is \[10,-1,20\] with sum 29, while deleting -1 gives \[10,20\] with sum 30.

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n log n) | O(1) |

Where `n` is the length of the array. Sorting dominates. The extra space ignores what the built-in sort uses.

<!-- code: 2-sorting-solution -->

<aside class="note">

**Educational Value:** This version trades a little speed for not needing a hash set. The distinct positives method is still the faster choice.

</aside>

## Edge Cases and Testing

### 1. All Negative Numbers

```text
Input: [-5, -3, -1, -2]
Output: -1
Explanation: No positives, so return the maximum element (-1)
```

### 2. With Zeros

```text
Input: [0, -1, 0, 2, -3]
Output: 2
Explanation: Distinct positives are {2}, sum=2
```

### 3. Duplicate Positives

```text
Input: [5, 3, 5, 4, 3]
Output: 12
Explanation: Distinct positives {5,3,4} sum to 12
```

### 4. Mixed with Negatives

```text
Input: [10, -5, 8, -3, 6]
Output: 24
Explanation: Distinct positives {10,8,6} sum to 24
```

### 5. All Zeros

```text
Input: [0, 0, 0, 0]
Output: 0
Explanation: No positives, maximum element is 0
```

<aside class="danger">

**Warning:** Always initialize max\_element to the smallest possible integer to handle negative arrays correctly.

</aside>

## Frequently Asked Questions

<details>
<summary>1. Why can we include all distinct positive numbers?</summary>

After deleting negatives and duplicates, we can arrange distinct positives in a contiguous subarray by preserving their relative order. Since positives only increase the sum, this gives the maximum possible sum.

</details>

<details>
<summary>2. Why not include negative numbers?</summary>

Negative numbers reduce the sum. Even if they're unique, including them decreases the total, so we should always delete them to maximize the sum.

</details>

<details>
<summary>3. How do we handle arrays with no positive numbers?</summary>

When there are no positives, we return the maximum element in the array. This will be the least negative number or zero, which is the best possible subarray sum in this case.

</details>

<details>
<summary>4. Why is the distinct positives approach O(n)?</summary>

We traverse the array once to collect distinct positives and find the maximum element. The set operations (insert and check) are O(1) on average, making the overall complexity O(n).

</details>

<details>
<summary>5. Can zeros be included in the subarray?</summary>

Zeros don't increase the sum, but they don't decrease it either. However, they're not positive so they're excluded. But in all-negative arrays, zero would be selected if present since it's greater than negatives.

</details>

<details>
<summary>6. Why not just check every subarray of the original array?</summary>

It only sees elements that are already next to each other. After deletion, elements that were far apart can become neighbours, so the best sum may not exist as a subarray of the original array.

</details>

<details>
<summary>7. How large can the input array be?</summary>

According to constraints, the array length is at most 100, so even O(n²) solutions are acceptable. But O(n) is more efficient.

</details>

<details>
<summary>8. What if the array has both positive and negative numbers?</summary>

We only keep distinct positive numbers. Negatives are deleted as they reduce the sum. For example, in \[5, -2, 3\], we delete -2 and keep \[5,3\] with sum 8.

</details>

<details>
<summary>9. How does deletion affect the contiguous subarray?</summary>

Deletion removes unwanted elements, allowing us to form a contiguous subarray from non-adjacent elements in the original array. The relative order of kept elements is preserved.

</details>

<details>
<summary>10. Is the distinct positives approach always optimal?</summary>

Yes, because including any negative would reduce the sum, and duplicates can't be included due to the uniqueness constraint. Thus, the sum of distinct positives is always maximal.

</details>

<aside class="note">

**Final Insight:** This problem demonstrates the power of logical deduction in algorithm design. By analyzing what elements benefit the sum and leveraging the flexibility of deletion, we arrive at an elegant O(n) solution with very little code.

</aside>

## Related Problems

- [1695. Maximum Erasure Value](/Leetcode/1695-maximum-erasure-value.html): keep a window without duplicates.
- [3732. Maximum Product of Three Elements After One Replacement](/Leetcode/3732-maximum-product-of-three-elements-after-one-replacement.html): pick extreme values for a product.
- [3976. Maximum Subarray Sum After Multiplier](/Leetcode/3976-maximum-subarray-sum-after-multiplier.html): use the best subarray sum.
- [3774. Absolute Difference Between Maximum and Minimum K Elements](/Leetcode/3774-absolute-difference-k-elements.html): compare the largest and smallest elements.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
