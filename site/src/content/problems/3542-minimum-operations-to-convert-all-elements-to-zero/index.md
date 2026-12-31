---
number: 3542
name: "Minimum Operations to Convert All Elements to Zero"
title: "3542 | Minimum Operations to Convert All Elements to Zero"
description: "LeetCode 3542, Convert All Elements to Zero: a stack of growing values shows when a new operation is needed. Animated steps, C++, Java and Python code."
level: "medium"
topics: ["Arrays", "Monotonic Stack", "Greedy"]
sourceTopics: ["Arrays", "Monotonic Stack", "Greedy"]
companies: ["Google", "Meta", "Amazon"]
leetcode: "https://leetcode.com/problems/minimum-operations-to-convert-all-elements-to-zero/"
published: "2025-05-11"
updated: "2026-12-31"
image: "/img/problems/3542.png"
quick: {"ask": "Given an array of non-negative integers, determine the minimum number of operations needed to make all elements zero.", "answer": "Keep a stack of growing values. Remove values larger than the current number. If the current number is not zero and not already on top, push it and count one operation.", "insight": "Two equal values can share one operation if nothing smaller lies between them."}
recommended: 1
player: "table"
approaches: [{"heading": "Approach 1: Monotonic Stack (Optimal)", "name": "Monotonic Stack", "note": "Optimal", "time": "O(n)", "space": "O(n)"}]
---

<aside class="tip">

**Key Insight:** Two equal values can share one operation only if nothing smaller lies between them. A monotonic stack tracks exactly that in one pass.

</aside>

## Problem Statement

Given an array of non-negative integers, determine the minimum number of operations needed to make all elements zero. Each operation lets you select a subarray and set all occurrences of its minimum value to zero.

### Example 1

```text
Input: nums = [0,2]
Output: 1
Explanation: Target subarray [1,1] containing 2
```

### Example 2

```text
Input: nums = [3,1,2,1]
Output: 3
Explanation: Requires three targeted operations
```

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/minimum-operations-to-convert-all-elements-to-zero/)

</aside>

## Approach 1: Monotonic Stack (Optimal)

Keep a stack of growing values. Remove values larger than the current number. If the current number is not zero and not already on top, push it and count one operation.

### Algorithm Steps

1. For each number, pop every larger value from the stack. A smaller number has appeared, so those values cannot be extended any further
2. If the number is 0, nothing needs to be done
3. If the number equals the top of the stack, the operation already counted for that value covers it too
4. Otherwise push the number and add one operation

### Why This Works

An operation clears every copy of the minimum in the chosen subarray. Equal values with nothing smaller between them can therefore be cleared together, while a smaller value between them forces separate operations. In \[3,1,2,1\] both 1s share one operation, and 3 and 2 need one each, so the answer is 3.

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(n) |

<!-- code: 1-optimal-solution -->

<aside class="note">

**Implementation Insight:** Each number is pushed and popped at most once, so the nested while loop still gives O(n) time overall.

</aside>

## Approach Comparison

| Approach | Time | Space | Use Case |
| --- | --- | --- | --- |
| Monotonic Stack | O(n) | O(n) | General case, optimal solution |
| Recursive split at the minimum | O(n²) worst case | O(n) | Easy to reason about, but slow on sorted input |

<aside class="warning">

**Important:** The linear scan handles the maximum input size of 10⁵ elements comfortably.

</aside>

## Walkthrough: nums = \[2,3,2,1,2,0,2\]

Follow the stack of open values.

| Number | Popped | Stack after | Operations |
| --- | --- | --- | --- |
| 2 | - | 2 | 1 |
| 3 | - | 2, 3 | 2 |
| 2 | 3 | 2 | 2, shared with the first 2 |
| 1 | 2 | 1 | 3 |
| 2 | - | 1, 2 | 4 |
| 0 | 2, 1 | empty | 4 |
| 2 | - | 2 | 5 |

The first two 2s share an operation because only a larger value lies between them. The other 2s are separated by 1 and by 0. The answer is 5.

## Common Mistake: Counting distinct values

The array contains only three different non-zero values, but 5 operations are needed. Equal values cannot be combined across a smaller number or a zero.

## Edge Case Analysis

### 1. All Elements Zero

```text
Input: [0,0,0] → Output: 0
```

### 2. Strictly Increasing

```text
Input: [1,2,3,4] → Output: 4
```

### 3. Alternating Values

```text
Input: [2,1,2,1] → Output: 3
Both 1s share one operation, but the 1 between the 2s forces two more
```

<aside class="danger">

**Pitfall Alert:** Always handle zero values explicitly to avoid unnecessary operations.

</aside>

## Frequently Asked Questions

<details>
<summary>1. Why keep the stack increasing?</summary>

Everything still on the stack is smaller than or equal to the current number, and nothing smaller has appeared since it was pushed. That is exactly the condition for sharing an operation.

</details>

<details>
<summary>2. Why does each push count as one operation?</summary>

A value is pushed once for each group of equal numbers that has no smaller number inside it. Each group needs exactly one operation, so the number of pushes is the answer.

</details>

<details>
<summary>3. Why is the complexity O(n)?</summary>

Each element is pushed at most once and popped at most once, so the total work is proportional to n.

</details>

<details>
<summary>4. Can we optimize further?</summary>

No algorithm can beat O(n), because every element has to be read. The stack can be stored in the input array to save memory.

</details>

<details>
<summary>5. How handle duplicate values?</summary>

If the value on top of the stack equals the current number, no new operation is counted, because one operation clears both.

</details>

<details>
<summary>6. Why pop larger values?</summary>

A larger value can never be extended past a smaller number, because any subarray covering both would have the smaller number as its minimum.

</details>

<details>
<summary>7. What if all elements are same?</summary>

Requires exactly 1 operation regardless of array size.

</details>

<details>
<summary>8. How verify correctness?</summary>

Compare the result with a simple recursion on small random arrays: clear the minimum, split at its positions, and add up the parts.

</details>

<details>
<summary>9. Why pop before checking for zero?</summary>

Zeros need no operation, but they still separate the values on either side. Popping before skipping the zero handles that.

</details>

<details>
<summary>10. Where is this used outside of practice problems?</summary>

Resource deallocation, memory management, and optimization problems in distributed systems.

</details>

<aside class="note">

**Final Insight:** When equal values interact only if nothing smaller lies between them, a monotonic stack is usually the right tool.

</aside>

## Related Problems

- [3638. Maximum Balanced Shipments](/Leetcode/3638-maximum-balanced-shipments.html): cut an array greedily.
- [2348. Number of Zero-Filled Subarrays](/Leetcode/2348-number-of-zero-filled-subarrays.html): count subarrays that contain only zeros.
- [3914. Minimum Operations to Make Array Non Decreasing](/Leetcode/3914-minimum-operations-to-make-array-non-decreasing.html): add up the drops between neighbours.
- [3587. Minimum Adjacent Swaps to Alternate Parity](/Leetcode/3587-minimum-adjacent-swaps-to-alternate-parity.html): move odd and even numbers with few swaps.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
