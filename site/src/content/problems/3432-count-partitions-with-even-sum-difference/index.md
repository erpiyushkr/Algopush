---
number: 3432
name: "Count Partitions with Even Sum Difference"
title: "LeetCode 3432 | Count Partitions with Even Sum Difference"
description: "Learn how to solve LeetCode problem 3432 - Count Partitions with Even Sum Difference with efficient approaches in C++, Java, and Python."
level: "easy"
topics: ["Arrays", "Prefix Sum", "Mathematics"]
sourceTopics: ["Arrays", "Prefix Sum", "Math"]
companies: ["Google", "Amazon", "Microsoft"]
leetcode: "https://leetcode.com/problems/count-partitions-with-even-sum-difference/"
published: "2025-05-03"
updated: "2025-05-03"
image: "/Leetcode/Images/3432.png"
imageAlt: "Count Partitions with Even Sum Difference"
quick: {"ask": "Given an integer array `nums` of length `n`, count the number of partitions where the difference between the sum of the left and right subarrays is even.", "answer": "Further optimize by recognizing that (leftSum - rightSum) is even when (leftSum + rightSum) and (leftSum - rightSum) have the same parity."}
recommended: 3
approaches: [{"heading": "Approach 1: Brute Force", "name": "Brute Force", "time": "O(n²)", "space": "O(1)"}, {"heading": "Approach 2: Prefix Sum", "name": "Prefix Sum", "time": "O(n)", "space": "O(n)"}, {"heading": "Approach 3: Optimized Space (Mathematical Insight)", "name": "Optimized Space", "note": "Mathematical Insight", "time": "O(n)", "space": "O(1)"}]
---

<aside class="tip">

**Pro Tip:** The optimal solution for this problem runs in O(n) time with O(1) space by leveraging prefix sums and mathematical properties of even numbers.

</aside>

## Problem Statement

Given an integer array `nums` of length `n`, count the number of partitions where the difference between the sum of the left and right subarrays is even.

A partition is defined as an index `i` where `0 <= i < n - 1`, splitting the array into:

- Left subarray: indices `[0, i]`
- Right subarray: indices `[i + 1, n - 1]`

### Example 1

```text
Input: nums = [10,10,3,7,6]
Output: 4
Explanation:
Partition at index 0: Left = [10], Right = [10,3,7,6], Difference = -16 (even)
Partition at index 1: Left = [10,10], Right = [3,7,6], Difference = 4 (even)
Partition at index 2: Left = [10,10,3], Right = [7,6], Difference = 10 (even)
Partition at index 3: Left = [10,10,3,7], Right = [6], Difference = 24 (even)
```

### Example 2

```text
Input: nums = [1,2,2]
Output: 0
Explanation: No partition results in an even difference.
```

### Example 3

```text
Input: nums = [2,4,6,8]
Output: 3
```

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/count-partitions-with-even-sum-difference/)

</aside>

## Approach 1: Brute Force

Calculate sums for all possible partitions and check if their difference is even.

### Algorithm Steps

1. Iterate through all possible partition indices
2. For each partition, calculate left and right sums
3. Check if the difference is even
4. Count valid partitions

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n²) | O(1) |

<!-- code: 1-brute-force-solution -->

<aside class="note">

**Implementation Note:** While straightforward, this approach is inefficient for large arrays due to its O(n²) time complexity from recalculating sums for each partition.

</aside>

## Approach 2: Prefix Sum

Optimize by precomputing prefix sums to calculate subarray sums in constant time.

### Algorithm Steps

1. Compute prefix sum array
2. Calculate total sum of the array
3. For each partition, get left sum from prefix array
4. Right sum is total sum minus left sum
5. Check if difference is even

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(n) |

<!-- code: 2-prefix-sum-solution -->

<aside class="note">

**Implementation Note:** The prefix sum approach reduces time complexity to O(n) by avoiding repeated sum calculations, though it uses O(n) space for the prefix array.

</aside>

## Approach 3: Optimized Space (Mathematical Insight)

Further optimize by recognizing that (leftSum - rightSum) is even when (leftSum + rightSum) and (leftSum - rightSum) have the same parity.

### Algorithm Steps

1. Calculate total sum of the array
2. Track cumulative left sum as we iterate
3. Right sum is total sum minus current left sum
4. Check if difference is even using mathematical properties

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(1) |

<!-- code: 3-optimized-solution -->

<aside class="tip">

**Key Insight:** The difference (leftSum - rightSum) is even exactly when (leftSum + rightSum) and (leftSum - rightSum) have the same parity. Since totalSum = leftSum + rightSum, we can optimize further by just tracking the parity of leftSum.

</aside>

## Comparison of Approaches

| Approach | Time Complexity | Space Complexity | When to Use |
| --- | --- | --- | --- |
| Brute Force | O(n²) | O(1) | Only for small inputs or understanding |
| Prefix Sum | O(n) | O(n) | When space is not a concern |
| Optimized | O(n) | O(1) | Best for most cases |

<aside class="note">

**Interview Tip:** When explaining the optimized solution, emphasize the mathematical insight that allows us to reduce the space complexity while maintaining linear time.

</aside>

## Edge Cases and Special Considerations

When implementing solutions for this problem, consider these edge cases:

### 1. Small Arrays

<pre><code><b>Input:</b> nums = [1,1]
<b>Output:</b> 1
<b>Explanation:</b> Only one possible partition with difference 0 (even)</code></pre>

### 2. All Elements Same

<pre><code><b>Input:</b> nums = [2,2,2,2]
<b>Output:</b> 3
<b>Explanation:</b> All partitions will have even difference (0)</code></pre>

### 3. No Valid Partitions

<pre><code><b>Input:</b> nums = [1,3,5]
<b>Output:</b> 0
<b>Explanation:</b> All partitions result in odd differences</code></pre>

<aside class="warning">

**Important:** Always test your solution with arrays of length 2 (minimum valid input) and arrays where all elements are identical, as these often reveal edge cases.

</aside>

## Visualization

<aside class="note">

The optimized approach works by maintaining a running left sum:

1. **Initialization:** Calculate total sum of the array
2. **Iteration:** For each element, add to left sum and compute right sum
3. **Check:** Verify if (leftSum - rightSum) is even
4. **Result:** Count of valid partitions where the condition holds

This approach efficiently tracks the necessary sums with minimal space usage.

</aside>

## Frequently Asked Questions

<details>
<summary>1. Why does (leftSum - rightSum) % 2 == 0 work?</summary>

The modulo operation checks the parity (evenness/oddness) of the difference. When the result is 0, the difference is even. This is equivalent to checking if leftSum and rightSum have the same parity.

</details>

<details>
<summary>2. Can this problem be solved with constant space?</summary>

Yes, the optimized approach uses O(1) space by maintaining only the total sum and a running left sum, without storing prefix sums.

</details>

<details>
<summary>3. How would you handle very large arrays?</summary>

The optimized O(n) time, O(1) space solution is ideal for large arrays as it processes the array in a single pass without additional storage.

</details>

<details>
<summary>4. What's the mathematical insight behind the optimization?</summary>

The key insight is that (leftSum - rightSum) is even when (leftSum + rightSum) is even (since leftSum - rightSum = 2\*leftSum - totalSum). This allows us to just track the parity of leftSum.

</details>

<details>
<summary>5. Can this be extended to check for other difference conditions?</summary>

Yes, similar approaches can check for divisibility by other numbers (e.g., difference divisible by 3) by adjusting the modulo condition.

</details>

<details>
<summary>6. How does this compare to the "Equal Sum Partition" problem?</summary>

This problem is simpler as it only checks for even difference, not exact equality. The equal sum problem requires more complex dynamic programming.

</details>

<details>
<summary>7. What if we needed to return the partition indices?</summary>

We would store the indices where the condition is met rather than just counting them, but the core logic would remain the same.

</details>

<details>
<summary>8. Can this be parallelized for better performance?</summary>

For extremely large arrays, prefix sums can be computed in parallel, but the O(n) sequential solution is typically sufficient.

</details>

<details>
<summary>9. How would you test this code?</summary>

Test with arrays of varying lengths, including edge cases (length 2), arrays with all even/odd numbers, and mixed parity arrays to verify all conditions.

</details>

<details>
<summary>10. What's the practical application of this algorithm?</summary>

Similar partitioning problems appear in load balancing, database sharding, and parallel computing where you need to divide data with certain properties.

</details>

<aside class="note">

**Final Thoughts:** This problem demonstrates how mathematical insights can lead to significant optimizations in algorithm design. The progression from brute force to optimized solution shows the importance of analyzing problem constraints and properties.

</aside>

## Related Problems

- [3546. Equal Sum Grid Partition I](/Leetcode/3546-equal-sum-grid-partition-i.html): cut a grid with row and column sums.
- [3618. Split Array by Prime Indices](/Leetcode/3618-split-array-by-prime-indices.html): split an array with a prime sieve.
- [3566. Partition Array into Two Equal Product Subsets](/Leetcode/3566-partition-array-into-two-equal-product-subsets.html): split numbers into two equal products.
- [4035. Maximum Valid Split Positions I](/Leetcode/4035-maximum-valid-split-positions-i.html): compare gcds on both sides of a cut.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
