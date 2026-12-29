---
number: 3392
name: "Count Subarrays of Length Three With a Condition"
title: "LeetCode 3392 | Count Subarrays of Length Three With Condition"
description: "Solve LeetCode 3392 with optimal approaches: Brute Force & Sliding Window. C++, Java, Python solutions with time/space complexity analysis."
level: "easy"
topics: ["Arrays", "Sliding Window"]
sourceTopics: ["Arrays", "Sliding Window"]
companies: ["Common in coding interviews"]
leetcode: "https://leetcode.com/problems/count-subarrays-of-length-three-with-a-condition/"
published: "2025-05-03"
updated: "2026-12-26"
image: "/components/MainImage1.png"
imageAlt: "Count Subarrays of Length Three With a Condition"
quick: {"ask": "Count the subarrays of length 3 where the sum of the first and third numbers is exactly half of the second.", "answer": "The brute force approach is the most straightforward solution, where we check every possible subarray of length 3 in the given array and count how many of them satisfy our condition."}
recommended: 1
approaches: [{"heading": "Approach 1: Brute Force Solution", "name": "Brute Force Solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Approach 2: Sliding Window Technique", "name": "Sliding Window Technique", "time": "O(n)", "space": "O(1)"}]
---

<aside class="tip">

**Pro Tip:** This problem is excellent for practicing the Sliding Window pattern, which is fundamental for many array manipulation problems in coding interviews.

</aside>

The problem "Count Subarrays of Length Three With a Condition" (LeetCode 3392) challenges us to find the number of subarrays of length 3 where the sum of the first and third elements equals exactly half of the second element. This problem tests our understanding of array traversal and condition checking, making it a great exercise for coding interview preparation.

## Problem Statement

Given an integer array `nums` of length `n`, where each element can be positive, negative, or zero, we need to find all subarrays of length 3 where the following condition holds true:

<aside class="note">

`nums[i] + nums[i+2] == nums[i+1] / 2`

</aside>

**Important Note:** "Exactly half" means no rounding. If the middle element is odd, its half is not an integer, so the condition can never hold. Multiplying both sides by 2 gives `2 * (nums[i] + nums[i+2]) == nums[i+1]`, which avoids integer division completely.

## Problem Link

[View on LeetCode ↗](https://leetcode.com/problems/count-subarrays-of-length-three-with-a-condition/)

### Example 1

<pre><code>
<b>Input:</b> nums = [1,2,1,4,1]
<b>Output:</b> 1
<b>Explanation:</b>
The subarray [1,4,1] satisfies the condition because:
1 (first) + 1 (third) = 2
4 (middle) / 2 = 2
Thus, 2 == 2, so this subarray is valid.
No other subarrays of length 3 satisfy this condition.
        </code></pre>

### Example 2

<pre><code>
<b>Input:</b> nums = [1,1,1]
<b>Output:</b> 0
<b>Explanation:</b>
The only subarray [1,1,1] doesn't satisfy the condition because:
1 + 1 = 2
1 / 2 = 0.5
2 ≠ 0.5, so this subarray is not valid.
        </code></pre>

<aside class="note">

**Edge Case Consideration:** Pay special attention to arrays with negative numbers and zeros, as they can lead to unexpected results if not handled properly.

</aside>

## Approach 1: Brute Force Solution

The brute force approach is the most straightforward solution, where we check every possible subarray of length 3 in the given array and count how many of them satisfy our condition.

### Algorithm Steps

1. **Initialize a counter** to zero to keep track of valid subarrays.
2. **Iterate through the array** from index 0 to `n-3` (inclusive).
3. **For each subarray** starting at index `i`, check if the condition `nums[i] + nums[i+2] == nums[i+1] / 2` is satisfied.
4. **Increment the counter** whenever the condition is met.
5. **Return the counter** as the final result.

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(1) |

**Explanation:** Although this is called a "brute force" solution, it's actually optimal for this problem since we must examine each subarray of length 3 exactly once. The time complexity is linear (O(n)) because we perform a constant amount of work for each of the n-2 subarrays.

### Multi-language Implementation

<!-- code: 1-solution -->

<aside class="note">

**Implementation Note:** All three versions compare `2 * (a + c)` with the middle element instead of dividing. With integer division, \[1,5,1\] would be counted by mistake, because 5 / 2 truncates to 2. This makes the code more precise and easier to understand.

</aside>

## Approach 2: Sliding Window Technique

While the brute force approach is already optimal for this specific problem, we can conceptualize it as a sliding window problem to demonstrate a pattern that's widely applicable to similar problems with variable window sizes.

### Algorithm Steps

1. **Initialize a counter** to zero and set the window size to 3.
2. **Slide the window** from the start to the end of the array.
3. **For each window position**, check if the condition is satisfied by the elements at the first, middle, and last positions.
4. **Increment the counter** whenever the condition is met.
5. **Return the counter** as the final result.

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(1) |

**Explanation:** The sliding window approach has the same time complexity as the brute force method (O(n)) because we're still examining each subarray of length 3 exactly once. The space complexity remains O(1) as we're only using a constant amount of additional space.

### Multi-language Implementation

<!-- code: 2-solution -->

<aside class="tip">

**When to Use Sliding Window:** While both approaches are equivalent for this problem, the sliding window pattern becomes essential for problems with variable window sizes or when we need to optimize certain window properties (like maximum sum, minimum length, etc.).

</aside>

## Edge Cases and Special Considerations

When implementing solutions for this problem, it's crucial to consider various edge cases that might affect the correctness of your code:

### 1. Minimum Length Array

When the array has exactly 3 elements:

<pre><code><b>Input:</b> [1, 4, 1]
<b>Output:</b> 1
2 * (1 + 1) = 4, which equals the middle element
<b>Input:</b> [4, 8, 4]
<b>Output:</b> 0
2 * (4 + 4) = 16, but the middle element is 8
<b>Input:</b> [1, 5, 1]
<b>Output:</b> 0
2 * (1 + 1) = 4, but the middle element is 5</code></pre>

### 2. Arrays with Negative Numbers

<pre><code><b>Input:</b> [-1, -4, -1]
<b>Output:</b> 1
2 * (-1 + -1) = -4, which equals the middle element
<b>Input:</b> [4, -8, 0]
<b>Output:</b> 0
2 * (4 + 0) = 8, but the middle element is -8</code></pre>

### 3. Arrays with Zero Values

<pre><code><b>Input:</b> [0, 0, 0]
<b>Output:</b> 1
2 * (0 + 0) = 0, which equals the middle element
<b>Input:</b> [1, 0, -1]
<b>Output:</b> 1
2 * (1 + -1) = 0, which equals the middle element</code></pre>

### 4. Large Numbers

The constraints limit every value to between -100 and 100, so the sum always fits in a 32-bit integer. If you reuse this code with values near the 32-bit limit, compute the sum in a 64-bit type.

<aside class="warning">

**Important:** Always test your solution with these edge cases to ensure correctness. The examples above show why comparing with multiplication is safer than dividing.

</aside>

## Comparison of Approaches

| Approach | Time Complexity | Space Complexity | When to Use | Pros | Cons |
| --- | --- | --- | --- | --- | --- |
| Brute Force | O(n) | O(1) | Simple problems with fixed window size | Easy to implement, straightforward logic | Not adaptable to variable window sizes |
| Sliding Window | O(n) | O(1) | Problems with variable window sizes or optimization needs | Conceptually clean, adaptable pattern | Slightly more complex for fixed-size windows |

<aside class="tip">

**Interview Tip:** Even though both approaches have the same complexity for this problem, interviewers often prefer candidates who can recognize and articulate the sliding window pattern, as it demonstrates knowledge of common algorithm design techniques.

</aside>

## Frequently Asked Questions

<details>
<summary>1. Why is the time complexity O(n) when we're checking subarrays?</summary>

Although we're checking subarrays, we're only examining each element a constant number of times (specifically, each element is part of exactly one subarray of length 3, except for the first two and last two elements). This results in linear time complexity relative to the input size.

</details>

<details>
<summary>2. Can this problem be extended to subarrays of variable length?</summary>

The current problem specifically asks for subarrays of length 3. For variable length subarrays, we would need a different approach, possibly involving prefix sums or more complex sliding window techniques depending on the exact condition we're checking.

</details>

<details>
<summary>3. How does integer division affect the solution's correctness?</summary>

Integer division drops the fractional part, so `a + c == b / 2` wrongly accepts some odd middle elements. For \[1,5,1\], 5 / 2 becomes 2 and the check passes, although half of 5 is 2.5. Using `2 * (a + c) == b` avoids this.

</details>

<details>
<summary>4. What's the space complexity of these solutions?</summary>

Both approaches use O(1) additional space because they only require a few variables to store the count and indices, regardless of the input size. No additional data structures are needed.

</details>

<details>
<summary>5. Can this problem be solved using recursion?</summary>

While possible, a recursive solution would be less efficient due to the overhead of function calls and would provide no advantage over the iterative approaches. Recursion is generally not suitable for this type of array traversal problem.

</details>

<details>
<summary>6. How would you modify the solution if the condition was different?</summary>

The structure would remain similar, but the condition check would change. For example, if the condition was "product of first and third equals middle", we would replace the addition and division with multiplication. The core algorithm pattern stays the same.

</details>

<details>
<summary>7. What's the best way to test this code?</summary>

Create test cases that cover: arrays of minimum length (3), arrays with all elements equal, arrays with negative numbers, arrays with zeros, and large arrays with maximum/minimum integer values. Also include cases where multiple subarrays satisfy the condition and cases where none do.

</details>

<details>
<summary>8. Is there a mathematical insight that could optimize this further?</summary>

For this specific problem, no further optimization is possible because we must examine each subarray to check the condition. The O(n) time complexity is already optimal. However, recognizing that we can rewrite the condition as `2*(a + c) == b` makes the code cleaner and avoids integer division issues.

</details>

<details>
<summary>9. How does this problem relate to real-world applications?</summary>

Patterns like this appear in signal processing (finding specific waveforms), financial analysis (identifying price patterns), and bioinformatics (locating DNA sequences). The sliding window technique is fundamental to many time-series analysis tasks.

</details>

<details>
<summary>10. Would this solution work for very large arrays (size > 10^6)?</summary>

Yes, the O(n) time complexity ensures the solution scales linearly with input size. For very large arrays, the constant factors become important, but this solution should perform well as it only performs simple arithmetic operations per element.

</details>

<aside class="note">

**Final Thoughts:** This problem serves as an excellent introduction to array manipulation and the sliding window pattern. While simple, it demonstrates important concepts that form the foundation for more complex problems in coding interviews and real-world applications.

</aside>

## Related Problems

- [2110. Number of Smooth Descent Periods of a Stock](/Leetcode/2110-smooth-descent-periods.html): count falling runs of prices.
- [2962. Count Subarrays Where Max Element Appears at Least K Times](/Leetcode/2962-count-subarrays-where-max-element-appears-at-least-k-times.html): count windows with enough copies of the maximum.
- [3432. Count Partitions with Even Sum Difference](/Leetcode/3432-count-partitions-with-even-sum-difference.html): split an array with prefix sums and parity.
- [4044. Count Good Cyclic Rotations](/Leetcode/4044-count-good-cyclic-rotations.html): slide a window over a circular array.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
