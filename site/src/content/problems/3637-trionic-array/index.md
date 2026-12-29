---
number: 3637
name: "Trionic Array I"
title: "LeetCode 3637 | Trionic Array I"
description: "Learn how to solve the Trionic Array problem with multiple approaches. Detailed explanations of brute force and optimal O(n) solutions."
level: "easy"
topics: ["Arrays", "Simulation"]
sourceTopics: ["Array", "Pattern Recognition"]
companies: ["Google", "Amazon", "Bloomberg"]
leetcode: "https://leetcode.com/problems/trionic-array-i/"
published: "2025-08-03"
updated: "2025-08-03"
image: "/Leetcode/Images/3637.png"
imageAlt: "Trionic Array visualization"
quick: {"ask": "Determine if an array strictly increases, then strictly decreases, then strictly increases again.", "answer": "This approach traverses the array once to find valid p and q indices:", "insight": "The array starts by strictly increasing to a peak (at index p)"}
recommended: 2
approaches: [{"heading": "Brute Force Approach (Check All Possible p and q)", "name": "Brute Force Approach", "note": "Check All Possible p and q", "time": "O(n³)", "space": "O(1)"}, {"heading": "Optimized Approach: Single Pass Through Array", "name": "Single Pass Through Array", "note": "Optimized", "time": "O(n)", "space": "O(1)"}]
---

<aside class="tip">

**Pro Tip:** When solving array pattern problems, visualize the array segments and their relationships. Drawing diagrams can help clarify the problem requirements.

</aside>

## Problem Statement

Given an integer array `nums` of length `n`, determine if it is a **trionic array**.

An array is trionic if there exist indices `p` and `q` such that:

- `0 < p < q < n - 1` (all indices are valid and segments have at least 2 elements)
- The segment `nums[0...p]` is **strictly increasing**
- The segment `nums[p...q]` is **strictly decreasing**
- The segment `nums[q...n-1]` is **strictly increasing**

Return `true` if the array is trionic, otherwise return `false`.

<div class="cards">

<div class="card">

#### Example 1

**Input:** nums = \[1,3,5,4,2,6\]

**Output:** true

**Explanation:** With p=2 (value 5) and q=4 (value 2): <ul>
<li>[1,3,5] → strictly increasing</li>
<li>[5,4,2] → strictly decreasing</li>
<li>[2,6] → strictly increasing</li>
</ul>

</div>

<div class="card">

#### Example 2

**Input:** nums = \[2,1,3\]

**Output:** false

**Explanation:** There is no way to split the array into three segments that meet the criteria. The array is too short to have valid p and q indices.

</div>

<div class="card">

#### Example 3

**Input:** nums = \[1,2,3,4,3,2,1,2,3\]

**Output:** true

**Explanation:** With p=3 (value 4) and q=6 (value 1): <ul>
<li>[1,2,3,4] → strictly increasing</li>
<li>[4,3,2,1] → strictly decreasing</li>
<li>[1,2,3] → strictly increasing</li>
</ul>

</div>

</div>

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/trionic-array-i/)

</aside>

## Key Insight

The solution relies on identifying the characteristic "mountain" pattern in the array:

1. The array starts by strictly increasing to a peak (at index p)
2. Then strictly decreases to a valley (at index q)
3. Finally strictly increases again to the end

<aside class="warning">

**Important:** The constraints require that each segment has at least 2 elements (0 \< p \< q \< n-1). This means the array must have at least 4 elements (since p and q need at least one element before and after).

</aside>

## Brute Force Approach (Check All Possible p and q)

This approach checks all possible combinations of p and q indices:

### Algorithm Steps

1. Iterate through all possible p indices (from 1 to n-3)
2. For each p, iterate through all possible q indices (from p+1 to n-2)
3. For each (p, q) pair:
   - Check if \[0, p\] is strictly increasing
   - Check if \[p, q\] is strictly decreasing
   - Check if \[q, n-1\] is strictly increasing
4. If any combination satisfies all three conditions, return true
5. If no combination works, return false

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n³) | O(1) |

This solution becomes inefficient for larger arrays (n ≈ 100) as it performs up to 100\*100\*100 = 1,000,000 operations in worst case.

<!-- code: 1-brute-force-solution -->

<aside class="danger">

**Warning:** This solution becomes inefficient for arrays near the maximum constraint size (n=100) due to its O(n³) complexity.

</aside>

## Optimized Approach: Single Pass Through Array

This approach traverses the array once to find valid p and q indices:

### Algorithm Steps

1. Start from index 0 and traverse while strictly increasing (find peak p)
2. From p, traverse while strictly decreasing (find valley q)
3. From q, traverse while strictly increasing to the end
4. Verify that:
   - p and q are valid (0 \< p \< q \< n-1)
   - The entire array is traversed

### Why This Works

The trionic array has a specific pattern: increase → decrease → increase. By traversing the array once, we can validate this pattern exists.

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(1) |

This solution efficiently handles the maximum constraint (n=100) with a single pass through the array.

<!-- code: 2-optimal-solution-single-pass -->

<aside class="note">

**Implementation Note:** This solution efficiently handles all cases in O(n) time by traversing the array once and validating the pattern as it goes.

</aside>

## Edge Cases and Testing

### 1. Minimum Length Array

```text
Input: [1,2,3] → Output: false
Explanation: Array has only 3 elements, cannot form three segments
```

### 2. Constant Values

```text
Input: [5,5,5,5] → Output: false
Explanation: No strictly increasing or decreasing segments
```

### 3. Multiple Peaks

```text
Input: [1,3,2,4,3] → Output: false
Explanation: Has two peaks but doesn't follow the required pattern
```

### 4. Valid Complex Pattern

```text
Input: [1,2,5,4,3,2,1,2,3,4] → Output: true
Explanation: 
  p=2 (value 5), q=6 (value 1)
  [1,2,5] → increasing
  [5,4,3,2,1] → decreasing
  [1,2,3,4] → increasing
```

### 5. Only Increasing

```text
Input: [1,2,3,4,5] → Output: false
Explanation: Never decreases so cannot form the middle segment
```

<aside class="danger">

**Warning:** Always test with edge cases like small arrays, constant values, and arrays with multiple peaks/valleys.

</aside>

## Detailed Explanation of Optimal Approach

The optimal solution works by traversing the array once and verifying the required pattern as it goes. Here's a step-by-step breakdown:

<div class="grid-container">
<div class="grid-item">1</div>
<div class="grid-item">2</div>
<div class="grid-item">3</div>
<div class="grid-item">4</div>
<div class="grid-item">5</div>
<div class="grid-item">6</div>
</div>

1. **Initialization:** Start at index 0
2. **First Segment (Increasing):** Move forward as long as each element is greater than the previous
3. **Peak Validation:** After the first segment, we must have moved at least one step (i \> 0) and have at least two elements remaining (i \< n-2)
4. **Second Segment (Decreasing):** Continue moving forward as long as each element is less than the previous
5. **Valley Validation:** After the second segment, we must have moved at least one step (i \> p) and have at least one element remaining (i \< n-1)
6. **Third Segment (Increasing):** Continue moving forward as long as each element is greater than the previous
7. **Final Validation:** We must reach the last element of the array

This approach efficiently verifies the trionic pattern in O(n) time with O(1) space by leveraging the sequential nature of the required pattern. The key insight is that the trionic array has a single peak followed by a single valley, after which it increases again.

<aside class="tip">

**Why it works:** The solution directly follows the problem's requirements - it finds the first peak (p), then the first valley after that peak (q), and ensures the rest of the array increases. By doing this in a single pass, it achieves optimal efficiency.

</aside>

## Related Topics Explained

### Array Traversal

Array traversal is fundamental to solving this problem:

- We examine elements sequentially from start to end
- At each step, we compare the current element with the next
- Different traversal patterns (single pass, nested loops) have significant performance implications

### Pattern Recognition

This problem is essentially about recognizing a specific pattern in data:

- The trionic pattern has three distinct phases: up, down, up
- Real-world applications include analyzing stock prices, signal processing, and topographic data
- Pattern recognition problems often have efficient solutions when the pattern is well-defined

### Algorithm Optimization

Moving from O(n³) to O(n) demonstrates important optimization principles:

- Recognize that brute force checking is inefficient
- Look for patterns that can be verified sequentially
- Leverage constraints to eliminate unnecessary checks

<aside class="note">

**Final Insight:** The trionic array problem is an excellent example of how understanding the problem's inherent pattern can lead to an optimal solution. While the brute force approach is straightforward, the single-pass solution is both elegant and efficient.

</aside>

## Frequently Asked Questions

<details>
<summary>What is the minimum array length for a trionic array?</summary>

The minimum length is 4 elements. This is required to have at least one element in each segment while satisfying 0 \< p \< q \< n-1. For example: \[1,2,1,2\]

</details>

<details>
<summary>Can a trionic array have duplicate values?</summary>

No, the problem requires **strictly** increasing and decreasing segments. This means adjacent elements must be strictly greater or smaller, not equal.

</details>

<details>
<summary>Is the peak (p) always the maximum element?</summary>

Yes, the peak p will always be the maximum element in the array. The valley q will be the minimum element in the middle segment, but may not be the global minimum.

</details>

<details>
<summary>Can the array have multiple peaks and valleys?</summary>

No, the trionic array pattern specifically requires one peak (p) and one valley (q). Arrays with multiple peaks/valleys don't satisfy the problem's requirements.

</details>

<details>
<summary>How does the optimal solution handle invalid patterns early?</summary>

By checking conditions after each segment. If we don't move during a segment (i remains the same), we immediately return false. This provides early termination for invalid arrays.

</details>

## Related Problems

- [2110. Number of Smooth Descent Periods of a Stock](/Leetcode/2110-smooth-descent-periods.html): count falling runs of prices.
- [3392. Count Subarrays of Length Three With Condition](/Leetcode/3392-count-subarrays-of-length-three-with-condition.html): test every window of length three.
- [3638. Maximum Balanced Shipments](/Leetcode/3638-maximum-balanced-shipments.html): cut an array greedily.
- [3914. Minimum Operations to Make Array Non Decreasing](/Leetcode/3914-minimum-operations-to-make-array-non-decreasing.html): add up the drops between neighbours.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
