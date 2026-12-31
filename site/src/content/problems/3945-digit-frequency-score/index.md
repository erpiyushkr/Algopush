---
number: 3945
name: "Digit Frequency Score"
title: "LeetCode 3945: Digit Frequency Score Solution"
description: "LeetCode 3945: adding d times its frequency for each digit is just the digit sum. O(log n) solution in C++, Java and Python with a short proof."
level: "easy"
topics: ["Mathematics"]
sourceTopics: ["Hash Table", "Math"]
contest: "Weekly Contest 504, Question 1"
leetcode: "https://leetcode.com/problems/digit-frequency-score/"
published: "2027-01-01"
updated: "2027-01-01"
image: "/img/problems/3945.png"
quick: {"ask": "For each different digit `d` of `n`, multiply `d` by the number of times it appears. Return the sum of these products.", "answer": "This is simply the sum of all digits of `n`. Take them off one at a time with `% 10` and add them.", "insight": "Three 4s give 4 × 3, and that is the same as 4 + 4 + 4."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(log n)", "space": "O(1)"}, {"heading": "Alternative: Count the Digits", "name": "Count the Digits", "note": "Alternative", "time": "O(log n)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

You get a positive integer `n`. For every different digit `d` in it, count how often it appears and multiply this count by `d`. Add up the products and return the result.

**Limits:** 1 ≤ n ≤ 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `n = 4414`

**Output:** `13`

The 4 appears 3 times, the 1 once: 4 × 3 + 1 × 1.

</div>

<div class="card">

### Example 2

**Input:** `n = 9009`

**Output:** `18`

The two 9s give 18, the two 0s give 0.

</div>

<div class="card">

### Example 3

**Input:** `n = 6`

**Output:** `6`

A single digit.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/digit-frequency-score/)

</aside>

## Key Insight

The statement suggests a table of frequencies. Before you build it, ask what a product like 4 × 3 means here. It is the digit 4, added once for each time it appears.

If you do this for all digits, every digit of the number is added exactly once. The complicated score is nothing else than the digit sum.

<aside class="warning">

**Common mistake: losing repeated digits in a set** If you put the digits into a set and add them, 4414 gives 4 + 1 = 5. Repeated digits have to count every time.

</aside>

## Solution

### Steps

1. Start with the score 0.
2. Add the last digit, `n % 10`.
3. Remove it with `n = n / 10`.
4. Repeat until `n` is 0, then return the score.

### Code

<!-- code: 1-solution -->

### Why It Works

Suppose the digit `d` appears `f` times. In the digit sum it is added `f` times, which gives `d × f`. This is exactly its part of the score. As this is true for every digit, both sums are equal.

### Complexity

| Time | Space |
| --- | --- |
| O(log n) | O(1) |

A number up to 10<sup>9</sup> has at most 10 digits.

## Step-by-Step Example

Take `n = 72272`.

| Step | Number | Last digit | Score |
| --- | --- | --- | --- |
| 1 | 72272 | 2 | 2 |
| 2 | 7227 | 7 | 9 |
| 3 | 722 | 2 | 11 |
| 4 | 72 | 2 | 13 |
| 5 | 7 | 7 | 20 |

With frequencies you get the same: 7 × 2 + 2 × 3 = 14 + 6 = 20.

## Alternative: Count the Digits

Follow the statement and count each digit from 0 to 9 first. Then add up `digit × count`. This is useful if the rule is changed, for example to the square of the frequency.

<!-- code: 2-python-version -->

**Time:** O(log n). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 756 small inputs and checked against a separate simple solution.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `n = 1` | `1` | The smallest number |
| `n = 1000000000` | `1` | Zeros add nothing |
| `n = 999999999` | `81` | The largest possible score |

## FAQs

<details>
<summary>Do the zeros matter?</summary>

No. A 0 gives the product 0, no matter how often it appears.

</details>

<details>
<summary>Is the loop correct for a single digit?</summary>

Yes. The digit is added, then `n / 10` is 0 and the loop ends.

</details>

<details>
<summary>When would I really need the frequencies?</summary>

If the count is used in another way than a simple product, for example `d × f²`. Then the sum cannot be split into single digits.

</details>

## Related Problems

- [3959. Check Good Integer](/Leetcode/3959-check-good-integer.html): also adds up a value for every digit.
- [3550. Smallest Index With Digit Sum Equal to Index](/Leetcode/3550-smallest-index-with-digit-sum-equal-to-index.html): also uses digit sums.
- [4000. Largest Integer With Given Digit Sum](/Leetcode/4000-largest-integer-with-given-digit-sum.html): asks for a number with a given digit sum.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
