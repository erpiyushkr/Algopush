---
number: 2094
name: "Finding 3-Digit Even Numbers"
title: "LeetCode 2094 | Finding 3-Digit Even Numbers"
description: "Complete solutions for LeetCode 2094: Efficient approaches to find all unique 3-digit even numbers from digits. Detailed analysis with time/space complexity."
level: "easy"
topics: ["Arrays", "Mathematics", "Sorting"]
sourceTopics: ["Arrays", "Combinatorics", "Sorting"]
companies: ["Google", "Microsoft", "Adobe"]
leetcode: "https://leetcode.com/problems/finding-3-digit-even-numbers/"
published: "2025-05-15"
updated: "2026-12-27"
image: "/Leetcode/Images/2094.png"
imageAlt: "3-digit number formation visualization"
quick: {"ask": "Given an array of digits (0-9), return all unique 3-digit even numbers that can be formed using these digits without leading zeros.", "answer": "Iterate through all possible 3-digit even numbers and verify digit availability."}
recommended: 1
approaches: [{"heading": "Approach 1: Brute-force Check (Optimal)", "name": "Brute-force Check", "note": "Optimal", "time": "O(n + 450)", "space": "O(n)"}, {"heading": "Approach 2: Permutation Generation", "name": "Permutation Generation", "time": "O(n³)", "space": "O(n³)"}]
---

<aside class="tip">

**Optimization Insight:** Generate numbers from 100 to 998 (step 2) and check digit availability for O(1) space complexity.

</aside>

## Problem Statement

Given an array of digits (0-9), return all unique 3-digit even numbers that can be formed using these digits without leading zeros.

### Example 1

```text
Input: digits = [2,1,3,0]
Output: [102,120,130,132,210,230,302,310,312,320]
```

### Example 2

```text
Input: digits = [2,2,8,8,2]
Output: [222,228,282,288,822,828,882]
```

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/finding-3-digit-even-numbers/)

</aside>

## Approach 1: Brute-force Check (Optimal)

Iterate through all possible 3-digit even numbers and verify digit availability.

### Algorithm Steps

1. Generate numbers from 100 to 998 with step 2
2. For each number, check if all digits exist in input
3. Use frequency count to handle duplicates

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n + 450) | O(n) |

<!-- code: 1-optimal-solution -->

<aside class="note">

**Efficiency Note:** This approach checks only 450 numbers (100-998 even) making it O(1) in practice for large digit arrays.

</aside>

## Approach 2: Permutation Generation

Generate all valid 3-digit combinations and filter results.

### Algorithm Steps

1. Generate all 3-digit permutations with replacement
2. Filter numbers with leading zeros and odd numbers
3. Use set to eliminate duplicates

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n³) | O(n³) |

<!-- code: 2-combinatorial-solution -->

<aside class="note">

**Implementation Note:** While intuitive, this approach becomes inefficient for large input sizes (n=100 → 1,000,000 iterations).

</aside>

## Approach Comparison

| Approach | Time | Space | Best Use Case |
| --- | --- | --- | --- |
| Brute-force Check | O(n + 450) | O(n) | Large input sizes |
| Permutation Generation | O(n³) | O(n³) | Small input sizes |

<aside class="warning">

**Performance Note:** For n = 100 the permutation approach needs 1,000,000 steps. The brute-force check counts the digits once and then tests only 450 numbers.

</aside>

## Walkthrough: digits = \[0,4,1,4\]

There is one 0, one 1 and two 4s. Test a few of the even candidates.

| Candidate | Needed digits | Available? |
| --- | --- | --- |
| 104 | one 1, one 0, one 4 | Yes |
| 114 | two 1s, one 4 | No, there is only one 1 |
| 144 | one 1, two 4s | Yes |
| 400 | one 4, two 0s | No, there is only one 0 |
| 444 | three 4s | No, there are only two |

The complete answer is \[104, 140, 144, 404, 410, 414, 440\].

## Why This Works

There are only 450 even numbers with three digits, however long the input is. Testing them in increasing order gives a sorted result without duplicates, so no set and no sorting step are needed.

## Common Mistake: Only checking whether a digit exists

Both 1 and 4 appear in the input, but 114 is still impossible. Each digit of the input can be used once, so compare counts and not just membership.

## Edge Cases and Testing

### 1. All Zeros

```text
Input: [0,0,0] → Output: []
```

### 2. Single Non-zero Digit

```text
Input: [2,2,2] → Output: [222]
```

### 3. No Even Numbers Possible

```text
Input: [1,3,5] → Output: []
```

<aside class="danger">

**Critical Check:** Always verify the last digit is even and first digit is non-zero in all generated numbers.

</aside>

## Frequently Asked Questions

<details>
<summary>1. Why use frequency counting in optimal approach?</summary>

To handle duplicate digits efficiently and verify digit availability in O(1) time per number.

</details>

<details>
<summary>2. How to handle duplicate digits in permutation approach?</summary>

Using a Set data structure automatically eliminates duplicate combinations.

</details>

<details>
<summary>3. Why start from 100 and increment by 2?</summary>

Ensures we only check even numbers and skip invalid numbers with leading zeros.

</details>

<details>
<summary>4. Can we optimize permutation generation?</summary>

Yes, by pre-filtering even digits for last position and non-zero digits for first position.

</details>

<details>
<summary>5. How does the optimal approach handle duplicates?</summary>

By checking frequency counts rather than tracking indices, allowing natural handling of duplicates.

</details>

<details>
<summary>6. What's the maximum possible numbers to check?</summary>

450 numbers (from 100 to 998 with step 2), making the optimal approach very efficient.

</details>

<details>
<summary>7. Why sort the result at the end?</summary>

To meet problem requirements of returning numbers in sorted order.

</details>

<details>
<summary>8. How to handle input with less than 3 digits?</summary>

Problem constraints guarantee at least 3 digits, so no need to handle this case.

</details>

<details>
<summary>9. What if input contains negative numbers?</summary>

Problem constraints specify digits are 0-9, so no negative values to handle.

</details>

<details>
<summary>10. Real-world applications of this problem?</summary>

Combination locks, password generation, and inventory code validation systems.

</details>

<aside class="note">

**Final Observation:** This problem demonstrates the importance of choosing the right approach based on input constraints. While combinatorial solutions seem natural, mathematical insights often provide more efficient answers.

</aside>

## Related Problems

- [869. Reordered Power of 2](/Leetcode/869-reordered-power-of-2.html): compare numbers by their digit counts.
- [3536. Maximum Product of Two Digits](/Leetcode/3536-maximum-product-of-two-digits.html): find the two largest digits.
- [4093. Maximize Sum After At Most K Digit Rearrangements](/Leetcode/4093-maximize-sum-after-at-most-k-digit-rearrangements.html): rearrange digits for the largest gain.
- [3024. Type of Triangle](/Leetcode/3024-type-of-triangle.html): classify three sides after sorting.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
