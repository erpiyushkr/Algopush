---
number: 4026
name: "Maximum Gap Between Stations"
title: "LeetCode 4026: Maximum Gap Between Stations Solution"
description: "LeetCode 4026: match every worker as early and as late as possible, then compare neighbours. O(n + m) in C++, Java and Python, explained."
level: "medium"
topics: ["Greedy", "Two Pointers", "Strings"]
sourceTopics: ["Greedy", "Two Pointers", "String"]
contest: "Weekly Contest 515, Question 3"
leetcode: "https://leetcode.com/problems/maximum-gap-between-stations/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4026.png"
quick: {"ask": "Worker `i` must go to a station with the same letter, and later workers must go to stations further right.", "answer": "Compute the earliest possible station `first[i]` with a greedy pass from the left and the latest possible one `last[i]` from the right. The answer is the maximum of `last[i] - first[i - 1]`.", "insight": "The gap of an assignment is decided by one pair of neighbours."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n + m)", "space": "O(n)"}, {"heading": "Brute Force: Test All Assignments", "name": "Brute Force: Test All Assignments", "time": "O(C(m, n) × n)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

Worker `i` must go to a station with the same letter, and later workers must go to stations further right. A valid assignment always exists.

The gap of an assignment is the largest distance between the stations of two neighbouring workers. Return the largest gap that any assignment can have.

**Limits:** 1 ≤ n ≤ m ≤ 10<sup>5</sup>, lowercase letters.

<div class="cards">

<div class="card">

### Example 1

**Input:** `skill = "ab", station = "aabb"`

**Output:** `3`

Use the first a and the last b.

</div>

<div class="card">

### Example 2

**Input:** `skill = "a", station = "ba"`

**Output:** `0`

With one worker there is no pair.

</div>

<div class="card">

### Example 3

**Input:** `skill = "abc", station = "abcabc"`

**Output:** `4`

a at 0, then b at 4 and c at 5.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/maximum-gap-between-stations/)

</aside>

## Key Insight

The gap of an assignment is decided by one pair of neighbours. So we can choose the pair first and make only its distance as large as possible.

For the pair `i - 1` and `i`, the workers before should be as far left as possible and the workers after as far right as possible. These two choices do not disturb each other.

<aside class="warning">

<strong>Common mistake: comparing first\[i\] with last\[i\]</strong> That is the freedom of a single worker, not the distance between two workers. Compare the latest station of worker `i` with the earliest station of worker `i - 1`.

</aside>

## Solution

### Steps

1. From left to right, give each worker the first matching station that is still free. Store it in `first`.
2. From right to left, give each worker the last matching station. Store it in `last`.
3. For each `i` from 1 to `n - 1`, calculate `last[i] - first[i - 1]`.
4. Return the maximum, or 0 for a single worker.

### Code

<!-- code: 1-solution -->

### Why It Works

No valid assignment puts worker `i - 1` before `first[i - 1]` or worker `i` after `last[i]`, so the distance cannot be larger. It can be reached: use `first` for workers up to `i - 1` and `last` from `i` on. Since `first[i - 1] < first[i] ≤ last[i]`, the order is still correct.

### Complexity

| Time | Space |
| --- | --- |
| O(n + m) | O(n) |

Only the earliest positions must be stored. The latest ones can be found in the final loop.

## Step-by-Step Example

Take `skill = "xyx"` and `station = "xxyzyx"`.

| Worker | Skill | first | last | last\[i\] - first\[i - 1\] |
| --- | --- | --- | --- | --- |
| 0 | x | 0 | 1 | - |
| 1 | y | 2 | 4 | 4 - 0 = 4 |
| 2 | x | 5 | 5 | 5 - 2 = 3 |
| Answer |  |  |  | 4 |

## Brute Force: Test All Assignments

Choose every increasing set of stations and keep the valid ones.

<!-- code: 2-python-version -->

**Time:** O(C(m, n) × n). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 971 small inputs and checked against a separate brute-force solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `skill = "abc", station = "abc"` | `1` | Only one assignment exists |
| `skill = "zz", station = "zaaz"` | `3` | The same letter twice |
| `skill = "q", station = "qqqq"` | `0` | A single worker always gives 0 |
| `skill = "ab", station = "ab"` | `1` | Neighbouring stations have distance 1 |

## FAQs

<details>
<summary>Is this the same as matching a subsequence?</summary>

Yes. A valid assignment is a way to find `skill` as a subsequence of `station`. The first pass is the usual greedy subsequence test.

</details>

<details>
<summary>Why is first[i] never larger than last[i]?</summary>

A valid assignment exists. Every valid assignment uses a station between these two for worker i.

</details>

<details>
<summary>Can both workers of the best pair move freely?</summary>

They can move, but only outwards. That is exactly what the earliest and the latest positions describe.

</details>

<details>
<summary>What does the answer mean in the walkthrough?</summary>

Assign the stations 0, 4 and 5. The distances are 4 and 1, so the gap is 4.

</details>

## Related Problems

- [3983. Subsequence After One Replacement](/Leetcode/3983-subsequence-after-one-replacement.html): matches a subsequence with one change.
- [4025. Minimize the Maximum Waiting Time at Synchronized Traffic Lights](/Leetcode/4025-minimize-the-maximum-waiting-time-at-synchronized-traffic-lights.html): assigns cars to traffic lights.
- [3979. Maximum Valid Pair Sum](/Leetcode/3979-maximum-valid-pair-sum.html): finds the best pair with a minimum distance.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
