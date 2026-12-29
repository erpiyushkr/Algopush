---
number: 1695
name: "Maximum Erasure Value"
title: "LeetCode 1695 | Maximum Erasure Value"
description: "Discover optimal solutions for LeetCode 1695: Maximum Erasure Value using sliding window and prefix sum techniques. Detailed explanations and implementations."
level: "medium"
topics: ["Arrays", "Sliding Window", "Hashing"]
sourceTopics: ["Arrays", "Sliding Window", "Hash Table"]
companies: ["Google", "Amazon", "Microsoft"]
leetcode: "https://leetcode.com/problems/maximum-erasure-value/"
published: "2025-07-22"
updated: "2025-07-22"
image: "/Leetcode/Images/1695.png"
imageAlt: "Maximum erasure value visualization"
quick: {"ask": "You are given an array of positive integers `nums`. You need to find the maximum sum of any contiguous subarray containing only unique elements.", "answer": "Use an array to track character frequency for O(1) lookups, optimized for given constraints.", "insight": "The problem requires finding a contiguous subarray with all unique elements that has the maximum possible sum."}
recommended: 3
approaches: [{"heading": "Approach 1: Sliding Window with Set", "name": "Sliding Window with Set", "time": "O(n)", "space": "O(n)"}, {"heading": "Approach 2: Prefix Sum with HashMap", "name": "Prefix Sum with HashMap", "time": "O(n)", "space": "O(n)"}, {"heading": "Approach 3: Optimized Sliding Window with Frequency Array", "name": "Optimized Sliding Window with Frequency Array", "time": "O(n)", "space": "O(max\\_value)"}]
---

<aside class="tip">

**Pro Tip:** For subarray problems with unique elements, the sliding window technique is often the most efficient solution. Maintain a window with unique elements and adjust it dynamically when duplicates appear.

</aside>

## Problem Statement

You are given an array of positive integers `nums`. You need to find the maximum sum of any contiguous subarray containing only unique elements. Return the maximum score achievable by erasing exactly one such subarray.

<div class="cards">

<div class="card">

#### Example 1

**Input:** nums = \[4,2,4,5,6\]

**Output:** 17

**Explanation:** The optimal subarray is \[2,4,5,6\] with sum 2+4+5+6=17

</div>

<div class="card">

#### Example 2

**Input:** nums = \[5,2,1,2,5,2,1,2,5\]

**Output:** 8

**Explanation:** The optimal subarrays are \[5,2,1\] or \[1,2,5\] with sum 8

</div>

</div>

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/maximum-erasure-value/)

</aside>

## Key Insight

The problem requires finding a contiguous subarray with all unique elements that has the maximum possible sum. The optimal solutions leverage:

1. **Sliding Window Technique**: Maintain a window of unique elements by expanding with new elements and contracting when duplicates appear
2. **Efficient Tracking**: Use a set or map to track elements in the current window
3. **Sum Optimization**: Maintain a running sum that adjusts dynamically as the window changes

<aside class="warning">

**Important:** The solution must efficiently handle arrays up to 10<sup>5</sup> elements, requiring O(n) time complexity.

</aside>

## Approach 1: Sliding Window with Set

Maintain a window \[i, j) of unique elements using two pointers and a hash set.

### Algorithm Steps

1. Initialize two pointers i=0, j=0 and maxSum = 0
2. Initialize a set to track elements in current window
3. Initialize currentSum = 0
4. While j \< length:
   - If nums\[j\] not in set:
     - Add nums\[j\] to set
     - Add nums\[j\] to currentSum
     - Update maxSum = max(maxSum, currentSum)
     - j++
   - Else:
     - Remove nums\[i\] from set
     - Subtract nums\[i\] from currentSum
     - i++
5. Return maxSum

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(n) |

Each element is processed at most twice (once by each pointer). The set uses O(n) space.

<!-- code: 1-sliding-window-with-set -->

<aside class="note">

**Implementation Note:** This approach efficiently maintains a window of unique elements. The Python version uses a different loop structure to avoid redundant checks.

</aside>

## Approach 2: Prefix Sum with HashMap

Use prefix sums for efficient range sum calculation and a hashmap to track last seen indices.

### Algorithm Steps

1. Compute prefix sum array where prefix\[i\] = sum of nums\[0..i-1\]
2. Initialize maxSum = 0 and start = 0
3. Use a map to store last occurrence index of each value
4. For each index i:
   - If nums\[i\] exists in map and last index ≥ start: update start to last\_index + 1
   - Update current sum = prefix\[i+1\] - prefix\[start\]
   - Update maxSum = max(maxSum, current sum)
   - Update map with current index
5. Return maxSum

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(n) |

Requires one pass through the array and O(n) space for prefix sums and map.

<!-- code: 2-prefix-sum-with-hashmap -->

<aside class="note">

**Implementation Note:** This approach efficiently calculates subarray sums using prefix sums and handles duplicates by updating the start index based on last seen positions.

</aside>

## Approach 3: Optimized Sliding Window with Frequency Array

Use an array to track character frequency for O(1) lookups, optimized for given constraints.

### Algorithm Steps

1. Initialize frequency array of size max\_value+1 (max\_value=10<sup>4</sup> per constraints)
2. Initialize left=0, currentSum=0, maxSum=0
3. For right in \[0, n):
   - Increment frequency of nums\[right\]
   - Add nums\[right\] to currentSum
   - While frequency\[nums\[right\]\] \> 1:
     - Decrement frequency of nums\[left\]
     - Subtract nums\[left\] from currentSum
     - left++
   - Update maxSum = max(maxSum, currentSum)
4. Return maxSum

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(max\_value) |

More efficient than set-based approach for constrained value ranges.

<!-- code: 3-frequency-array-solution -->

<aside class="note">

**Implementation Note:** This approach is optimized for the problem constraints where nums\[i\] ≤ 10,000. It uses a boolean array for O(1) lookups.

</aside>

## Approach Comparison

| Approach | Best For | Time | Space |
| --- | --- | --- | --- |
| Sliding Window with Set | General case with no value constraints | O(n) | O(n) |
| Prefix Sum with HashMap | When range sums are needed frequently | O(n) | O(n) |
| Frequency Array | Constrained value ranges (nums\[i\] ≤ 10<sup>4</sup>) | O(n) | O(max\_value) |

<aside class="warning">

**Important:** For the given constraints (n ≤ 10<sup>5</sup>, nums\[i\] ≤ 10<sup>4</sup>), the frequency array approach is most efficient.

</aside>

## Edge Cases and Testing

### 1. All Unique Elements

```text
Input: [1,2,3,4,5] → Output: 15 (sum of entire array)
```

### 2. All Elements Identical

```text
Input: [3,3,3,3] → Output: 3 (single element)
```

### 3. Alternating Duplicates

```text
Input: [1,2,1,2,1,2] → Output: 3 (subarray [1,2] or [2,1])
```

### 4. Large Input Size

<pre><code>Input: Array of 10<sup>5</sup> distinct elements → Output: sum of entire array</code></pre>

### 5. Single Element

```text
Input: [5] → Output: 5
```

<aside class="danger">

**Warning:** Always test with maximum size input to ensure O(n) performance and avoid timeouts.

</aside>

## Frequently Asked Questions

<details>
<summary>1. Why is the sliding window approach efficient?</summary>

The sliding window approach processes each element at most twice (once by each pointer), resulting in O(n) time complexity - optimal for large inputs.

</details>

<details>
<summary>2. How does the frequency array improve performance?</summary>

By using direct array indexing instead of hash operations, it reduces constant factors in time complexity, especially beneficial for constrained value ranges.

</details>

<details>
<summary>3. Can we use a bitset instead of boolean array?</summary>

Yes, but boolean arrays are more space-efficient in most languages. A bitset would save space but add minor access overhead.

</details>

<details>
<summary>4. Why use prefix sums in Approach 2?</summary>

Prefix sums allow O(1) range sum queries, making it efficient to calculate subarray sums when we know the start and end indices.

</details>

<details>
<summary>5. How to handle negative numbers?</summary>

The problem specifies positive integers only, so negative cases don't need handling. For general integers, we'd need different approaches.

</details>

<details>
<summary>6. Is the subarray contiguous?</summary>

Yes, the problem requires a contiguous subarray with unique elements that has the maximum sum.

</details>

<details>
<summary>7. Why is the answer unique?</summary>

While there might be multiple subarrays with the same maximum sum, the problem guarantees the maximum sum is unique.

</details>

<details>
<summary>8. Can we solve this with dynamic programming?</summary>

Possible but less efficient. DP would typically require O(n²) time, which is infeasible for n=10<sup>5</sup>.

</details>

<details>
<summary>9. What if there are multiple duplicates?</summary>

The algorithms naturally handle multiple duplicates by adjusting the window start to the last occurrence index + 1.

</details>

<details>
<summary>10. How to modify for longest unique subarray?</summary>

Instead of tracking sum, track window length: maxLen = max(maxLen, right-left+1). The core sliding window logic remains similar.

</details>

<aside class="note">

**Final Insight:** This problem demonstrates how different implementations of the sliding window technique can optimize for various constraints. The frequency array approach is particularly efficient for bounded value ranges common in programming problems.

</aside>

## Related Problems

- [2799. Count Complete Subarrays in an Array](/Leetcode/2799-count-complete-subarrays-in-an-array.html): count subarrays that contain every distinct value.
- [2962. Count Subarrays Where Max Element Appears at Least K Times](/Leetcode/2962-count-subarrays-where-max-element-appears-at-least-k-times.html): count windows with enough copies of the maximum.
- [4067. Longest Subarray With Restricted Pair Sums](/Leetcode/4067-longest-subarray-with-restricted-pair-sums.html): shrink a window when a pair is forbidden.
- [3487. Maximum Unique Subarray Sum After Deletion](/Leetcode/3487-maximum-unique-subarray-sum-after-deletion.html): choose distinct positive values.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
