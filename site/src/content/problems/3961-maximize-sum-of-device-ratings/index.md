---
number: 3961
name: "Maximize Sum of Device Ratings"
title: "LeetCode 3961: Maximize Sum of Device Ratings Solution"
description: "LeetCode 3961: send every smallest unit to one device, so the others show their second smallest. Greedy proof in C++, Java and Python."
level: "medium"
topics: ["Arrays", "Greedy", "Sorting"]
sourceTopics: ["Array", "Greedy", "Sorting"]
contest: "Weekly Contest 506, Question 3"
leetcode: "https://leetcode.com/problems/maximize-sum-of-device-ratings/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/3961.png"
quick: {"ask": "The rating of a device is its smallest unit. Return the largest possible sum of all ratings.", "answer": "Let one device collect the smallest units of all others. Every other device is then rated by its second smallest unit, and the collector by the smallest unit of all. Choose the device with the smallest second value as collector.", "insight": "Giving away the smallest unit raises the rating of a device to its second smallest value."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(m × n)", "space": "O(1)"}, {"heading": "Brute Force: Explore All Moves", "name": "Brute Force: Explore All Moves", "time": "", "space": ""}]
player: "table"
---

## The Problem in Brief

The rating of a device is its smallest unit. Each device may give away one unit at most once, to any other device. A device can receive any number of units.

Return the largest possible sum of all ratings. An empty device has the rating 0.

**Limits:** 1 ≤ m × n ≤ 2 × 10<sup>5</sup>, 1 ≤ units\[i\]\[j\] ≤ 10<sup>5</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `units = [[4, 1], [3, 2]]`

**Output:** `5`

Move 1 to the second device. The ratings are 4 and 1.

</div>

<div class="card">

### Example 2

**Input:** `units = [[3], [8]]`

**Output:** `11`

With one unit per device, moving a unit leaves an empty device.

</div>

<div class="card">

### Example 3

**Input:** `units = [[2, 9, 6]]`

**Output:** `2`

There is no other device to send a unit to.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/maximize-sum-of-device-ratings/)

</aside>

## Key Insight

Giving away the smallest unit raises the rating of a device to its second smallest value. But the unit has to go somewhere, and it may lower the rating there.

If all small units go to the same device, only that one suffers. Its rating becomes the smallest unit of all. Some device must hold this unit anyway, so nothing better is possible for it.

<aside class="warning">

**Common mistake: moving units in pairs between devices** Sending small units to different devices spoils several ratings. Concentrate all of them in one collector. That device pays for everyone.

</aside>

## Solution

### Steps

1. If each device has only one unit, return the sum of all units.
2. For each device find its smallest and second smallest unit.
3. Add up all second smallest values.
4. Subtract the smallest of these second values: this device becomes the collector.
5. Add the smallest unit of all devices.

### Code

<!-- code: 1-solution -->

### Why It Works

A device can lose only one unit, so its rating never exceeds its second smallest value. The device that finally holds the overall smallest unit has exactly that rating. So the sum is at most the sum of the other second values plus this minimum. Leaving out the smallest second value makes the bound as large as possible, and the plan above reaches it.

### Complexity

| Time | Space |
| --- | --- |
| O(m × n) | O(1) |

Finding the two smallest values needs one pass and no sorting. The sum needs 64 bits.

## Step-by-Step Example

Take `units = [[2,7],[5,3],[6,9]]`.

| Device | Smallest | Second smallest | Role |
| --- | --- | --- | --- |
| 0 | 2 | 7 | Gives away 2, rating 7 |
| 1 | 3 | 5 | Collector, rating 2 |
| 2 | 6 | 9 | Gives away 6, rating 9 |
| Sum |  | 21 | 21 - 5 + 2 = 18 |

## Brute Force: Explore All Moves

Try every order of moves recursively. Each device can be used as a source once. This works for two or three small devices.

<!-- code: 2-python-version -->

**Time:** Exponential. **Space:** Exponential.

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 230 small inputs and checked against a separate brute-force solution. They were also run on 4 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `units = [[5]]` | `5` | One device with one unit |
| `units = [[1, 1], [1, 1]]` | `2` | All units are equal |
| `units = [[9, 9], [1, 1]]` | `10` | No move improves the sum |
| `units = [[1, 8], [8, 1]]` | `9` | Both small units end in one device |

## FAQs

<details>
<summary>Does the collector have to give away its own unit?</summary>

No. It keeps its smallest unit. Its rating is the overall minimum in any case.

</details>

<details>
<summary>Why is n = 1 a special case?</summary>

A device with one unit has no second smallest value. Moving its unit leaves the rating 0, so doing nothing is best.

</details>

<details>
<summary>Can doing nothing be better for n ≥ 2?</summary>

No. Second values are at least as large as first values, and the device with the overall minimum keeps that rating either way.

</details>

<details>
<summary>Is sorting each device acceptable?</summary>

Yes, it takes O(m n log n). Tracking two values is simply faster.

</details>

## Related Problems

- [4093. Maximize Sum After At Most K Digit Rearrangements](/Leetcode/4093-maximize-sum-after-at-most-k-digit-rearrangements.html): picks the changes with the largest gain.
- [4112. Maximize Score After Zeroing Subtrees](/Leetcode/4112-maximize-score-after-zeroing-subtrees.html): decides which values to give up.
- [3774. Absolute Difference Between Maximum and Minimum K Elements](/Leetcode/3774-absolute-difference-k-elements.html): works with the smallest and largest elements.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
