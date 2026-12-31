---
number: 4078
name: "Three Fibonacci Sum"
title: "LeetCode 4078: Three Fibonacci Sum Solution"
description: "LeetCode 4078: three Fibonacci terms in a row add up to twice the last one, so check whether n / 2 is a Fibonacci number. C++, Java and Python code."
level: "easy"
topics: ["Mathematics"]
sourceTopics: ["Math", "Simulation"]
contest: "Weekly Contest 523, Question 1"
leetcode: "https://leetcode.com/problems/three-fibonacci-sum/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4078.png"
quick: {"ask": "Return whether `n` is the sum of three neighbouring numbers of the Fibonacci sequence 0, 1, 1, 2, 3, 5, 8, ...", "answer": "The third number is the sum of the first two. So all three together are twice the third number. Check that `n` is even and that half of it is a Fibonacci number.", "insight": "a + b + (a + b) = 2 × (a + b)."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(log n)", "space": "O(1)"}, {"heading": "Alternative: Add Three Terms", "name": "Add Three Terms", "note": "Alternative", "time": "O(log n)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

In the Fibonacci sequence every number is the sum of the two before it. It starts with 0 and 1.

You get a number `n`. Return true if three terms that follow each other in the sequence add up to `n`.

**Limits:** 1 ≤ n ≤ 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `n = 4`

**Output:** `true`

1 + 1 + 2.

</div>

<div class="card">

### Example 2

**Input:** `n = 26`

**Output:** `true`

5 + 8 + 13.

</div>

<div class="card">

### Example 3

**Input:** `n = 12`

**Output:** `false`

Half of it is 6, and 6 is not in the sequence.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/three-fibonacci-sum/)

</aside>

## Key Insight

Call the three terms `a`, `b` and `c`. In this sequence `c = a + b`. So the sum `a + b + c` is `c + c`.

That turns a question about three numbers into a question about one: is `n / 2` a Fibonacci number? The numbers grow so fast that only about 45 of them are below 10<sup>9</sup>.

<aside class="warning">

**Common mistake: forgetting odd numbers** With integer division, 5 / 2 gives 2, which is in the sequence. But 5 is odd and can never be twice a number. Check this first.

</aside>

## Solution

### Steps

1. If `n` is odd, return false.
2. Set `half = n / 2`.
3. Start with the terms 1 and 1 and move on while the current term is smaller than `half`.
4. Return whether the current term equals `half`.

### Code

<!-- code: 1-solution -->

### Why It Works

Every sum of three neighbouring terms is twice the third term. The other direction holds too: if `n / 2` is a term from the third position on, the two terms before it complete the sum. The third term is 1, so every Fibonacci number from 1 on is possible.

### Complexity

| Time | Space |
| --- | --- |
| O(log n) | O(1) |

The terms grow by a factor of about 1.6, so the loop runs at most 44 times.

## Step-by-Step Example

Take `n = 42`.

| Current term | Compared with 21 |
| --- | --- |
| 1, 1, 2, 3, 5, 8, 13 | Smaller, go on |
| 21 | Equal, so the answer is true |

The three terms are 8, 13 and 21.

## Alternative: Add Three Terms

Move a window of three terms along the sequence and compare its sum with `n`. It takes just as few steps and needs no idea at all.

<!-- code: 2-python-version -->

**Time:** O(log n). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,007 small inputs and checked against a separate simple solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `n = 1` | `false` | The smallest sum is 0 + 1 + 1 = 2 |
| `n = 2` | `true` | The first three terms |
| `n = 1000000000` | `false` | 500,000,000 is not in the sequence |

## FAQs

<details>
<summary>Is there a formula to test for a Fibonacci number?</summary>

Yes. A number x is one if 5x² + 4 or 5x² − 4 is a perfect square. For x up to 5 × 10<sup>8</sup> this needs 64-bit numbers and an exact square root, so the loop is safer.

</details>

<details>
<summary>Can the sum be reached in two ways?</summary>

Only for terms that repeat. The number 1 appears twice, but the sums 0 + 1 + 1 = 2 and 1 + 1 + 2 = 4 are different, so there is always one window at most.

</details>

<details>
<summary>Why does the loop start with 1 and 1?</summary>

The third term of the sequence is the first one that can be the largest of three. It is 1.

</details>

## Related Problems

- [3783. Mirror Distance of an Integer](/Leetcode/3783-mirror-distance-integer.html): another short question about a number.
- [3622. Check Divisibility by Digit Sum and Product](/Leetcode/3622-check-divisibility-by-digit-sum-and-product.html): checks a number with a simple rule.
- [3765. Complete Prime Number](/Leetcode/3765-complete-prime-number.html): tests whether a number belongs to a special kind.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
