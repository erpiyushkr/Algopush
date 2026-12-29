---
number: 2918
name: "Minimum Equal Sum of Two Arrays After Replacing Zeros"
title: "2918 | Minimum Equal Sum of Two Arrays After Replacing Zeros"
description: "Complete solution for LeetCode 2918: Learn optimal strategies to balance array sums by replacing zeros. Detailed analysis with mathematical proofs."
level: "medium"
topics: ["Arrays", "Greedy", "Mathematics"]
sourceTopics: ["Arrays", "Greedy Algorithms", "Mathematics"]
companies: ["Google", "Amazon", "Bloomberg"]
leetcode: "https://leetcode.com/problems/minimum-equal-sum-of-two-arrays-after-replacing-zeros/"
published: "2025-05-11"
updated: "2026-12-27"
image: "/Leetcode/Images/2918.png"
imageAlt: "Array sum balancing visualization"
quick: {"ask": "Given two arrays containing positive integers and zeros, replace all zeros with positive integers such that both arrays have equal sums. Return the minimum possible equal sum or -1 if impossible.", "answer": "Calculate base sums and zero counts to determine minimal possible sum."}
recommended: 1
approaches: [{"heading": "Approach 1: Mathematical Analysis", "name": "Mathematical Analysis", "time": "O(n + m)", "space": "O(1)"}]
---

<aside class="tip">

**Key Insight:** The optimal solution requires calculating base sums and understanding the mathematical relationship between zero counts in both arrays.

</aside>

## Problem Statement

Given two arrays containing positive integers and zeros, replace all zeros with positive integers such that both arrays have equal sums. Return the minimum possible equal sum or -1 if impossible.

### Example 1

```text
Input: nums1 = [3,2,0,1,0], nums2 = [6,5,0]
Output: 12
Explanation: Replace zeros with [2,4] in nums1 and [1] in nums2
```

### Example 2

```text
Input: nums1 = [2,0,2,0], nums2 = [1,4]
Output: -1
Explanation: Impossible to balance sums
```

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/minimum-equal-sum-of-two-arrays-after-replacing-zeros/)

</aside>

## Approach 1: Mathematical Analysis

Calculate base sums and zero counts to determine minimal possible sum.

### Algorithm Steps

1. Calculate sum1 (sum of non-zero elements in nums1) + count of zeros
2. Calculate sum2 (sum of non-zero elements in nums2) + count of zeros
3. Determine valid minimal sum based on relationships:
   - sum1 \< sum2 → nums1 needs at least one zero to grow, otherwise return -1
   - sum2 \< sum1 → nums2 needs at least one zero to grow, otherwise return -1
   - In all other cases return max(sum1, sum2)

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n + m) | O(1) |

<!-- code: 1-optimal-solution -->

<aside class="note">

**Implementation Insight:** The solution leverages mathematical constraints to determine the minimal possible sum without explicit simulation of replacements.

</aside>

## Key Mathematical Observations

| Condition | Calculation | Reasoning |
| --- | --- | --- |
| Both arrays have zeros | max(base1, base2) | Each zero adds at least 1, take maximum base |
| One array has zeros | Check feasibility | The fixed sum must be at least the other array's smallest sum |
| No zeros | Compare sums | Direct equality check required |

<aside class="warning">

**Critical Edge Case:** When one array has no zeros, its sum must be at least the smallest sum the other array can have.

</aside>

## Walkthrough: nums1 = \[4,0,1\], nums2 = \[2,0,0,3\]

Replace every zero with 1 first. This gives the smallest possible sum of each array.

| Array | Fixed part | Zeros | Smallest sum |
| --- | --- | --- | --- |
| nums1 | 5 | 1 | 6 |
| nums2 | 5 | 2 | 7 |

Both arrays contain a zero, so both can grow. The smaller sum is raised to 7 by replacing the zero in nums1 with 2. The answer is 7.

## Why This Works

Every sum from the smallest one upwards can be reached if there is at least one zero, because a zero can become any positive number. Without a zero the sum is fixed. So the only impossible case is a fixed sum that is smaller than the minimum of the other array, or two fixed sums that differ.

## Common Mistake: Forgetting that zeros count as at least 1

The numbers must be positive. Comparing the plain sums 5 and 5 suggests the answer 5, but the zeros raise the minimum to 6 and 7.

## Edge Case Analysis

### 1. All Zeros

```text
nums1 = [0,0], nums2 = [0] → min sum = 2
```

### 2. No Zeros

```text
nums1 = [5,5], nums2 = [10] → sum = 10
```

### 3. One Array Dominant

```text
nums1 = [10,0], nums2 = [5,5] → -1 (nums2 is fixed at 10, but nums1 needs at least 11)
```

<aside class="danger">

**Pitfall Alert:** Always check if arrays without zeros have matching sums before other calculations.

</aside>

## Frequently Asked Questions

<details>
<summary>1. Why add 1 for each zero in base sum?</summary>

Each zero must be replaced by at least 1, contributing minimally to the sum.

</details>

<details>
<summary>2. How does the solution handle large numbers?</summary>

Uses long integers to prevent overflow, crucial for arrays with 1e5 elements.

</details>

<details>
<summary>3. Why use max(base1, base2)?</summary>

Both arrays must reach the same sum, so we need to satisfy the higher base requirement.

</details>

<details>
<summary>4. What if one array has higher non-zero sum but more zeros?</summary>

The algorithm automatically selects the maximum base sum to ensure both can reach it.

</details>

<details>
<summary>5. Can zeros be replaced with values greater than 1?</summary>

Yes, but the minimal sum requires using the smallest possible replacements (1s).

</details>

<details>
<summary>6. How to verify solution correctness?</summary>

Check that: 1) Final sums match, 2) All replacements are positive, 3) No better solution exists.

</details>

<details>
<summary>7. What's the time complexity breakdown?</summary>

O(n + m) for array traversal + O(1) calculations. Optimal for large inputs.

</details>

<details>
<summary>8. Why return -1 for some cases?</summary>

When constraints make balancing impossible (e.g., fixed sum already too high).

</details>

<details>
<summary>9. How to handle multiple zero replacements?</summary>

All zeros must be ≥1, but optimal solution uses exactly 1 for minimal contribution.

</details>

<details>
<summary>10. Practical applications of this problem?</summary>

Resource allocation, data balancing, and constraint satisfaction problems.

</details>

<aside class="note">

**Final Analysis:** This problem teaches essential skills in constraint analysis and mathematical optimization for array manipulation. The solution demonstrates how careful mathematical reasoning can lead to O(n) time algorithms even for seemingly complex problems.

</aside>

## Related Problems

- [3432. Count Partitions with Even Sum Difference](/Leetcode/3432-count-partitions-with-even-sum-difference.html): split an array with prefix sums and parity.
- [3566. Partition Array into Two Equal Product Subsets](/Leetcode/3566-partition-array-into-two-equal-product-subsets.html): split numbers into two equal products.
- [4007. Widest Possible Fence](/Leetcode/4007-widest-possible-fence.html): pair planks of equal total height.
- [3546. Equal Sum Grid Partition I](/Leetcode/3546-equal-sum-grid-partition-i.html): cut a grid with row and column sums.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
