---
number: 4054
name: "Count Shadow Pairs I"
title: "LeetCode 4054: Count Shadow Pairs I Solution"
description: "LeetCode 4054: keep only the elements that can still be the left side of a pair on a stack. O(n) solution in C++, Java and Python explained."
level: "medium"
topics: ["Arrays", "Monotonic Stack"]
sourceTopics: ["Array", "Stack", "Monotonic Stack"]
contest: "Weekly Contest 519, Question 3"
leetcode: "https://leetcode.com/problems/count-shadow-pairs-i/"
published: "2027-01-01"
updated: "2027-01-01"
image: "/img/problems/4054.png"
quick: {"ask": "Count the pairs `(i, j)` with `i < j` and `nums[i] < nums[j]`, where no element between them is smaller than `nums[i]`.", "answer": "Go from left to right with a stack of possible left sides. When a new value comes in, remove all larger values. They are blocked from now on. Every smaller value that is left forms a pair with the new one.", "insight": "As soon as a smaller value appears, an element can never be a left side again."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(n)"}, {"heading": "Brute Force: Look Right from Every Element", "name": "Look Right from Every Element", "note": "Brute force", "time": "O(n²)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

A pair of indexes `(i, j)` is a shadow pair if three things are true: `i` comes before `j`, `nums[i]` is smaller than `nums[j]`, and no element strictly between them is smaller than `nums[i]`.

Elements between them may be larger than or equal to `nums[i]`. Return the number of shadow pairs.

**Limits:** 3 ≤ length of nums ≤ 10<sup>5</sup>, 1 ≤ nums\[i] ≤ 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [2, 6, 4]`

**Output:** `2`

2 with 6, and 2 with 4. The 6 between them is not smaller than 2.

</div>

<div class="card">

### Example 2

**Input:** `nums = [5, 3, 8]`

**Output:** `1`

3 with 8. The pair 5 and 8 is blocked by the 3.

</div>

<div class="card">

### Example 3

**Input:** `nums = [4, 4, 9]`

**Output:** `2`

Both 4s form a pair with 9. An equal value does not block.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/count-shadow-pairs-i/)

</aside>

## Key Insight

Think of `nums[i]` as a person looking to the right just above the ground. Anyone taller is no problem. The first smaller value ends the view, and everything behind it is out of reach.

So for each new element, we only need the earlier elements whose view has not ended. These values never decrease from the bottom of the stack to the top, because every smaller newcomer removes the larger ones.

<aside class="warning">

**Common mistake: removing equal values from the stack** An equal value does not end the view. In \[4, 4, 9\] both 4s count. Equal values stay on the stack, but they do not form a pair with each other.

</aside>

## Solution

### Steps

1. Keep a stack of groups. Each group has a value and the number of its copies that are still open. `open` is the number of all of them.
2. For each new value `x`, remove all groups with a larger value.
3. If the top group has the value `x`, the new element forms a pair with everything except this group. Then add 1 to the group.
4. Otherwise it forms a pair with everything on the stack. Then put a new group on top.
5. Return the sum of the pairs.

### Code

<!-- code: 1-solution -->

### Why It Works

An index `i` is on the stack at time `j` exactly when no element after it has been smaller than `nums[i]`, up to and including `nums[j]`. That is the third condition of a shadow pair. The other condition is `nums[i] < nums[j]`, and only the top group can break it, when it is equal to `nums[j]`. So the number of pairs with the right side `j` is `open` minus the size of an equal top group.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(n) |

Every element joins a group once, and every group is removed at most once.

## Step-by-Step Example

Take `nums = [3, 5, 5, 2, 4, 6]`.

| New value | Removed | Left on the stack | New pairs |
| --- | --- | --- | --- |
| 3 | | empty | 0 |
| 5 | | 3 | 1 |
| 5 | | 3 and an equal 5 | 1 |
| 2 | 3, 5, 5 | empty | 0 |
| 4 | | 2 | 1 |
| 6 | | 2, 4 | 2 |

The sum is 0 + 1 + 1 + 0 + 1 + 2 = 5.

## Brute Force: Look Right from Every Element

Start at each index and walk to the right. Count every larger value, and stop at the first smaller one. For an increasing array this never stops early, so it is too slow for 100,000 elements.

<!-- code: 2-python-version -->

**Time:** O(n²). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 892 small inputs and checked against a separate simple solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [7, 7, 7]` | `0` | Equal values never form a pair |
| `nums = [9, 5, 1]` | `0` | Every view ends immediately |
| `nums = [1, 2, 3, 4, 5]` | `10` | All pairs count |

## FAQs

<details>
<summary>How large can the answer be?</summary>

For an increasing array all pairs count. With 100,000 elements that is about 5 × 10<sup>9</sup>, so use a 64-bit number.

</details>

<details>
<summary>Why store groups instead of single elements?</summary>

With many equal values, counting the equal ones on top of the stack each time would be slow. A group knows its size.

</details>

<details>
<summary>Is this the same as the next smaller element problem?</summary>

It uses the same stack. The next smaller element of `i` is exactly the point where `i` leaves the stack.

</details>

## Related Problems

- [3542. Minimum Operations to Convert All Elements to Zero](/Leetcode/3542-minimum-operations-to-convert-all-elements-to-zero.html): also keeps a stack of increasing values.
- [4149. Sum of Subarray Extremum Ratios III](/Leetcode/4149-sum-of-subarray-extremum-ratios-iii.html): also uses a monotonic stack to handle many subarrays at once.
- [4145. Count Subarrays With Exactly Two Equal Endpoints](/Leetcode/4145-count-subarrays-with-exactly-two-equal-endpoints.html): also counts pairs under a condition for the elements between.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
