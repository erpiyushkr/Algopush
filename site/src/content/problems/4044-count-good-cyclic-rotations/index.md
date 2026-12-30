---
number: 4044
name: "Count Good Cyclic Rotations"
title: "LeetCode 4044: Count Good Cyclic Rotations Solution"
description: "LeetCode 4044: slide a window of half the length around the circle and compare it with half the total. O(n) C++, Java and Python code."
level: "medium"
topics: ["Arrays", "Prefix Sum", "Sliding Window"]
sourceTopics: ["Array", "Prefix Sum", "Sliding Window"]
contest: "Weekly Contest 518, Question 2"
leetcode: "https://leetcode.com/problems/count-good-cyclic-rotations/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4044.png"
quick: {"ask": "Rotate an array of even length by moving a prefix to the end. Return the number of good rotations among the `n` possible ones.", "answer": "The first half of a rotation is a circular window of length `n / 2`. Slide it over all starts and count windows whose doubled sum is larger than the total.", "insight": "Rotating the array only changes where the first half begins."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Brute Force: Build Each Rotation", "name": "Brute Force: Build Each Rotation", "time": "O(n²)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

Rotate an array of even length by moving a prefix to the end. A rotation is good if its first half has a larger sum than its second half.

Return the number of good rotations among the `n` possible ones.

**Limits:** 2 ≤ n ≤ 10<sup>5</sup>, n is even, 1 ≤ nums\[i\] ≤ 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [3, 1]`

**Output:** `1`

\[3,1\] is good, \[1,3\] is not.

</div>

<div class="card">

### Example 2

**Input:** `nums = [2, 2, 2, 2]`

**Output:** `0`

Both halves are always equal.

</div>

<div class="card">

### Example 3

**Input:** `nums = [5, 1, 1, 1]`

**Output:** `2`

The half that contains 5 must come first. This happens for the starts 0 and 3.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/count-good-cyclic-rotations/)

</aside>

## Key Insight

Rotating the array only changes where the first half begins. The elements stay on a circle, so the first half is always a window of `n / 2` neighbours.

The second half holds everything else, so its sum is `total - window`. The rotation is good when `window > total - window`, that is `2 × window > total`.

<aside class="warning">

**Common mistake: building every rotation** Creating the rotated array and adding both halves costs O(n) per rotation and O(n²) overall. Moving the window needs only one addition and one subtraction.

</aside>

## Solution

### Steps

1. Compute the total and the sum of the first `n / 2` elements.
2. For each start `i`, count it if twice the window is larger than the total.
3. Then move the window: subtract `nums[i]` and add `nums[(i + n / 2) % n]`.
4. Return the count.

### Code

<!-- code: 1-solution -->

### Why It Works

Each start index gives one rotation, and its first half is exactly the current window. The modulo step makes the window wrap around, so all `n` rotations are tested.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

The total can reach 10<sup>14</sup>, so the sums need 64 bits.

## Step-by-Step Example

Take `nums = [4,1,2,6]`. The total is 13, so a good window needs a sum of at least 7.

| Start | First half | Sum | Good? |
| --- | --- | --- | --- |
| 0 | 4, 1 | 5 | No |
| 1 | 1, 2 | 3 | No |
| 2 | 2, 6 | 8 | Yes |
| 3 | 6, 4 | 10 | Yes |
| Answer |  |  | 2 |

## Brute Force: Build Each Rotation

Create all rotations and compare the two halves directly.

<!-- code: 2-python-version -->

**Time:** O(n²). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 846 small inputs and checked against a separate brute-force solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [1, 1]` | `0` | Equal halves are not good |
| `nums = [1000000000, 1]` | `1` | Large values need 64-bit sums |
| `nums = [1, 2, 1, 2]` | `0` | Every window has the same sum |
| `nums = [1, 2, 3, 4, 5, 9]` | `2` | A longer increasing array |

## FAQs

<details>
<summary>Can the answer be larger than n / 2?</summary>

No. The rotations starting at i and i + n / 2 swap the two halves. At most one of them is good.

</details>

<details>
<summary>Does that give a shorter solution?</summary>

Yes. The answer is the number of starts in the first half of the array whose window is not exactly half the total.

</details>

<details>
<summary>Why compare 2 × window with the total?</summary>

It avoids fractions. Dividing an odd total by 2 would round and could give wrong results.

</details>

<details>
<summary>What does a rotation by 0 mean?</summary>

It is the array itself. It counts as one of the n rotations.

</details>

## Related Problems

- [4021. Minimum Operations to Make a Rotated Palindrome I](/Leetcode/4021-minimum-operations-to-make-a-rotated-palindrome-i.html): searches over all rotations of a string.
- [4089. Count Subarrays With Loose Bounds](/Leetcode/4089-count-subarrays-with-loose-bounds.html): one pass with a running value.
- [3942. Minimum Operations to Sort a Permutation](/Leetcode/3942-minimum-operations-to-sort-a-permutation.html): sorts an array with rotations.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
