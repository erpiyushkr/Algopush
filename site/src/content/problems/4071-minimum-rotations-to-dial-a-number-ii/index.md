---
number: 4071
name: "Minimum Rotations to Dial a Number II"
title: "LeetCode 4071: Minimum Rotations to Dial a Number II Solution"
description: "LeetCode 4071: reversing a suffix changes only one step of the dial. Find the best change in O(n). Tested C++, Java and Python solutions."
level: "medium"
topics: ["Strings", "Greedy", "Mathematics"]
sourceTopics: ["String", "Greedy", "Math"]
contest: "Weekly Contest 522, Question 2"
leetcode: "https://leetcode.com/problems/minimum-rotations-to-dial-a-number-ii/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4071.png"
quick: {"ask": "A round dial shows the digits 0 to 9 and starts at 0. Return the smallest total number of rotations.", "answer": "Add up all dial steps. Reversing the suffix that starts at `k` replaces only one step: from the digit before it to `s[k]`. The new step goes to the last digit instead. Take the best change.", "insight": "The distance between two digits is the same in both directions."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Brute Force: Dial Every Version", "name": "Brute Force: Dial Every Version", "time": "O(n²)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

A round dial shows the digits 0 to 9 and starts at 0. Moving to a neighbouring digit costs one rotation, and 9 is next to 0. You dial the digits of `s` in order.

Before you start, you may reverse one suffix of `s`. Return the smallest total number of rotations.

**Limits:** 1 ≤ n ≤ 10<sup>5</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `n = 2, s = "90"`

**Output:** `1`

Reversed to "09": 0 rotations, then 1.

</div>

<div class="card">

### Example 2

**Input:** `n = 1, s = "5"`

**Output:** `5`

Both directions need five rotations.

</div>

<div class="card">

### Example 3

**Input:** `n = 4, s = "1234"`

**Output:** `4`

Four steps of 1. No reversal is better.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/minimum-rotations-to-dial-a-number-ii/)

</aside>

## Key Insight

The distance between two digits is the same in both directions. So if a part of the string is dialled backwards, the steps inside it cost exactly the same.

Only the step that enters the suffix changes. Before, it went from `s[k - 1]` to `s[k]`. After the reversal it goes from `s[k - 1]` to the last digit. For `k = 0` the previous digit is the starting 0.

<aside class="warning">

**Common mistake: simulating every reversal** Reversing the string for each `k` and adding all steps again takes quadratic time. For 100,000 digits that is far too slow, and nearly all of the work repeats the same sum.

</aside>

## Solution

### Steps

1. Write a function for the distance: `min(|a - b|, 10 - |a - b|)`.
2. Go through the string with `prev`, starting at 0, and add up the normal steps.
3. At each index, compare the step to `s[k]` with a step to the last digit.
4. Remember the largest saving.
5. Return the total minus the largest saving.

### Code

<!-- code: 1-solution -->

### Why It Works

The prefix before `k` is dialled as before. The steps inside the reversed suffix are the same pairs in the opposite order. So the total changes by exactly one replaced step, and testing all `k` covers every allowed operation. `k = n - 1` changes nothing, which covers the case without a reversal.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

One pass is enough, because the last digit is known from the start.

## Step-by-Step Example

Take `s = "3708"`. The normal steps are 3 + 4 + 3 + 2 = 12, and the last digit is 8.

| k | Previous digit | Normal step | Step to 8 | Saving |
| --- | --- | --- | --- | --- |
| 0 | 0 | 3 | 2 | 1 |
| 1 | 3 | 4 | 5 | -1 |
| 2 | 7 | 3 | 1 | 2 |
| 3 | 0 | 2 | 2 | 0 |
| Best |  |  |  | 2, so 12 - 2 = 10 |

## Brute Force: Dial Every Version

Build the string for each possible suffix and count its rotations.

<!-- code: 2-python-version -->

**Time:** O(n²). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 997 small inputs and checked against a separate brute-force solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `n = 1, s = "0"` | `0` | The dial already points to 0 |
| `n = 3, s = "999"` | `1` | Repeated digits cost nothing |
| `n = 2, s = "55"` | `5` | A reversal changes nothing |
| `n = 3, s = "160"` | `6` | Starting with the last digit helps |

## FAQs

<details>
<summary>Which string does the walkthrough produce?</summary>

Reversing from index 2 gives "3780". Its steps are 3 + 4 + 1 + 2 = 10.

</details>

<details>
<summary>Why is the starting 0 important?</summary>

Reversing the whole string changes the very first step, from 0 to the last digit instead of the first one. The variable prev starts at 0 to include this case.

</details>

<details>
<summary>Can a middle part be reversed?</summary>

No, only a suffix. For a middle part, two steps would change and the search would be harder.

</details>

<details>
<summary>What is the largest distance on the dial?</summary>

It is 5, for example from 0 to 5. The other way round is just as long.

</details>

## Related Problems

- [4021. Minimum Operations to Make a Rotated Palindrome I](/Leetcode/4021-minimum-operations-to-make-a-rotated-palindrome-i.html): combines rotations with letter changes.
- [4132. Valid Prefix Sum Rearrangement](/Leetcode/4132-valid-prefix-sum-rearrangement.html): one change shifts a whole chain of sums.
- [3942. Minimum Operations to Sort a Permutation](/Leetcode/3942-minimum-operations-to-sort-a-permutation.html): uses reversals and rotations to sort.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
