---
number: 3986
name: "Number of Elapsed Seconds Between Two Times"
title: "LeetCode 3986: Number of Elapsed Seconds Between Two Times"
description: "LeetCode 3986: turn both times into seconds since midnight and subtract. O(1) solution in C++, Java and Python with a clear worked example."
level: "easy"
topics: ["Strings", "Mathematics"]
sourceTopics: ["Math", "String"]
contest: "Weekly Contest 510, Question 1"
leetcode: "https://leetcode.com/problems/number-of-elapsed-seconds-between-two-times/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/3986.png"
quick: {"ask": "Two times of the same day are given as `\"HH:MM:SS\"`. Return how many seconds pass from the first to the second.", "answer": "Turn each time into seconds since midnight: `hours × 3600 + minutes × 60 + seconds`. Subtract the first number from the second.", "insight": "As plain seconds, times are ordinary numbers and can be subtracted."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(1)", "space": "O(1)"}, {"heading": "Alternative: Subtract Part by Part", "name": "Subtract Part by Part", "note": "Alternative", "time": "O(1)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

You get two valid times `startTime` and `endTime` in the format `HH:MM:SS`, from `00:00:00` to `23:59:59`. The end is never earlier than the start.

Return the number of seconds between them.

**Limits:** Both strings have 8 characters. Hours from 00 to 23, minutes and seconds from 00 to 59.

<div class="cards">

<div class="card">

### Example 1

**Input:** `startTime = "08:15:30", endTime = "08:16:10"`

**Output:** `40`

Only 40 seconds pass, although the minute changes.

</div>

<div class="card">

### Example 2

**Input:** `startTime = "10:59:59", endTime = "11:00:00"`

**Output:** `1`

One second later all three parts are different.

</div>

<div class="card">

### Example 3

**Input:** `startTime = "06:00:00", endTime = "06:00:00"`

**Output:** `0`

The same time.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/number-of-elapsed-seconds-between-two-times/)

</aside>

## Key Insight

Subtracting the parts one by one is annoying. From 10:59:59 to 11:00:00 the hours grow by 1, but the minutes and seconds go down by 59. You would have to borrow, as in written subtraction.

With seconds since midnight this trouble is gone. Each time is one single number.

<aside class="warning">

**Common mistake: reading the wrong characters** The digits stand at the positions 0-1, 3-4 and 6-7. The positions 2 and 5 are colons.

</aside>

## Solution

### Steps

1. Cut the hours, the minutes and the seconds out of the string.
2. Turn them into numbers.
3. Calculate `(hours × 60 + minutes) × 60 + seconds`.
4. Do the same for the second time and return the difference.

### Code

<!-- code: 1-solution -->

### Why It Works

A minute has 60 seconds and an hour has 3600. So the formula gives exactly the seconds that have passed since midnight. Both times count from the same midnight, so the difference is the time between them.

### Complexity

| Time | Space |
| --- | --- |
| O(1) | O(1) |

The strings always have 8 characters, so the work never grows.

## Step-by-Step Example

Take `startTime = "09:50:20", endTime = "11:05:05"`.

| Time | Hours in seconds | Minutes in seconds | Seconds | Sum |
| --- | --- | --- | --- | --- |
| 09:50:20 | 32400 | 3000 | 20 | 35420 |
| 11:05:05 | 39600 | 300 | 5 | 39905 |

39905 - 35420 = 4485 seconds. That is 1 hour, 14 minutes and 45 seconds.

## Alternative: Subtract Part by Part

Take the differences of the hours, minutes and seconds first and combine them at the end. Negative parts are no problem, because the sum corrects them.

<!-- code: 2-python-version -->

**Time:** O(1). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 818 small inputs and checked against a separate simple solution.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `startTime = "00:00:00", endTime = "23:59:59"` | `86399` | The longest possible time |
| `startTime = "00:59:59", endTime = "01:00:01"` | `2` | The hour changes in between |
| `startTime = "12:00:00", endTime = "13:00:00"` | `3600` | Exactly one hour |

## FAQs

<details>
<summary>What if the end could be on the next day?</summary>

Then the difference would be negative. Adding 86,400, the seconds of one day, corrects it.

</details>

<details>
<summary>Can I use a date library?</summary>

Yes, but it is more code to read than the formula, and it is slower. For a fixed format the formula is simpler.

</details>

<details>
<summary>How do I turn the seconds back into a time?</summary>

Divide by 3600 for the hours. Divide the remainder by 60 for the minutes. What is left are the seconds.

</details>

## Related Problems

- [4130. Time Needed to Receive Candy](/Leetcode/4130-time-needed-to-receive-candy.html): another problem about the time that passes.
- [4020. Elevator Requests I](/Leetcode/4020-elevator-requests-i.html): adds up travel times in seconds.
- [1290. Convert Binary Number in a Linked List to Integer](/Leetcode/1290-convert-binary-number-in-linked-list-to-integer.html): also builds one number from several parts.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
