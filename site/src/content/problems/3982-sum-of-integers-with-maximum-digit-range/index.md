---
number: 3982
name: "Sum of Integers with Maximum Digit Range"
title: "LeetCode 3982: Sum of Integers with Maximum Digit Range"
description: "LeetCode 3982: find the largest and smallest digit of each number and keep the sum for the best range so far. O(n) code in C++, Java and Python."
level: "easy"
topics: ["Arrays", "Mathematics"]
sourceTopics: ["Array", "Math"]
contest: "Weekly Contest 509, Question 1"
leetcode: "https://leetcode.com/problems/sum-of-integers-with-maximum-digit-range/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/3982.png"
quick: {"ask": "The digit range of a number is its largest digit minus its smallest digit. Return the sum of all numbers in `nums` that have the largest digit range.", "answer": "Calculate the digit range of each number. If it is larger than the best range so far, start a new sum with this number. If it is equal, add the number. Otherwise skip it.", "insight": "A better range makes the old sum worthless, so one pass is enough."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n · d)", "space": "O(1)"}, {"heading": "Alternative: Two Passes", "name": "Two Passes", "note": "Alternative", "time": "O(n · d)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

For the number 5830 the largest digit is 8 and the smallest is 0, so its digit range is 8. Find the largest digit range that appears in `nums`. Then return the sum of **all** numbers that reach it.

**Limits:** 1 ≤ length of nums ≤ 100, 10 ≤ nums\[i] ≤ 10<sup>5</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [42, 86, 77]`

**Output:** `128`

The ranges are 2, 2 and 0. 42 + 86 = 128.

</div>

<div class="card">

### Example 2

**Input:** `nums = [19, 91, 55]`

**Output:** `110`

19 and 91 both have the range 8.

</div>

<div class="card">

### Example 3

**Input:** `nums = [33, 44]`

**Output:** `77`

All ranges are 0, so all numbers count.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/sum-of-integers-with-maximum-digit-range/)

</aside>

## Key Insight

You could go through the numbers twice: first find the largest range, then add the fitting numbers. But the two passes can be joined.

Think of a record in sports. If someone ties the record, you add the name to the list. If someone breaks it, you throw the list away and start a new one.

<aside class="warning">

**Common mistake: forgetting to reset the sum** When a larger range appears, the numbers collected before no longer count. The sum must be replaced, not increased.

</aside>

## Solution

### Steps

1. Start with the best range -1 and the sum 0.
2. For each number, find its largest and smallest digit.
3. If the range is larger than the best, save it and set the sum to this number.
4. If it is equal to the best, add the number to the sum.
5. Return the sum.

### Code

<!-- code: 1-solution -->

### Why It Works

After each number the sum contains exactly the numbers seen so far that have the best range so far. This is true at the start, and each of the three cases keeps it true. After the last number, "so far" means the whole array.

### Complexity

| Time | Space |
| --- | --- |
| O(n · d) | O(1) |

`d` is the number of digits, at most 6 here.

## Step-by-Step Example

Take `nums = [35, 204, 111, 480, 59]`.

| Number | Largest | Smallest | Range | Sum |
| --- | --- | --- | --- | --- |
| 35 | 5 | 3 | 2 | 35 |
| 204 | 4 | 0 | 4 | 204 |
| 111 | 1 | 1 | 0 | 204 |
| 480 | 8 | 0 | 8 | 480 |
| 59 | 9 | 5 | 4 | 480 |

The largest range is 8, and only 480 has it.

## Alternative: Two Passes

Store the range of each number in a list, find the maximum, and add the numbers that match it. It is a little longer but very easy to read.

<!-- code: 2-python-version -->

**Time:** O(n · d). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 889 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [10]` | `10` | One number always has the largest range |
| `nums = [99, 100000]` | `100000` | The range is 1, because of the digits 1 and 0 |
| `nums = [90, 900, 9000]` | `9990` | All have the range 9 |

## FAQs

<details>
<summary>How do I get the digits without text?</summary>

Take `x % 10` for the last digit and `x / 10` to remove it. Repeat until the number is 0.

</details>

<details>
<summary>Can the digit range be larger than 9?</summary>

No. The digits go from 0 to 9, so the range is between 0 and 9.

</details>

<details>
<summary>Can the sum overflow?</summary>

No. At most 100 numbers of at most 100,000 give 10 million.

</details>

## Related Problems

- [3536. Maximum Product of Two Digits](/Leetcode/3536-maximum-product-of-two-digits.html): also looks at the largest digits of a number.
- [3550. Smallest Index With Digit Sum Equal to Index](/Leetcode/3550-smallest-index-with-digit-sum-equal-to-index.html): calculates a value from the digits of each element.
- [4140. Count Pairs With Equal Digit Sum and Index Gap](/Leetcode/4140-count-pairs-with-equal-digit-sum-and-index-gap.html): also compares numbers by their digits.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
