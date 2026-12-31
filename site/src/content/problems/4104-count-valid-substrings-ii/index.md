---
number: 4104
name: "Count Valid Substrings II"
title: "LeetCode 4104: Count Valid Substrings II Solution"
description: "LeetCode 4104: track the latest start of \"a\", \"ab\" and \"abc\" to count substrings without abc as a subsequence. O(n) time, O(1) space, three languages."
level: "medium"
topics: ["Strings", "Hashing"]
sourceTopics: ["String", "Two Pointers", "Enumeration"]
contest: "Biweekly Contest 195, Question 3"
leetcode: "https://leetcode.com/problems/count-valid-substrings-ii/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4104.png"
quick: {"ask": "Count the substrings of a string of `a`, `b` and `c` that do not contain `a`, `b`, `c` in this order, even with other letters in between.", "answer": "For each right end, find the latest start from which `abc` can be picked. Every start after it gives a valid substring. Three numbers are enough: the latest start of `a`, of `ab` and of `abc`.", "insight": "The later the start, the fewer letters remain, so one border splits good from bad."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Brute Force: Follow the Pattern", "name": "Follow the Pattern", "note": "Brute force", "time": "O(n²)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

The string contains only the letters `a`, `b` and `c`. A substring is invalid if you can delete some of its letters so that `abc` remains. In all other cases it is valid.

Return the number of valid substrings. The same text at two different places counts twice.

**Limits:** 1 ≤ s.length ≤ 10<sup>5</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `s = "cba"`

**Output:** `6`

The order is wrong everywhere, so all substrings are valid.

</div>

<div class="card">

### Example 2

**Input:** `s = "abbc"`

**Output:** `9`

Only the whole string is invalid.

</div>

<div class="card">

### Example 3

**Input:** `s = "aabc"`

**Output:** `8`

Invalid are `aabc` and `abc`.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/count-valid-substrings-ii/)

</aside>

## Key Insight

Fix the right end. If a substring is invalid, making it longer to the left keeps it invalid. So there is a border: all starts up to it are invalid, all later starts are valid.

The border is the latest start of an `abc` that ends at or before the right end. To get it, remember the latest start of the shorter pieces. A `b` turns the latest `a` into an `ab`, and a `c` turns the latest `ab` into an `abc`.

<aside class="warning">

**Common mistake: mixing up substring and subsequence** In version I of this problem the letters must be neighbours. Here `acbac` is already invalid, because `a`, `b` and `c` can be picked with gaps.

</aside>

## Solution

### Steps

1. Keep three positions `a`, `ab` and `abc`, all 0 at the start. Positions are counted from 1.
2. On the letter `a` at position `i`, set `a = i`.
3. On the letter `b`, set `ab = a`.
4. On the letter `c`, set `abc = ab`.
5. Add `i - abc` to the answer after each letter.

### Code

<!-- code: 1-solution -->

### Why It Works

To start as late as possible, an `ab` that ends here should use the latest `a`, and an `abc` should use the latest `ab`. These values never go down, so overwriting them is safe. The starts from `abc + 1` to `i` do not contain the pattern, and there are `i - abc` of them.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

The answer can reach about 5 × 10<sup>9</sup>, so it needs 64 bits.

## Step-by-Step Example

Take `s = "abacbc"`.

| Position | Letter | a | ab | abc | Valid starts |
| --- | --- | --- | --- | --- | --- |
| 1 | a | 1 | 0 | 0 | 1 |
| 2 | b | 1 | 1 | 0 | 2 |
| 3 | a | 3 | 1 | 0 | 3 |
| 4 | c | 3 | 1 | 1 | 3 |
| 5 | b | 3 | 3 | 1 | 4 |
| 6 | c | 3 | 3 | 3 | 3 |

The sum of the last column is 16.

## Brute Force: Follow the Pattern

From every start, walk to the right and wait for `a`, then `b`, then `c`. All ends before the `c` are valid.

<!-- code: 2-python-version -->

**Time:** O(n²). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 555 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `s = "a"` | `1` | One letter is always valid |
| `s = "abc"` | `5` | Only the whole string is invalid |
| `s = "aaaa"` | `10` | Without b and c nothing is invalid |

## FAQs

<details>
<summary>Why is ab set to a and not to the position of b?</summary>

We need the start of the piece, because the start decides which substrings contain it.

</details>

<details>
<summary>What if a b appears before any a?</summary>

Then `a` is 0, and `ab` becomes 0 too. The value 0 means "not found yet" and adds no invalid start.

</details>

<details>
<summary>Can this be solved with a sliding window?</summary>

Yes. Move the left end while the window still contains the pattern. But checking a subsequence inside a window is harder than keeping three numbers.

</details>

## Related Problems

- [4126. Count Valid K-Distance Strings](/Leetcode/4126-count-valid-k-distance-strings.html): counts strings under a rule about letters.
- [4090. Count Magical Substring Pairs I](/Leetcode/4090-count-magical-substring-pairs-i.html): another substring count.
- [4089. Count Subarrays With Loose Bounds](/Leetcode/4089-count-subarrays-with-loose-bounds.html): also finds the valid starts for each right end.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
