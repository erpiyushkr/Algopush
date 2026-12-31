---
number: 3952
name: "Maximum Total Value of Covered Indices"
title: "LeetCode 3952: Maximum Total Value of Covered Indices"
description: "LeetCode 3952: a group of k tokens can cover all but one of k + 1 cells, so leave out the cheapest one. O(n) code in C++, Java and Python."
level: "medium"
topics: ["Arrays", "Greedy", "Strings"]
sourceTopics: ["Array", "String", "Dynamic Programming", "Greedy"]
contest: "Biweekly Contest 184, Question 3"
leetcode: "https://leetcode.com/problems/maximum-total-value-of-covered-indices/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/3952.png"
quick: {"ask": "Tokens stand on the positions of `nums` where `s` has a `1`. Each token may move one step to the left, at most once. Return the largest sum of the covered values.", "answer": "Split the tokens into groups of neighbours. A group together with the free cell on its left has one cell more than tokens. It can leave out any one of these cells, so it leaves out the smallest value.", "insight": "If a group starts at index 0, it has no free cell on its left. Then it simply stays."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Alternative: Dynamic Programming", "name": "Dynamic Programming", "note": "Alternative", "time": "O(n)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

You get an array `nums` and a binary string `s` of the same length. A `1` at index `i` means that a token stands there. You may move any token from `i` to `i - 1`, but each token only once, and not from index 0 to the left.

At the end, an index is covered if at least one token stands on it. Return the largest possible sum of the values at covered indexes.

**Limits:** 1 ≤ n ≤ 10<sup>5</sup>, 1 ≤ nums\[i] ≤ 10<sup>5</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [7, 3], s = "01"`

**Output:** `7`

The token moves from the 3 to the 7.

</div>

<div class="card">

### Example 2

**Input:** `nums = [2, 9, 4], s = "011"`

**Output:** `13`

The cells hold 2, 9 and 4. Two tokens cover 9 and 4.

</div>

<div class="card">

### Example 3

**Input:** `nums = [6, 1, 8], s = "110"`

**Output:** `7`

The group starts at index 0. No token can reach the 8.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/maximum-total-value-of-covered-indices/)

</aside>

## Key Insight

Take three neighbouring tokens on the cells 4, 5 and 6. Together they can use the cells 3 to 6, that is one cell more than there are tokens. Which cell can stay empty?

Any of them. If cell 5 should be empty, the tokens on 4 and 5 move to the left and the token on 6 stays. In general, all tokens up to the empty cell move and the others stay. So the group covers everything except its smallest value.

<aside class="warning">

**Common mistake: deciding for each token alone** Take the values 3, 8, 2 with tokens on the last two cells. If each token just picks the larger of its two cells, both end on the 8. The sum is 8, but 3 + 8 = 11 is possible.

</aside>

## Solution

### Steps

1. Go through the string and skip all zeros.
2. At the start of a group, set the sum and the minimum to the value of the cell on the left, if it exists.
3. Add all values of the group and keep the smallest one.
4. If there was a cell on the left, subtract the minimum.
5. Add the result of the group to the answer.

### Code

<!-- code: 1-solution -->

### Why It Works

`k` tokens can cover at most `k` cells, and the group can only reach its `k + 1` cells. So at least one of them stays empty. Leaving out the smallest value is the best possible result, and it can be reached as shown above.

Two groups never share a cell. Between them there is at least one zero, and only the right group can use the zero directly before it.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

Each index is read once as part of a group and at most once as its left neighbour.

## Step-by-Step Example

Take `nums = [4, 6, 2, 5, 3, 8], s = "010011"`.

| Group | Cells | Values | Left out | Sum |
| --- | --- | --- | --- | --- |
| index 1 | 0 to 1 | 4, 6 | 4 | 6 |
| index 4 to 5 | 3 to 5 | 5, 3, 8 | 3 | 13 |

The first token stays on the 6. In the second group the token on 3 moves to the 5, and the token on 8 stays. 6 + 13 = 19.

## Alternative: Dynamic Programming

Go from left to right with two best sums: one where the current cell is still free, and one where it is already covered by its own token. This needs no idea about groups, but it is easier to make a mistake.

<!-- code: 2-python-version -->

**Time:** O(n). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 830 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [5], s = "1"` | `5` | The token cannot move |
| `nums = [5, 9], s = "00"` | `0` | No tokens at all |
| `nums = [1, 1, 1], s = "111"` | `3` | Every cell is covered already |

## FAQs

<details>
<summary>Can a token jump over another one?</summary>

It never needs to. A token moves only one step, and the tokens in front of it have moved as well.

</details>

<details>
<summary>Why does a group at index 0 not move?</summary>

Its first token has no cell on the left. If another token moved, it would land on a cell that is already covered, and its own cell would become empty.

</details>

<details>
<summary>What if the smallest value is the cell on the left?</summary>

Then no token of the group moves. The formula covers this case too.

</details>

## Related Problems

- [3840. House Robber V](/Leetcode/3840-house-robber-v.html): also chooses cells of an array for the largest sum.
- [3976. Maximum Subarray Sum After Multiplier](/Leetcode/3976-maximum-subarray-sum-after-multiplier.html): also collects the largest sum from neighbouring values.
- [4127. Maximum Billboard Revenue](/Leetcode/4127-maximum-billboard-revenue.html): also places things on a line for the largest total.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
