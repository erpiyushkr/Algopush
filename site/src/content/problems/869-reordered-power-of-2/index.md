---
number: 869
name: "Reordered Power of 2"
title: "LeetCode 869: Reordered Power of 2 | Digit Permutation | Algopush"
description: "Learn multiple approaches to solve Reordered Power of 2 problem. Detailed explanations of digit permutation, frequency counting, and power of two verification."
level: "medium"
topics: ["Hashing", "Mathematics", "Sorting", "Simulation"]
sourceTopics: ["Hash Table", "Math", "Sorting", "Counting", "Enumeration"]
companies: ["Google", "Amazon", "Microsoft"]
leetcode: "https://leetcode.com/problems/reordered-power-of-2/"
published: "2025-08-09"
updated: "2025-08-09"
image: "/Leetcode/Images/869.png"
imageAlt: "Reordered Power of 2 visualization"
quick: {"ask": "Given an integer `n`, return `true` if and only if you can rearrange its digits to form a power of two (without leading zeros).", "answer": "Precompute all powers of 2 and store their sorted digit strings for comparison.", "insight": "There are only 30 powers of 2 within the integer range (0 to 10⁹)"}
recommended: 1
approaches: [{"heading": "Approach 1: Precomputation with Sorted Strings", "name": "Precomputation with Sorted Strings", "time": "O(1)", "space": "O(1)"}, {"heading": "Approach 2: Digit Frequency Counting", "name": "Digit Frequency Counting", "time": "O(1)", "space": "O(1)"}, {"heading": "Approach 3: Digit Frequency Hashing", "name": "Digit Frequency Hashing", "time": "O(1)", "space": "O(1)"}]
---

<aside class="tip">

**Pro Tip:** The key insight is that there are only 30 possible powers of 2 within the integer range. Compare digit frequencies instead of generating all permutations.

</aside>

## Problem Statement

Given an integer `n`, return `true` if and only if you can rearrange its digits to form a power of two (without leading zeros).

<div class="cards">

<div class="card">

#### Example 1

**Input:** n = 1

**Output:** true

**Explanation:** 1 is already a power of 2 (2⁰)

</div>

<div class="card">

#### Example 2

**Input:** n = 10

**Output:** false

**Explanation:** Rearrangements are "10" or "01". "01" has a leading zero and is invalid.

</div>

<div class="card">

#### Example 3

**Input:** n = 46

**Output:** true

**Explanation:** Rearrange to 64 → 64 is 2⁶ (a power of two)

</div>

</div>

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/reordered-power-of-2/)

</aside>

## Key Insight

The solution relies on these crucial observations:

1. There are only 30 powers of 2 within the integer range (0 to 10⁹)
2. Two numbers with the same digit frequencies can be rearranged to form each other
3. Instead of generating all permutations (O(n!)), compare digit frequencies
4. Leading zeros are not allowed in the rearranged number

<aside class="warning">

**Important:** The constraint 1 ≤ n ≤ 10⁹ means we have at most 10 digits, making digit frequency comparison efficient.

</aside>

## Approach 1: Precomputation with Sorted Strings

Precompute all powers of 2 and store their sorted digit strings for comparison.

### Algorithm Steps

1. Precompute all powers of 2 from 2⁰ to 2²⁹
2. Convert each power to a string and sort its characters
3. Store these sorted strings in a set
4. Convert input n to sorted string
5. Check if the sorted string exists in the set

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(1) | O(1) |

Constant time since 30 powers × 10 digits = fixed computation

<!-- code: 1-sorted-string-precomputation -->

<aside class="note">

**Efficiency:** This approach runs in constant time since it processes a fixed number (30) of powers of 2.

</aside>

## Approach 2: Digit Frequency Counting

Compare the digit frequency of the input with all possible powers of 2.

### Algorithm Steps

1. Create a frequency array for digits in input n
2. For each power of 2 from 2⁰ to 2²⁹:
   - Create a frequency array for its digits
   - Compare with input's frequency array
   - Return true if they match
3. Return false if no match found

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(1) | O(1) |

Constant time since we compare at most 30 values with fixed digit counts (max 10 digits)

<!-- code: 2-digit-frequency-comparison -->

<aside class="note">

**Advantage:** More efficient than string sorting for large numbers since comparing arrays is O(10) = constant time.

</aside>

## Approach 3: Digit Frequency Hashing

Create a unique hash for digit frequencies and compare with power-of-two hashes.

### Algorithm Steps

1. Create a unique value representing the digit frequency of input n
2. For each digit, add 10<sup>digit</sup> to a running sum
3. Repeat for all powers of 2 from 2⁰ to 2²⁹
4. Return true if any power has the same hash value

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(1) | O(1) |

<!-- code: 3-frequency-hashing -->

<aside class="note">

**Optimization:** This method avoids storing entire frequency arrays and uses a single numeric value for comparison.

</aside>

## Edge Cases and Testing

### 1. Single Digit Numbers

```text
Input: 1 → Output: true (2⁰ = 1)
Input: 8 → Output: true (2³ = 8)
Input: 3 → Output: false
```

### 2. Numbers with Leading Zero Potential

```text
Input: 10 → Output: false (only permutations: 10 and 01, both invalid)
Input: 102 → Output: false (201 and 021 have leading zeros)
```

### 3. Valid Rearrangements

```text
Input: 46 → Output: true (64 = 2⁶)
Input: 61 → Output: true (16 = 2⁴)
Input: 812 → Output: true (128 = 2⁷)
```

### 4. Large Numbers

```text
Input: 2147483647 → Output: false
Input: 1048576 → Output: true (2²⁰ = 1048576)
```

<aside class="warning">

**Important:** Always verify that the solution correctly handles numbers that would have leading zeros when rearranged.

</aside>

## Detailed Explanation

The problem requires checking if a number can be rearranged (permuted) to form a power of two. The key insight is recognizing that:

<div class="grid-container">
<div class="grid-item power-of-two">1</div>
<div class="grid-item power-of-two">2</div>
<div class="grid-item power-of-two">4</div>
<div class="grid-item power-of-two">8</div>
<div class="grid-item power-of-two">16</div>
<div class="grid-item power-of-two">32</div>
<div class="grid-item power-of-two">64</div>
<div class="grid-item power-of-two">128</div>
<div class="grid-item power-of-two">256</div>
<div class="grid-item power-of-two">512</div>
</div>

Since there are only 30 powers of 2 in the integer range (2⁰ to 2²⁹), we can efficiently check against all of them. Instead of generating all permutations of the input number (which would be O(n!) and infeasible), we compare digit frequencies.

The solution approaches work as follows:

1. **Precomputation:** Store sorted strings or digit counts of all powers of 2
2. **Comparison:** For the input number, compute its sorted string or digit frequency
3. **Matching:** Check if any power of 2 has the same digit representation

This approach efficiently solves the problem in constant time and space since the number of powers of 2 is fixed (30) and the digit count is limited (max 10 digits).

<aside class="tip">

**Why it works:** Two numbers can be rearranged to form each other if and only if they have identical digit frequencies.

</aside>

## FAQs

<details>
<summary>1. Why are there only 30 powers of 2 to consider?</summary>

Since n ≤ 10⁹, the largest power of 2 we need to consider is 2²⁹ = 536,870,912 (which is under 10⁹). 2³⁰ = 1,073,741,824 is still ≤ 10⁹, but 2³⁰ has 10 digits while 2²⁹ has 9 digits. We consider powers from 2⁰ to 2³⁰ (31 total).

</details>

<details>
<summary>2. How does the solution avoid numbers with leading zeros?</summary>

The digit frequency comparison naturally avoids leading zeros because we're comparing the actual digits present in the number. If a permutation would have a leading zero, it would require a '0' in the most significant position, but our comparison doesn't consider position, only digit presence.

</details>

<details>
<summary>3. What is the time complexity of generating all permutations?</summary>

Generating all permutations of a number with d digits would be O(d!), which is O(10!) = 3,628,800 for 10-digit numbers. This is acceptable for small d but inefficient compared to our O(1) solution.

</details>

<details>
<summary>4. Can this approach be extended to powers of other numbers?</summary>

Yes, the same digit frequency comparison technique can be used to check if a number can be rearranged to form a power of any given base. You would generate powers of that base within the number range and compare digit frequencies.

</details>

<details>
<summary>5. What is the advantage of the hashing approach?</summary>

The hashing approach (Approach 3) converts the digit frequency into a single numeric value. This allows for O(1) comparisons using primitive values instead of comparing arrays or strings.

</details>

<details>
<summary>6. How many digit combinations are possible for a d-digit number?</summary>

There are 10^d possible digit combinations, but many are invalid (like those with leading zeros). Our solution efficiently checks only the valid possibilities that are powers of two.

</details>

<details>
<summary>7. What is the largest power of 2 we need to consider?</summary>

For n ≤ 10⁹, the largest power of 2 is 2²⁹ = 536,870,912 (9 digits) and 2³⁰ = 1,073,741,824 (10 digits). We need to consider powers from 2⁰ to 2³⁰ inclusive.

</details>

<details>
<summary>8. Can negative numbers be handled?</summary>

The problem states that n is positive (1 ≤ n ≤ 10⁹), so we don't need to handle negative numbers. Powers of 2 are always positive.

</details>

<details>
<summary>9. Is the digit frequency method accurate for numbers with repeated digits?</summary>

Yes, the digit frequency method accurately captures repeated digits. For example, 338 would have two 3's and one 8, and would match a power of 2 with the same digit counts.

</details>

<details>
<summary>10. What is the space complexity of storing digit frequencies?</summary>

The space complexity is O(1) since we only store an array of 10 integers (for digits 0-9) or a single numeric hash value, regardless of input size.

</details>

## Related Problems

- [2094. Finding 3-Digit Even Numbers](/Leetcode/2094-finding-3-digit-even-numbers.html): test all even three-digit numbers with digit counts.
- [1295. Find Numbers with Even Number of Digits](/Leetcode/1295-find-numbers-with-even-number-of-digits.html): count digits in several ways.
- [3783. Mirror Distance of an Integer](/Leetcode/3783-mirror-distance-integer.html): reverse the digits of a number.
- [1290. Convert Binary Number in a Linked List to Integer](/Leetcode/1290-convert-binary-number-in-linked-list-to-integer.html): read binary digits from a linked list.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
