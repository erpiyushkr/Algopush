---
number: 4072
name: "Maximum Alternating Subarray Sum With One Deletion"
title: "LeetCode 4072: Maximum Alternating Subarray Sum With One Deletion"
description: "LeetCode 4072: four running values track the next sign and whether the deletion was used. O(n) time and O(1) space with C++, Java and Python solutions."
level: "medium"
topics: ["Arrays", "Dynamic Programming"]
sourceTopics: ["Array", "Dynamic Programming"]
contest: "Weekly Contest 522, Question 3"
leetcode: "https://leetcode.com/problems/maximum-alternating-subarray-sum-with-one-deletion/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/4072.png"
quick: {"ask": "You may delete at most one element, then choose a subarray. Its first element counts plus, the second minus, the third plus, and so on. Return the largest possible sum.", "answer": "At each element, know two things: does it count plus or minus, and has the deletion been used? That gives four best sums. A deletion connects the current element with the sum from two positions back.", "insight": "Deleting an element flips the signs of everything after it."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Brute Force: Try Every Deletion", "name": "Try Every Deletion", "note": "Brute force", "time": "O(n³)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

Remove at most one element of the array. Then take any subarray of what is left. Its alternating sum is first − second + third − fourth and so on.

Return the largest alternating sum. The subarray needs at least one element.

**Limits:** 1 ≤ n ≤ 10<sup>5</sup>, −10<sup>5</sup> ≤ nums\[i\] ≤ 10<sup>5</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [3, 1, 6]`

**Output:** `8`

3 − 1 + 6 = 8. Nothing is deleted.

</div>

<div class="card">

### Example 2

**Input:** `nums = [5, 9, 1, 4]`

**Output:** `12`

9 − 1 + 4 = 12. The 5 stays outside of the subarray.

</div>

<div class="card">

### Example 3

**Input:** `nums = [-4]`

**Output:** `-4`

One element must be chosen.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/maximum-alternating-subarray-sum-with-one-deletion/)

</aside>

## Key Insight

This is the maximum subarray problem with two additions. The sign of an element depends on how many elements were chosen before it, so we keep one sum for "last element was plus" and one for "last element was minus".

The deletion is a second switch: used or not used. If the element just before is deleted, the current element continues a subarray that ended two positions back. So the sums from two positions back are needed too.

<aside class="warning">

**Common mistake: deleting the element with the worst value** A deletion changes the signs of all later elements. An element that looks harmless may be the right one to remove, because the rest then changes from minus to plus.

</aside>

## Solution

### Steps

1. Keep `plus0` and `minus0`: the best sums that end here without a deletion.
2. Keep `plus1` and `minus1`: the same with one deletion used.
3. A plus element either starts a new subarray or follows a minus element.
4. With a deletion, follow a sum that has already used it, or skip the element before and follow `minus0` or `plus0` from two positions back.
5. The answer is the largest value that ever appears.

### Code

<!-- code: 1-solution -->

### Why It Works

Every allowed choice ends at some element, with a sign and with the deletion used or not. The last step before that element is one of the listed ones. So the four values are always the true best sums, and their maximum over all positions is the answer. Deleting an element at the border is the same as not taking it.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(1) |

The largest sum is about 10<sup>10</sup>, so use 64-bit numbers.

## Step-by-Step Example

Take `nums = [8, 1, 3, 9]`.

| Element | plus, no deletion | minus, no deletion | plus, deleted | minus, deleted |
| --- | --- | --- | --- | --- |
| 8 | 8 | none | none | none |
| 1 | 1 | 7 | none | none |
| 3 | 10 | −2 | none | 5 |
| 9 | 9 | 1 | 16 | −8 |

The best sum is 16: delete the 3 and take 8 − 1 + 9.

## Brute Force: Try Every Deletion

Remove each element once, and also try the array without a deletion. For each version, calculate the alternating sum of every subarray.

<!-- code: 2-python-version -->

**Time:** O(n³). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 810 small inputs and checked against a separate simple solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [1, -5]` | `6` | Minus a negative number adds 5 |
| `nums = [-1, -1]` | `0` | Two negative numbers can cancel out |
| `nums = [5, 3, 3, 5]` | `7` | Deleting one 3 gives 5 − 3 + 5 |

## FAQs

<details>
<summary>Why do the values need a "none" state?</summary>

At the first element there is nothing to follow, so a minus is impossible. A very small number stands for it, and it can never win.

</details>

<details>
<summary>Why not start a new subarray with minus?</summary>

The first element of the chosen subarray always counts plus.

</details>

<details>
<summary>Does deleting an element outside the subarray help?</summary>

No. It changes nothing inside, so the case without a deletion already covers it.

</details>

## Related Problems

- [3976. Maximum Subarray Sum After Multiplier](/Leetcode/3976-maximum-subarray-sum-after-multiplier.html): another maximum subarray sum with one change.
- [3993. Maximum Value of an Alternating Sequence](/Leetcode/3993-maximum-value-of-an-alternating-sequence.html): about the value of an alternating sequence.
- [4063. Longest Subarray Divisible by K with At Most One Negation I](/Leetcode/4063-longest-subarray-divisible-by-k-with-at-most-one-negation-i.html): also allows one change in a subarray.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
