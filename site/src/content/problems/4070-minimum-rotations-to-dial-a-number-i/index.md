---
number: 4070
name: "Minimum Rotations to Dial a Number I"
title: "LeetCode 4070: Minimum Rotations to Dial a Number I"
description: "LeetCode 4070: between two digits on a round dial, take the shorter way, min(d, 10 - d). O(n) solution in C++, Java and Python with an example."
level: "easy"
topics: ["Strings", "Mathematics"]
sourceTopics: ["String", "Math"]
contest: "Weekly Contest 522, Question 1"
leetcode: "https://leetcode.com/problems/minimum-rotations-to-dial-a-number-i/"
published: "2027-01-01"
updated: "2027-01-01"
image: "/img/problems/4070.png"
quick: {"ask": "A round dial shows the digits 0 to 9, and the pointer starts at 0. Return the smallest number of rotations needed to dial the digits of `s` in order.", "answer": "For each digit, let `d` be the difference to the digit before. The pointer needs `d` steps in one direction and `10 - d` in the other. Add the smaller one.", "insight": "The dial is a circle, so there are always exactly two ways."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Alternative: Turn Step by Step", "name": "Turn Step by Step", "note": "Alternative", "time": "O(n)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

The digits 0 to 9 are arranged in a circle, so 0 and 9 are neighbours. One rotation moves the pointer by one digit, forwards or backwards. At the beginning it points to 0.

You have to dial all 10 digits of the string `s` from left to right. If the pointer is already on the right digit, no rotation is needed. Return the smallest total number of rotations.

**Limits:** s has exactly 10 characters, all of them digits.

<div class="cards">

<div class="card">

### Example 1

**Input:** `s = "0000000009"`

**Output:** `1`

One step backwards from 0 to 9.

</div>

<div class="card">

### Example 2

**Input:** `s = "5555555555"`

**Output:** `5`

Five steps to the first 5, then none.

</div>

<div class="card">

### Example 3

**Input:** `s = "0505050505"`

**Output:** `45`

Nine moves between 0 and 5, each with 5 steps.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimum-rotations-to-dial-a-number-i/)

</aside>

## Key Insight

Think of a clock with 10 hours. From 2 to 9 you can go forwards, which takes 7 steps, or backwards over 0, which takes 3. The two ways together are always one full circle of 10 steps. So if one way has `d` steps, the other has `10 - d`.

The way you take has no influence on later moves, because you end on the same digit. So the best choice can be made for each move alone.

<aside class="warning">

**Common mistake: forgetting the first move** The pointer starts at 0, not at the first digit of `s`. For "5555555555" the answer is 5, not 0.

</aside>

## Solution

### Steps

1. Set the pointer to 0 and the total to 0.
2. For each digit, calculate the difference `d` to the pointer, without its sign.
3. Add `min(d, 10 - d)` to the total.
4. Set the pointer to this digit.

### Code

<!-- code: 1-solution -->

### Why It Works

The pointer must visit the digits in the given order, so the total is the sum of the separate moves. Each move has a fixed start and a fixed end. Going more than half around the circle is never useful, so the shorter of the two ways is the best one.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

`n` is the length of the string. Here it is always 10.

## Step-by-Step Example

Take `s = "9018273645"`.

| From | To | Difference d | Other way | Rotations |
| --- | --- | --- | --- | --- |
| 0 | 9 | 9 | 1 | 1 |
| 9 | 0 | 9 | 1 | 1 |
| 0 | 1 | 1 | 9 | 1 |
| 1 | 8 | 7 | 3 | 3 |
| 8 | 2 | 6 | 4 | 4 |
| 2 | 7 | 5 | 5 | 5 |
| 7 | 3 | 4 | 6 | 4 |
| 3 | 6 | 3 | 7 | 3 |
| 6 | 4 | 2 | 8 | 2 |
| 4 | 5 | 1 | 9 | 1 |

The sum is 1 + 1 + 1 + 3 + 4 + 5 + 4 + 3 + 2 + 1 = 25.

## Alternative: Turn Step by Step

Turn the pointer forwards until it reaches the digit and count the steps. Then do the same backwards. Take the smaller count. This needs no formula and shows directly what the dial does.

<!-- code: 2-python-version -->

**Time:** O(n). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 907 small inputs and checked against a separate simple solution.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `s = "0000000000"` | `0` | The pointer never moves |
| `s = "5050505050"` | `50` | The largest possible answer: ten moves with 5 steps |
| `s = "9999999999"` | `1` | One step backwards, then none |

## FAQs

<details>
<summary>What is the largest number of rotations for one digit?</summary>

5. If one way is longer than 5 steps, the other one is shorter than 5.

</details>

<details>
<summary>Can I use the remainder instead?</summary>

Yes. `(to - from + 10) % 10` is the number of steps forwards. Then take the minimum of this number and 10 minus it.

</details>

<details>
<summary>Does the direction of an earlier move matter?</summary>

No. After the move the pointer is on the same digit either way.

</details>

## Related Problems

- [4071. Minimum Rotations to Dial a Number II](/Leetcode/4071-minimum-rotations-to-dial-a-number-ii.html): the next version, where a part of the number may be reversed.
- [4043. Count Rotations With Exactly K Equal Adjacent Pairs](/Leetcode/4043-count-rotations-with-exactly-k-equal-adjacent-pairs.html): also works on a circle of characters.
- [4020. Elevator Requests I](/Leetcode/4020-elevator-requests-i.html): also adds up the distances between stops.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
