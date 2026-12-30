---
number: 4126
name: "Count Valid K-Distance Strings"
title: "LeetCode 4126: Count Valid K-Distance Strings Solution"
description: "LeetCode 4126 explained: the first k letters are free, the others have 25 choices each. Fast power solution with tested C++, Java and Python code."
level: "medium"
topics: ["Mathematics", "Strings"]
sourceTopics: ["Math", "Combinatorics", "String"]
contest: "Weekly Contest 530, Question 2"
leetcode: "https://leetcode.com/problems/count-valid-k-distance-strings/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4126.png"
quick: {"ask": "Count the lowercase strings of length `n` in which no letter equals the letter exactly `k` positions after it.", "answer": "The first `k` letters can be anything, so each has 26 choices. Every later letter must differ from the one `k` places before it, so it has 25. The answer is `26^k × 25^(n - k)`, modulo 10<sup>9</sup> + 7.", "insight": "Fill the string from left to right."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(log n)", "space": "O(1)"}, {"heading": "Alternative: Multiply Position by Position", "name": "Multiply Position by Position", "note": "Alternative", "time": "O(n)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

Count the lowercase strings of length `n` in which no letter equals the letter exactly `k` positions after it. Because the count is huge, return it modulo 10<sup>9</sup> + 7.

**Limits:** 2 ≤ n ≤ 10<sup>5</sup>, 1 ≤ k \< n.

<div class="cards">

<div class="card">

### Example 1

**Input:** `n = 2, k = 1`

**Output:** `650`

The two letters must differ: 26 × 25.

</div>

<div class="card">

### Example 2

**Input:** `n = 4, k = 2`

**Output:** `422500`

Two free letters and two restricted ones: 26² × 25².

</div>

<div class="card">

### Example 3

**Input:** `n = 4, k = 3`

**Output:** `439400`

Only the last letter is restricted: 26³ × 25.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/count-valid-k-distance-strings/)

</aside>

## Key Insight

Fill the string from left to right. At position `i`, only one earlier letter matters: the one at `i - k`.

For `i < k` there is no such letter, so all 26 choices are open. For every other position, exactly one letter is forbidden, whichever one was placed there. That leaves 25, always.

<aside class="warning">

**Common mistake: reducing the choices further each time** It may look as if later letters lose more and more options. They do not. A letter is compared with only one earlier letter, not with all of them, so the number of choices never drops below 25.

</aside>

## Solution

### Steps

1. Write a fast power function that works modulo 10<sup>9</sup> + 7.
2. Compute `26^k` for the free positions.
3. Compute `25^(n - k)` for the restricted positions.
4. Multiply the two and take the remainder again.

### Code

<!-- code: 1-solution -->

### Why It Works

The number of choices at each position does not depend on which letters were picked before. So the total is a plain product, one factor per position.

### Complexity

| Time | Space |
| --- | --- |
| O(log n) | O(1) |

Fast exponentiation halves the exponent at each step.

## Step-by-Step Example

Take `n = 5` and `k = 2`.

| Position | Compared with | Choices | Running total |
| --- | --- | --- | --- |
| 0 | Nothing | 26 | 26 |
| 1 | Nothing | 26 | 676 |
| 2 | Position 0 | 25 | 16,900 |
| 3 | Position 1 | 25 | 422,500 |
| 4 | Position 2 | 25 | 10,562,500 |

## Alternative: Multiply Position by Position

A simple loop also passes, since `n` is at most 100,000. It is a good first version because it follows the counting argument directly.

<!-- code: 2-python-version -->

**Time:** O(n). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 3,917 small inputs and checked against a separate brute-force solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `n = 2, k = 1` | `650` | The smallest possible input |
| `n = 10, k = 9` | `591024241` | Only one letter is restricted |
| `n = 10, k = 1` | `128211976` | No two neighbouring letters may match |
| `n = 100000, k = 1` | `888929126` | A long string, where the modulo matters |

## FAQs

<details>
<summary>Why is there no overflow when multiplying two results?</summary>

Each factor is below 10<sup>9</sup> + 7, so the product is below about 10<sup>18</sup>, which fits in a signed 64-bit integer.

</details>

<details>
<summary>Does the string split into independent chains?</summary>

Yes. Positions with the same remainder modulo k form a chain where neighbours must differ. Multiplying the chains gives the same formula.

</details>

<details>
<summary>What if the alphabet had c letters?</summary>

Replace 26 with c and 25 with c - 1.

</details>

<details>
<summary>Is fast power required to pass?</summary>

No. The loop version is quick enough. Fast power is simply shorter to run and good to know.

</details>

## Related Problems

- [3335. Total Characters in String After Transformations I](/Leetcode/3335-total-characters-after-transformations.html): counts strings with a modulo and repeated steps.
- [4131. Decrypt the Message](/Leetcode/4131-decrypt-the-message.html): works through letters with modulo 26.
- [3432. Count Partitions with Even Sum Difference](/Leetcode/3432-count-partitions-with-even-sum-difference.html): replaces a loop with a parity observation.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
