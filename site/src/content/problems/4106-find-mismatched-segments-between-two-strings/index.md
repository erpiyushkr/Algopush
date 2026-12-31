---
number: 4106
name: "Find Mismatched Segments Between Two Strings"
title: "LeetCode 4106: Find Mismatched Segments Between Two Strings"
description: "LeetCode 4106: walk through both strings at once and cut out each stretch where they differ. O(n) solution in C++, Java and Python with an example."
level: "medium"
topics: ["Strings", "Two Pointers"]
sourceTopics: ["String"]
contest: "Weekly Contest 527, Question 1"
leetcode: "https://leetcode.com/problems/find-mismatched-segments-between-two-strings/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4106.png"
quick: {"ask": "Two strings have the same length. Find every longest possible stretch of positions where they differ, and return the two pieces of each stretch in order.", "answer": "Move along both strings with one index. When the letters differ, remember the start and go on until they are equal again. Cut out this piece from both strings and continue behind it.", "insight": "A stretch ends only at an equal letter or at the end of the strings."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(n)"}, {"heading": "Alternative: Group the Positions", "name": "Group the Positions", "note": "Alternative", "time": "O(n)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

You get two strings `s1` and `s2` of equal length. A mismatched segment is a run of neighbouring positions where the two strings differ everywhere, and which cannot be made longer on either side.

Return a list with one entry `[piece of s1, piece of s2]` for every segment, from left to right. If the strings are equal, return an empty list.

**Limits:** 1 ≤ length ≤ 100, lowercase letters only.

<div class="cards">

<div class="card">

### Example 1

**Input:** `s1 = "market", s2 = "basket"`

**Output:** `[["m", "b"], ["r", "s"]]`

The strings differ at positions 0 and 2. The equal `a` between them makes two segments.

</div>

<div class="card">

### Example 2

**Input:** `s1 = "flowers", s2 = "fleeces"`

**Output:** `[["ower", "eece"]]`

Positions 2 to 5 all differ, so they form one segment.

</div>

<div class="card">

### Example 3

**Input:** `s1 = "same", s2 = "same"`

**Output:** `[]`

There is no difference.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/find-mismatched-segments-between-two-strings/)

</aside>

## Key Insight

Imagine the two words written one above the other, with every differing column painted red. The answer is simply the list of red blocks. One index can find the start of a block, run to its end, and jump on. No column is visited twice.

<aside class="warning">

**Common mistake: losing the last segment** If a segment is saved only when an equal letter appears, a segment that reaches the end of the strings is never saved. Checking the end of the strings in the inner loop avoids this.

</aside>

## Solution

### Steps

1. Start with index `i` at 0.
2. If the letters at `i` are equal, move on by one.
3. Otherwise move a second index `j` to the right while the letters differ and the end is not reached.
4. Save the pieces from `i` to `j`, without `j`.
5. Continue at `j`.

### Code

<!-- code: 1-solution -->

### Why It Works

The saved piece starts at a difference whose left neighbour is equal or does not exist, and stops right before an equal position or the end. So it cannot be longer. Every differing position belongs to one such run, and none is skipped.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(n) |

The two indexes only move to the right, at most `n` steps in total. The space is for the answer.

## Step-by-Step Example

Take `s1 = "stream", s2 = "scrubs"`.

| Position | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| s1 | s | t | r | e | a | m |
| s2 | s | c | r | u | b | s |
| Differs | no | yes | no | yes | yes | yes |

The first segment is position 1. The second one runs from position 3 to the end.

## Alternative: Group the Positions

Python can group neighbouring positions by the question "do they differ?" and return each group. The result is the same, with less code.

<!-- code: 2-python-version -->

**Time:** O(n). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 752 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `s1 = "a", s2 = "b"` | `[["a", "b"]]` | One position that differs |
| `s1 = "ab", s2 = "cd"` | `[["ab", "cd"]]` | The whole string is one segment |
| `s1 = "xay", s2 = "zaw"` | `[["x", "z"], ["y", "w"]]` | Segments at both ends |

## FAQs

<details>
<summary>Can two segments touch each other?</summary>

No. Two touching runs would be one longer run. There is always at least one equal letter between them.

</details>

<details>
<summary>Are the two pieces of a segment always equally long?</summary>

Yes. They come from the same positions of both strings.

</details>

<details>
<summary>Can a letter inside the pieces be the same?</summary>

Yes, but not at the same position. For "ab" and "ba", both positions differ, although the letters are the same.

</details>

## Related Problems

- [2348. Number of Zero-Filled Subarrays](/Leetcode/2348-number-of-zero-filled-subarrays.html): also looks for runs of neighbouring positions.
- [3983. Subsequence After One Replacement](/Leetcode/3983-subsequence-after-one-replacement.html): also walks through two strings with indexes.
- [1957. Delete Characters to Make Fancy String](/Leetcode/1957-delete-characters-to-make-fancy-string.html): reads runs of equal letters in a string.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
