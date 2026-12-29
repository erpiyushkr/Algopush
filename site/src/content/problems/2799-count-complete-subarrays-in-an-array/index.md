---
number: 2799
name: "Count Complete Subarrays in an Array"
title: "LeetCode 2799: Count Complete Subarrays | Algopush"
description: "Learn step-by-step solutions to LeetCode 2799 using brute force and sliding window in C++, Java, and Python. Master counting complete subarrays easily."
level: "easy"
topics: ["Arrays", "Sliding Window", "Hashing"]
sourceTopics: ["Arrays", "Sliding Window", "Hash Map"]
companies: ["Google", "Amazon", "Microsoft"]
leetcode: "https://leetcode.com/problems/count-complete-subarrays-in-an-array/"
published: "2025-05-03"
updated: "2025-05-03"
image: "/Leetcode/Images/2799.png"
imageAlt: "Count Complete Subarrays in an Array"
quick: {"ask": "Given an array of positive integers `nums`, return the number of complete subarrays.", "answer": "The sliding window approach efficiently counts complete subarrays by maintaining a window that contains all distinct elements and calculating valid subarrays from that window."}
recommended: 2
approaches: [{"heading": "Approach 1: Brute Force (Check All Subarrays)", "name": "Brute Force", "note": "Check All Subarrays", "time": "O(n²)", "space": "O(n)"}, {"heading": "Approach 2: Sliding Window (Optimized)", "name": "Sliding Window", "note": "Optimized", "time": "O(n)", "space": "O(n)"}]
---

<aside class="tip">

**Pro Tip:** This problem is an excellent example of how to optimize from a brute force solution to an efficient sliding window approach. The optimal solution runs in O(n) time with O(n) space.

</aside>

The problem "Count Complete Subarrays in an Array" (LeetCode 2799) requires us to count how many subarrays contain all distinct elements present in the original array. A subarray is a contiguous part of the array.

## Problem Statement

Given an array of positive integers `nums`, return the number of complete subarrays. A subarray is complete if it contains all the distinct elements present in the entire array.

### Constraints

- `1 ≤ nums.length ≤ 100`
- `1 ≤ nums[i] ≤ 2000`

## Problem Link

[View on LeetCode ↗](https://leetcode.com/problems/count-complete-subarrays-in-an-array/)

### Example 1

<pre><code><b>Input:</b> nums = [1, 3, 1, 2, 2]
<b>Output:</b> 4
<b>Explanation:</b> 
The distinct elements in the whole array are {1, 2, 3}.
The complete subarrays are:
[1, 3, 1, 2]
[1, 3, 1, 2, 2]
[3, 1, 2]
[3, 1, 2, 2]</code></pre>

<aside class="note">

**Note:** The key insight is recognizing that we need to find all contiguous subarrays that contain all distinct elements from the original array.

</aside>

## Approach 1: Brute Force (Check All Subarrays)

The brute force approach checks every possible subarray to see if it contains all distinct elements from the original array.

### Algorithm Steps

1. **Count** the distinct elements in the entire array
2. **Initialize** a counter for complete subarrays
3. **Iterate** through all possible starting indices
4. **For each starting index**, iterate through all possible ending indices
5. **For each subarray**, count the distinct elements
6. **If** the count matches the total distinct elements, increment our counter
7. **Return** the total count

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n²) | O(n) |

### Implementation

<!-- code: 1-solution -->

<aside class="warning">

**Note:** While this solution works, it's inefficient for larger arrays due to its O(n²) time complexity.

</aside>

## Approach 2: Sliding Window (Optimized)

The sliding window approach efficiently counts complete subarrays by maintaining a window that contains all distinct elements and calculating valid subarrays from that window.

### Algorithm Steps

1. **Count** the distinct elements in the entire array
2. **Initialize** two pointers (left and right) to represent the window
3. **Use** a hash map to track elements in the current window
4. **Expand** the window by moving the right pointer
5. **When** the window contains all distinct elements:
   - All subarrays ending at right pointer from current left are valid
   - Add these to the count
   - Move left pointer to try smaller windows
6. **Continue** until all elements are processed

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(n) |

### Implementation

<!-- code: 2-solution -->

<aside class="tip">

**Why This Works:** The sliding window approach efficiently tracks when we have all distinct elements in the current window and counts all valid subarrays from that point, avoiding the need to check every possible subarray.

</aside>

## Real-Life Analogy

Imagine you're collecting Pokémon cards. Your goal is to find all sets of continuous cards (subarrays) that include all types of Pokémon you have.

- **Brute Force:** You check every possible pack manually to see if it has all Pokémon types.
- **Sliding Window:** You keep adding cards to your hand until you have all Pokémon, then slide your hand forward to explore smaller possible complete sets.

## Comparison of Approaches

| Approach | Time Complexity | Space Complexity | When to Use |
| --- | --- | --- | --- |
| Brute Force | O(n²) | O(n) | Small inputs or when simplicity is preferred |
| Sliding Window | O(n) | O(n) | Larger inputs or when efficiency is critical |

<aside class="note">

**Interview Tip:** Always mention the brute force solution first, then optimize it. The sliding window technique is a powerful pattern for subarray problems involving distinct elements.

</aside>

## Frequently Asked Questions

<details>
<summary>1. What exactly is a "complete" subarray?</summary>

A complete subarray is a contiguous sequence of elements that contains all distinct elements present in the original array. For example, if the array has elements {1, 2, 3}, then any subarray containing at least one of each is complete.

</details>

<details>
<summary>2. Why does the sliding window approach work better?</summary>

The sliding window approach is more efficient because it processes each element at most twice (once when expanding the window, once when contracting it), resulting in O(n) time complexity compared to the brute force O(n²) approach.

</details>

<details>
<summary>3. How does the sliding window count all valid subarrays?</summary>

When the window contains all distinct elements, every subarray starting from the current left pointer to the end of the array (from the right pointer) is valid. That's why we add (n - right) to our count when the window contains all distinct elements.

</details>

<details>
<summary>4. What's the space complexity of these solutions?</summary>

Both solutions have O(n) space complexity because they need to store the distinct elements. The sliding window approach additionally needs space for the current window's elements.

</details>

<details>
<summary>5. Can this problem be solved with a fixed window size?</summary>

No, because complete subarrays can be of varying lengths. A fixed window approach wouldn't work since we need to find all subarrays that happen to contain all distinct elements, regardless of their size.

</details>

<details>
<summary>6. How would you handle negative numbers in the array?</summary>

The solutions would work the same way with negative numbers since we're only concerned with distinct values, not their sign. The hash map/set would store negative numbers without issues.

</details>

<details>
<summary>7. What if the array contains duplicate distinct elements?</summary>

The solutions still work because we first count the total distinct elements in the entire array, then look for subarrays that contain all of them, regardless of how many times each appears in the subarray.

</details>

<details>
<summary>8. Is there a way to solve this with O(1) space?</summary>

No, because we need to store information about the distinct elements, which requires O(n) space in the worst case where all elements are distinct.

</details>

<details>
<summary>9. How does the time complexity change if the array has all unique elements?</summary>

In the worst case where all elements are unique, both approaches still maintain their time complexities (O(n²) for brute force, O(n) for sliding window), though the sliding window would effectively check every single-element subarray.

</details>

<details>
<summary>10. What similar problems should I practice?</summary>

Recommended problems: 3 (Longest Substring Without Repeating Characters), 76 (Minimum Window Substring), 209 (Minimum Size Subarray Sum), 904 (Fruit Into Baskets), and 930 (Binary Subarrays With Sum).

</details>

<aside class="note">

**Final Thoughts:** This problem demonstrates the power of the sliding window technique for subarray problems. While the brute force solution is straightforward, the sliding window approach provides significant efficiency gains. Understanding both approaches will strengthen your problem-solving skills for coding interviews.

</aside>

## Related Problems

- [2962. Count Subarrays Where Max Element Appears at Least K Times](/Leetcode/2962-count-subarrays-where-max-element-appears-at-least-k-times.html): count windows with enough copies of the maximum.
- [1695. Maximum Erasure Value](/Leetcode/1695-maximum-erasure-value.html): keep a window without duplicates.
- [2302. Count Subarrays With Score Less Than K](/Leetcode/2302-count-subarrays-with-score-less-than-k.html): count subarrays with a window over a score.
- [4032. Longest Subarray With at Most K Distinct Prime Factors](/Leetcode/4032-longest-subarray-with-at-most-k-distinct-prime-factors.html): count prime factors in a sliding window.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
