---
number: 3223
name: "Minimum Length of String After Operations"
title: "LeetCode 3223 | Minimum Length of String After Operations"
description: "Solve the string operation problem using frequency analysis. Complete solutions in C++, Java, and Python."
level: "medium"
topics: ["Strings", "Hashing"]
sourceTopics: ["String Manipulation", "Frequency Counting"]
companies: ["Amazon", "Microsoft", "Oracle"]
leetcode: "https://leetcode.com/problems/minimum-length-of-string-after-operations/"
published: "2025-05-03"
updated: "2026-12-27"
image: "/Leetcode/Images/3223.png"
imageAlt: "Minimum Length of String After Operations visualization"
quick: {"ask": "You are given a string s. Return the minimum possible length of s after performing these operations.", "answer": "Count character frequencies and determine minimal length based on parity."}
recommended: 1
approaches: [{"heading": "Approach 1: Frequency Analysis (Optimal)", "name": "Frequency Analysis", "note": "Optimal", "time": "O(n)", "space": "O(1)"}, {"heading": "Approach 2: Bitmask Parity", "name": "Bitmask Parity", "time": "O(n)", "space": "O(1)"}]
---

<aside class="tip">

**Pro Tip:** This problem requires understanding of frequency analysis and parity. The optimal solution runs in O(n) time with O(1) space complexity.

</aside>

## Problem Statement

You are given a string s. You can perform the following process on s any number of times:

1. Choose an index i where there's at least one matching character to the left and right of i
2. Delete the closest occurrence to the left of i
3. Delete the closest occurrence to the right of i

Return the minimum possible length of s after performing these operations.

### Example 1

```text
Input: s = "abaacbcbb"
Output: 5
Explanation:
1. Choose index 2 (first 'a'), remove at indices 0 and 3 → "bacbcbb"
2. Choose index 3 (first 'b'), remove at indices 0 and 5 → "acbcb"
```

### Example 2

```text
Input: s = "aa"
Output: 2
Explanation: No operations possible
```

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/minimum-length-of-string-after-operations/)

</aside>

## Approach 1: Frequency Analysis (Optimal)

Count character frequencies and determine minimal length based on parity.

### Algorithm Steps

1. Count frequency of each character
2. For each character:
   - If frequency is even: Can remove all but 2
   - If frequency is odd: Can remove all but 1
3. Sum remaining counts

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(1) |

<!-- code: 1-optimal-solution -->

<aside class="note">

**Implementation Note:** This solution leverages the observation that each operation removes two matching characters. The final length depends on whether character counts are even or odd.

</aside>

## Approach 2: Bitmask Parity

Only two facts matter for each character: whether it appears, and whether its count is odd. Two 26-bit masks store both, so no counting array is needed.

### Algorithm Steps

1. For each character, set its bit in the `seen` mask and flip its bit in the `odd` mask
2. Every character that appears keeps 2 copies, or 1 if its count is odd
3. Return 2 × (bits set in `seen`) − (bits set in `odd`)

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(1) |

<!-- code: 2-bitmask-parity-solution -->

<aside class="note">

**Implementation Note:** This is the same parity rule as Approach 1. It stores two integers instead of an array of 26 counts.

</aside>

## Comparison of Approaches

| Approach | Time Complexity | Space Complexity | When to Use | Pros | Cons |
| --- | --- | --- | --- | --- | --- |
| Frequency Analysis | O(n) | O(1) | General case | Simple implementation | Doesn't simulate actual operations |
| Bitmask Parity | O(n) | O(1) | Lowercase letters only | Two integers of extra memory | Needs a map for larger alphabets |

<aside class="note">

**Interview Tip:** The frequency analysis approach is often sufficient for interviews, but be prepared to explain why only the parity of each count matters.

</aside>

## Walkthrough: s = "aabaacbb"

Look at how often each letter occurs and how many copies must stay.

| Letter | Count | Copies left |
| --- | --- | --- |
| a | 4 | 4 → 2 |
| b | 3 | 3 → 1 |
| c | 1 | 1 |

The shortest possible string has 2 + 1 + 1 = 4 characters.

## Why This Works

One operation deletes two copies of a letter and keeps the middle one. So the count drops by 2 and its parity stays the same. As long as a letter has three or more copies, one of them has a copy on both sides, so another operation is possible.

## Common Mistake: Reducing even counts to 0

With two copies left, no copy has an equal letter on both sides. The operation needs three copies, so an even count ends at 2.

## Edge Cases and Special Considerations

When implementing solutions for this problem, consider these edge cases:

### 1. All Characters Same

<pre><code><b>Input:</b> "aaaaa" → <b>Output:</b> 1
<b>Explanation:</b> Can remove all but one character</code></pre>

### 2. No Possible Operations

<pre><code><b>Input:</b> "abc" → <b>Output:</b> 3
<b>Explanation:</b> No matching characters to perform operations</code></pre>

### 3. Alternating Characters

<pre><code><b>Input:</b> "ababab" → <b>Output:</b> 2
<b>Explanation:</b> Both letters appear 3 times, an odd count, so one copy of each remains</code></pre>

<aside class="warning">

**Important:** Always test your solution with these edge cases to ensure correctness. The examples demonstrate how different string patterns affect the final length.

</aside>

## Visualization

<aside class="note">

The frequency analysis approach works by:

1. **Counting:** Calculate occurrences of each character
2. **Analyzing:** Determine if counts are even or odd
3. **Summing:** Add 2 for even counts, 1 for odd counts

This approach efficiently calculates the minimal possible length without simulating each operation.

</aside>

## Frequently Asked Questions

<details>
<summary>1. Why does the frequency approach work?</summary>

Each operation removes two matching characters. The final length depends on whether we can pair all characters (even counts leave 2, odd counts leave 1).

</details>

<details>
<summary>2. Can this be solved with two pointers?</summary>

No. Trimming equal characters from both ends gives wrong answers. For "abcdadbcad" it returns 10, but the correct answer is 6, because operations can also happen in the middle of the string.

</details>

<details>
<summary>3. Can this be solved with dynamic programming?</summary>

While possible, DP would be overkill for this problem as it has O(n) solutions with better space complexity.

</details>

<details>
<summary>4. How would you handle Unicode characters?</summary>

For Unicode, replace the 26-element array with a hash map to count frequencies, increasing space to O(k) where k is number of unique characters.

</details>

<details>
<summary>5. What's the minimal possible length?</summary>

The minimal length is the number of characters with odd counts (each contributes 1) plus the number of character types with even counts (each contributes 2).

</details>

<aside class="note">

**Final Thoughts:** This problem demonstrates how careful analysis of operations can lead to efficient solutions without complex simulations. The frequency counting approach provides an optimal O(n) time solution.

</aside>

## Related Problems

- [3442. Maximum Difference Between Even and Odd Frequency I](/Leetcode/3442-maximum-difference-even-odd-frequency.html): compare odd and even letter counts.
- [3545. Minimum Deletions for At Most K Distinct Characters](/Leetcode/3545-minimum-deletions-for-at-most-k-distinct-characters.html): keep the most frequent letters.
- [1957. Delete Characters to Make Fancy String](/Leetcode/1957-delete-characters-to-make-fancy-string.html): build a string without three equal letters in a row.
- [3335. Total Characters in String After Transformations I](/Leetcode/3335-total-characters-after-transformations.html): simulate a string with 26 counts.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
