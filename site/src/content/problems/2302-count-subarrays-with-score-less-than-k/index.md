---
number: 2302
name: "Count Subarrays With Score Less Than K"
title: "LeetCode 2302 | Count Subarrays With Score Less Than K"
description: "Learn to solve LeetCode 2302 with C++, Java, and Python using the sliding window technique. Count subarrays where score is less than k, step by step."
level: "hard"
topics: ["Arrays", "Sliding Window"]
sourceTopics: ["Arrays", "Sliding Window"]
companies: ["Google", "Amazon", "Meta"]
leetcode: "https://leetcode.com/problems/count-subarrays-with-score-less-than-k/"
published: "2025-04-28"
updated: "2026-12-26"
image: "/Leetcode/Images/2302.png"
imageAlt: "Count Subarrays With Score Less Than K"
quick: {"ask": "The **score** of an array is defined as the **product of its sum and its length**. Given a positive integer array `nums` and an integer `k`, return the number of non-empty subarrays of `nums` whose score is strictly less than `k`.", "answer": "The optimal solution uses a sliding window technique to maintain a window where the score is less than `k`. This approach works because with positive numbers, expanding the window increases the score, and shrinking it decreases the score."}
recommended: 2
approaches: [{"heading": "Approach 1: Brute Force (TLE)", "name": "Brute Force", "note": "TLE", "time": "O(n²)", "space": "O(1)"}, {"heading": "Approach 2: Sliding Window (Optimal)", "name": "Sliding Window", "note": "Optimal", "time": "O(n)", "space": "O(1)"}]
---

<aside class="tip">

**Pro Tip:** This problem is an excellent example of when to use the sliding window technique for optimizing subarray calculations. Mastering this pattern will help you solve many array manipulation problems efficiently.

</aside>

The problem "Count Subarrays With Score Less Than K" (LeetCode 2302) requires us to count the number of non-empty subarrays where the product of the subarray's sum and its length is strictly less than a given integer `k`. This problem tests our ability to optimize subarray calculations and is a classic example of when the sliding window technique shines.

## Problem Statement

The **score** of an array is defined as the **product of its sum and its length**.

Given a positive integer array `nums` and an integer `k`, return the number of non-empty subarrays of `nums` whose score is strictly less than `k`.

A subarray is a contiguous sequence of elements within an array.

<aside class="note">

`score = (sum of subarray elements) × (length of subarray)`

</aside>

### Constraints

- <code>1 ≤ nums.length ≤ 10<sup>5</sup></code>
- <code>1 ≤ nums\[i\] ≤ 10<sup>5</sup></code>
- <code>1 ≤ k ≤ 10<sup>15</sup></code>

## Problem Link

[View on LeetCode ↗](https://leetcode.com/problems/count-subarrays-with-score-less-than-k/)

### Example 1

<pre><code><b>Input:</b> nums = [2,1,4,3,5], k = 10
<b>Output:</b> 6
<b>Explanation:</b>
The 6 subarrays having scores less than 10 are:
- [2] → score = 2 × 1 = 2
- [1] → 1 × 1 = 1
- [4] → 4 × 1 = 4
- [3] → 3 × 1 = 3
- [5] → 5 × 1 = 5
- [2,1] → (2+1) × 2 = 6
Note that subarrays like [1,4] and [4,3,5] have scores of 10 and 36 respectively,
which are not less than 10.</code></pre>

### Example 2

<pre><code><b>Input:</b> nums = [1,1,1], k = 5
<b>Output:</b> 5
<b>Explanation:</b>
Every subarray except [1,1,1] has a score less than 5:
- [1] → 1 × 1 = 1
- [1] → 1 × 1 = 1
- [1] → 1 × 1 = 1
- [1,1] → (1+1) × 2 = 4
- [1,1] → (1+1) × 2 = 4
The subarray [1,1,1] has score (1+1+1) × 3 = 9, which is not less than 5.</code></pre>

<aside class="note">

**Note:** Since all elements are positive, longer subarrays will generally have higher scores, which is why we can optimize using the sliding window approach.

</aside>

## Approach 1: Brute Force (TLE)

The brute force approach checks every possible subarray and calculates its score. While straightforward, this approach results in O(n²) time complexity, which is too slow for the upper constraint of n ≤ 10⁵.

### Algorithm Steps

1. **Initialize** a counter to zero
2. **Iterate** through all possible starting indices
3. **For each starting index**, expand the subarray to the right
4. **Calculate** the score for each subarray
5. **Increment** counter if score \< k
6. **Break** early if score ≥ k (since longer subarrays will have higher scores)
7. **Return** the final count

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n²) | O(1) |

**Why it fails:** For n = 10<sup>5</sup>, the number of operations would be around 10<sup>10</sup>, which is way beyond what's acceptable (typically need to stay under 10<sup>6</sup> operations).

### Implementation

<!-- code: 1-solution -->

<aside class="warning">

**Note:** This solution will result in Time Limit Exceeded (TLE) for large inputs due to its O(n²) time complexity.

</aside>

## Approach 2: Sliding Window (Optimal)

The optimal solution uses a sliding window technique to maintain a window where the score is less than `k`. This approach works because with positive numbers, expanding the window increases the score, and shrinking it decreases the score.

### Key Insights

- All elements are positive, so expanding window increases score
- For each right pointer, find the smallest left where window is valid
- Number of valid subarrays ending at right is `window length`

### Algorithm Steps

1. **Initialize** left pointer, sum, and count to 0
2. **Iterate** with right pointer from 0 to n-1
3. **Add** nums\[right\] to the current sum
4. **While** score (sum × window length) ≥ k:
   - Subtract nums\[left\] from sum
   - Move left pointer forward
5. **Add** window length to count (all subarrays ending at right)
6. **Return** the total count

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(1) |

**Explanation:** Each element is processed exactly twice (added once when window expands and removed once when window contracts), resulting in O(n) time complexity.

### Implementation

<!-- code: 2-solution -->

<aside class="tip">

**Why This Works:** For each right pointer, we find the smallest left such that the window \[left..right\] has score \< k. All subarrays ending at right with start ≥ left are valid, and there are exactly (right - left + 1) of them.

</aside>

## Edge Cases and Special Considerations

When implementing solutions for this problem, consider these edge cases:

### 1. Single Element Arrays

<pre><code><b>Input:</b> nums = [5], k = 10
<b>Output:</b> 1 (5 × 1 = 5 &lt; 10)
<b>Input:</b> nums = [10], k = 5
<b>Output:</b> 0 (10 × 1 = 10 ≥ 5)</code></pre>

### 2. All Elements Equal

<pre><code><b>Input:</b> nums = [2,2,2,2], k = 10
<b>Output:</b> 7
4 subarrays of length 1: score 2 × 1 = 2
3 subarrays of length 2: score 4 × 2 = 8
Length 3 already scores 6 × 3 = 18, which is not less than 10</code></pre>

### 3. Large k Values

<pre><code><b>Input:</b> nums = [1,2,3,...,100000], k = 10<sup>15</sup>
<b>Output:</b> n*(n+1)/2 ≈ 5×10<sup>9</sup> (all possible subarrays)
Must handle large counts efficiently</code></pre>

### 4. Minimum/Maximum Values

<pre><code><b>Input:</b> nums = [1,1,1,...,1] (10<sup>5</sup> elements), k = 2
<b>Output:</b> 10<sup>5</sup> (only single-element subarrays qualify)</code></pre>

<aside class="warning">

**Important:** Always test with the upper constraint limits (n=10⁵) to ensure your solution handles large inputs efficiently.

</aside>

## Comparison of Approaches

| Approach | Time Complexity | Space Complexity | When to Use | Pros | Cons |
| --- | --- | --- | --- | --- | --- |
| Brute Force | O(n²) | O(1) | Small inputs (n \< 1000) | Simple to implement | Fails for large n |
| Sliding Window | O(n) | O(1) | All cases, especially large n | Optimal for constraints | Slightly more complex logic |

<aside class="tip">

**Interview Tip:** When you see subarray problems with positive numbers and product/sum conditions, the sliding window technique should be your first thought. This pattern is common in coding interviews.

</aside>

## Frequently Asked Questions

<details>
<summary>1. Why does the sliding window approach work for this problem?</summary>

The sliding window approach works because all numbers are positive. This means that expanding the window always increases the score (sum × length), and shrinking the window always decreases it. This monotonic property allows us to efficiently find valid windows by adjusting the left pointer.

</details>

<details>
<summary>2. Would this solution work if the array contained negative numbers?</summary>

No, the sliding window approach wouldn't work directly with negative numbers because expanding the window could potentially decrease the sum (and thus the score). For arrays with negative numbers, we would need a different approach like prefix sums with a hash map.

</details>

<details>
<summary>3. How does the count += (right - left + 1) work?</summary>

This counts all valid subarrays ending at the current right pointer. For a window \[left..right\], there are exactly (right - left + 1) subarrays ending at right: \[left..right\], \[left+1..right\], ..., \[right..right\].

</details>

<details>
<summary>4. What's the space complexity of the optimal solution?</summary>

The space complexity is O(1) because we only use a constant amount of additional space (for variables like sum, count, left, right) regardless of the input size.

</details>

<details>
<summary>5. Can this problem be solved using prefix sums?</summary>

While prefix sums could help calculate subarray sums quickly, they wouldn't directly help with the score calculation (sum × length) or the sliding window optimization. The sliding window approach is more suitable for this specific problem.

</details>

<details>
<summary>6. How would you modify the solution if the condition was ≤ k instead of < k?</summary>

We would simply change the while loop condition from `>= k` to `> k`. This would make the window include subarrays with score equal to k in our count.

</details>

<details>
<summary>7. What's the best way to test this code?</summary>

Test with: single-element arrays, all elements equal, strictly increasing/decreasing arrays, minimum/maximum values, and the upper constraint limits. Also verify edge cases where k is very small or very large compared to array values.

</details>

<details>
<summary>8. Is there a mathematical formula to solve this without iteration?</summary>

No general formula exists because the solution depends on the specific values in the array. The sliding window approach is optimal for this problem with O(n) time complexity.

</details>

<details>
<summary>9. How does this problem relate to real-world applications?</summary>

Similar algorithms are used in data streaming applications where we need to monitor subsets of data that meet certain statistical criteria (like average × duration below a threshold). It's also useful in financial analysis for finding periods with certain performance metrics.

</details>

<details>
<summary>10. What similar problems should I practice to master this pattern?</summary>

Recommended problems: 209 (Minimum Size Subarray Sum), 713 (Subarray Product Less Than K), 904 (Fruit Into Baskets), 1004 (Max Consecutive Ones III), and 1658 (Minimum Operations to Reduce X to Zero). These all use variations of the sliding window technique.

</details>

<aside class="note">

**Final Thoughts:** This problem beautifully demonstrates the power of the sliding window technique for optimizing subarray calculations. The key insight is recognizing that with positive numbers, window expansion and contraction have predictable effects on the score. Mastering this pattern will help you solve many array manipulation problems efficiently.

</aside>

## Related Problems

- [2799. Count Complete Subarrays in an Array](/Leetcode/2799-count-complete-subarrays-in-an-array.html): count subarrays that contain every distinct value.
- [2962. Count Subarrays Where Max Element Appears at Least K Times](/Leetcode/2962-count-subarrays-where-max-element-appears-at-least-k-times.html): count windows with enough copies of the maximum.
- [4089. Count Subarrays With Loose Bounds](/Leetcode/4089-count-subarrays-with-loose-bounds.html): count subarrays with a running value.
- [1695. Maximum Erasure Value](/Leetcode/1695-maximum-erasure-value.html): keep a window without duplicates.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
