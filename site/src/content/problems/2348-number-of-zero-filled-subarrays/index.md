---
number: 2348
name: "Number of Zero-Filled Subarrays"
title: "2348: Number of Zero-Filled Subarrays | Array Counting"
description: "Learn efficient approaches to count zero-filled subarrays with detailed explanations, complexity analysis, and multiple code solutions."
level: "medium"
topics: ["Arrays", "Mathematics", "Hashing"]
sourceTopics: ["Array", "Math", "Counting"]
companies: ["Google", "Amazon", "Microsoft"]
leetcode: "https://leetcode.com/problems/number-of-zero-filled-subarrays/"
published: "2025-08-19"
updated: "2026-12-26"
image: "/Leetcode/Images/2348.png"
imageAlt: "Number of Zero-Filled Subarrays visualization"
quick: {"ask": "Given an integer array `nums`, return the number of **subarrays** filled with `0`.", "answer": "Traverse the array while maintaining a count of consecutive zeros. For each zero encountered, increment the count and add it to the result.", "insight": "For a consecutive sequence of k zeros, the number of zero-filled subarrays is k\\*(k+1)/2"}
recommended: 1
approaches: [{"heading": "Approach 1: Consecutive Zero Counting (Optimal)", "name": "Consecutive Zero Counting", "note": "Optimal", "time": "O(n)", "space": "O(1)"}, {"heading": "Approach 2: Mathematical Formula", "name": "Mathematical Formula", "time": "O(n)", "space": "O(1)"}, {"heading": "Approach 3: Two Pointers", "name": "Two Pointers", "time": "O(n)", "space": "O(1)"}]
---

<aside class="tip">

**Pro Tip:** The key insight is that for a consecutive sequence of k zeros, the number of zero-filled subarrays ending at the current position is equal to the length of the current consecutive zeros.

</aside>

## Problem Statement

Given an integer array `nums`, return the number of **subarrays** filled with `0`. A subarray is a contiguous non-empty sequence of elements within an array.

<div class="cards">

<div class="card">

#### Example 1

**Input:** nums = \[1,3,0,0,2,0,0,4\]

**Output:** 6

**Explanation:** There are 4 occurrences of \[0\] as a subarray. There are 2 occurrences of \[0,0\] as a subarray.

</div>

<div class="card">

#### Example 2

**Input:** nums = \[0,0,0,2,0,0\]

**Output:** 9

**Explanation:** 5 occurrences of \[0\], 3 occurrences of \[0,0\], and 1 occurrence of \[0,0,0\].

</div>

<div class="card">

#### Example 3

**Input:** nums = \[2,10,2019\]

**Output:** 0

**Explanation:** There is no subarray filled with 0.

</div>

</div>

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/number-of-zero-filled-subarrays/)

</aside>

## Key Insight

The solution relies on these crucial observations:

1. For a consecutive sequence of k zeros, the number of zero-filled subarrays is k\*(k+1)/2
2. We can count subarrays ending at each position by maintaining a running count of consecutive zeros
3. Each time we encounter a zero, the number of subarrays ending at that position is equal to the current consecutive zero count
4. This approach allows us to solve the problem in a single pass with constant space

<aside class="warning">

**Important:** The constraint 1 ≤ nums.length ≤ 10^5 requires an O(n) time solution for efficiency.

</aside>

## Approach 1: Consecutive Zero Counting (Optimal)

Traverse the array while maintaining a count of consecutive zeros. For each zero encountered, increment the count and add it to the result.

### Algorithm Steps

1. Initialize `result = 0` and `consecutiveZeros = 0`
2. Iterate through each element in the array:
   - If the element is zero, increment `consecutiveZeros` and add it to `result`
   - If the element is non-zero, reset `consecutiveZeros` to 0
3. Return the result

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(1) |

Linear time since we traverse the array once, constant space as we only use a few variables.

<!-- code: 1-consecutive-zero-counting -->

<aside class="note">

**Efficiency:** This approach runs in O(n) time with O(1) space, making it optimal for the problem constraints.

</aside>

## Approach 2: Mathematical Formula

Identify all contiguous segments of zeros and apply the formula n\*(n+1)/2 for each segment.

### Algorithm Steps

1. Initialize `result = 0` and `currentLength = 0`
2. Iterate through the array:
   - If element is zero, increment `currentLength`
   - If element is non-zero and `currentLength > 0`, add `currentLength*(currentLength+1)/2` to result and reset `currentLength`
3. After the loop, add any remaining segment of zeros
4. Return the result

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(1) |

<!-- code: 2-mathematical-formula -->

<aside class="note">

**Advantage:** This approach explicitly shows the mathematical formula being applied, making it easier to understand the underlying pattern.

</aside>

## Approach 3: Two Pointers

Use two pointers to identify contiguous segments of zeros and calculate subarrays for each segment.

### Algorithm Steps

1. Initialize `result = 0` and `left = 0`
2. Iterate `right` pointer from 0 to n-1:
   - If `nums[right] != 0`, move `left` to `right + 1`
   - If `nums[right] == 0`, add `(right - left + 1)` to result
3. Return the result

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(1) |

<!-- code: 3-two-pointers-approach -->

<aside class="note">

**Pattern Recognition:** This approach uses the sliding window technique to identify contiguous segments of zeros, which is a common pattern for subarray problems.

</aside>

## Edge Cases and Testing

### 1. All Zeros

```text
Input: [0,0,0,0,0] → Output: 15
Explanation: 5 single zeros, 4 pairs, 3 triplets, 2 quadruplets, 1 quintuplet
5+4+3+2+1 = 15
```

### 2. No Zeros

```text
Input: [1,2,3,4,5] → Output: 0
```

### 3. Mixed Zeros and Non-Zeros

```text
Input: [0,1,0,0,2,0,0,0] → Output: 10
Segments of zeros:
- index 0: length 1 → 1 subarray
- indices 2-3: length 2 → 3 subarrays
- indices 5-7: length 3 → 6 subarrays
Total: 1 + 3 + 6 = 10
```

### 4. Single Zero

```text
Input: [0] → Output: 1
```

### 5. Zeros at Beginning and End

```text
Input: [0,0,1,2,0,3,0,0] → Output: 7
Segments of zeros:
- indices 0-1: length 2 → 3 subarrays
- index 4: length 1 → 1 subarray
- indices 6-7: length 2 → 3 subarrays
Total: 3 + 1 + 3 = 7
```

<aside class="warning">

**Important:** Always test with various patterns of zeros to ensure the algorithm handles all cases correctly.

</aside>

## Detailed Explanation

The problem requires counting all contiguous subarrays that contain only zeros. The key insight is recognizing that:

<div class="grid-container">
<div class="grid-item zero-element">0</div>
<div class="grid-item zero-element">0</div>
<div class="grid-item zero-element">0</div>
<div class="grid-item non-zero">5</div>
<div class="grid-item zero-element">0</div>
<div class="grid-item zero-element">0</div>
</div>

For a contiguous segment of k zeros, the number of zero-filled subarrays is given by the formula k\*(k+1)/2. This is because:

- There are k subarrays of length 1
- There are k-1 subarrays of length 2
- ...
- There is 1 subarray of length k

This sums to k + (k-1) + ... + 1 = k\*(k+1)/2.

The optimal solution (Approach 1) uses a clever observation: when we encounter a zero, the number of new subarrays ending at this position is equal to the current length of consecutive zeros. This avoids needing to calculate the formula explicitly for each segment.

For example, consider the array \[0, 0, 0\]:

- At index 0: count=1, result=1 (subarray: \[0\])
- At index 1: count=2, result=1+2=3 (subarrays: \[0\], \[0,0\] ending at index 1)
- At index 2: count=3, result=3+3=6 (subarrays: \[0\], \[0,0\], \[0,0,0\] ending at index 2)

This approach efficiently accumulates the result in a single pass with constant space, making it optimal for the problem constraints.

<aside class="tip">

**Why it works:** Each new zero in a contiguous segment creates new subarrays ending at that position, with the count equal to the current segment length.

</aside>

## FAQs

<details>
<summary>1. Why does the formula k*(k+1)/2 work for counting subarrays?</summary>

For a contiguous segment of k zeros, the number of subarrays is the sum of the first k natural numbers: 1 + 2 + 3 + ... + k = k\*(k+1)/2. This counts all possible contiguous subarrays within the segment.

</details>

<details>
<summary>2. What is the time complexity of the optimal solution?</summary>

The optimal solution runs in O(n) time, where n is the length of the input array, as it processes each element exactly once.

</details>

<details>
<summary>3. What is the space complexity of the optimal solution?</summary>

The space complexity is O(1) as it only uses a constant number of variables regardless of the input size.

</details>

<details>
<summary>4. How does the optimal approach avoid double-counting subarrays?</summary>

The optimal approach counts subarrays ending at each position exactly once. Since each subarray has a unique ending position, there's no double-counting.

</details>

<details>
<summary>5. Can this problem be solved using prefix sums?</summary>

Yes, but it would be less efficient. You could create a prefix sum array of zeros and then use two loops to find all subarrays with sum zero, but this would be O(n²) time.

</details>

<details>
<summary>6. What is the advantage of Approach 1 over Approach 2?</summary>

Approach 1 is more efficient as it doesn't require explicit calculation of the formula for each segment. It accumulates the result in a single pass without needing to reset and calculate segment by segment.

</details>

<details>
<summary>7. How would you handle very large arrays?</summary>

The optimal solution already handles large arrays efficiently with O(n) time and O(1) space. For extremely large arrays (billions of elements), the solution would still be efficient.

</details>

<details>
<summary>8. Can this solution be extended to count subarrays with other specific values?</summary>

Yes, the same approach can be used to count subarrays filled with any specific value by changing the condition from `num == 0` to `num == target`.

</details>

<details>
<summary>9. What if the array contains negative numbers?</summary>

The problem states that the array contains integers, which can be negative. However, we're only counting subarrays filled with zeros, so negative numbers are treated the same as positive non-zero numbers - they reset the consecutive zero count.

</details>

<details>
<summary>10. How does the two-pointer approach work?</summary>

The two-pointer approach maintains a left pointer that marks the start of the current contiguous segment of zeros. For each zero, the number of subarrays ending at that position is `(right - left + 1)`.

</details>

## Related Problems

- [2110. Number of Smooth Descent Periods of a Stock](/Leetcode/2110-smooth-descent-periods.html): count falling runs of prices.
- [2419. Longest Subarray With Maximum Bitwise AND](/Leetcode/2419-longest-subarray-with-maximum-bitwise-and.html): find the longest run of the largest value.
- [2302. Count Subarrays With Score Less Than K](/Leetcode/2302-count-subarrays-with-score-less-than-k.html): count subarrays with a window over a score.
- [4066. Maximum Equal Adjacent Pairs After at Most One Replacement](/Leetcode/4066-maximum-equal-adjacent-pairs-after-at-most-one-replacement.html): count equal neighbours after one change.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
