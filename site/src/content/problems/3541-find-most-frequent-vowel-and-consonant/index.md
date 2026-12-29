---
number: 3541
name: "Find Most Frequent Vowel and Consonant"
title: "LeetCode 3541 | Find Most Frequent Vowel and Consonant"
description: "LeetCode 3541: Discover optimal methods to find maximum vowel and consonant frequencies. Detailed analysis with time and space complexity comparisons."
level: "easy"
topics: ["Strings", "Hashing"]
sourceTopics: ["String Manipulation", "Frequency Counting"]
companies: ["Amazon", "Microsoft", "Bloomberg"]
leetcode: "https://leetcode.com/problems/find-most-frequent-vowel-and-consonant/"
published: "2025-05-11"
updated: "2026-12-27"
image: "/Leetcode/Images/3541.png"
imageAlt: "Frequency analysis visualization"
quick: {"ask": "Given a string, return the sum of maximum vowel frequency and maximum consonant frequency.", "answer": "Use fixed-size array to store character frequencies for O(1) lookups."}
recommended: 1
approaches: [{"heading": "Approach 1: Frequency Array (Optimal)", "name": "Frequency Array", "note": "Optimal", "time": "O(n)", "space": "O(1)"}, {"heading": "Approach 2: Hash Map (Alternative)", "name": "Hash Map", "note": "Alternative", "time": "O(n)", "space": "O(26)"}]
---

<aside class="tip">

**Pro Tip:** The optimal solution requires efficient frequency counting and proper classification of vowels vs consonants.

</aside>

## Problem Statement

Given a string, return the sum of maximum vowel frequency and maximum consonant frequency. Handle edge cases where no vowels/consonants exist.

### Example 1

```text
Input: s = "successes"
Output: 6
Explanation: Max vowel (e) = 2, Max consonant (s) = 4
```

### Example 2

```text
Input: s = "aeiaeia"
Output: 3
Explanation: Max vowel (a) = 3, No consonants
```

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/find-most-frequent-vowel-and-consonant/)

</aside>

## Approach 1: Frequency Array (Optimal)

Use fixed-size array to store character frequencies for O(1) lookups.

### Algorithm Steps

1. Initialize 26-element frequency array
2. Count character occurrences
3. Iterate through alphabet to find max frequencies

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(1) |

<!-- code: 1-optimal-solution -->

<aside class="note">

**Implementation Note:** This method provides constant space complexity and optimal performance for all input sizes.

</aside>

## Approach 2: Hash Map (Alternative)

Use dictionary-based frequency counting for better readability.

### Algorithm Steps

1. Create frequency map using hash table
2. Iterate through map entries
3. Track maximum frequencies during iteration

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(26) |

<!-- code: 2-alternative-solution -->

<aside class="note">

**Implementation Note:** While theoretically similar in complexity, this method has slightly higher constant factors due to hash table operations.

</aside>

## Approach Comparison

| Approach | Time | Space | Best Use Case |
| --- | --- | --- | --- |
| Frequency Array | O(n) | O(1) | Optimal for fixed character sets |
| Hash Map | O(n) | O(26) | More readable code |

<aside class="warning">

**Important:** Both approaches have same asymptotic complexity but array method is generally faster in practice due to direct memory access.

</aside>

## Walkthrough: s = "balloon"

Count the letters and keep one maximum for each group.

| Letter | Count | Group | Best vowel | Best consonant |
| --- | --- | --- | --- | --- |
| b | 1 | Consonant | 0 | 1 |
| a | 1 | Vowel | 1 | 1 |
| l | 2 | Consonant | 1 | 2 |
| o | 2 | Vowel | 2 | 2 |
| n | 1 | Consonant | 2 | 2 |

The answer is 2 + 2 = 4.

## Why This Works

The vowel and the consonant are chosen independently. A letter cannot be in both groups, so the best sum is simply the best vowel count plus the best consonant count.

## Common Mistake: Adding the two largest counts of the whole string

The two most frequent letters may belong to the same group. In `"ssttta"` they are t and s, but only one consonant counts. The correct answer is 3 + 1 = 4, not 5.

## Edge Case Analysis

### 1. All Vowels

```text
Input: "aeiou" → Output: 1 + 0 = 1
```

### 2. Single Character

```text
Input: "z" → Output: 0 + 1 = 1
```

### 3. Mixed Case with Ties

```text
Input: "abcde" → vowels (a,e) max=1, consonants (b,c,d) max=1 → Output: 2
```

<aside class="danger">

**Warning:** Always check for empty vowel/consonant groups and handle zero cases properly.

</aside>

## Frequently Asked Questions

<details>
<summary>1. Why use 26-element array instead of hash map?</summary>

Direct indexing provides O(1) access time and better cache locality, making it more efficient for fixed character sets.

</details>

<details>
<summary>2. How to handle uppercase letters?</summary>

Convert to lowercase first using tolower() or similar functions before processing.

</details>

<details>
<summary>3. What if the string contains non-alphabetic characters?</summary>

Problem constraints guarantee only lowercase letters, so no special handling needed.

</details>

<details>
<summary>4. Can we optimize further by tracking max during counting?</summary>

No, because we need complete frequency data to determine global maximums.

</details>

<details>
<summary>5. Why check character type during second pass?</summary>

Separates vowel/consonant logic from counting phase, keeping code modular and clean.

</details>

<details>
<summary>6. How to extend for uppercase letters?</summary>

Normalize case: freq\[c.lower()\]++ and adjust character checks accordingly.

</details>

<details>
<summary>7. What's the maximum possible sum?</summary>

When all characters are same vowel/consonant: sum = n (string length).

</details>

<details>
<summary>8. How to verify solution correctness?</summary>

Manually calculate frequencies for small strings and compare with output.

</details>

<details>
<summary>9. Can we use bit manipulation?</summary>

Not practical for this problem - frequency counting is more straightforward.

</details>

<details>
<summary>10. Real-world applications?</summary>

Text analysis, cryptography, and natural language processing tasks.

</details>

<aside class="note">

**Final Insight:** This problem demonstrates fundamental frequency counting techniques crucial for string manipulation problems. While simple, it teaches important concepts in efficient data organization.

</aside>

## Related Problems

- [3442. Maximum Difference Between Even and Odd Frequency I](/Leetcode/3442-maximum-difference-even-odd-frequency.html): compare odd and even letter counts.
- [3545. Minimum Deletions for At Most K Distinct Characters](/Leetcode/3545-minimum-deletions-for-at-most-k-distinct-characters.html): keep the most frequent letters.
- [3136. Valid Word](/Leetcode/3136-valid-word.html): check several rules in one pass.
- [3775. Reverse Words With Same Vowel Count](/Leetcode/3775-reverse-words-same-vowel-count.html): reverse words that match a vowel count.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
