---
number: 3335
name: "Total Characters in String After Transformations I"
title: "3335 | Total Characters in String After Transformations I"
description: "LeetCode 3335 solution: Efficient approaches to calculate string length after transformations using frequency mapping and mathematical optimization."
level: "medium"
topics: ["Strings", "Hashing", "Mathematics"]
sourceTopics: ["String Manipulation", "Frequency Counting", "Mathematical Modeling"]
companies: ["Google", "Amazon", "Bloomberg"]
leetcode: "https://leetcode.com/problems/total-characters-in-string-after-transformations-i/"
published: "2025-05-15"
updated: "2026-12-27"
image: "/Leetcode/Images/3335.png"
imageAlt: "Total Characters in String After Transformations I"
quick: {"ask": "In one transformation, `z` becomes `ab` and every other letter becomes the next letter. Find the length of the string after `t` transformations.", "answer": "Track character frequencies using array for O(1) access and updates."}
recommended: 1
approaches: [{"heading": "Approach 1: Frequency Array (Optimal)", "name": "Frequency Array", "note": "Optimal", "time": "O(t\\*26)", "space": "O(26)"}]
---

## Problem Statement

Given a string and transformation rules, calculate the final string length after t transformations where: <ul>
<li>'z' becomes "ab"</li>
<li>Other characters become next in alphabet</li>
</ul> Return result modulo 10⁹+7.

### Example 1

```text
Input: s = "abcyy", t = 2
Output: 7
Explanation: After 2 transforms: "cdeabab"
```

### Example 2

```text
Input: s = "azbk", t = 1
Output: 5
Explanation: After 1 transform: "babcl"
```

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/total-characters-in-string-after-transformations-i/)

</aside>

## Approach 1: Frequency Array (Optimal)

Track character frequencies using array for O(1) access and updates.

### Algorithm Steps

1. Initialize frequency array for 26 letters
2. Count initial character frequencies
3. Simulate transformations using temporary array
4. Sum frequencies after t transformations

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(t\*26) | O(26) |

<!-- code: 1-optimal-solution -->

<aside class="tip">

**Optimization Insight:** Using fixed-size arrays instead of hash maps reduces overhead and improves cache locality, making it suitable for large t values.

</aside>

## Approach Comparison

| Approach | Time | Space | Max t Supported |
| --- | --- | --- | --- |
| Hash Map | O(t\*26) | O(26) | \~10⁴ |
| Frequency Array | O(t\*26) | O(26) | \~10⁵ |

<aside class="warning">

**Important:** Both approaches do about 26 × t steps, or 2.6 million for t = 1e5. The array has a smaller constant factor because it avoids hashing.

</aside>

## Walkthrough: s = "yz", t = 3

This short string shows when the length really grows. Only the number of z matters for the next step.

| After step | String | Copies of z | Length |
| --- | --- | --- | --- |
| 0 | yz | 1 | 2 |
| 1 | zab | 1 | 3 |
| 2 | abbc | 0 | 4 |
| 3 | bccd | 0 | 4 |

The new length is always the old length plus the number of z before the step. After step 2 there is no z left, so the length stays at 4.

## Why This Works

Every letter changes on its own, and its neighbours have no influence. So the order of the letters is irrelevant, and 26 counts describe the string completely. One step moves each count to the next letter, and the count of z is added to both a and b.

## Common Mistake: Updating the counts in place from a to z

If you move the count of a into b first and then move b into c, the letters from a travel two places in one step. Write into a second array, or save the count of z and move the counts from right to left.

## Edge Cases

### 1. All 'z's

```text
Input: s = "zzz", t = 1 → Output: 6 ("ababab")
```

### 2. Single Character

```text
Input: s = "a", t = 5 → Output: 1 ("f")
```

### 3. Maximum t

```text
Input: s = "a", t = 1e5 → Output: 413966020 (the length grows each time a 'z' splits, so it is taken modulo 10⁹+7)
```

<aside class="danger">

**Pitfall:** Forgetting modulo operations during transformations can lead to integer overflow and wrong results.

</aside>

## Frequently Asked Questions

<details>
<summary>Why use MOD 1e9+7?</summary>

Standard modulus in programming competitions to prevent integer overflow while maintaining result accuracy.

</details>

<details>
<summary>How does 'z' contribute to exponential growth?</summary>

Each 'z' generates 2 new characters per transformation, which can themselves become 'z's in subsequent steps.

</details>

<details>
<summary>Can we handle very large t values?</summary>

Yes, using mathematical modeling to track 'z' generations and their multiplicative effects over time.

</details>

<details>
<summary>Why prefer array over hash map?</summary>

Arrays provide O(1) access and better cache performance, crucial for handling maximum constraints.

</details>

<aside class="note">

**Final Analysis:** The frequency array approach provides optimal performance for this problem, efficiently handling the maximum constraints through careful state management and modulo operations.

</aside>

## Related Problems

- [3541. Find Most Frequent Vowel and Consonant](/Leetcode/3541-find-most-frequent-vowel-and-consonant.html): count vowels and consonants separately.
- [3223. Minimum Length of String After Operations](/Leetcode/3223-minimum-length-of-string-after-operations.html): reduce letter counts by their parity.
- [838. Push Dominoes](/Leetcode/838-push-dominoes.html): follow forces from both sides of a string.
- [4021. Minimum Operations to Make a Rotated Palindrome I](/Leetcode/4021-minimum-operations-to-make-a-rotated-palindrome-i.html): rotate a string and repair pairs.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
