---
number: 1829
name: "Maximum XOR for Each Query - Optimized Solution"
title: "LeetCode 1829 | Maximum XOR for Each Query | Algopush"
description: "Solve LeetCode 1829 with C++, Java, and Python. Learn cumulative XOR and bit manipulation to maximize XOR for each query. Step-by-step guide."
level: "medium"
topics: ["Bit Manipulation", "Arrays", "Prefix Sum"]
sourceTopics: ["Bit Manipulation", "XOR", "Arrays", "Prefix Sum"]
companies: ["Google", "Amazon", "Microsoft"]
leetcode: "https://leetcode.com/problems/maximum-xor-for-each-query/"
published: "2025-04-29"
updated: "2026-12-26"
image: "/Leetcode/Images/1829.png"
imageAlt: "Maximum XOR for Each Query"
quick: {"ask": "You are given a sorted array and a number `maximumBit`. For each query, find the `k` below 2<sup>maximumBit</sup> that makes the XOR of all remaining numbers and `k` as large as possible, then remove the last number.", "answer": "The optimal solution uses cumulative XOR and bit manipulation to find the maximum XOR result efficiently. By recognizing that the optimal k is always (1 \\<\\< maximumBit) - 1 XOR cumulative\\_xor, we can avoid the nested loops of the brute force approach."}
recommended: 2
approaches: [{"heading": "Approach 1: Brute Force (TLE)", "name": "Brute Force", "note": "TLE", "time": "O(n² + n × 2<sup>maximumBit</sup>)", "space": "O(n)"}, {"heading": "Approach 2: Cumulative XOR with Bit Manipulation (Optimal)", "name": "Cumulative XOR with Bit Manipulation", "note": "Optimal", "time": "O(n)", "space": "O(n)"}, {"heading": "Approach 3: Prefix XOR (Alternative Optimal Solution)", "name": "Prefix XOR", "note": "Alternative Optimal Solution", "time": "O(n)", "space": "O(n)"}]
---

<aside class="tip">

**Pro Tip:** This problem combines XOR bit manipulation with cumulative operations, making it an excellent problem to master for coding interviews. The optimal solution runs in O(n) time with O(1) space.

</aside>

The problem "Maximum XOR for Each Query" (LeetCode 1829) requires us to find the maximum XOR result for each query on an array. Given a sorted array of non-negative integers and a maximumBit value, we need to determine the optimal k for each query that maximizes the XOR operation with the cumulative XOR of the array elements.

## Problem Statement

You are given a sorted array of non-negative integers `nums` and an integer `maximumBit`. You need to perform n queries (where n is the size of the array) where for each query:

1. Compute the XOR of all elements in the array up to the current position
2. Find a non-negative integer k (where 0 ≤ k \< 2<sup>maximumBit</sup>) that maximizes the XOR result
3. After each query, remove the last element from the array

### Constraints

- <code>1 ≤ nums.length ≤ 10<sup>5</sup></code>
- <code>0 ≤ nums\[i\] ≤ 2<sup>maximumBit</sup> - 1</code>
- `1 ≤ maximumBit ≤ 20`

## Problem Link

[View on LeetCode ↗](https://leetcode.com/problems/maximum-xor-for-each-query/)

### Example

<pre><code><b>Input:</b> nums = [0, 1, 1, 3], maximumBit = 2
<b>Output:</b> [0, 3, 2, 3]
<b>Explanation:</b>
Query 1: nums = [0,1,1,3], k = 0 → 0 XOR 1 XOR 1 XOR 3 XOR 0 = 3
Query 2: nums = [0,1,1], k = 3 → 0 XOR 1 XOR 1 XOR 3 = 3
Query 3: nums = [0,1], k = 2 → 0 XOR 1 XOR 2 = 3
Query 4: nums = [0], k = 3 → 0 XOR 3 = 3</code></pre>

<aside class="note">

**Note:** The key insight is that the optimal k is always (1 \<\< maximumBit) - 1 XOR cumulative\_xor, which flips all bits to maximize the result.

</aside>

## Approach 1: Brute Force (TLE)

The brute force approach checks every possible value of k for each query and calculates the XOR of all elements in the current array. While straightforward, this approach results in O(n² + n × 2<sup>maximumBit</sup>) time complexity, which is too slow for large inputs.

### Algorithm Steps

1. **Initialize** an empty result array
2. **Iterate** through each query (from last element to first)
3. **For each query**, compute the XOR of all elements in the current array
4. **Try all possible k values** from 0 to 2<sup>maximumBit</sup>-1
5. **Find the k** that maximizes the XOR result
6. **Add** the best k to the result array
7. **Remove** the last element from the array

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n² + n × 2<sup>maximumBit</sup>) | O(n) |

**Why it fails:** For n = 10<sup>5</sup> and maximumBit = 20, the number of operations would be 10<sup>5</sup> × (10<sup>5</sup> + 2<sup>20</sup>) ≈ 10<sup>11</sup>, which is way beyond what's acceptable.

### Implementation

<!-- code: 1-solution -->

<aside class="warning">

**Note:** This solution will result in Time Limit Exceeded (TLE) for large inputs due to its high time complexity.

</aside>

## Approach 2: Cumulative XOR with Bit Manipulation (Optimal)

The optimal solution uses cumulative XOR and bit manipulation to find the maximum XOR result efficiently. By recognizing that the optimal k is always (1 \<\< maximumBit) - 1 XOR cumulative\_xor, we can avoid the nested loops of the brute force approach.

### Key Insights

- The maximum possible XOR result is always (1 \<\< maximumBit) - 1
- The optimal k is (max\_value XOR cumulative\_xor)
- We can compute cumulative XOR in reverse order to reuse previous computations
- No need to try all possible k values - we can calculate the optimal k directly

### Algorithm Steps

1. **Compute** the maximum possible value: (1 \<\< maximumBit) - 1
2. **Initialize** the cumulative XOR to the XOR of the whole array, and create the result array
3. **Iterate** over the queries, starting with the whole array:
   - Read the cumulative XOR of the elements that remain
   - Calculate optimal k as (max\_value XOR cumulative\_xor)
   - XOR the last remaining element out of the cumulative XOR
4. **Return** the result array

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(n) |

**Explanation:** We only traverse the array once, and each XOR operation is O(1). The space is O(n) for the result array.

### Implementation

<!-- code: 2-solution -->

<aside class="tip">

**Why This Works:** The XOR operation has special properties where a ^ b ^ b = a. By XOR-ing with (max\_val ^ cumulative\_xor), we effectively set all bits to 1 in the maximum possible range, giving us the maximum possible result.

</aside>

## Approach 3: Prefix XOR (Alternative Optimal Solution)

This alternative solution computes the prefix XOR array first, then calculates the optimal k for each query. It's slightly different in implementation but has the same time complexity.

### Implementation

<!-- code: 3-solution -->

<aside class="note">

**Note:** This approach uses O(n) extra space for the prefix array, while the previous optimal solution uses only O(1) extra space beyond the result array.

</aside>

## Edge Cases and Special Considerations

When implementing solutions for this problem, consider these edge cases:

### 1. Single Element Array

<pre><code><b>Input:</b> nums = [5], maximumBit = 3
<b>Output:</b> [2]
Explanation: max_val = 7 (2^3-1), k = 7 XOR 5 = 2</code></pre>

### 2. All Elements Zero

<pre><code><b>Input:</b> nums = [0, 0, 0], maximumBit = 2
<b>Output:</b> [3, 3, 3]
Explanation: XOR is always 0, so k is always 3 (2^2-1)</code></pre>

### 3. Maximum Bit Value

<pre><code><b>Input:</b> nums = [1, 2, 3], maximumBit = 2
<b>Output:</b> [3, 0, 2]
<b>Explanation:</b> max_val = 3 (2^2-1), and the cumulative XORs are 0, 3 and 1</code></pre>

### 4. Large Input Size

<pre><code><b>Input:</b> nums = [1, 2, 3, ..., 100000], maximumBit = 20
<b>Output:</b> Array of 100000 elements
Must handle efficiently with O(n) solution</code></pre>

<aside class="warning">

**Important:** Always test with the upper constraint limits (n=10⁵) to ensure your solution handles large inputs efficiently.

</aside>

## Comparison of Approaches

| Approach | Time Complexity | Space Complexity | When to Use | Pros | Cons |
| --- | --- | --- | --- | --- | --- |
| Brute Force | O(n² + n × 2<sup>maximumBit</sup>) | O(n) | Small inputs only | Simple to understand | Fails for large n |
| Cumulative XOR | O(n) | O(n) | All cases, optimal | Most efficient | Requires bit manipulation insight |
| Prefix XOR | O(n) | O(n) | When prefix array is useful | Clear separation of steps | Uses extra space |

<aside class="tip">

**Interview Tip:** When you see XOR problems, always consider the properties of XOR (a ^ a = 0, a ^ 0 = a) and look for patterns that can help optimize the solution.

</aside>

## Frequently Asked Questions

<details>
<summary>1. Why does XOR with (1 << maximumBit) - 1 give the maximum result?</summary>

(1 \<\< maximumBit) - 1 creates a number with all bits set to 1 within the maximumBit range. XOR-ing with this value flips all bits of the original number, giving the maximum possible value in that bit range.

</details>

<details>
<summary>2. How does the cumulative XOR approach work in reverse?</summary>

By processing the array in reverse, we can build the cumulative XOR for each query efficiently. The XOR for nums\[0..i\] is the same as XOR(nums\[0..n-1\]) XOR XOR(nums\[i+1..n-1\]). This allows us to compute each query's XOR in constant time.

</details>

<details>
<summary>3. Can this problem be solved without bit manipulation?</summary>

While possible, it would be much less efficient. Bit manipulation allows us to compute the optimal k directly without trying all possibilities. Other approaches would likely result in higher time complexity.

</details>

<details>
<summary>4. What if the array wasn't sorted?</summary>

The solution doesn't depend on the array being sorted. The order of XOR operations doesn't matter (XOR is commutative and associative), so the approach works regardless of the array's order.

</details>

<details>
<summary>5. How would you modify the solution if we needed to keep the array intact?</summary>

You could make a copy of the array or use indices to track the current subarray without modifying the original array. The time and space complexity would remain the same.

</details>

<details>
<summary>6. Is the prefix XOR approach better than the cumulative XOR approach?</summary>

Both have O(n) time complexity. The prefix XOR approach uses slightly more space (O(n) vs O(1)) but may be more intuitive for some. The cumulative XOR approach is more space-efficient.

</details>

<details>
<summary>7. How does this problem relate to real-world applications?</summary>

XOR operations are fundamental in cryptography, error detection, and data compression. This problem demonstrates how to maximize XOR results efficiently, which is useful in encryption algorithms and checksum calculations.

</details>

<details>
<summary>8. What similar problems should I practice to master this pattern?</summary>

Recommended problems: 421 (Maximum XOR of Two Numbers in an Array), 1318 (Minimum Flips to Make a OR b Equal to c), 1442 (Count Triplets That Can Form Two Arrays of Equal XOR), and 1734 (Decode XORed Permutation).

</details>

<aside class="note">

**Final Thoughts:** This problem demonstrates the power of XOR bit manipulation and cumulative operations. The key insight is recognizing that the optimal k can be computed directly without exhaustive search. Mastering this pattern will help you solve many bit manipulation problems efficiently.

</aside>

## Related Problems

- [898. Bitwise ORs of Subarrays](/Leetcode/898-bitwise-ors-of-subarrays.html): collect the OR values of all subarrays.
- [1290. Convert Binary Number in a Linked List to Integer](/Leetcode/1290-convert-binary-number-in-linked-list-to-integer.html): read binary digits from a linked list.
- [2419. Longest Subarray With Maximum Bitwise AND](/Leetcode/2419-longest-subarray-with-maximum-bitwise-and.html): find the longest run of the largest value.
- [3882. Minimum XOR Path in a Grid](/Leetcode/3882-minimum-xor-path-in-a-grid.html): track every reachable XOR value in a grid.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
