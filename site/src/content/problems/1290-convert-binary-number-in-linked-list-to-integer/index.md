---
number: 1290
name: "Convert Binary Number in a Linked List to Integer"
title: "1290. Convert Binary Number in a Linked List to Integer"
description: "Complete solution for LeetCode 1290 with efficient algorithms, multiple approaches, and code implementations for converting binary linked list to decimal."
level: "easy"
topics: ["Linked List", "Bit Manipulation", "Mathematics"]
sourceTopics: ["Linked List", "Bit Manipulation", "Math"]
companies: ["Amazon", "Microsoft", "Google"]
leetcode: "https://leetcode.com/problems/convert-binary-number-in-a-linked-list-to-integer/"
published: "2025-06-22"
image: "/Leetcode/Images/1290.png"
imageAlt: "Binary Linked List to Integer Visualization"
quick: {"ask": "Given `head` which is a reference node to a singly-linked list. Return the decimal value of the number in the linked list.", "answer": "This approach directly converts the binary linked list to decimal by traversing the list once.", "insight": "Start with result = 0"}
recommended: 1
approaches: [{"heading": "Approach 1: Linear Traversal with Bit Shifting", "name": "Linear Traversal with Bit Shifting", "time": "O(n)", "space": "O(1)"}, {"heading": "Approach 2: String Conversion", "name": "String Conversion", "time": "O(n)", "space": "O(n)"}]
updated: "2025-07-15"
---

## Problem Statement

Given `head` which is a reference node to a singly-linked list. The value of each node in the linked list is either 0 or 1. The linked list holds the binary representation of a number.

Return the decimal value of the number in the linked list. The most significant bit is at the head of the linked list.

### Example 1

```text
Input: head = [1,0,1]
Output: 5
Explanation: (101) in base 2 = (5) in base 10
```

### Example 2

```text
Input: head = [0]
Output: 0
```

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/convert-binary-number-in-a-linked-list-to-integer/)

</aside>

## Key Insight

The solution leverages the fact that binary numbers can be converted to decimal by traversing the linked list and accumulating the result:

1. Start with result = 0
2. For each node in the linked list:
   - Left shift result by 1 (equivalent to multiplying by 2)
   - Add the current node's value to the result
3. Return the accumulated result

<aside class="tip">

**Why this works:** Each left shift operation moves the existing bits to the left, making room for the new bit at the least significant position.

</aside>

## Approach 1: Linear Traversal with Bit Shifting

This approach directly converts the binary linked list to decimal by traversing the list once.

### Algorithm Steps

1. Initialize result to 0
2. Traverse the linked list from head to tail:
   - Left shift result by 1 (result = result \* 2)
   - Add current node's value to result (result += node.val)
3. Return the final result

<!-- code: 1-optimal-solution -->

<aside class="tip">

**Complexity:** O(n) time, O(1) space - where n is the number of nodes in the linked list

</aside>

## Approach 2: String Conversion

This approach converts the binary linked list to a string first, then converts the string to decimal.

### Algorithm Steps

1. Traverse the linked list and build a binary string
2. Convert the binary string to decimal using built-in functions
3. Return the decimal value

<!-- code: 2-alternative-solution -->

<aside class="note">

**Complexity:** O(n) time, O(n) space - requires extra space for the string

</aside>

## Approach Comparison

| Approach | Time | Space | Best For |
| --- | --- | --- | --- |
| Bit Shifting | O(n) | O(1) | Optimal solution |
| String Conversion | O(n) | O(n) | Readability |

<aside class="tip">

**Recommendation:** Use the bit shifting approach for optimal performance

</aside>

## Edge Cases

### 1. Single node with value 0

```text
Input: [0] → Output: 0
```

### 2. Single node with value 1

```text
Input: [1] → Output: 1
```

### 3. All zeros

```text
Input: [0,0,0] → Output: 0
```

### 4. All ones

```text
Input: [1,1,1] → Output: 7
```

### 5. Maximum length (30 nodes)

```text
Input: [1,1,...,1] (30 times) → Output: 2^30 - 1
```

<aside class="warning">

**Note:** The bit shifting approach works for the maximum constraint (30 nodes) as 2^30-1 fits within a 32-bit signed integer

</aside>

## Frequently Asked Questions

<details>
<summary>Why does left shifting work for binary conversion?</summary>

Left shifting by 1 is equivalent to multiplying by 2 in binary. Each shift moves the existing bits left, making room for the new bit at the least significant position.

</details>

<details>
<summary>Can we solve this recursively?</summary>

Yes, but recursion would use O(n) stack space and isn't more efficient than the iterative solution.

</details>

<details>
<summary>What's the difference between bit shifting and multiplying by 2?</summary>

Bit shifting (\<\<) is generally faster at the hardware level than multiplication, though modern compilers often optimize multiplication by 2 to use bit shifting.

</details>

<details>
<summary>Why not use pow() function for conversion?</summary>

Using pow() would require tracking the position of each bit, making the solution more complex without any benefit over the bit shifting approach.

</details>

<details>
<summary>How does this handle leading zeros?</summary>

The problem states the most significant bit is at the head, so leading zeros are part of the number (e.g., \[0,1,0\] represents binary 010 which is decimal 2).

</details>

<details>
<summary>Can this be extended to other bases?</summary>

Yes, similar approaches work for other bases by multiplying by the base instead of shifting bits.

</details>

<details>
<summary>What if the linked list is empty?</summary>

The problem constraints state the linked list is not empty, so we don't need to handle this case.

</details>

<details>
<summary>Why is the bitwise OR used instead of addition?</summary>

Bitwise OR (\|) and addition (+) would work the same in this case since we're only dealing with 0 and 1, but OR is slightly more idiomatic for bit manipulation.

</details>

<details>
<summary>How would you explain this to a beginner?</summary>

Imagine reading a binary number left to right. For each digit, double your current total and add the new digit. This is exactly what the bit shifting approach does.

</details>

<details>
<summary>Can we reverse the linked list first?</summary>

Yes, but reversing would require O(n) time and space without providing any benefit over the straightforward approach.

</details>

<aside class="note">

**Final Recommendation:** The bit shifting approach provides the most efficient solution with optimal time and space complexity, making it ideal for this problem.

</aside>

## Related Problems

- [1829. Maximum XOR for Each Query](/Leetcode/1829-maximum-xor-for-each-query.html): combine prefix XOR with a bit mask.
- [869. Reordered Power of 2](/Leetcode/869-reordered-power-of-2.html): compare numbers by their digit counts.
- [3783. Mirror Distance of an Integer](/Leetcode/3783-mirror-distance-integer.html): reverse the digits of a number.
- [4036. Lexicographically Largest String After Pair Transformations](/Leetcode/4036-lexicographically-largest-string-after-pair-transformations.html): merge equal letters like binary digits.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
