---
number: 3774
name: "Absolute Difference Between Maximum and Minimum K Elements"
title: "3774: Absolute Difference Between Maximum & Minimum K Elements"
description: "Solve LeetCode 3774 - Absolute Difference Between Maximum and Minimum K Elements. Learn multiple approaches: sorting, heap-based selection, quickselect algorithm."
level: "easy"
topics: ["Arrays", "Sorting", "Heap"]
sourceTopics: ["Array", "Sorting", "Heap", "Quickselect"]
companies: ["Amazon", "Google", "Microsoft"]
acceptance: "74.8%"
leetcode: "https://leetcode.com/problems/absolute-difference-between-maximum-and-minimum-k-elements/"
published: "2025-12-15"
updated: "2026-12-26"
image: "/Leetcode/Images/3774.png"
imageAlt: "Absolute Difference K Elements visualization"
quick: {"ask": "Find the absolute difference between the sum of the `k` largest and the sum of the `k` smallest numbers.", "answer": "Sort the array and directly sum the first k elements (smallest) and last k elements (largest), then compute their absolute difference.", "insight": "**Sum of k smallest elements:** The k elements with minimum values"}
recommended: 1
approaches: [{"heading": "Approach 1: Sorting and Direct Summation (Optimal for Given Constraints)", "name": "Sorting and Direct Summation", "note": "Optimal for Given Constraints", "time": "O(n log n)", "space": "O(1) or O(log n) for sorting algorithm"}, {"heading": "Approach 2: Heap-Based Selection (O(n log k) Time)", "name": "Heap-Based Selection", "note": "O(n log k) Time", "time": "O(n log k)", "space": "O(k)"}, {"heading": "Approach 3: Quickselect Algorithm (O(n) Average Time)", "name": "Quickselect Algorithm", "note": "O(n) Average Time", "time": "O(n) average, O(n²) worst-case", "space": "O(1) or O(log n) for recursion"}]
---

<aside class="tip">

**Pro Tip:** For this problem with n ≤ 100, simple sorting (O(n log n)) is perfectly adequate and the most readable solution. However, understanding heap-based (O(n log k)) and selection-based (O(n)) approaches is valuable for interview preparation where constraints might be larger.

</aside>

## Problem Statement

You are given an integer array `nums` and an integer `k`.

Find the absolute difference between:

- The sum of the `k` largest elements in the array; and
- The sum of the `k` smallest elements in the array.

Return an integer denoting this difference.

<div class="cards">

<div class="card">

#### Example 1

**Input:** nums = \[5,2,2,4\], k = 2

**Output:** 5

**Explanation:**

- The k = 2 largest elements are 4 and 5. Their sum is 4 + 5 = 9.
- The k = 2 smallest elements are 2 and 2. Their sum is 2 + 2 = 4.
- The absolute difference is abs(9 - 4) = 5.

</div>

<div class="card">

#### Example 2

**Input:** nums = \[100\], k = 1

**Output:** 0

**Explanation:**

- The largest element is 100.
- The smallest element is 100.
- The absolute difference is abs(100 - 100) = 0.

</div>

<div class="card">

#### Visualization

For nums = \[5,2,2,4\], k = 2:

<div class="grid-container">
<div class="grid-item smallest">2</div>
<div class="grid-item smallest">2</div>
<div class="grid-item regular">4</div>
<div class="grid-item largest">5</div>
</div>

Smallest k = 2: **2 + 2 = 4**

Largest k = 2: **4 + 5 = 9**

Difference: <strong>\|9 - 4\| = 5</strong>

</div>

</div>

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/absolute-difference-between-maximum-and-minimum-k-elements/)

</aside>

## Key Insight

The solution requires finding two distinct sums from the same array:

1. **Sum of k smallest elements:** The k elements with minimum values
2. **Sum of k largest elements:** The k elements with maximum values

Important observations:

- The same element cannot be counted in both sums (unless the array has duplicates and k is large)
- When k = n (array length), both sums include all elements, so the difference is 0
- The absolute difference ensures a non-negative result
- With small constraints (n ≤ 100), even O(n²) approaches would work, but we aim for optimal solutions

<aside class="warning">

**Important:** When the array has duplicate values, the same value might appear in both k smallest and k largest groups if there aren't enough distinct values. For example, in \[1,1,2,3\] with k=2, the k smallest are \[1,1\] and k largest are \[2,3\] - no overlap of indices but value 1 appears twice in smallest.

</aside>

## Approach 1: Sorting and Direct Summation (Optimal for Given Constraints)

Sort the array and directly sum the first k elements (smallest) and last k elements (largest), then compute their absolute difference.

### Algorithm Steps

1. Sort the array in non-decreasing order
2. Calculate sum of first k elements (smallest)
3. Calculate sum of last k elements (largest)
4. Return absolute difference between the two sums

### How It Works

After sorting, the smallest k elements are at indices 0 to k-1, and the largest k elements are at indices n-k to n-1. We sum these ranges directly.

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n log n) | O(1) or O(log n) for sorting algorithm |

Where n is the length of nums array. The dominant factor is sorting. Built-in sort typically uses O(log n) space for recursion or O(1) for iterative sorts.

<!-- code: 1-sorting-approach -->

<aside class="note">

**Optimal for Constraints:** With n ≤ 100, O(n log n) sorting is extremely efficient and provides the cleanest, most readable solution. This approach works correctly even with duplicate elements.

</aside>

## Approach 2: Heap-Based Selection (O(n log k) Time)

Use a max-heap to find k smallest elements and a min-heap to find k largest elements without fully sorting the array.

### Algorithm Steps

1. For k smallest elements:
   - Use a max-heap (priority queue) of size k
   - Add each element, removing largest when heap size \> k
   - Remaining heap contains k smallest elements
2. For k largest elements:
   - Use a min-heap (priority queue) of size k
   - Add each element, removing smallest when heap size \> k
   - Remaining heap contains k largest elements
3. Sum elements in both heaps and compute absolute difference

### How It Works

A max-heap keeps track of the largest among the smallest k elements seen so far. When we see a smaller element, it replaces the current largest in the heap. Similarly, a min-heap keeps track of the smallest among the largest k elements.

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n log k) | O(k) |

We process n elements, performing O(log k) heap operations for each. Space is O(k) for storing the heaps.

<!-- code: 2-heap-based-approach -->

<aside class="note">

**Heap Insight:** This approach is more efficient than sorting when k is much smaller than n. For k approaching n, it becomes O(n log n) similar to sorting, but for small k, it's O(n log k) which is better than O(n log n).

</aside>

## Approach 3: Quickselect Algorithm (O(n) Average Time)

Use the Quickselect algorithm to find the k smallest and k largest elements without fully sorting the array.

### Algorithm Steps

1. Make a copy of the array to avoid modifying the original
2. Use Quickselect to find the kth smallest element and partition the array
3. Sum all elements ≤ kth smallest (handling duplicates carefully)
4. Similarly find kth largest and sum all elements ≥ kth largest
5. Compute absolute difference

### How It Works

Quickselect is a selection algorithm to find the kth smallest/largest element. It uses the same partitioning scheme as Quicksort but only recurses into one side.

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) average, O(n²) worst-case | O(1) or O(log n) for recursion |

Average case is linear time. Worst-case is quadratic but can be avoided with randomized pivot selection.

<!-- code: 3-quickselect-approach -->

<aside class="note">

**Quickselect Insight:** This approach provides average O(n) time complexity, which is theoretically optimal for selection problems. However, it's more complex to implement correctly, especially when dealing with duplicate elements and ensuring we get exactly k elements in our sums.

</aside>

## Comparison of Approaches

| Approach | Time Complexity | Space Complexity | Key Insight | Best Use Case |
| --- | --- | --- | --- | --- |
| **Sorting** | O(n log n) | O(1) or O(log n) | Simplest, most readable | Small n (≤100), interviews when readability matters |
| **Heap-Based** | O(n log k) | O(k) | Efficient when k ≪ n | Large n, small k, streaming data |
| **Quickselect** | O(n) avg, O(n²) worst | O(1) or O(log n) | Theoretically optimal average case | Large n, performance-critical applications |

<aside class="tip">

**Recommendation:** For LeetCode 3774 with n ≤ 100, the sorting approach is perfectly adequate, easiest to implement, and least error-prone. The heap-based approach is good practice for interview problems with larger constraints, and quickselect is valuable knowledge for algorithm enthusiasts.

</aside>

## Edge Cases and Testing

### 1. k = n (All Elements)

```text
Input: nums = [1,2,3,4], k = 4 → Output: 0
Sum of k smallest = 1+2+3+4 = 10
Sum of k largest = 1+2+3+4 = 10
Difference = |10-10| = 0
```

### 2. k = 1 (Single Element)

```text
Input: nums = [5,2,8,1], k = 1 → Output: 7
Smallest = 1, Largest = 8
Difference = |8-1| = 7
```

### 3. Duplicate Elements

```text
Input: nums = [2,2,2,2], k = 2 → Output: 0
Smallest 2 elements: 2+2 = 4
Largest 2 elements: 2+2 = 4
Difference = |4-4| = 0
```

### 4. Array with Negative Numbers

Note: Problem constraints say nums\[i\] ≥ 1, but if negatives were allowed:

```text
Input: nums = [-5, -2, 0, 3, 7], k = 2 → Output: 17
Smallest: -5 + -2 = -7
Largest: 3 + 7 = 10
Difference = |10 - (-7)| = 17
```

### 5. k Larger Than Distinct Values

```text
Input: nums = [1,1,2,3,3], k = 4 → Output: 2
Smallest 4: 1+1+2+3 = 7
Largest 4: 1+2+3+3 = 9
Difference = |9-7| = 2
```

<aside class="warning">

**Important:** When k is greater than n/2, the k smallest and the k largest overlap, so some elements count in both sums. The problem allows this.

</aside>

## FAQs

<details>
<summary>1. Why is the sorting approach optimal for this problem's constraints?</summary>

With n ≤ 100, O(n log n) sorting (approximately 100 \* log₂(100) ≈ 700 operations) is extremely fast and simple to implement. More complex algorithms like quickselect have higher constant factors and implementation complexity that aren't justified for such small inputs.

</details>

<details>
<summary>2. What if the same element appears in both k smallest and k largest?</summary>

That's allowed by the problem statement. The problem asks for "the sum of the k largest elements" and "the sum of the k smallest elements" based on values, not indices. If an element value appears multiple times, it can contribute to both sums.

</details>

<details>
<summary>3. Can we use counting sort given nums[i] ≤ 100?</summary>

Yes! With values limited to 1-100, counting sort with O(n + range) = O(n + 100) = O(n) is possible. Create a frequency array of size 101, fill it, then iterate to find k smallest and largest sums.

</details>

<details>
<summary>4. What's the difference between using a max-heap vs min-heap for k smallest?</summary>

For k smallest elements, we want to keep the k smallest values seen so far. A max-heap lets us quickly remove the largest of those k when we find a smaller element. For k largest elements, a min-heap lets us quickly remove the smallest of those k when we find a larger element.

</details>

<details>
<summary>5. How does quickselect handle duplicate elements?</summary>

The standard quickselect algorithm as shown partitions elements into "less than pivot" and "greater than or equal to pivot". With duplicates, all elements equal to the pivot end up together after partitioning. We need additional logic to count how many of the pivot value to include in our sum.

</details>

<details>
<summary>6. Is there a Python one-liner solution?</summary>

Yes! Python's expressive syntax allows: `return abs(sum(sorted(nums)[-k:]) - sum(sorted(nums)[:k]))`. This is readable and efficient for the given constraints.

</details>

<details>
<summary>7. What happens when k = 0?</summary>

The problem constraints state 1 ≤ k ≤ n, so k = 0 is not a valid input. If it were allowed, both sums would be 0, so the difference would be 0.

</details>

<details>
<summary>8. Can we solve this without modifying the input array?</summary>

Yes, by making a copy before sorting or using heap/quickselect approaches that don't require in-place modification of the original array. The sorting approach shown modifies the input; to avoid this, create a copy first.

</details>

<details>
<summary>9. What's the memory usage of each approach?</summary>

Sorting: O(1) or O(log n) for recursion stack. Heap: O(k) for storing heap elements. Quickselect: O(1) or O(log n) for recursion stack (can be implemented iteratively to use O(1)).

</details>

<details>
<summary>10. How would you modify the solution for very large n (e.g., 10⁷)?</summary>

For extremely large n that doesn't fit in memory, use:<br>1. Streaming algorithm with two heaps of size k (O(n log k) time, O(k) space)<br>2. If k is also large, use approximate algorithms or distributed computing<br>3. If data is on disk, use external sorting

</details>

<aside class="note">

**About Algopush:** Algopush provides comprehensive algorithm solutions and explanations for coding interview preparation. Visit [algopush.com](/) for more problem solutions and coding resources.

</aside>

## Related Problems

- [3732. Maximum Product of Three Elements After One Replacement](/Leetcode/3732-maximum-product-of-three-elements-after-one-replacement.html): pick extreme values for a product.
- [3487. Maximum Unique Subarray Sum After Deletion](/Leetcode/3487-maximum-unique-subarray-sum-after-deletion.html): choose distinct positive values.
- [3024. Type of Triangle](/Leetcode/3024-type-of-triangle.html): classify three sides after sorting.
- [3979. Maximum Valid Pair Sum](/Leetcode/3979-maximum-valid-pair-sum.html): find the best pair with a minimum distance.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
