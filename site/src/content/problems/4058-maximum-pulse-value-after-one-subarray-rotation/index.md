---
number: 4058
name: "Maximum Pulse Value After One Subarray Rotation"
title: "LeetCode 4058: Maximum Pulse Value After One Subarray Rotation"
description: "LeetCode 4058: a rotation flips the signs of a block of even length, so prefix sums at even and odd places give the answer in O(n). C++, Java, Python."
level: "medium"
topics: ["Arrays", "Prefix Sum", "Dynamic Programming"]
sourceTopics: ["Array", "Prefix Sum", "Dynamic Programming"]
contest: "Weekly Contest 520, Question 3"
leetcode: "https://leetcode.com/problems/maximum-pulse-value-after-one-subarray-rotation/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4058.png"
quick: {"ask": "The pulse of an array is `a[0] - a[1] + a[2] - ...`. You may rotate one subarray to the left by one place, once. Return the largest pulse you can get.", "answer": "One rotation has the same effect as flipping the signs of a neighbouring block of even length. So find the even block with the smallest signed sum, using prefix sums, and flip it if that helps.", "insight": "Every shifted element changes its sign, and the moved one closes the gap."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Brute Force: Try Every Rotation", "name": "Try Every Rotation", "note": "Brute force", "time": "O(n³)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

The pulse value of an array adds the elements at even indexes and subtracts those at odd indexes. You may do one operation at most: choose a subarray with at least two elements and move its first element to its end. All others in it move one place to the left.

Return the largest pulse value that is possible.

**Limits:** 1 ≤ n ≤ 10<sup>5</sup>, −10<sup>9</sup> ≤ nums\[i\] ≤ 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [2, 8]`

**Output:** `6`

Swap them: 8 − 2.

</div>

<div class="card">

### Example 2

**Input:** `nums = [5, 1, 4]`

**Output:** `8`

5 − 1 + 4 is already the best.

</div>

<div class="card">

### Example 3

**Input:** `nums = [1, 2, 3, 9]`

**Output:** `7`

Rotate the whole array to 2, 3, 9, 1. Then 2 − 3 + 9 − 1 = 7.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/maximum-pulse-value-after-one-subarray-rotation/)

</aside>

## Key Insight

Look at a rotation of `l..r`. The elements after `l` move one place to the left, so each of them changes its sign. The element from `l` moves to position `r`.

If the subarray has an odd length, `l` and `r` have the same sign, so the moved element keeps its sign. The flipped elements are `l + 1..r`, which is an even number of elements. If the length is even, the moved element changes its sign as well, and the whole block `l..r` flips. In both cases the result is the same: a block of even length changes its signs.

<aside class="warning">

**Common mistake: looking for the smallest signed sum of any length** A block with an odd number of elements cannot be flipped by one rotation. Compare only prefix sums whose positions differ by an even number.

</aside>

## Solution

### Steps

1. Go through the array with the signed prefix sum `p`, which starts at 0.
2. Keep the largest prefix sum seen at even positions and at odd positions.
3. At each position, take the largest earlier prefix sum with the same parity and subtract `p`. This is minus the sum of an even block.
4. Keep the best of these values as `gain`, and 0 for no rotation.
5. Return the full pulse plus `2 * gain`.

### Code

<!-- code: 1-solution -->

### Why It Works

Flipping a block with the signed sum `b` changes the pulse by `-2b`. The sum of a block is the difference of two prefix sums, and an even length means that their positions have the same parity. Every even block can be reached: rotate exactly this block. So the best flip and the best rotation have the same value.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

The pulse can reach 10<sup>14</sup>, so 64-bit numbers are needed.

## Step-by-Step Example

Take `nums = [4, 9, 2, 6, 5]`.

| Position | Prefix sum | Best earlier, same parity | Gain |
| --- | --- | --- | --- |
| 0 | 0 | none |  |
| 1 | 4 | none |  |
| 2 | −5 | 0 | 5 |
| 3 | −3 | 4 | 7 |
| 4 | −9 | 0 | 9 |
| 5 | −4 | 4 | 8 |

The pulse is −4 and the best gain is 9, so the answer is −4 + 18 = 14. The block 4, 9, 2, 6 is flipped: rotate it to 9, 2, 6, 4.

## Brute Force: Try Every Rotation

Build the array after every possible rotation and calculate its pulse. This also shows that the idea with the flipped block is correct.

<!-- code: 2-python-version -->

**Time:** O(n³). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 819 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [-3]` | `-3` | One element cannot be rotated |
| `nums = [0, 0, 0]` | `0` | Nothing changes |
| `nums = [-1, -9]` | `8` | Already the best order |

## FAQs

<details>
<summary>Is the operation required?</summary>

No. If no even block has a negative signed sum, the gain stays 0 and the array is left alone.

</details>

<details>
<summary>Why are two values enough for all earlier positions?</summary>

Only the largest earlier prefix sum can be the best partner. Parity splits the positions into two kinds, so one value for each kind is enough.

</details>

<details>
<summary>Does the direction of the rotation matter?</summary>

Not for the result. A rotation to the right also flips a block of even length.

</details>

## Related Problems

- [4072. Maximum Alternating Subarray Sum With One Deletion](/Leetcode/4072-maximum-alternating-subarray-sum-with-one-deletion.html): another alternating sum with one allowed change.
- [3976. Maximum Subarray Sum After Multiplier](/Leetcode/3976-maximum-subarray-sum-after-multiplier.html): also changes one block for the best sum.
- [4132. Valid Prefix Sum Rearrangement](/Leetcode/4132-valid-prefix-sum-rearrangement.html): uses prefix sums to judge an order.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
