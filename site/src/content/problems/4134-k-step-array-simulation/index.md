---
number: 4134
name: "K-Step Array Simulation"
title: "LeetCode 4134: K-Step Array Simulation Solution"
description: "LeetCode 4134: apply two neighbour rules to the whole array k times, always reading from the old copy. O(n × k) in C++, Java and Python with an animation."
level: "easy"
topics: ["Arrays", "Simulation"]
sourceTopics: ["Array", "Simulation"]
contest: "Weekly Contest 531, Question 1"
leetcode: "https://leetcode.com/problems/k-step-array-simulation/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4134.png"
quick: {"ask": "Repeat `k` times: an element that is larger than its left neighbour grows by 1, and an element that is not larger than its right neighbour shrinks by 1. Both rules may apply. Return the final array.", "answer": "Do exactly what the rules say, but read all values from the array as it was at the start of the step. Write the new values into a copy and swap the two after each step.", "insight": "All changes of one step happen at the same time."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n × k)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

You get an array `nums` and a number `k`. In one step every element looks at its neighbours:

- If it is larger than the element on its left, it gets +1.
- If it is smaller than or equal to the element on its right, it gets −1.

The first element has no left neighbour and the last one has no right neighbour, so that rule is skipped for them. All elements change at the same moment. Return the array after `k` steps.

**Limits:** 2 ≤ n ≤ 100, 1 ≤ nums\[i\] ≤ 100, 1 ≤ k ≤ 100.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [5, 5], k = 1`

**Output:** `[4, 5]`

The first 5 is not larger than the second, so it shrinks. The second is not larger than the first and has no right neighbour.

</div>

<div class="card">

### Example 2

**Input:** `nums = [1, 9, 1], k = 2`

**Output:** `[-1, 11, 1]`

The peak grows in both steps, and the first element keeps falling.

</div>

<div class="card">

### Example 3

**Input:** `nums = [3, 2, 1], k = 4`

**Output:** `[3, 2, 1]`

In a falling array no rule applies.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/k-step-array-simulation/)

</aside>

## Key Insight

The limits are small: 100 elements and 100 steps make 10,000 updates. A direct simulation is all you need.

The only thing to get right is the timing. "At the same time" means that no element may see a value that was changed in the same step. That is what the second array is for.

<aside class="warning">

**Common mistake: changing the array in place** With `[1, 1]` the first element becomes 0. If the second element is then compared with this new 0, it grows to 2, although both were equal. Always compare the old values.

</aside>

## Solution

### Steps

1. Copy the array into `next`.
2. For every index, compare the old value with the old left neighbour and add 1 if it is larger.
3. Compare it with the old right neighbour and subtract 1 if it is not larger.
4. Replace the array with `next`.
5. Repeat this `k` times.

### Code

<!-- code: 1-solution -->

### Why It Works

The code follows the definition directly. Every comparison uses `nums`, which does not change during a step, and every change goes to `next`. So the order in which the indexes are visited makes no difference.

### Complexity

| Time | Space |
| --- | --- |
| O(n × k) | O(n) |

The values stay small. In 100 steps an element can move by at most 100.

## Step-by-Step Example

Take `nums = [2, 4, 4, 1], k = 2`.

| Index | Old value | Larger than left? | Not larger than right? | New value |
| --- | --- | --- | --- | --- |
| 0 | 2 | No neighbour | Yes, −1 | 1 |
| 1 | 4 | Yes, +1 | Yes, −1 | 4 |
| 2 | 4 | No | No | 4 |
| 3 | 1 | No | No neighbour | 1 |

After step 1 the array is `[1, 4, 4, 1]`. Step 2 works the same way and gives `[0, 4, 4, 1]`.

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 882 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [1, 1], k = 100` | `[-99, 100]` | Values can become negative |
| `nums = [7, 7, 7], k = 1` | `[6, 6, 7]` | Equal neighbours count for the second rule only |
| `nums = [1, 2], k = 1` | `[0, 3]` | The gap grows |

## FAQs

<details>
<summary>Why does an element between two larger steps stay the same?</summary>

In a rising part, an element is larger than the left one and smaller than the right one. It gets +1 and −1, which cancel out.

</details>

<details>
<summary>Does the array stop changing at some point?</summary>

Often it does not. The first element of a rising start falls in every step. That is why the simulation has to run all k steps.

</details>

<details>
<summary>Can I save memory?</summary>

Yes. Keep only the old value of the left neighbour in a variable and update in place. The code gets harder to read, and here it saves only 100 numbers.

</details>

## Related Problems

- [1920. Build Array from Permutation](/Leetcode/1920-build-array-from-permutation.html): builds a new array from the old one.
- [2110. Number of Smooth Descent Periods of a Stock](/Leetcode/2110-smooth-descent-periods.html): also compares each element with the one before it.
- [3335. Total Characters in String After Transformations I](/Leetcode/3335-total-characters-after-transformations.html): applies the same step again and again.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
