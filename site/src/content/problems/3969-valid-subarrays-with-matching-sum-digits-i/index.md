---
number: 3969
name: "Valid Subarrays With Matching Sum Digits I"
title: "LeetCode 3969: Valid Subarrays With Matching Sum Digits I"
description: "LeetCode 3969: keep a running sum for each start and test its last digit before its first digit. O(n² log S) code in C++, Java and Python."
level: "medium"
topics: ["Arrays", "Prefix Sum", "Mathematics"]
sourceTopics: ["Array", "Hash Table", "Sliding Window", "Enumeration", "Prefix Sum"]
contest: "Weekly Contest 507, Question 2"
leetcode: "https://leetcode.com/problems/valid-subarrays-with-matching-sum-digits-i/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/3969.png"
quick: {"ask": "Count the subarrays of `nums` whose sum starts with the digit `x` and also ends with the digit `x`.", "answer": "Fix the left end and add the elements one by one. For each sum, check the last digit with `sum % 10`. Only if it fits, remove digits from the end until one digit is left, and compare this one.", "insight": "The last digit is cheap to test, and it already rejects about nine of ten sums."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n² log S)", "space": "O(1)"}, {"heading": "Alternative: Compare as Text", "name": "Compare as Text", "note": "Alternative", "time": "O(n² log S)", "space": "O(log S)"}]
player: "table"
---

## The Problem in Brief

You get an array `nums` and a digit `x` from 1 to 9. A subarray is valid if the first digit and the last digit of its sum are both `x`. Return the number of valid subarrays.

A sum with a single digit is its own first and last digit.

**Limits:** 1 ≤ length of nums ≤ 1500, 1 ≤ nums\[i] ≤ 10<sup>9</sup>, 1 ≤ x ≤ 9.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [2, 20, 200], x = 2`

**Output:** `3`

The sums 2, 22 and 222 are valid. 20, 200 and 220 end with 0.

</div>

<div class="card">

### Example 2

**Input:** `nums = [5, 50, 500], x = 5`

**Output:** `3`

The sums 5, 55 and 555 fit. 50, 500 and 550 end with 0.

</div>

<div class="card">

### Example 3

**Input:** `nums = [4, 4], x = 4`

**Output:** `2`

The two single values fit. Their sum 8 does not.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/valid-subarrays-with-matching-sum-digits-i/)

</aside>

## Key Insight

With at most 1500 elements there are about 1.1 million subarrays. It is possible to look at all of them, as long as each sum is not calculated from the start again. Adding one new element to the running sum is enough.

The last digit of a number is its remainder after a division by 10. The first digit needs a small loop. So test the last digit first and enter the loop only if necessary.

<aside class="warning">

**Common mistake: storing the sum in 32 bits** 1500 elements of one billion each give 1.5 × 10<sup>12</sup>. A 32-bit number overflows after three such elements.

</aside>

## Solution

### Steps

1. Take each index as a left end and set the sum to 0.
2. Move the right end to the right and add each element.
3. If `sum % 10` is not `x`, go on with the next element.
4. Otherwise divide a copy of the sum by 10 until it is smaller than 10.
5. If this digit is `x`, count the subarray.

### Code

<!-- code: 1-solution -->

### Why It Works

Each subarray belongs to exactly one left end and one right end, so it is tested once. The running sum is exact at every step. Dividing by 10 removes the last digit, so the number that is left at the end is the first digit.

### Complexity

| Time | Space |
| --- | --- |
| O(n² log S) | O(1) |

`S` is the largest sum. It has at most 13 digits, so the inner loop is very short.

## Step-by-Step Example

Take `nums = [3, 10, 20, 33], x = 3`.

| Left end | Sums | Valid |
| --- | --- | --- |
| 0 | 3, 13, 33, 66 | 3 and 33 |
| 1 | 10, 30, 63 | none |
| 2 | 20, 53 | none |
| 3 | 33 | 33 |

Three subarrays are valid.

## Alternative: Compare as Text

Turn each sum into text and compare the first and the last character. This is easy to read, but creating a text for every sum is slower.

<!-- code: 2-python-version -->

**Time:** O(n² log S). **Space:** O(log S).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 879 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [7], x = 7` | `1` | One digit is the first and the last digit |
| `nums = [10], x = 1` | `0` | The first digit fits, the last one does not |
| `nums = [1000000000, 1], x = 1` | `2` | The sum 1000000001 has ten digits |

## FAQs

<details>
<summary>Why is x never 0?</summary>

A positive number never starts with 0, so the answer would always be 0.

</details>

<details>
<summary>Is there a faster way for longer arrays?</summary>

Yes. For each length of the sum, the sums with a fixed first digit form one interval. Prefix sums and two moving borders count them together with the last digit. For 1500 elements this is not necessary.

</details>

<details>
<summary>Can I use the logarithm to find the first digit?</summary>

It is possible, but rounding errors can give a wrong digit near powers of ten. The division loop is always exact.

</details>

## Related Problems

- [4011. Count Subarrays With Even Odd Ratio I](/Leetcode/4011-count-subarrays-with-even-odd-ratio-i.html): also counts subarrays with a special property.
- [2302. Count Subarrays With Score Less Than K](/Leetcode/2302-count-subarrays-with-score-less-than-k.html): also works with the sums of all subarrays.
- [4140. Count Pairs With Equal Digit Sum and Index Gap](/Leetcode/4140-count-pairs-with-equal-digit-sum-and-index-gap.html): also uses the digits of numbers.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
