---
number: 898
name: "Bitwise ORs of Subarrays"
title: "LeetCode 898 | Bitwise ORs of Subarrays"
description: "Efficient O(n log max) solution using dynamic programming with sets. Learn multiple methods to solve the distinct bitwise ORs problem with detailed implementations."
level: "medium"
topics: ["Arrays", "Dynamic Programming", "Bit Manipulation"]
sourceTopics: ["Array", "Dynamic Programming", "Bit Manipulation"]
companies: ["Google", "Amazon", "Microsoft"]
leetcode: "https://leetcode.com/problems/bitwise-ors-of-subarrays/"
published: "2025-07-31"
updated: "2026-12-26"
image: "/Leetcode/Images/898.png"
imageAlt: "Bitwise OR visualization"
quick: {"ask": "Given an integer array `arr`, return the number of distinct bitwise ORs of all non-empty subarrays.", "answer": "This approach leverages the insight that the number of distinct OR values for subarrays ending at index i is bounded by O(log(max\\_value)).", "insight": "The number of distinct OR values for subarrays ending at index i is bounded by O(log(max\\_value))"}
recommended: 2
approaches: [{"heading": "Brute Force Approach (TLE)", "name": "Brute Force Approach", "note": "TLE", "time": "O(n²)", "space": "O(n²)"}, {"heading": "Optimal Approach: Dynamic Programming with Sets", "name": "Dynamic Programming with Sets", "note": "Optimal", "time": "O(n log max)", "space": "O(n log max)"}, {"heading": "Optimized Approach: Early Termination", "name": "Early Termination", "note": "Optimized", "time": "O(n log max)", "space": "O(n log max)"}]
---

<aside class="tip">

**Pro Tip:** For bitwise OR problems, remember that each element can add at most one new bit. The number of distinct OR values grows logarithmically with the maximum element value.

</aside>

## Problem Statement

Given an integer array `arr`, return the number of distinct bitwise ORs of all non-empty subarrays.

A subarray is a contiguous non-empty sequence of elements within the array. The bitwise OR of a subarray is the bitwise OR of all integers in that subarray.

<div class="cards">

<div class="card">

#### Example 1

**Input:** arr = \[0\]

**Output:** 1

**Explanation:** Only one subarray \[0\] with OR value 0.

</div>

<div class="card">

#### Example 2

**Input:** arr = \[1,1,2\]

**Output:** 3

**Explanation:** Distinct OR values: 1 (from \[1\]), 1 (from \[1\]), 2 (from \[2\]), 1 (from \[1,1\]), 3 (from \[1,2\]), 3 (from \[1,1,2\])

</div>

<div class="card">

#### Example 3

**Input:** arr = \[1,2,4\]

**Output:** 6

**Explanation:** Distinct OR values: 1, 2, 4, 3 (1\|2), 5 (1\|4), 6 (2\|4), 7 (1\|2\|4)

</div>

</div>

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/bitwise-ors-of-subarrays/)

</aside>

## Key Insight

The solution relies on two crucial observations:

1. The number of distinct OR values for subarrays ending at index i is bounded by O(log(max\_value))
2. We can efficiently compute these values using dynamic programming and set operations

<aside class="warning">

**Important:** The brute force approach (O(n²)) becomes infeasible for large arrays (n ≤ 50,000). We need an O(n log max) solution.

</aside>

## Brute Force Approach (TLE)

This approach generates every possible subarray and computes its bitwise OR:

### Algorithm Steps

1. Initialize an empty set to store distinct ORs
2. For each starting index i:
   - Initialize current OR to 0
   - For each ending index j from i to end:
     - Compute OR = OR \| arr\[j\]
     - Add OR to the set
3. Return the size of the set

### Why It Fails (TLE)

For an array of size n, there are O(n²) subarrays. When n = 50,000, this results in 1.25 billion operations, which is computationally infeasible.

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n²) | O(n²) |

<!-- code: 1-brute-force-solution-tle -->

<aside class="danger">

**Warning:** This solution will time out for large inputs (n \> 1000) due to its O(n²) complexity.

</aside>

## Optimal Approach: Dynamic Programming with Sets

This approach leverages the insight that the number of distinct OR values for subarrays ending at index i is bounded by O(log(max\_value)).

### Algorithm Steps

1. Initialize two sets: `all_ors` (global) and `current` (ORs ending at current index)
2. For each number in array:
   - Create a new temporary set
   - Add current number to temporary set
   - For each value in previous set, OR with current number and add to temporary set
   - Set `current` to temporary set
   - Add all values from `current` to `all_ors`
3. Return size of `all_ors`

### Why This Works

Each step only considers ORs from the previous index, and the set size is bounded by O(log(max\_value)). This reduces time complexity to O(n log max).

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n log max) | O(n log max) |

Where max is the maximum element in the array (log max is about 30-32 for integers).

<!-- code: 2-optimal-solution -->

<aside class="note">

**Implementation Note:** This solution efficiently handles large inputs by leveraging the logarithmic bound on distinct OR values.

</aside>

## Optimized Approach: Early Termination

This improvement adds early termination when no new bits are added.

### Algorithm Steps

1. Same as optimal approach, but track previous OR value
2. If current set equals previous set, break early

### Why This Helps

For arrays with large identical values, we can terminate early once no new OR values are generated.

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n log max) | O(n log max) |

Same worst-case, but better for certain inputs.

<!-- code: 3-optimized-with-early-termination -->

<aside class="note">

**Implementation Note:** This optimization helps for arrays with long sequences of identical values but doesn't improve worst-case complexity.

</aside>

## Edge Cases and Testing

### 1. All Zeros

```text
Input: [0,0,0] → Output: 1
Explanation: Only OR value is 0
```

### 2. Increasing Powers of Two

```text
Input: [1,2,4,8] → Output: 10
Explanation: OR values: 1,2,4,8,3,6,12,7,14,15
```

### 3. All Identical Values

```text
Input: [3,3,3] → Output: 1
Explanation: Only OR value is 3
```

### 4. Mixed Values

```text
Input: [1,3,5] → Output: 4
Explanation: [1]=1, [3]=3, [5]=5, [1,3]=3, [3,5]=7, [1,3,5]=7 → distinct values {1,3,5,7}
```

### 5. Large Input (50,000 elements)

```text
Optimal solution handles in milliseconds
Brute force would take hours
```

<aside class="danger">

**Warning:** Always test with worst-case inputs (large array with increasing powers of two) to ensure efficiency.

</aside>

## Related Topics Explained

### Array

An array is a fundamental data structure consisting of a collection of elements identified by indices. In this problem:

- We work with contiguous subarrays (sequences of adjacent elements)
- Key operations: iteration, indexing, subarray extraction
- Efficient traversal is crucial for optimal solutions

### Dynamic Programming

Dynamic programming solves complex problems by breaking them into simpler subproblems and storing their solutions:

- We build solutions incrementally (subarray by subarray)
- Optimal solution uses DP by storing ORs from previous index
- Avoids recomputation through state preservation

### Bit Manipulation

Bit manipulation involves direct bit-level operations:

- Bitwise OR combines bits (1 if either operand has 1)
- Key properties: monotonic (ORs only add bits), bounded by word size
- Efficient bit operations enable logarithmic bounds

<aside class="note">

**Final Insight:** This problem beautifully combines array traversal, dynamic programming state management, and bit manipulation properties to achieve an efficient solution where brute force fails.

</aside>

## Related Problems

- [1829. Maximum XOR for Each Query](/Leetcode/1829-maximum-xor-for-each-query.html): combine prefix XOR with a bit mask.
- [2419. Longest Subarray With Maximum Bitwise AND](/Leetcode/2419-longest-subarray-with-maximum-bitwise-and.html): find the longest run of the largest value.
- [3882. Minimum XOR Path in a Grid](/Leetcode/3882-minimum-xor-path-in-a-grid.html): track every reachable XOR value in a grid.
- [4089. Count Subarrays With Loose Bounds](/Leetcode/4089-count-subarrays-with-loose-bounds.html): count subarrays with a running value.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
