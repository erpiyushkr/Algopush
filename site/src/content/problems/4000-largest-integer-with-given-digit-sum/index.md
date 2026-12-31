---
number: 4000
name: "Largest Integer With Given Digit Sum"
title: "LeetCode 4000: Largest Integer With Given Digit Sum"
description: "LeetCode 4000: fill the digits from the left and always take the largest one you can. O(n) greedy solution in C++, Java and Python with an example."
level: "easy"
topics: ["Mathematics", "Greedy"]
sourceTopics: ["Math", "Greedy"]
contest: "Weekly Contest 512, Question 1"
leetcode: "https://leetcode.com/problems/largest-integer-with-given-digit-sum/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4000.png"
quick: {"ask": "Return the largest number with at most `n` digits whose digits add up to `s`, or -1 if there is none.", "answer": "If `s` is larger than `9 × n`, return -1. Otherwise fill `n` places from left to right and put the largest possible digit into each one: 9, or what is left of `s`.", "insight": "A digit further to the left is always worth more than all digits to its right together."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Brute Force: Count Down", "name": "Count Down", "note": "Brute force", "time": "O(n · 10ⁿ)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

You get two numbers `n` and `s`. Look at all numbers from 0 upwards that have at most `n` digits. Among those with the digit sum `s`, return the largest. If no number has this digit sum, return -1.

**Limits:** 1 ≤ n ≤ 5, 0 ≤ s ≤ 100.

<div class="cards">

<div class="card">

### Example 1

**Input:** `n = 3, s = 12`

**Output:** `930`

9 goes to the front, the other 3 behind it, and the last place gets 0.

</div>

<div class="card">

### Example 2

**Input:** `n = 1, s = 7`

**Output:** `7`

There is only one place.

</div>

<div class="card">

### Example 3

**Input:** `n = 4, s = 40`

**Output:** `-1`

Four nines give only 36.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/largest-integer-with-given-digit-sum/)

</aside>

## Key Insight

Compare 930 with 399. The digit sum of 399 is larger, but 930 is the larger number, because its first digit is larger. So spend the digit sum as far to the left as possible.

The first place takes up to 9. Whatever is left goes to the second place, and so on. If the sum is used up, the remaining places get 0.

<aside class="warning">

**Common mistake: stopping when the sum is used up** For `n = 3` and `s = 9` the answer is 900, not 9. The remaining places must be filled with zeros.

</aside>

## Solution

### Steps

1. If `s` is larger than `9 × n`, return -1.
2. Start with the number 0.
3. Repeat `n` times: take `d`, the smaller of 9 and the remaining `s`.
4. Add `d` as a new last digit and subtract it from `s`.
5. Return the number.

### Code

<!-- code: 1-solution -->

### Why It Works

Take any other number with the same digit sum and compare both from the left. At the first place where they differ, the greedy number has the larger digit, since it always takes the largest possible one. A larger digit at the first difference makes the whole number larger.

If `s` is at most `9 × n`, the sum is always used up after `n` places.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

With `n ≤ 5` this is at most five steps.

## Step-by-Step Example

Take `n = 4, s = 21`.

| Place | Sum left | Digit | Number so far |
| --- | --- | --- | --- |
| 1 | 21 | 9 | 9 |
| 2 | 12 | 9 | 99 |
| 3 | 3 | 3 | 993 |
| 4 | 0 | 0 | 9930 |

## Brute Force: Count Down

Start with the largest number with `n` digits and go down until the digit sum fits. For five digits this is at most 100,000 numbers.

<!-- code: 2-python-version -->

**Time:** O(n · 10ⁿ). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 461 small inputs and checked against a separate simple solution.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `n = 5, s = 0` | `0` | Only the number 0 has the digit sum 0 |
| `n = 5, s = 45` | `99999` | Every place gets a 9 |
| `n = 2, s = 1` | `10` | The single 1 goes to the front |

## FAQs

<details>
<summary>Why does "at most n digits" lead to exactly n digits?</summary>

A number with more digits is always larger. If `s` is not 0, a zero can be added at the end without changing the digit sum. So the largest number uses all `n` places.

</details>

<details>
<summary>How do I get the smallest number instead?</summary>

Fill the places from the right with the largest possible digits. For exactly `n` digits you also have to keep a 1 for the first place.

</details>

<details>
<summary>When is the answer -1?</summary>

Only when `s` is larger than `9 × n`. Every digit sum from 0 to `9 × n` can be reached.

</details>

## Related Problems

- [3536. Maximum Product of Two Digits](/Leetcode/3536-maximum-product-of-two-digits.html): also works with single digits of a number.
- [1432. Max Difference You Can Get From Changing an Integer](/Leetcode/1432-max-difference-you-can-get-from-changing-an-integer.html): also changes digits to make a number as large as possible.
- [3963. Create Grid With Exactly One Path](/Leetcode/3963-create-grid-with-exactly-one-path.html): another problem where you build the answer yourself.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
