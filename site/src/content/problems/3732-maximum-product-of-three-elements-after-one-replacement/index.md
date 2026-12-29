---
number: 3732
name: "Maximum Product of Three Elements After One Replacement"
title: "LeetCode 3732 Maximum Product of Three Elements After One Replacement"
description: "Solve Maximum Product of Three Elements After One Replacement problem with multiple approaches, detailed explanations, and code solutions in C++, Java, Python."
level: "medium"
topics: ["Arrays", "Mathematics", "Greedy", "Sorting"]
sourceTopics: ["Array", "Math", "Greedy", "Sorting"]
companies: ["Google", "Amazon", "Microsoft", "Meta"]
leetcode: "https://leetcode.com/problems/maximum-product-of-three-elements-after-one-replacement/"
published: "2025-11-01"
updated: "2026-12-26"
image: "/Leetcode/Images/3732.png"
imageAlt: "Maximum Product of Three Elements After One Replacement visualization"
quick: {"ask": "Given an integer array `nums`, you must replace exactly one element with any integer in the range \\[-10^5, 10^5\\]. After this replacement, find the maximum possible product of any three elements at distinct indices from the modified array.", "answer": "Find the required elements in a single pass without fully sorting the array.", "insight": "We can replace exactly one element with either the maximum (10^5) or minimum (-10^5) possible value"}
recommended: 2
approaches: [{"heading": "Approach 1: Sorting with Multiple Cases", "name": "Sorting with Multiple Cases", "time": "O(n log n)", "space": "O(1)"}, {"heading": "Approach 2: Optimized Single Pass", "name": "Optimized Single Pass", "time": "O(n)", "space": "O(1)"}, {"heading": "Approach 3: Comprehensive Case Analysis", "name": "Comprehensive Case Analysis", "time": "O(n log n)", "space": "O(1)"}]
---

<aside class="tip">

**Pro Tip:** We choose the sign of the replacement, so the answer is always 10^5 times the product of the two largest absolute values left in the array.

</aside>

## Problem Statement

Given an integer array `nums`, you must replace exactly one element with any integer in the range \[-10^5, 10^5\]. After this replacement, find the maximum possible product of any three elements at distinct indices from the modified array.

<div class="cards">

<div class="card">

#### Example 1

**Input:** nums = \[-5,7,0\]

**Output:** 3500000

**Explanation:** Replace 0 with -10^5 to get \[-5,7,-10^5\] with product (-5)\*7\*(-10^5) = 3500000

</div>

<div class="card">

#### Example 2

**Input:** nums = \[-4,-2,-1,-3\]

**Output:** 1200000

**Explanation:** Replace -2 or -1 with 10^5 to get maximum product (-4)\*10^5\*(-3) = 1200000

</div>

<div class="card">

#### Example 3

**Input:** nums = \[0,10,0\]

**Output:** 0

**Explanation:** Cannot avoid having 0 in the array, so product is always 0

</div>

</div>

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/maximum-product-of-three-elements-after-one-replacement/)

</aside>

## Key Insight

The solution relies on these crucial observations:

1. We can replace exactly one element with either the maximum (10^5) or minimum (-10^5) possible value
2. The maximum product can come from either:
   - Three largest numbers (if all positive or mixed)
   - Two smallest (most negative) and one largest (negative \* negative = positive)
3. The two elements we keep are either the two largest, the two smallest, or the smallest and the largest. Use +10^5 when their product is positive and -10^5 when it is negative
4. Sorting helps efficiently find the required elements

<aside class="warning">

**Important:** The constraint 3 ≤ nums.length ≤ 10^5 requires an efficient O(n log n) or O(n) solution.

</aside>

## Approach 1: Sorting with Multiple Cases

Sort the array and consider all possible cases for replacement to maximize the product.

### Algorithm Steps

1. Sort the array in non-decreasing order
2. Consider different replacement strategies:
   - Replace the smallest element with maximum value (10^5)
   - Replace the largest element with maximum value (10^5)
   - Replace a middle element with maximum value (10^5)
   - Replace the smallest element with minimum value (-10^5)
   - Replace the largest element with minimum value (-10^5)
   - Replace a middle element with minimum value (-10^5), keeping the smallest and the largest
3. Calculate products for all candidate combinations
4. Return the maximum product among all possibilities

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n log n) | O(1) |

Dominant factor is sorting, with constant space for calculations.

<!-- code: 1-sorting-with-multiple-cases -->

<aside class="note">

**Efficiency:** This approach runs in O(n log n) time due to sorting, which is efficient for the given constraints (n ≤ 10^5).

</aside>

## Approach 2: Optimized Single Pass

Find the required elements in a single pass without fully sorting the array.

### Algorithm Steps

1. Find the three largest and two smallest elements in the array
2. Consider all possible replacement strategies using these elements
3. Calculate products for all candidate combinations
4. Return the maximum product

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(1) |

Linear time since we find required elements in one pass, constant space for tracking variables.

<!-- code: 2-optimized-single-pass -->

<aside class="note">

**Advantage:** This approach runs in O(n) time with O(1) space, making it more efficient than sorting for large arrays.

</aside>

## Approach 3: Comprehensive Case Analysis

A more comprehensive approach that considers all possible replacement strategies systematically.

### Algorithm Steps

1. Sort the array to easily access smallest and largest elements
2. Consider four main strategies:
   - Replace with maximum value to create positive product
   - Replace with minimum value to leverage negative multiplication
   - Replace middle elements to optimize combinations
   - Consider original maximum product without replacement
3. Calculate all possible triple products
4. Return the maximum value

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n log n) | O(1) |

<!-- code: 3-comprehensive-case-analysis -->

<aside class="note">

**Completeness:** This approach systematically considers all possible replacement strategies, ensuring we don't miss any potential maximum product scenario.

</aside>

## Edge Cases and Testing

### 1. All Positive Numbers

```text
Input: [1, 2, 3, 4, 5] → Output: 2000000
Explanation: Keep 4 and 5, replace any other element with 10^5
10^5 * 4 * 5 = 2,000,000
```

### 2. All Negative Numbers

```text
Input: [-5, -4, -3, -2, -1] → Output: 2000000
Explanation: Keep -5 and -4, whose product is +20, and replace any other element with 10^5
10^5 * (-5) * (-4) = 2,000,000
```

### 3. Mixed Positive and Negative

```text
Input: [-5, -4, 1, 2, 3] → Output: 2000000
Explanation: The two largest absolute values are 5 and 4
10^5 * (-5) * (-4) = 2,000,000
Keeping the two largest numbers instead gives only 10^5 * 3 * 2 = 600,000
```

### 4. Contains Zeros

```text
Input: [0, 1, 2, 3] → Output: 600000
Explanation: Replace 0 with 10^5 → 10^5 * 3 * 2 = 600,000
```

### 5. Only Three Elements

```text
Input: [1, 2, 3] → Output: 600000
Explanation: Must replace one element, so replace 1 with 10^5 → 10^5 * 3 * 2 = 600,000
```

<aside class="warning">

**Important:** Always test with arrays containing zeros, all positives, all negatives, and mixed values to ensure the algorithm handles all cases correctly.

</aside>

## Detailed Explanation

The problem requires finding the maximum product of three elements after replacing exactly one element. The key insight is that we have two optimal replacement values: 10^5 (maximum) and -10^5 (minimum).

<div class="grid-container">
<div class="grid-item negative">-5</div>
<div class="grid-item negative">-4</div>
<div class="grid-item positive">7</div>
<div class="grid-item zero">0</div>
<div class="grid-item positive">2</div>
</div>

To maximize the product of three elements, we need to consider:

1. **Three largest elements:** This works when all numbers are positive or when the largest numbers dominate
2. **Two smallest and one largest:** This works when we have negative numbers (negative × negative = positive)

After replacement, we can:

- **Replace with 10^5:** To create a very large positive factor
- **Replace with -10^5:** To create a very large negative factor that can turn negative products positive

The optimal solution considers all these scenarios:

1. Replace the smallest element with 10^5 and take the two largest
2. Replace the largest element with 10^5 and take the two smallest
3. Replace the smallest element with -10^5 and take the two largest
4. Replace the largest element with -10^5 and take the two smallest
5. Replace a middle element with 10^5 or -10^5 and take the smallest and the largest
6. Use the original three largest elements
7. Use the two smallest and one largest element

By considering all these cases, we ensure we find the maximum possible product.

<aside class="tip">

**Why it works:** The solution systematically explores all possible ways to maximize the triple product by leveraging the replacement operation strategically.

</aside>

## FAQs

<details>
<summary>1. Why do we need to consider both 10^5 and -10^5 as replacement values?</summary>

Because the two elements we keep may have a negative product. Multiplying by -10^5 turns it positive. For example, in \[-5, 7, 0\] we keep -5 and 7 and replace 0 with -10^5, which gives 3,500,000.

</details>

<details>
<summary>2. What is the time complexity of the optimal solution?</summary>

The optimal solution (Approach 2) runs in O(n) time as it finds the required elements in a single pass through the array.

</details>

<details>
<summary>3. What is the space complexity of the optimal solution?</summary>

The space complexity is O(1) as it only uses a constant number of variables to track the largest and smallest elements.

</details>

<details>
<summary>4. Why do we need to track three largest and two smallest elements?</summary>

The replacement takes one of the three slots, so only two original elements matter: the two largest, the two smallest, or one from each end. The third largest is only needed for the triple without a replacement, which never beats the others.

</details>

<details>
<summary>5. Can this problem be solved without sorting?</summary>

Yes, as shown in Approach 2, we can find the required elements in O(n) time without sorting the entire array.

</details>

<details>
<summary>6. What happens if all elements are negative?</summary>

Keep the two most negative elements, whose product is positive, and replace any other element with 10^5.

</details>

<details>
<summary>7. How does the solution handle arrays with zeros?</summary>

If zeros are present, we can replace a zero with either 10^5 or -10^5 to potentially get a larger product, unless other zeros remain that force the product to be zero.

</details>

<details>
<summary>8. What is the worst-case scenario for this problem?</summary>

The worst-case is when the array contains both very large positive and very large negative numbers, requiring careful consideration of all replacement strategies.

</details>

<details>
<summary>9. Can this approach be extended to k elements instead of three?</summary>

Yes, the same principles apply: find the k largest and k smallest elements, and consider replacing with extreme values to maximize the product.

</details>

<details>
<summary>10. Why is the sorting approach acceptable given the constraints?</summary>

With n ≤ 10^5, O(n log n) sorting is efficient (about 1.6 million operations), which is acceptable for modern programming environments.

</details>

## Related Problems

- [3774. Absolute Difference Between Maximum and Minimum K Elements](/Leetcode/3774-absolute-difference-k-elements.html): compare the largest and smallest elements.
- [3536. Maximum Product of Two Digits](/Leetcode/3536-maximum-product-of-two-digits.html): find the two largest digits.
- [3487. Maximum Unique Subarray Sum After Deletion](/Leetcode/3487-maximum-unique-subarray-sum-after-deletion.html): choose distinct positive values.
- [3979. Maximum Valid Pair Sum](/Leetcode/3979-maximum-valid-pair-sum.html): find the best pair with a minimum distance.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
