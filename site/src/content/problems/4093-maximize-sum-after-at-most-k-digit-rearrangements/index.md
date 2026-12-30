---
number: 4093
name: "Maximize Sum After At Most K Digit Rearrangements"
title: "LeetCode 4093: Maximize Sum After At Most K Digit Rearrangements"
description: "LeetCode 4093 explained: sort each number’s digits in descending order, compute the gain, and take the k largest gains. C++, Java and Python."
level: "medium"
topics: ["Arrays", "Greedy", "Sorting"]
sourceTopics: ["Array", "Greedy", "Sorting"]
contest: "Weekly Contest 525, Question 2"
leetcode: "https://leetcode.com/problems/maximize-sum-after-at-most-k-digit-rearrangements/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4093.png"
quick: {"ask": "You may pick up to `k` numbers and rearrange the digits of each one in any way. Return the largest possible sum of the array.", "answer": "The best form of a number has its digits in descending order. The gain is that form minus the number. Sum the array and add the `k` largest gains.", "insight": "Each number can be improved on its own."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n log n)", "space": "O(n)"}, {"heading": "Brute Force: Try Every Choice", "name": "Brute Force: Try Every Choice", "time": "O(C(n, k) × n)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

You may pick up to `k` numbers and rearrange the digits of each one in any way.

Return the largest possible sum of the array.

**Limits:** 1 ≤ k ≤ n ≤ 10<sup>5</sup>, 1 ≤ nums\[i\] ≤ 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [19, 50, 27], k = 1`

**Output:** `168`

Turning 19 into 91 gains 72. That is the best single change.

</div>

<div class="card">

### Example 2

**Input:** `nums = [321, 9], k = 2`

**Output:** `330`

Both numbers are already in their best form.

</div>

<div class="card">

### Example 3

**Input:** `nums = [100, 12], k = 2`

**Output:** `121`

100 cannot improve. 12 becomes 21.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/maximize-sum-after-at-most-k-digit-rearrangements/)

</aside>

## Key Insight

Each number can be improved on its own. Changing one number does not affect any other, so the only question is which `k` numbers to change.

For a single number the largest arrangement puts the largest digits first. Its gain is never negative, so using up all `k` operations does no harm.

<aside class="warning">

**Common mistake: changing the largest numbers first** A large number may already be sorted. In `[950, 19]` with `k = 1`, changing 950 gains nothing, while 19 gains 72. Sort by gain, not by value.

</aside>

## Solution

### Steps

1. For each number, sort its digits in descending order and read the result as a number.
2. Store the difference to the original as the gain.
3. Add all original numbers to the sum.
4. Sort the gains from large to small.
5. Add the first `k` gains.

### Code

<!-- code: 1-solution -->

### Why It Works

The final sum is the original sum plus the gains of the chosen numbers. A sum of `k` independent values is largest when we take the `k` largest ones.

### Complexity

| Time | Space |
| --- | --- |
| O(n log n) | O(n) |

Sorting at most 10 digits per number is constant work. The sum can reach 10<sup>14</sup>, so use a 64-bit integer.

## Step-by-Step Example

Take `nums = [34,109,81,27]` and `k = 2`. The original sum is 251.

| Number | Largest form | Gain | Chosen? |
| --- | --- | --- | --- |
| 34 | 43 | 9 | No |
| 109 | 910 | 801 | Yes |
| 81 | 81 | 0 | No |
| 27 | 72 | 45 | Yes |
| Total |  | 846 | 251 + 846 = 1097 |

## Brute Force: Try Every Choice

Test every group of `k` numbers and every digit order. It confirms the greedy choice on tiny inputs.

<!-- code: 2-python-version -->

**Time:** O(C(n, k) × n). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 497 small inputs and checked against a separate brute-force solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [7], k = 1` | `7` | One digit cannot change |
| `nums = [1000000000], k = 1` | `1000000000` | Zeros never move to the front of the best form |
| `nums = [12, 12, 12], k = 2` | `54` | Equal gains, any two will do |
| `nums = [98, 76], k = 1` | `174` | All gains are 0 |

## FAQs

<details>
<summary>Do leading zeros matter?</summary>

Not here. Descending order puts zeros at the end, so the best form never starts with one.

</details>

<details>
<summary>Could a max-heap be faster than sorting?</summary>

A heap of size k gives O(n log k). Sorting is simpler and fast enough for 100,000 numbers.

</details>

<details>
<summary>Why is it safe to use all k operations?</summary>

A gain is never negative. If fewer than k numbers can improve, the remaining gains are 0.

</details>

<details>
<summary>Can one number be changed twice?</summary>

It could, but the first change already reaches its best form, so a second one is wasted.

</details>

## Related Problems

- [4089. Count Subarrays With Loose Bounds](/Leetcode/4089-count-subarrays-with-loose-bounds.html): another array problem solved in one pass.
- [1432. Max Difference You Can Get From Changing an Integer](/Leetcode/1432-max-difference-you-can-get-from-changing-an-integer.html): also rearranges digits to change a value.
- [4066. Maximum Equal Adjacent Pairs After at Most One Replacement](/Leetcode/4066-maximum-equal-adjacent-pairs-after-at-most-one-replacement.html): picks the single most useful change.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
