---
number: 1920
name: "Build Array from Permutation"
title: "LeetCode 1920 | Build Array from Permutation"
description: "Complete solutions for LeetCode 1920: optimal O(n) approaches with space optimization techniques. C++, Java, and Python implementations."
level: "easy"
topics: ["Arrays"]
sourceTopics: ["Arrays", "In-place Algorithms"]
companies: ["Amazon", "Google", "Microsoft"]
leetcode: "https://leetcode.com/problems/build-array-from-permutation/"
published: "2025-05-06"
updated: "2026-12-27"
image: "/Leetcode/Images/1920.png"
imageAlt: "Array permutation visualization"
quick: {"ask": "Given a zero-based permutation array `nums`, return an array `ans` where `ans[i] = nums[nums[i]]` for each index `i`.", "answer": "Encode two values in each position using mathematical manipulation."}
recommended: 2
approaches: [{"heading": "Approach 1: Straightforward Solution (O(n) Space)", "name": "Straightforward Solution", "note": "O(n) Space", "time": "O(n)", "space": "O(n)"}, {"heading": "Approach 2: In-place O(1) Space Solution", "name": "In-place O(1) Space Solution", "time": "O(n)", "space": "O(1)"}]
---

<aside class="tip">

**Pro Tip:** The optimal solution requires understanding of modular arithmetic for in-place array transformations. Focus on encoding two values in one position.

</aside>

## Problem Statement

Given a zero-based permutation array `nums`, return an array `ans` where `ans[i] = nums[nums[i]]` for each index `i`. Solve it with O(1) extra space for bonus points.

### Example 1

```text
Input: nums = [0,2,1,5,3,4]
Output: [0,1,2,4,5,3]
Explanation: Each element is nums[nums[i]]
```

### Example 2

```text
Input: nums = [5,0,1,2,3,4]
Output: [4,5,0,1,2,3]
Explanation: Transformation done in-place
```

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/build-array-from-permutation/)

</aside>

## Approach 1: Straightforward Solution (O(n) Space)

Create a new array and fill it with transformed values.

### Algorithm Steps

1. Initialize empty result array
2. Iterate through each index
3. Store nums\[nums\[i\]\] in result

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(n) |

<!-- code: 1-basic-solution -->

<aside class="note">

**Implementation Note:** This simple approach is optimal when O(n) space is acceptable. Preferred for readability in most cases.

</aside>

## Approach 2: In-place O(1) Space Solution

Encode two values in each position using mathematical manipulation.

### Algorithm Steps

1. Use formula: nums\[i\] += n \* (nums\[nums\[i\]\] % n)
2. Divide each element by n to get final values
3. Modulo operation preserves original value

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(1) |

<!-- code: 2-in-place-solution -->

<aside class="note">

**Implementation Note:** This advanced technique encodes both original and new values using mathematical operations. The modulo preserves original values during overwriting.

</aside>

## Approach Comparison

| Approach | Time | Space | Use Case |
| --- | --- | --- | --- |
| Basic Solution | O(n) | O(n) | Readability, Small input |
| In-place Solution | O(n) | O(1) | Large datasets, Memory constraints |

<aside class="warning">

**Important:** The in-place method modifies the input array. Use defensive copying if original array must be preserved.

</aside>

## Walkthrough: nums = \[1,2,0\] In Place

Here n = 3. Each position stores `old + 3 × new`.

| i | nums\[nums\[i\]\] % 3 | Stored value | Array |
| --- | --- | --- | --- |
| 0 | 2 | 1 + 3 × 2 = 7 | \[7, 2, 0\] |
| 1 | 0 | 2 + 3 × 0 = 2 | \[7, 2, 0\] |
| 2 | 7 % 3 = 1 | 0 + 3 × 1 = 3 | \[7, 2, 3\] |

Dividing every value by 3 gives \[2, 0, 1\]. In the last row, the remainder recovers the old value 1 from the 7.

## Why This Works

Old and new values are both between 0 and n − 1. So the pair can be packed into one number like two digits in base n. The remainder returns the old value and the division returns the new one, whichever positions have already been changed.

## Common Mistake: Reading a changed value without the remainder

In the last step, `nums[0]` is already 7. Using 7 directly instead of 7 % 3 would store a wrong value.

## Edge Cases and Testing

### 1. Minimum Input (n=1)

```text
Input: [0] → Output: [0]
```

### 2. Maximum Permutation

```text
Input: [4,3,2,1,0] → Output: [0,1,2,3,4]
```

### 3. Cyclic Dependencies

```text
Input: [2,0,1] → Output: [1,2,0]
```

<aside class="danger">

**Warning:** Always test for self-referential indices where nums\[i\] = i

</aside>

## Frequently Asked Questions

<details>
<summary>1. Why does the in-place method work with modulo?</summary>

Using nums\[nums\[i\]\] % n preserves the original value before any modifications during the first pass, ensuring correct calculations.

</details>

<details>
<summary>2. How does encoding two values work?</summary>

We store new\_value \* n + original\_value in each position. Division by n extracts new value, modulo gets original (but not needed in final result).

</details>

<details>
<summary>3. What if nums contains large numbers?</summary>

The problem constraints guarantee 0 ≤ nums\[i\] \< n, making the encoding safe within standard integer ranges.

</details>

<details>
<summary>4. Why multiply by n instead of other numbers?</summary>

Since all values are \< n, multiplying by n creates a unique base-n encoding that prevents information overlap.

</details>

<details>
<summary>5. Can we solve this with bit manipulation?</summary>

Yes, but modulo/division approach is more readable. Bitwise methods would need sufficient bit space (unlikely in practice).

</details>

<details>
<summary>6. How to handle overflow?</summary>

Constraints ensure n ≤ 1000, so 1000\*1000 = 1,000,000 fits in 32-bit integers (max 2,147,483,647).

</details>

<details>
<summary>7. Does order of processing matter?</summary>

Yes! Must complete first full pass before starting division pass to prevent data corruption.

</details>

<details>
<summary>8. What if nums is read-only?</summary>

Use basic O(n) space approach. The in-place solution requires write access.

</details>

<details>
<summary>9. How to verify correctness?</summary>

Check ans\[i\] = nums\[nums\[i\]\] for all i. Test with cyclic permutations and edge cases.

</details>

<details>
<summary>10. Why is this problem important?</summary>

Teaches advanced array manipulation techniques crucial for memory-constrained environments and low-level programming.

</details>

<aside class="note">

**Final Insight:** This problem beautifully demonstrates how mathematical number theory can optimize space complexity in array transformations. The in-place solution is a perfect example of thinking "outside the box" while respecting constraints.

</aside>

## Related Problems

- [3551. Minimum Swaps to Sort by Digit Sum](/Leetcode/3551-minimum-swaps-to-sort-by-digit-sum.html): count swaps with permutation cycles.
- [3731. Find Missing Elements](/Leetcode/3731-find-missing-elements.html): list the gaps in a range.
- [4099. Minimum Operations to Sort With Locked Indices](/Leetcode/4099-minimum-operations-to-sort-with-locked-indices.html): sort with positions that cannot move.
- [73. Set Matrix Zeroes](/Leetcode/73-set-matrix-zeroes.html): mark rows and columns inside the matrix.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
