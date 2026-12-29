---
number: 2962
name: "Count Subarrays Where Max Element Appears at Least K Times"
title: "2962 Count Subarrays Where Max Element Appears at Least K Times"
description: "Solve LeetCode 2962 with C++, Java, and Python using sliding window technique. Count subarrays where max element appears at least k times."
level: "medium"
topics: ["Arrays", "Sliding Window", "Hashing"]
sourceTopics: ["Arrays", "Sliding Window", "Hash Map"]
companies: ["Google", "Amazon", "Meta"]
leetcode: "https://leetcode.com/problems/count-subarrays-where-max-element-appears-at-least-k-times/"
published: "2025-05-03"
updated: "2026-12-26"
image: "/Leetcode/Images/2962.png"
imageAlt: "Count Subarrays Where Max Element Appears at Least K Times"
quick: {"ask": "Given an integer array `nums` and a positive integer `k`, return the number of subarrays where the maximum element of `nums` appears at least `k` times in that subarray.", "answer": "The optimal solution uses a sliding window technique combined with a frequency map to track occurrences of the maximum element. This approach works by maintaining a window where the count of the maximum element is at least `k`."}
recommended: 2
approaches: [{"heading": "Approach 1: Brute Force (TLE)", "name": "Brute Force", "note": "TLE", "time": "O(n²)", "space": "O(1)"}, {"heading": "Approach 2: Sliding Window with Frequency Map (Optimal)", "name": "Sliding Window with Frequency Map", "note": "Optimal", "time": "O(n)", "space": "O(1)"}, {"heading": "Approach 3: Sliding Window with Map (Alternative Solution)", "name": "Sliding Window with Map", "note": "Alternative Solution", "time": "O(n)", "space": "O(1) or O(m)"}, {"heading": "Approach 4: Optimized Sliding Window (Without Map)", "name": "Optimized Sliding Window", "note": "Without Map", "time": "O(n)", "space": "O(1)"}, {"heading": "Approach 5: Index Tracking (Optimal Space)", "name": "Index Tracking", "note": "Optimal Space", "time": "O(n)", "space": "O(m) where m is count of max elements"}]
---

<aside class="tip">

**Pro Tip:** This problem combines sliding window technique with frequency counting, making it an excellent problem to master for coding interviews. The optimal solution runs in O(n) time with O(1) space.

</aside>

The problem "Count Subarrays Where Max Element Appears at Least K Times" (LeetCode 2962) requires us to count the number of subarrays where the maximum element of the array appears at least `k` times in that subarray. This problem tests our ability to efficiently count subarrays that meet specific frequency conditions.

## Problem Statement

Given an integer array `nums` and a positive integer `k`, return the number of subarrays where the maximum element of `nums` appears at least `k` times in that subarray.

A subarray is a contiguous sequence of elements within an array.

### Constraints

- <code>1 ≤ nums.length ≤ 10<sup>5</sup></code>
- <code>1 ≤ nums\[i\] ≤ 10<sup>6</sup></code>
- <code>1 ≤ k ≤ 10<sup>5</sup></code>

## Problem Link

[View on LeetCode ↗](https://leetcode.com/problems/count-subarrays-where-max-element-appears-at-least-k-times/)

### Example 1

<pre><code><b>Input:</b> nums = [1,3,2,3,3], k = 2
<b>Output:</b> 6
<b>Explanation:</b>
The subarrays that contain the element 3 (which is the maximum) at least 2 times are:
- [1,3,2,3] → contains 3 twice
- [1,3,2,3,3] → contains 3 three times
- [3,2,3] → contains 3 twice
- [3,2,3,3] → contains 3 three times
- [2,3,3] → contains 3 twice
- [3,3] → contains 3 twice</code></pre>

### Example 2

<pre><code><b>Input:</b> nums = [1,4,2,1], k = 3
<b>Output:</b> 0
<b>Explanation:</b>
No subarray contains the maximum element (4) at least 3 times.</code></pre>

<aside class="note">

**Note:** The maximum element of the array will appear in all valid subarrays, so we can focus on counting occurrences of just the maximum element.

</aside>

## Approach 1: Brute Force (TLE)

The brute force approach checks every possible subarray and counts how many times the maximum element appears in each. While straightforward, this approach results in O(n²) time complexity, which is too slow for the upper constraint of n ≤ 10⁵.

### Algorithm Steps

1. **Find** the maximum element in the array
2. **Initialize** a counter to zero
3. **Iterate** through all possible starting indices
4. **For each starting index**, expand the subarray to the right
5. **Count** occurrences of max element in current subarray
6. **Increment** counter if count ≥ k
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

## Approach 2: Sliding Window with Frequency Map (Optimal)

The optimal solution uses a sliding window technique combined with a frequency map to track occurrences of the maximum element. This approach works by maintaining a window where the count of the maximum element is at least `k`.

### Key Insights

- First find the maximum element in the array (only need to do this once)
- Use a sliding window to track subarrays containing the max element
- When the count of max element reaches `k`, all subarrays ending at current right pointer and starting from current left pointer to any previous valid position will be valid
- Use a frequency map to efficiently track counts of elements in the current window

### Algorithm Steps

1. **Find** the maximum element in the array
2. **Initialize** left pointer, count, and result to 0
3. **Initialize** a frequency map (or just track count of max element)
4. **Iterate** with right pointer from 0 to n-1:
   - Update frequency of current element
   - If current element is max, update max count
   - While max count ≥ k:
     - Add all valid subarrays ending at right pointer to result
     - Move left pointer forward and adjust counts
5. **Return** the total count

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(1) |

**Explanation:** Each element is processed exactly twice (added once when window expands and removed once when window contracts), resulting in O(n) time complexity. We only need constant space to track the count of the maximum element.

### Implementation

<!-- code: 2-solution -->

<aside class="tip">

**Why This Works:** For each right pointer, when we have at least k occurrences of the max element, all subarrays ending at right with start ≥ left are valid. There are exactly (n - right) such subarrays for each valid window.

</aside>

## Approach 3: Sliding Window with Map (Alternative Solution)

This alternative solution uses a map to track all elements in the current window, but still focuses on the count of the maximum element. It's slightly more general but has the same time complexity.

### Implementation

<!-- code: 3-solution -->

<aside class="note">

**Note:** While this solution uses a map, it's still O(n) time complexity because each element is processed exactly twice. However, the previous solution is more efficient in practice since it only tracks the count of the maximum element.

</aside>

## Edge Cases and Special Considerations

When implementing solutions for this problem, consider these edge cases:

### 1. All Elements Same

<pre><code><b>Input:</b> nums = [3,3,3,3], k = 2
<b>Output:</b> 6
All subarrays of length ≥2 contain the max element (3) at least twice:
[3,3], [3,3], [3,3], [3,3,3], [3,3,3], [3,3,3,3]</code></pre>

### 2. Single Element Array

<pre><code><b>Input:</b> nums = [5], k = 1
<b>Output:</b> 1 (the single element subarray contains max once)
<b>Input:</b> nums = [5], k = 2
<b>Output:</b> 0 (can't have count ≥2 in single element array)</code></pre>

### 3. Max Element Appears a Few Times

<pre><code><b>Input:</b> nums = [1,2,1,2], k = 1
<b>Output:</b> 8 (10 subarrays in total, and only [1] and [1] do not contain a 2)
<b>Input:</b> nums = [1,2,1,2], k = 2
<b>Output:</b> 2 ([2,1,2] and [1,2,1,2])
<b>Input:</b> nums = [1,2,1,2], k = 3
<b>Output:</b> 0 (the max element 2 appears only twice)</code></pre>

### 4. Large k Value

<pre><code><b>Input:</b> nums = [1,1,1,...,1] (10<sup>5</sup> elements), k = 10<sup>5</sup>
<b>Output:</b> 1 (only the full array has count = k)</code></pre>

<aside class="warning">

**Important:** Always test with the upper constraint limits (n=10⁵) to ensure your solution handles large inputs efficiently.

</aside>

## Approach 4: Optimized Sliding Window (Without Map)

This is the most efficient implementation of the sliding window approach that doesn't require any additional space for a map. It simply tracks the count of the maximum element in the current window.

### Key Insights

- Only need to track count of the maximum element, not all elements
- When max\_count reaches k, all subarrays ending at current right and starting from current left are valid
- No need for extra space - just maintain a counter for max element

### Algorithm Steps

1. **Find** the maximum element in the array
2. **Initialize** left pointer, max\_count, and result count to 0
3. **Iterate** with right pointer from 0 to n-1:
   - If current element is max, increment max\_count
   - While max\_count ≥ k:
     - Add (n - right) to count (all valid subarrays ending at right)
     - If left element is max, decrement max\_count
     - Move left pointer forward
4. **Return** the total count

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(1) |

<aside class="tip">

**Optimal Solution:** This is the most space-efficient solution as it only requires constant extra space beyond the input array.

</aside>

### Implementation

<!-- code: 4-solution -->

<aside class="note">

**Performance Note:** This solution is optimal in both time (O(n)) and space (O(1)) complexity. It's the recommended approach for this problem as it doesn't require any additional data structures.

</aside>

## Approach 5: Index Tracking (Optimal Space)

This approach tracks the indices of all occurrences of the maximum element, then calculates valid subarrays by leveraging these indices. It provides an alternative way to solve the problem with O(n) time and O(m) space (where m is the count of max elements).

### Key Insights

- Store all indices where the maximum element appears
- For each occurrence after the k-th one, calculate valid subarrays using the (i-k)th index
- Efficiently counts subarrays without maintaining a sliding window

### Algorithm Steps

1. **Find** the maximum element in the array
2. **Initialize** an empty list to store indices of max elements
3. **Initialize** count to 0
4. **Iterate** through the array:
   - When encountering the max element, record its index
   - If we have at least k occurrences:
     - The valid starting points are from 0 to the (i-k)th occurrence index + 1
     - Add these starting points to the count
5. **Return** the total count

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(m) where m is count of max elements |

<aside class="tip">

**When to Use:** This approach is useful when you need to track specific positions of the max element for other calculations. While it uses O(m) space, it can be more intuitive for some variations of this problem.

</aside>

### Implementation

<!-- code: 5-solution -->

<aside class="note">

**Note:** While this approach uses O(m) space, it's still efficient as m ≤ n. The sliding window approach (Approach 4) remains the most space-efficient with O(1) space.

</aside>

## Comparison of Approaches

| Approach | Time Complexity | Space Complexity | When to Use | Pros | Cons |
| --- | --- | --- | --- | --- | --- |
| Brute Force | O(n²) | O(1) | Small inputs (n \< 1000) | Simple to implement | Fails for large n |
| Sliding Window (Count) | O(n) | O(1) | All cases, optimal | Most efficient | Requires insight |
| Sliding Window (Map) | O(n) | O(1) or O(m) | When tracking multiple elements | More general | Slightly more overhead |
| Optimized Sliding Window | O(n) | O(1) | Best for this problem | Most space-efficient | Only tracks single element |
| Index Tracking | O(n) | O(m) | When positions are needed | Intuitive counting | Uses more space |

<aside class="tip">

**Interview Tip:** When you see subarray problems with frequency conditions, first consider if you can use a sliding window with simple counting (without a map) for maximum efficiency. This approach works well when you only need to track one specific element's frequency.

</aside>

## Frequently Asked Questions

<details>
<summary>1. Why does the sliding window approach work for this problem?</summary>

The sliding window approach works because we're dealing with contiguous subarrays and need to maintain a count of the maximum element. As we expand the window, we can track the count of the max element, and when it reaches k, we know all larger windows ending at the current position will also satisfy the condition. This allows us to efficiently count valid subarrays without checking every possibility.

</details>

<details>
<summary>2. How does the count += (n - right) work in the optimal solution?</summary>

When we have a window where the count of max element is ≥ k, all subarrays that: <ul>
<li>Start at any position from left to current position</li>
<li>End at current right position and extend to the end of array</li>
</ul> will be valid. There are exactly (n - right) such subarrays for each valid window position.

</details>

<details>
<summary>3. Can this problem be solved using prefix sums?</summary>

Prefix sums alone wouldn't help directly with counting frequency conditions. However, you could combine prefix sums with binary search for an O(n log n) solution, but the sliding window approach is more efficient for this problem with O(n) time complexity.

</details>

<details>
<summary>4. What if the array contains multiple maximum elements?</summary>

The problem specifies "the maximum element of nums" (singular), implying there's a single maximum value. If there were multiple max values with the same value, the solution still works as we're counting occurrences of that maximum value.

</details>

<details>
<summary>5. How would you modify the solution if we needed exactly k occurrences?</summary>

You would change the condition from `>= k` to `== k` and adjust the counting logic accordingly. You might need to track the positions of max elements to count subarrays where the count equals k exactly.

</details>

<details>
<summary>6. Is the map-based solution better than the count-based one?</summary>

The count-based solution is more efficient in practice since it only tracks the count of the max element (O(1) space). The map-based solution is more general but has slightly more overhead. For this specific problem, the count-based solution is preferred.

</details>

<details>
<summary>7. How does this problem relate to real-world applications?</summary>

Similar algorithms are used in data analysis for finding patterns in time-series data, such as identifying periods where a certain threshold is exceeded. It's also useful in quality control for detecting runs of maximum values in manufacturing processes.

</details>

<details>
<summary>8. What similar problems should I practice to master this pattern?</summary>

Recommended problems: 713 (Subarray Product Less Than K), 904 (Fruit Into Baskets), 1004 (Max Consecutive Ones III), 1358 (Number of Substrings Containing All Three Characters), and 2302 (Count Subarrays With Score Less Than K). These all use variations of the sliding window technique.

</details>

<aside class="note">

**Final Thoughts:** This problem demonstrates the power of the sliding window technique for counting subarrays that meet specific conditions. The key insight is recognizing that we only need to track the count of the maximum element and can efficiently count valid subarrays when the condition is met. Mastering this pattern will help you solve many array manipulation problems efficiently.

</aside>

## Related Problems

- [2799. Count Complete Subarrays in an Array](/Leetcode/2799-count-complete-subarrays-in-an-array.html): count subarrays that contain every distinct value.
- [2302. Count Subarrays With Score Less Than K](/Leetcode/2302-count-subarrays-with-score-less-than-k.html): count subarrays with a window over a score.
- [3392. Count Subarrays of Length Three With Condition](/Leetcode/3392-count-subarrays-of-length-three-with-condition.html): test every window of length three.
- [3960. Frequency Balance Subarray](/Leetcode/3960-frequency-balance-subarray.html): compare value counts inside subarrays.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
