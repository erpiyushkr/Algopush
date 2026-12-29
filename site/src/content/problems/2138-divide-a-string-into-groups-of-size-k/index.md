---
number: 2138
name: "Divide a String Into Groups of Size k"
title: "2138. Divide a String Into Groups of Size k | LeetCode"
description: "Complete solution for LeetCode 2138: Multiple approaches to divide a string into groups of size k with C++, Java, and Python implementations."
level: "easy"
topics: ["Strings", "Simulation"]
sourceTopics: ["String", "Simulation"]
companies: ["Google", "Amazon", "Microsoft"]
leetcode: "https://leetcode.com/problems/divide-a-string-into-groups-of-size-k/"
published: "2025-06-21"
image: "/Leetcode/Images/2138.png"
imageAlt: "String Partition Visualization"
quick: {"ask": "Split a string into groups of size `k`. If the last group is too short, complete it with the `fill` character.", "answer": "This approach processes the string by taking substrings of length `k` and pads the last group if needed."}
recommended: 1
approaches: [{"heading": "Approach 1: Substring with Padding (Brute Force)", "name": "Substring with Padding", "note": "Brute Force", "time": "O(n)", "space": "O(n)"}, {"heading": "Approach 2: Two-Pointer Technique", "name": "Two-Pointer Technique", "time": "O(n)", "space": "O(n)"}, {"heading": "Approach 3: Iterative Character Collection", "name": "Iterative Character Collection", "time": "O(n)", "space": "O(k)"}, {"heading": "Approach 4: Mathematical Grouping", "name": "Mathematical Grouping", "time": "O(n)", "space": "O(n)"}]
updated: "2026-12-26"
---

## Problem Statement

Given a string `s`, an integer `k`, and a character `fill`, partition the string into groups of size `k` as follows:

1. The first group consists of the first `k` characters
2. The second group consists of the next `k` characters
3. Continue this process until all characters are used
4. For the last group, if there aren't enough characters, complete it using the `fill` character

Return an array of strings representing all groups after partitioning.

### Example 1

```text
Input: s = "abcdefghi", k = 3, fill = "x"
Output: ["abc","def","ghi"]
```

### Example 2

```text
Input: s = "abcdefghij", k = 3, fill = "x"
Output: ["abc","def","ghi","jxx"]
```

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/divide-a-string-into-groups-of-size-k/)

</aside>

## Approach 1: Substring with Padding (Brute Force)

This approach processes the string by taking substrings of length `k` and pads the last group if needed.

### Algorithm Steps

1. Initialize an empty result list
2. Calculate the number of complete groups: `n = s.length() / k`
3. For each complete group, take a substring of length `k` and add to result
4. For the last group:
   - Take the remaining substring
   - Add `fill` characters until length equals `k`
   - Add this group to result

<!-- code: 1-substring-with-padding -->

<aside class="note">

**Complexity:** O(n) time, O(n) space

</aside>

## Approach 2: Two-Pointer Technique

This approach uses two pointers to efficiently traverse the string and form groups.

### Algorithm Steps

1. Initialize two pointers: `start = 0` and `end = k-1`
2. While `end` is within the string length:
   - Extract substring from `start` to `end`
   - Add to result list
   - Move pointers: `start = end + 1`, `end += k`
3. After loop, check if any characters remain:
   - Take substring from `start` to end of string
   - Pad with `fill` to make length `k`
   - Add to result

<!-- code: 2-two-pointer-technique -->

<aside class="note">

**Complexity:** O(n) time, O(n) space

</aside>

## Approach 3: Iterative Character Collection

This approach builds each group character by character, which is efficient and easy to understand.

### Algorithm Steps

1. Initialize an empty result list and a temporary string for current group
2. Iterate through each character in the string:
   - Add character to current group
   - When group reaches size `k`, add to result and reset group
3. After iteration, if there's an incomplete group:
   - Pad with `fill` until length is `k`
   - Add to result

<!-- code: 3-iterative-character-collection -->

<aside class="tip">

**Optimized:** Efficient for memory with O(k) space for current group

</aside>

## Approach 4: Mathematical Grouping

This approach calculates the exact number of groups needed and processes them mathematically.

### Algorithm Steps

1. Calculate total groups: `groups = ceil(s.length / k)`
2. Initialize result array with empty strings
3. For each group index `i`:
   - Calculate start index: `i * k`
   - Calculate end index: `min((i+1)*k, n)`
   - Extract substring from start to end
   - Pad to length `k` if needed

<!-- code: 4-mathematical-grouping -->

<aside class="tip">

**Efficiency:** O(n) time, O(n) space with minimal overhead

</aside>

## Approach Comparison

| Approach | Time | Space | Best For |
| --- | --- | --- | --- |
| Substring with Padding | O(n) | O(n) | Readability |
| Two-Pointer | O(n) | O(n) | Learning purposes |
| Iterative Collection | O(n) | O(k) | Memory efficiency |
| Mathematical | O(n) | O(n) | Performance |

<aside class="tip">

**Recommendation:** Mathematical approach is most efficient for large inputs

</aside>

## Edge Cases

### 1. String length exactly divisible by k

```text
Input: s = "abcd", k = 2, fill = 'x'
Output: ["ab","cd"]
```

### 2. String shorter than k

```text
Input: s = "a", k = 4, fill = 'x'
Output: ["axxx"]
```

### 3. Empty string

```text
Input: s = "", k = 3, fill = 'x' → Output: [] (the constraints rule out an empty string)
```

### 4. k = 1

```text
Input: s = "abc", k = 1, fill = 'x'
Output: ["a","b","c"]
```

<aside class="warning">

**Important:** Always handle the last group padding correctly

</aside>

## Frequently Asked Questions

<details>
<summary>What if k is larger than the string length?</summary>

The entire string becomes the first group, padded with fill characters to reach length k.

</details>

<details>
<summary>How do we calculate the number of groups?</summary>

Use ceiling division: groups = (n + k - 1) / k, which ensures we account for partial groups.

</details>

<details>
<summary>Can we solve this with constant space?</summary>

No, since we need to store all groups, which requires O(n) space.

</details>

<details>
<summary>Which approach is most efficient?</summary>

All approaches are O(n) time, but the mathematical approach has minimal overhead.

</details>

<details>
<summary>How does padding work with multi-character fill?</summary>

The problem specifies fill is a single character, so we repeat that character.

</details>

<details>
<summary>What if fill character is part of the string?</summary>

It doesn't matter - we only add fill characters to incomplete groups at the end.

</details>

<details>
<summary>Can we modify the string in-place?</summary>

No, since strings are immutable in many languages. We need to create new strings/groups.

</details>

<details>
<summary>How to handle k = 0?</summary>

Constraints ensure k ≥ 1, so no need to handle k = 0.

</details>

<details>
<summary>What's the best approach for very large strings?</summary>

The mathematical approach is most efficient as it minimizes operations.

</details>

<details>
<summary>Can we use recursion?</summary>

Yes, but iterative approaches are more efficient and avoid stack overflow.

</details>

<details>
<summary>How does the solution handle Unicode characters?</summary>

The problem specifies lowercase English letters, but solutions work with any characters.

</details>

<details>
<summary>Is there a one-line solution?</summary>

In Python: \[s\[i\*k:(i+1)\*k\].ljust(k, fill) for i in range((len(s)+k-1)//k)\]

</details>

<aside class="note">

**Final Recommendation:** The mathematical approach provides the best combination of efficiency and readability.

</aside>

## Related Problems

- [1957. Delete Characters to Make Fancy String](/Leetcode/1957-delete-characters-to-make-fancy-string.html): build a string without three equal letters in a row.
- [3775. Reverse Words With Same Vowel Count](/Leetcode/3775-reverse-words-same-vowel-count.html): reverse words that match a vowel count.
- [3136. Valid Word](/Leetcode/3136-valid-word.html): check several rules in one pass.
- [4036. Lexicographically Largest String After Pair Transformations](/Leetcode/4036-lexicographically-largest-string-after-pair-transformations.html): merge equal letters like binary digits.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
