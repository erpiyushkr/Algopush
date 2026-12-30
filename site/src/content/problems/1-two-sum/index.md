---
number: 1
name: "Two Sum"
title: "Two Sum | LeetCode Solution"
description: "Complete solution for LeetCode Two Sum problem with efficient algorithms, multiple approaches, and code implementations in C++, Java, and Python."
level: "easy"
topics: ["Arrays", "Hashing"]
sourceTopics: ["Array", "Hash Table"]
companies: ["Google", "Amazon", "Microsoft", "Apple", "Meta"]
leetcode: "https://leetcode.com/problems/two-sum/"
published: "2025-06-21"
image: "/img/problems/1.png"
quick: {"ask": "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.", "answer": "Read the array once. For each number, look in a hash table for the number that completes the target. If it is there, return both indexes. If not, store the current number and go on."}
recommended: 3
player: "table"
approaches: [{"heading": "Approach 1: Brute Force", "name": "Brute Force", "time": "O(n²)", "space": "O(1)"}, {"heading": "Approach 2: Two-pass Hash Table", "name": "Two-pass Hash Table", "time": "O(n)", "space": "O(n)"}, {"heading": "Approach 3: One-pass Hash Table (Optimal)", "name": "One-pass Hash Table", "note": "Optimal", "time": "O(n)", "space": "O(n)"}]
infolinks: true
updated: "2025-06-20"
---

## Problem Statement

Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.

You may assume that each input would have **exactly one solution**, and you may not use the same element twice.

You can return the answer in any order.

### Example 1

```text
Input: nums = [2,7,11,15], target = 9
Output: [0,1]
Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].
```

### Example 2

```text
Input: nums = [3,2,4], target = 6
Output: [1,2]
```

### Example 3

```text
Input: nums = [3,3], target = 6
Output: [0,1]
```

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/two-sum/)

</aside>

## Approach 1: Brute Force

The simplest approach involves checking every possible pair in the array to see if their sum equals the target.

### Algorithm Steps

1. Iterate through each element in the array
2. For each element, iterate through the rest of the array
3. Check if the current element and any subsequent element sum to the target
4. Return the indices when a valid pair is found

<!-- code: 1-brute-force-solution -->

<aside class="note">

**Complexity:** O(n²) time, O(1) space

</aside>

## Approach 2: Two-pass Hash Table

This approach reduces the time complexity by using a hash table to store element indices for quick lookups.

### Algorithm Steps

1. Create a hash map to store element-value to index mappings
2. In the first pass, populate the hash map with all elements
3. In the second pass, for each element, calculate the complement (target - current element)
4. Check if the complement exists in the hash map and is not the same element
5. Return the indices when a valid pair is found

<!-- code: 2-two-pass-hash-table-solution -->

<aside class="note">

**Complexity:** O(n) time, O(n) space

</aside>

## Approach 3: One-pass Hash Table (Optimal)

Read the array once. For each number, look in a hash table for the number that completes the target. If it is there, return both indexes. If not, store the current number and go on.

### Algorithm Steps

1. Create a hash map to store element indices
2. Iterate through the array
3. For each element, calculate the complement (target - current element)
4. Check if the complement exists in the hash map
5. If found, return the indices immediately
6. Otherwise, add the current element and its index to the map

<!-- code: 3-one-pass-hash-table-solution -->

<aside class="tip">

**Optimal Solution:** O(n) time, O(n) space - most efficient for large inputs

</aside>

## Approach Comparison

| Approach | Time | Space | Best For |
| --- | --- | --- | --- |
| Brute Force | O(n²) | O(1) | Small arrays |
| Two-pass Hash Table | O(n) | O(n) | Medium arrays |
| One-pass Hash Table | O(n) | O(n) | All cases (optimal) |

<aside class="tip">

**Recommendation:** One-pass Hash Table is the optimal solution for most cases

</aside>

## Edge Cases

### 1. Duplicate elements

```text
Input: nums = [3,3], target = 6 → Output: [0,1]
```

### 2. Negative numbers

```text
Input: nums = [-1,-2,-3,-4,-5], target = -8 → Output: [2,4]
```

### 3. Zero as target

```text
Input: nums = [0,4,3,0], target = 0 → Output: [0,3]
```

### 4. Large input size

```text
Input: nums = [1,2,...,10000], target = 19999 → Output: [9999,10000]
```

<aside class="warning">

**Important:** Handle duplicate elements carefully to avoid using the same element twice

</aside>

## Frequently Asked Questions

<details>
<summary>Why is the hash table approach more efficient?</summary>

The hash table reduces the time complexity from O(n²) to O(n) by allowing O(1) lookups for complements.

</details>

<details>
<summary>How does the one-pass approach handle duplicates?</summary>

Since we check for the complement before adding the current element to the map, we avoid using the same element twice.

</details>

<details>
<summary>What if there are multiple valid answers?</summary>

The problem states there's exactly one solution, so we don't need to handle multiple answers.

</details>

<details>
<summary>Can we use a different data structure?</summary>

A hash table provides the best average-case performance. Alternatives like balanced BSTs would have O(n log n) time.

</details>

<details>
<summary>How does the solution handle negative numbers?</summary>

The algorithm works with negative numbers since complement calculation and hash lookups function the same.

</details>

<details>
<summary>Is the solution order-sensitive?</summary>

The order of returned indices doesn't matter, as long as they point to elements that sum to the target.

</details>

<details>
<summary>What happens if no solution is found?</summary>

The problem guarantees one solution, but in practice, we return an empty list/array.

</details>

<details>
<summary>Can we solve with constant space?</summary>

For unsorted arrays, constant space solutions would require O(n²) time (brute force).

</details>

<details>
<summary>How would you handle sorted input?</summary>

For sorted arrays, we could use a two-pointer approach with O(n) time and O(1) space.

</details>

<details>
<summary>Why use unordered_map in C++?</summary>

unordered\_map provides average O(1) time for operations, while map would be O(log n).

</details>

<details>
<summary>What's the worst-case for the hash table approach?</summary>

Worst-case is O(n) per operation (if many collisions), but average case is O(1).

</details>

<details>
<summary>How does Python's dictionary handle collisions?</summary>

Python uses open addressing with pseudo-random probing for collision resolution.

</details>

<details>
<summary>Can we optimize for memory?</summary>

If memory is critical, the brute force approach uses O(1) space but sacrifices time efficiency.

</details>

<aside class="note">

Use the one-pass hash table. It reads the array once and stops as soon as it finds the pair.

</aside>

## Related Problems

- [3979. Maximum Valid Pair Sum](/Leetcode/3979-maximum-valid-pair-sum.html): find the best pair with a minimum distance.
- [4007. Widest Possible Fence](/Leetcode/4007-widest-possible-fence.html): pair planks of equal total height.
- [2918. Minimum Equal Sum of Two Arrays After Replacing Zeros](/Leetcode/2918-minimum-equal-sum-of-two-arrays-after-replacing-zeros.html): balance two sums by replacing zeros.
- [3731. Find Missing Elements](/Leetcode/3731-find-missing-elements.html): list the gaps in a range.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
