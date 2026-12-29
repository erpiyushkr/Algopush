---
number: 2419
name: "Longest Subarray With Maximum Bitwise AND"
title: "LeetCode 2419 | Longest Subarray With Maximum Bitwise AND"
description: "Optimal O(n) solution with frequency counting. Learn multiple methods to solve the maximum bitwise AND subarray problem with detailed implementations."
level: "medium"
topics: ["Bit Manipulation", "Arrays"]
sourceTopics: ["Bitwise Operations", "Array Manipulation"]
companies: ["Google", "Amazon", "Microsoft"]
leetcode: "https://leetcode.com/problems/longest-subarray-with-maximum-bitwise-and/"
published: "2025-07-31"
updated: "2026-12-26"
image: "/Leetcode/Images/2419.png"
imageAlt: "Bitwise AND visualization"
quick: {"ask": "Given an integer array `nums`, find the length of the longest contiguous subarray where the bitwise AND of the subarray equals the maximum possible bitwise AND of any subarray.", "answer": "This approach finds the longest contiguous segment of the maximum value in the original array.", "insight": "The maximum possible bitwise AND of any subarray is equal to the maximum element in the array (`max_val`)"}
recommended: 1
approaches: [{"heading": "Optimal Approach: Find Longest Contiguous Segment", "name": "Find Longest Contiguous Segment", "note": "Optimal", "time": "O(n)", "space": "O(1)"}, {"heading": "Alternative Approach: Single Pass with Max Tracking", "name": "Single Pass with Max Tracking", "note": "Alternative", "time": "O(n)", "space": "O(1)"}]
---

<aside class="tip">

**Pro Tip:** The maximum bitwise AND of any subarray is always equal to the maximum element in the array. The longest subarray with this value is the longest contiguous segment of the maximum element.

</aside>

## Problem Statement

Given an integer array `nums`, find the length of the longest contiguous subarray where the bitwise AND of the subarray equals the maximum possible bitwise AND of any subarray.

The bitwise AND of a subarray is the bitwise AND of all integers in that contiguous segment.

<div class="cards">

<div class="card">

#### Example 1

**Input:** nums = \[1,2,3,3,2,2\]

**Output:** 2

**Explanation:** The maximum bitwise AND is 3. The longest contiguous subarray with bitwise AND 3 is \[3,3\] (length 2).

</div>

<div class="card">

#### Example 2

**Input:** nums = \[1,2,3,4\]

**Output:** 1

**Explanation:** The maximum bitwise AND is 4. The only contiguous subarray with bitwise AND 4 is \[4\] (length 1).

</div>

</div>

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/longest-subarray-with-maximum-bitwise-and/)

</aside>

## Key Insight

The solution relies on two crucial observations:

1. The maximum possible bitwise AND of any subarray is equal to the maximum element in the array (`max_val`)
2. The longest subarray with bitwise AND equal to `max_val` is the longest contiguous segment of `max_val` in the original array

<div class="grid-container">
<div class="grid-item max">3</div>
<div class="grid-item max">3</div>
<div class="grid-item other">2</div>
<div class="grid-item other">1</div>
<div class="grid-item max">3</div>
</div>

<aside class="note">

The longest contiguous segment of max value (3) has length 2. We cannot connect non-adjacent 3's without breaking contiguity.

</aside>

<aside class="warning">

**Important:** Elements cannot be deleted or reordered. The subarray must be contiguous in the original array.

</aside>

## Optimal Approach: Find Longest Contiguous Segment

This approach finds the longest contiguous segment of the maximum value in the original array.

### Algorithm Steps

1. Find the maximum value in the array
2. Traverse the array to find the longest contiguous segment of this maximum value
3. Return the length of this segment

### Why This Works

The maximum bitwise AND value can only be achieved by subarrays consisting entirely of the maximum element. The longest such subarray is the longest contiguous segment of this value in the original array.

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(1) |

Where `n` is the length of the array. We traverse the array once to find the maximum and once to find the longest segment.

<!-- code: 1-optimal-solution -->

<aside class="note">

**Implementation Note:** This approach efficiently finds the solution in O(n) time with O(1) space by leveraging a single pass after finding the maximum value.

</aside>

## Alternative Approach: Single Pass with Max Tracking

This approach combines finding the maximum value and tracking contiguous segments in a single pass.

### Algorithm Steps

1. Initialize variables for current maximum value, current segment length, and maximum segment length
2. Traverse the array:
   - Update current segment length when encountering current maximum
   - Reset when encountering a new maximum or different value
   - Track the longest segment length
3. Return the maximum segment length

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(1) |

Slightly more efficient as it finds the maximum and longest segment in a single pass.

<!-- code: 2-single-pass-solution -->

<aside class="note">

**Implementation Note:** This approach is slightly more efficient as it finds the maximum and tracks segments in a single pass. However, both approaches have the same time complexity.

</aside>

## Frequently Asked Questions

<details>
<summary>1. Why is the maximum bitwise AND equal to the maximum element?</summary>

For any two numbers, a &amp; b ≤ min(a, b) ≤ max(a, b). Therefore, the bitwise AND of any subarray cannot exceed the maximum element in the array. The maximum element itself will have a bitwise AND equal to itself when taken alone.

</details>

<details>
<summary>2. Can we delete elements between two maximums?</summary>

No. The subarray has to be taken from the array as given. A smaller element between two maximums always breaks the run.

</details>

<details>
<summary>3. What if there are multiple maximum values?</summary>

Only occurrences next to each other form one subarray. The answer is the length of the longest such run, not the total number of maximums.

</details>

<details>
<summary>4. Why is the longest run of the maximum the answer?</summary>

Because the AND of a subarray equals the maximum only when every element equals the maximum. Any smaller element makes the AND smaller.

</details>

<details>
<summary>5. How does bitwise AND work with multiple numbers?</summary>

Bitwise AND of multiple numbers only keeps the bits that are set in all numbers. If any number misses a bit that's set in the maximum value, the result will be less than the maximum.

</details>

<details>
<summary>6. What's the time complexity of the optimal solution?</summary>

O(n) since we traverse the array twice: once to find the maximum and once to find its longest run.

</details>

<details>
<summary>7. Can we solve this in a single pass?</summary>

Yes, the second approach does this. When a new maximum appears, both the current and the best run length restart at 1.

</details>

<details>
<summary>8. How large can the input array be?</summary>

According to constraints, the array length can be up to 10^5, so O(n) solutions are required.

</details>

<details>
<summary>9. What if the array has negative numbers?</summary>

The constraint states that nums\[i\] ≥ 1, so negative numbers are not possible.

</details>

<details>
<summary>10. Why is this problem marked as medium difficulty?</summary>

The code is short, but you first have to see that the maximum AND is simply the maximum element.

</details>

<aside class="note">

**Final Insight:** This problem teaches an important lesson in bitwise operations and array manipulation. By recognizing that the maximum AND equals the maximum element, we arrive at an elegant O(n) solution that's both efficient and intuitive.

</aside>

## Related Problems

- [2348. Number of Zero-Filled Subarrays](/Leetcode/2348-number-of-zero-filled-subarrays.html): count subarrays that contain only zeros.
- [898. Bitwise ORs of Subarrays](/Leetcode/898-bitwise-ors-of-subarrays.html): collect the OR values of all subarrays.
- [2110. Number of Smooth Descent Periods of a Stock](/Leetcode/2110-smooth-descent-periods.html): count falling runs of prices.
- [3976. Maximum Subarray Sum After Multiplier](/Leetcode/3976-maximum-subarray-sum-after-multiplier.html): use the best subarray sum.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
