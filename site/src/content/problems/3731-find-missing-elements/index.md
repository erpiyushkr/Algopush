---
number: 3731
name: "Find Missing Elements"
title: "LeetCode 3731: Find Missing Elements | Algopush"
description: "Learn how to solve Find Missing Elements problem with multiple approaches. Code in C++, Java, Python with detailed explanations and complexity analysis."
level: "easy"
topics: ["Arrays", "Hashing", "Sorting"]
sourceTopics: ["Array", "Hash Table", "Sorting"]
companies: ["Google", "Amazon", "Microsoft"]
leetcode: "https://leetcode.com/problems/find-missing-elements/"
published: "2025-08-09"
updated: "2025-08-09"
image: "/Leetcode/Images/3731.png"
imageAlt: "Find Missing Elements visualization"
quick: {"ask": "Given an integer array `nums` of unique integers, find all missing integers in the range between the smallest and largest elements.", "answer": "Use a hash set to store all numbers for O(1) lookups, then iterate through the range to find missing numbers.", "insight": "The smallest and largest elements are always present in the array"}
recommended: 1
approaches: [{"heading": "Approach 1: Hash Set (Optimal)", "name": "Hash Set", "note": "Optimal", "time": "O(n)", "space": "O(n)"}, {"heading": "Approach 2: Sorting and Linear Scan", "name": "Sorting and Linear Scan", "time": "O(n log n)", "space": "O(1)"}, {"heading": "Approach 3: Boolean Array", "name": "Boolean Array", "time": "O(n)", "space": "O(range)"}]
---

<aside class="tip">

**Pro Tip:** The key insight is that we only need to check numbers between the minimum and maximum values in the array, since the smallest and largest elements are guaranteed to be present.

</aside>

## Problem Statement

Given an integer array `nums` of unique integers, find all missing integers in the range between the smallest and largest elements. The smallest and largest elements are guaranteed to be present in the array.

<div class="cards">

<div class="card">

#### Example 1

**Input:** nums = \[1,4,2,5\]

**Output:** \[3\]

**Explanation:** Range is \[1,5\], only 3 is missing.

</div>

<div class="card">

#### Example 2

**Input:** nums = \[7,8,6,9\]

**Output:** \[\]

**Explanation:** Range is \[6,9\], all numbers are present.

</div>

<div class="card">

#### Example 3

**Input:** nums = \[5,1\]

**Output:** \[2,3,4\]

**Explanation:** Range is \[1,5\], missing 2, 3, and 4.

</div>

</div>

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/find-missing-elements/)

</aside>

## Key Insight

The solution relies on these crucial observations:

1. The smallest and largest elements are always present in the array
2. We only need to check numbers between min and max (inclusive)
3. All integers in the array are unique
4. The range is small (1 to 100), so even O(n²) approaches are efficient

<aside class="warning">

**Important:** The constraint 2 ≤ nums.length ≤ 100 and 1 ≤ nums\[i\] ≤ 100 makes the problem suitable for various approaches.

</aside>

## Approach 1: Hash Set (Optimal)

Use a hash set to store all numbers for O(1) lookups, then iterate through the range to find missing numbers.

### Algorithm Steps

1. Find the minimum and maximum values in the array
2. Store all numbers in a hash set for fast lookups
3. Iterate from min to max (inclusive)
4. Add numbers not found in the set to the result
5. Return the result list

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(n) |

Linear time for building set and checking range, linear space for the hash set.

<!-- code: 1-hash-set-approach -->

<aside class="note">

**Efficiency:** This approach runs in O(n) time with O(n) space, making it optimal for the given constraints.

</aside>

## Approach 2: Sorting and Linear Scan

Sort the array and then scan through the range to find gaps where numbers are missing.

### Algorithm Steps

1. Sort the array in ascending order
2. Find the minimum and maximum values (first and last elements after sorting)
3. Use a pointer to track expected numbers in the range
4. Iterate through sorted array and find missing numbers
5. Return the result list

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n log n) | O(1) |

Sorting dominates time complexity, constant space excluding output.

<!-- code: 2-sorting-approach -->

<aside class="note">

**Advantage:** This approach uses O(1) extra space (excluding output) and is easy to understand.

</aside>

## Approach 3: Boolean Array

Use a boolean array to mark presence of numbers in the range.

### Algorithm Steps

1. Find minimum and maximum values
2. Create a boolean array of size (max - min + 1)
3. Mark positions as true for numbers present in the array
4. Collect indices that are false as missing numbers
5. Return the result list

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(range) |

Linear time, space proportional to the range between min and max.

<!-- code: 3-boolean-array-approach -->

<aside class="note">

**Efficiency:** Very efficient for small ranges, which is perfect for this problem (max range size is 100).

</aside>

## Edge Cases and Testing

### 1. No Missing Elements

```text
Input: [1,2,3,4,5] → Output: []
Input: [6,7,8,9] → Output: []
```

### 2. All Elements Missing Except Ends

```text
Input: [1,5] → Output: [2,3,4]
Input: [10,15] → Output: [11,12,13,14]
```

### 3. Single Missing Element

```text
Input: [1,2,4,5] → Output: [3]
Input: [7,8,9,11] → Output: [10]
```

### 4. Random Missing Elements

```text
Input: [1,3,5,7,9] → Output: [2,4,6,8]
Input: [2,5,8,11] → Output: [3,4,6,7,9,10]
```

### 5. Minimum Array Size

```text
Input: [1,2] → Output: []
Input: [1,3] → Output: [2]
```

<aside class="warning">

**Important:** Always test with arrays that have no missing elements, all elements missing between ends, and various patterns of missing elements.

</aside>

## Detailed Explanation

The problem requires finding all integers that are missing between the smallest and largest elements of the array. The key insight is that we only need to consider numbers in the range \[min, max\] since the endpoints are guaranteed to be present.

<div class="grid-container">
<div class="grid-item present">1</div>
<div class="grid-item present">4</div>
<div class="grid-item present">2</div>
<div class="grid-item missing">3</div>
<div class="grid-item present">5</div>
</div>

For the input \[1,4,2,5\]:

- Minimum = 1, Maximum = 5
- Expected range: \[1,2,3,4,5\]
- Present: 1, 2, 4, 5
- Missing: 3

The solution approaches work as follows:

1. **Hash Set:** Store all numbers in a set for O(1) lookups, then check each number in the range
2. **Sorting:** Sort the array and find gaps between consecutive elements
3. **Boolean Array:** Use array indices to mark presence of numbers

All approaches are efficient given the constraints (n ≤ 100, values ≤ 100), but the hash set approach is generally preferred for its simplicity and optimal time complexity.

<aside class="tip">

**Why it works:** By focusing only on the range between min and max, we avoid unnecessary checks and efficiently find missing elements.

</aside>

## FAQs

<details>
<summary>1. Why are the smallest and largest elements guaranteed to be present?</summary>

This is given in the problem statement: "The smallest and largest integers of the original range are still present in nums." This constraint simplifies the problem.

</details>

<details>
<summary>2. What is the time complexity of the hash set approach?</summary>

The hash set approach runs in O(n) time for building the set and O(range) time for checking numbers, giving overall O(n) time complexity.

</details>

<details>
<summary>3. What is the space complexity of the hash set approach?</summary>

The space complexity is O(n) for storing the hash set, which is efficient for the given constraints.

</details>

<details>
<summary>4. When would the boolean array approach be better?</summary>

The boolean array approach is better when the range between min and max is small, which is always true for this problem (max range = 100).

</details>

<details>
<summary>5. Can the array contain duplicate elements?</summary>

No, the problem states that the array consists of unique integers, so no duplicates exist.

</details>

<details>
<summary>6. What is the maximum possible range size?</summary>

Since 1 ≤ nums\[i\] ≤ 100, the maximum range size is 100 (from 1 to 100).

</details>

<details>
<summary>7. How does the sorting approach handle consecutive numbers?</summary>

In the sorting approach, when numbers are consecutive, the expected pointer moves smoothly without adding any missing numbers to the result.

</details>

<details>
<summary>8. What happens if the array is already sorted?</summary>

All approaches work correctly regardless of the initial order. The sorting approach would still sort it, but this is efficient for small n.

</details>

<details>
<summary>9. Can this problem be solved in O(1) space?</summary>

The sorting approach uses O(1) extra space (excluding output), but modifies the input array. If we cannot modify the input, we need O(n) space.

</details>

<details>
<summary>10. What is the most efficient approach for large ranges?</summary>

For large ranges, the hash set approach is most efficient as it doesn't depend on the range size for space, only on the number of elements.

</details>

## Related Problems

- [4031. Find All Numbers Disappeared in an Array II](/Leetcode/4031-find-all-numbers-disappeared-in-an-array-ii.html): return missing numbers as ranges.
- [1920. Build Array from Permutation](/Leetcode/1920-build-array-from-permutation.html): store two values in one array cell.
- [1. Two Sum](/Leetcode/1-two-sum.html): find a pair with a hash table.
- [3975. Filter Occupied Intervals](/Leetcode/3975-filter-occupied-intervals.html): merge intervals and cut out a range.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
