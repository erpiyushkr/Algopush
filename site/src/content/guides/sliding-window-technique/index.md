---
heading: "The sliding window technique"
title: "Sliding Window Technique | Algopush"
description: "Learn the sliding window technique: how fixed and variable windows work, when to use them, and which LeetCode problems to practise."
published: "2025-05-20"
updated: "2026-12-31"
image: "/img/share-sliding-window.png"
---

## The idea

Many problems ask about neighbouring elements: the best three days in a row, or the longest part of a word without a repeated letter. The slow way looks at every part from its beginning. A sliding window keeps the part it has and changes only its two ends.

<div class="array-container">
<div class="array-element">5</div>
<div class="array-element">2</div>
<div class="array-element">8</div>
<div class="array-element">3</div>
<div class="array-element">6</div>
<div class="array-element">9</div>
<div class="array-element">4</div>
<div class="array-element">7</div>
<div class="window-frame"></div>
</div>

### A first example

Consider this array of numbers: \[5, 2, 8, 3, 6, 9, 4, 7\]. Let's find the sum of every consecutive 3 elements:

<div class="cards">

<div class="card">

#### First Window

\[5, 2, 8\]<br>Sum = 15

5 + 2 + 8 = 15

</div>

<div class="card">

#### Second Window

\[2, 8, 3\]<br>Sum = 13

15 - 5 + 3 = 13

</div>

<div class="card">

#### Third Window

\[8, 3, 6\]<br>Sum = 17

13 - 2 + 6 = 17

</div>

</div>

Only the first sum needs three numbers. Each later sum needs one subtraction and one addition, however long the window is.

## Two kinds of window

<div class="cards">

<div class="card">

### Fixed-Size Window

The length is given in the problem. The window only moves.

- "every k days"
- "subarrays of length 3"

[LeetCode #643](https://leetcode.com/problems/maximum-average-subarray-i/)

</div>

<div class="card">

### Variable-Size Window

You look for the length. The window grows and shrinks.

- "longest part without a repeat"
- "shortest part with a sum of at least 7"

[LeetCode #3](https://leetcode.com/problems/longest-substring-without-repeating-characters/)

</div>

</div>

## Fixed-Size Window: Step by Step

Use a fixed window when the problem gives you the length, for example "every subarray of length k". The window moves one place at a time. One element enters on the right and one leaves on the left, so each move takes constant time.

```py
def max_sum(nums: list[int], k: int) -> int:
    window = sum(nums[:k])                   # first window
    best = window
    for right in range(k, len(nums)):
        window += nums[right] - nums[right - k]   # one in, one out
        best = max(best, window)
    return best
```

For the array above and k = 3, the window sums are 15, 13, 17, 18, 19 and 20. The largest one is 20, from the elements 9, 4 and 7. Adding up every window from scratch takes O(n × k) time. The sliding version takes O(n).

## Variable-Size Window: Step by Step

Use a variable window when you look for the longest or shortest part that follows a rule. The right end always moves forward. The left end only moves when the rule is broken.

This function finds the longest substring without a repeated letter:

```py
def longest_unique(s: str) -> int:
    inside = set()                           # letters in the window
    left = best = 0
    for right, letter in enumerate(s):
        while letter in inside:              # rule broken: shrink
            inside.remove(s[left])
            left += 1
        inside.add(letter)
        best = max(best, right - left + 1)
    return best
```

Follow it for the string `eabcbd`:

| New letter | Removed | Window | Best length |
| --- | --- | --- | --- |
| e | - | e | 1 |
| a | - | ea | 2 |
| b | - | eab | 3 |
| c | - | eabc | 4 |
| b | e, a, b | cb | 4 |
| d | - | cbd | 4 |

The inner loop looks like O(n²), but it is not. Each letter enters the window once and leaves it at most once. That gives at most 2n steps in total, so the running time is O(n).

## Counting Subarrays With a Window

Many problems ask how many subarrays are valid, not which one is longest. If every shorter part of a valid window is valid too, all subarrays that end at `right` and start at `left` or later are valid. There are `right - left + 1` of them, so you can add this number at each step.

```py
def count_small_sums(nums: list[int], limit: int) -> int:
    left = total = answer = 0                # all numbers are positive
    for right, x in enumerate(nums):
        total += x
        while total >= limit:
            total -= nums[left]
            left += 1
        answer += right - left + 1           # valid subarrays ending here
    return answer
```

For `[2, 1, 4]` and the limit 5 the answer is 4: the subarrays \[2\], \[1\], \[2, 1\] and \[4\] have a sum below 5.

## When a Sliding Window Does Not Work

A variable window relies on one condition: making the window longer may only push it in one direction. With positive numbers, a longer window always has a larger sum. Negative numbers break this.

Look for the shortest subarray with a sum of at least 167 in `[84, -37, 32, 40, 95]`. The usual window reaches 167 only when it covers all five elements. Then it removes 84, falls to 130 and stops with the answer 5. The correct answer is 3, because 32 + 40 + 95 = 167.

Before you use a window, ask yourself these questions:

- Is the answer a contiguous part of the array or string? If elements may be skipped, use another method.
- If a window breaks the rule, does every larger window around it break the rule as well? If not, try prefix sums or a hash map.
- Can you update the window in constant time when one element enters or leaves? If you must scan the window again, the advantage is lost.

## Common Mistakes

- **Using `if` instead of `while` to shrink.** One removed element is often not enough. In the table above, three letters had to leave before the second b could enter.
- **Updating the answer too early.** For the longest window, update it after shrinking. For the shortest window, update it inside the shrinking loop, while the window is still valid.
- **Storing a set when you need counts.** If a value may appear several times in the window, removing it from a set forgets the other copies. Use a map with counts.
- **Mixing up the length.** A window from `left` to `right`, including both ends, has the length `right - left + 1`.

## Practise With Worked Solutions

These Algopush solutions use the technique with a full explanation and code in C++, Java and Python. For a study plan that covers other topics too, read the [LeetCode roadmap for 2026](/Blog/how-to-crack-leetcode-in-2026-complete-dsa-problem-solving-roadmap.html).

- [3392. Count Subarrays of Length Three With Condition](/Leetcode/3392-count-subarrays-of-length-three-with-condition.html): test every window of length three.
- [1695. Maximum Erasure Value](/Leetcode/1695-maximum-erasure-value.html): keep a window without duplicates.
- [4067. Longest Subarray With Restricted Pair Sums](/Leetcode/4067-longest-subarray-with-restricted-pair-sums.html): shrink a window when a pair is forbidden.
- [2799. Count Complete Subarrays in an Array](/Leetcode/2799-count-complete-subarrays-in-an-array.html): count subarrays that contain every distinct value.
- [4044. Count Good Cyclic Rotations](/Leetcode/4044-count-good-cyclic-rotations.html): slide a window over a circular array.
- [2962. Count Subarrays Where Max Element Appears at Least K Times](/Leetcode/2962-count-subarrays-where-max-element-appears-at-least-k-times.html): count windows with enough copies of the maximum.
- [2302. Count Subarrays With Score Less Than K](/Leetcode/2302-count-subarrays-with-score-less-than-k.html): count subarrays with a window over a score.
- [4032. Longest Subarray With at Most K Distinct Prime Factors](/Leetcode/4032-longest-subarray-with-at-most-k-distinct-prime-factors.html): count prime factors in a sliding window.

## LeetCode Practice Problems

<div class="cards">

<div class="card">

### Minimum Size Subarray Sum

Find the shortest subarray that reaches a target sum

[LeetCode #209](https://leetcode.com/problems/minimum-size-subarray-sum/)

</div>

<div class="card">

### Permutation in String

Check substring permutations

[LeetCode #567](https://leetcode.com/problems/permutation-in-string/)

</div>

</div>

## Frequently Asked Questions

<details>
<summary>When should I use sliding window technique?</summary>

When the answer is a contiguous part of an array or string, and you can update your result in constant time when one element enters or leaves. Typical words in the problem are "longest", "shortest", "at most k" and "of length k".

</details>

<details>
<summary>What is the difference between two pointers and a sliding window?</summary>

A sliding window is a form of two pointers. Both ends move in the same direction, and you care about everything between them. In other two-pointer problems, the pointers start at opposite ends and only the two values matter.

</details>

<details>
<summary>Does it work on a matrix?</summary>

Yes, for a window of a fixed size, for example the largest sum of a 3 × 3 block. Combine it with prefix sums: add up the columns first, then slide over them. For blocks of any size, fix two rows and treat the rows between them as one array.

</details>
