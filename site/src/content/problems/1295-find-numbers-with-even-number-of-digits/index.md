---
number: 1295
name: "Find Numbers with Even Number of Digits"
title: "LeetCode 1295 | Find Numbers with Even Number of Digits"
description: "Learn LeetCode 1295 solutions with C++, Java, and Python. Count numbers with even digits using math and string methods. Explained step by step."
level: "easy"
topics: ["Arrays", "Mathematics"]
sourceTopics: ["Arrays", "Digit Counting", "Math"]
companies: ["Google", "Amazon", "Microsoft"]
leetcode: "https://leetcode.com/problems/find-numbers-with-even-number-of-digits/"
published: "2025-04-29"
updated: "2025-04-29"
image: "/Leetcode/Images/1295.png"
imageAlt: "Find Numbers with Even Number of Digits"
quick: {"ask": "Given an array `nums` of integers, return how many of them contain an even number of digits.", "answer": "This approach uses mathematical properties to count digits in constant time using logarithms. The number of digits in a number n is floor(log10(n)) + 1."}
recommended: 3
approaches: [{"heading": "Approach 1: Mathematical Digit Counting", "name": "Mathematical Digit Counting", "time": "O(n\\*d)", "space": "O(1)"}, {"heading": "Approach 2: String Conversion Method", "name": "String Conversion Method", "time": "O(n\\*d)", "space": "O(d)"}, {"heading": "Approach 3: Logarithmic Approach (Optimal)", "name": "Logarithmic Approach", "note": "Optimal", "time": "O(n)", "space": "O(1)"}, {"heading": "Approach 4: Range-Based Digit Counting", "name": "Range-Based Digit Counting", "time": "O(n)", "space": "O(1)"}]
---

<aside class="tip">

**Pro Tip:** This problem is excellent for practicing different approaches to digit counting in numbers. The optimal solution runs in O(n) time with O(1) space.

</aside>

The problem "Find Numbers with Even Number of Digits" (LeetCode 1295) requires us to count how many numbers in an array have an even number of digits. This problem tests our ability to work with digits of numbers and efficiently count them.

## Problem Statement

Given an array `nums` of integers, return how many of them contain an even number of digits.

### Constraints

- `1 ≤ nums.length ≤ 500`
- <code>1 ≤ nums\[i\] ≤ 10<sup>5</sup></code>

<aside class="note">

**Problem Link:**[View on LeetCode ↗](https://leetcode.com/problems/find-numbers-with-even-number-of-digits/)

</aside>

### Example 1

<pre><code><b>Input:</b> nums = [12,345,2,6,7896]
<b>Output:</b> 2
<b>Explanation:</b> 
12 contains 2 digits (even number of digits). 
345 contains 3 digits (odd number of digits). 
2 contains 1 digit (odd number of digits). 
6 contains 1 digit (odd number of digits). 
7896 contains 4 digits (even number of digits). 
Therefore only 12 and 7896 contain an even number of digits.</code></pre>

### Example 2

<pre><code><b>Input:</b> nums = [555,901,482,1771]
<b>Output:</b> 1 
<b>Explanation:</b> 
Only 1771 contains an even number of digits.</code></pre>

<aside class="note">

**Note:** The key insight is recognizing that we can count digits either mathematically or by converting numbers to strings.

</aside>

## Approach 1: Mathematical Digit Counting

This approach counts the digits of each number mathematically by repeatedly dividing the number by 10 until it becomes 0. The number of divisions gives us the digit count.

### Algorithm Steps

1. **Initialize** a counter to 0
2. **Iterate** through each number in the array
3. **For each number**:
   - Initialize digit count to 0
   - While number \> 0:
     - Increment digit count
     - Divide number by 10 (integer division)
   - If digit count is even, increment counter
4. **Return** the counter

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n\*d) | O(1) |

Where n is the number of elements and d is the average number of digits

### Implementation

<!-- code: 1-solution -->

<aside class="tip">

**Advantage:** This approach doesn't require any additional space beyond the counter variable, making it very space-efficient.

</aside>

## Approach 2: String Conversion Method

This approach converts each number to a string and checks the length of the string to determine if it has an even number of digits.

### Algorithm Steps

1. **Initialize** a counter to 0
2. **Iterate** through each number in the array
3. **Convert** the number to a string
4. **Check** if the string length is even
5. **Increment** counter if length is even
6. **Return** the counter

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n\*d) | O(d) |

Where n is the number of elements and d is the average number of digits

### Implementation

<!-- code: 2-solution -->

<aside class="note">

**Note:** While this approach is more readable, it uses additional space for string conversion. The mathematical approach is more space-efficient.

</aside>

## Approach 3: Logarithmic Approach (Optimal)

This approach uses mathematical properties to count digits in constant time using logarithms. The number of digits in a number n is floor(log10(n)) + 1.

### Algorithm Steps

1. **Initialize** a counter to 0
2. **Iterate** through each number in the array
3. **Calculate** digit count using log10
4. **Check** if digit count is even
5. **Increment** counter if even
6. **Return** the counter

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(1) |

### Implementation

<!-- code: 3-solution -->

<aside class="tip">

**Optimal Solution:** This approach is both time and space efficient, as it calculates digit count in constant time without additional space.

</aside>

## Approach 4: Range-Based Digit Counting

This approach leverages the constraint that numbers are between 1 and 10<sup>5</sup> to determine digit count by checking number ranges.

### Algorithm Steps

1. **Initialize** a counter to 0
2. **Define** ranges for numbers with even digits:
   - 10-99 (2 digits)
   - 1000-9999 (4 digits)
   - 100000 (6 digits)
3. **Iterate** through each number
4. **Check** if number falls in any even-digit range
5. **Increment** counter if it does
6. **Return** the counter

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(1) |

### Implementation

<!-- code: 4-solution -->

<aside class="note">

**Note:** This approach is very efficient for this specific problem due to the constrained input range, but wouldn't work for arbitrary number ranges.

</aside>

## Comparison of Approaches

| Approach | Time Complexity | Space Complexity | When to Use | Pros | Cons |
| --- | --- | --- | --- | --- | --- |
| Mathematical | O(n\*d) | O(1) | General case | Space efficient | Slightly slower |
| String Conversion | O(n\*d) | O(d) | Readability | Easy to understand | Uses extra space |
| Logarithmic | O(n) | O(1) | Optimal solution | Fast and efficient | Math library needed |
| Range-Based | O(n) | O(1) | Constrained inputs | Very fast | Not generalizable |

<aside class="tip">

**Interview Tip:** The mathematical approach is generally preferred in interviews as it demonstrates understanding of number manipulation without relying on string conversion.

</aside>

## Frequently Asked Questions

<details>
<summary>1. Why does the mathematical approach work for counting digits?</summary>

The mathematical approach works because each division by 10 effectively removes the last digit of the number. By counting how many times we can divide the number by 10 before it becomes 0, we're counting its digits.

</details>

<details>
<summary>2. Is the string conversion method slower than the mathematical approach?</summary>

Both methods have similar time complexity (O(n\*d)), but the string conversion method uses additional space for the string representations. The mathematical approach is generally more space-efficient.

</details>

<details>
<summary>3. How does the logarithmic approach count digits?</summary>

The logarithmic approach uses the mathematical property that floor(log10(n)) + 1 gives the number of digits in n. For example, log10(100) = 2, so floor(2) + 1 = 3 digits.

</details>

<details>
<summary>4. What's the advantage of the range-based approach?</summary>

The range-based approach is extremely fast (O(n) time) because it only needs to check number ranges rather than count digits. However, it only works for the specific input constraints of this problem.

</details>

<details>
<summary>5. How would you handle negative numbers in these solutions?</summary>

For negative numbers, you would first take the absolute value before counting digits. All given solutions can be easily modified to handle negatives by adding abs() or similar functions.

</details>

<details>
<summary>6. Which approach is best for very large numbers?</summary>

For very large numbers (beyond 10<sup>18</sup>), the logarithmic approach is most reliable as it maintains O(1) time complexity per number, while the mathematical approach would take longer with more digits.

</details>

<details>
<summary>7. Can these solutions be optimized further?</summary>

The logarithmic and range-based approaches are already optimal for this problem. The mathematical approach could be optimized with loop unrolling for small digit counts, but the improvement would be minimal.

</details>

<details>
<summary>8. How would you test these solutions?</summary>

Test cases should include: single-digit numbers, numbers with exactly 2/4 digits, the maximum value (100000), edge cases like 10, 99, 100, 9999, and random numbers in between.

</details>

<details>
<summary>9. What's the space complexity of the string conversion method?</summary>

The string conversion method has O(d) space complexity where d is the number of digits, as it needs to store the string representation of each number temporarily.

</details>

<details>
<summary>10. How does this problem relate to real-world applications?</summary>

Digit counting is fundamental in data validation, formatting numbers for display, and in algorithms that need to process numbers digit-by-digit (like checksum calculations).

</details>

<aside class="note">

**Final Thoughts:** This problem demonstrates multiple approaches to digit counting, each with different trade-offs. While the string conversion method is most readable, the mathematical and logarithmic approaches are more efficient. The range-based solution shows how constraints can be leveraged for optimal performance.

</aside>

## Related Problems

- [3536. Maximum Product of Two Digits](/Leetcode/3536-maximum-product-of-two-digits.html): find the two largest digits.
- [3622. Check Divisibility by Digit Sum and Product](/Leetcode/3622-check-divisibility-by-digit-sum-and-product.html): use digit sums and digit products.
- [4022. K-th Digit in Infinite String](/Leetcode/4022-k-th-digit-in-infinite-string.html): locate a digit in an endless string.
- [3550. Smallest Index With Digit Sum Equal to Index](/Leetcode/3550-smallest-index-with-digit-sum-equal-to-index.html): compare digit sums with indices.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
