---
number: 3545
name: "Minimum Deletions for At Most K Distinct Characters"
title: "3545 | Minimum Deletions for At Most K Distinct Characters"
description: "Complete solution for LeetCode 3545: Learn optimal strategies to minimize deletions while maintaining character diversity. Frequency optimization approaches."
level: "easy"
topics: ["Strings", "Greedy", "Hashing"]
sourceTopics: ["Strings", "Greedy Algorithms", "Frequency Counting"]
companies: ["Google", "Meta", "Amazon"]
leetcode: "https://leetcode.com/problems/minimum-deletions-for-at-most-k-distinct-characters/"
published: "2025-05-15"
updated: "2026-12-27"
image: "/Leetcode/Images/3545.png"
imageAlt: "Character deletion visualization"
quick: {"ask": "Given a string and maximum allowed distinct characters (k), determine the minimum deletions needed to achieve at most k unique characters.", "answer": "Prioritize keeping characters with highest frequencies to minimize deletions."}
recommended: 1
approaches: [{"heading": "Approach 1: Frequency-Based Greedy Algorithm", "name": "Frequency-Based Greedy Algorithm", "time": "O(n + m log m)", "space": "O(m)"}, {"heading": "Approach 2: Combinatorial Subset Selection", "name": "Combinatorial Subset Selection", "time": "O(2<sup>m</sup> \\* m)", "space": "O(m)"}]
---

<aside class="tip">

**Key Insight:** Optimal solution requires keeping the most frequent characters and removing others. Frequency prioritization is crucial for minimal deletions.

</aside>

## Problem Statement

Given a string and maximum allowed distinct characters (k), determine the minimum deletions needed to achieve at most k unique characters.

### Example 1

```text
Input: s = "abc", k = 2
Output: 1
Explanation: Remove one character (e.g., 'c')
```

### Example 2

```text
Input: s = "aabb", k = 2
Output: 0
Explanation: Already has 2 distinct characters
```

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/minimum-deletions-for-at-most-k-distinct-characters/)

</aside>

## Approach 1: Frequency-Based Greedy Algorithm

Prioritize keeping characters with highest frequencies to minimize deletions.

### Algorithm Steps

1. Calculate character frequencies
2. Sort frequencies in descending order
3. Keep top k frequencies, sum remaining

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n + m log m) | O(m) |

<!-- code: 1-optimal-solution -->

<aside class="note">

**Optimization Insight:** Sorting frequencies in descending order ensures we keep the most impactful characters first.

</aside>

## Approach 2: Combinatorial Subset Selection

Brute-force approach suitable for small input constraints (n ≤ 16).

### Algorithm Steps

1. Generate all possible character subsets
2. Filter subsets with size ≤ k
3. Calculate deletions for each valid subset
4. Track minimum deletions across all subsets

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(2<sup>m</sup> \* m) | O(m) |

<!-- code: 2-brute-force-solution -->

<aside class="note">

**Use Case:** This approach is feasible due to small constraints (n ≤ 16), demonstrating brute-force optimization potential.

</aside>

## Approach Comparison

| Approach | Time | Space | Best For |
| --- | --- | --- | --- |
| Greedy Frequency | O(n + m log m) | O(m) | General case, large inputs |
| Combinatorial | O(2<sup>m</sup> \* m) | O(m) | Small inputs (m ≤ 16) |

<aside class="warning">

**Important:** Greedy approach is exponentially faster for larger character sets, while combinatorial works for constraint-limited cases.

</aside>

## Walkthrough: s = "banana"

The letter a occurs 3 times, n occurs twice and b once.

| k | Letters kept | Letters removed | Deletions |
| --- | --- | --- | --- |
| 3 | a, n, b | None | 0 |
| 2 | a, n | b | 1 |
| 1 | a | n, b | 2 + 1 = 3 |

Each step down removes the rarest letter that is left.

## Why This Works

A letter only disappears from the set of distinct letters when all its copies are deleted. So every letter is either kept completely or removed completely. Swapping a kept letter for a more frequent removed one never costs more, which proves that keeping the most frequent letters is optimal.

## Common Mistake: Deleting single copies of frequent letters

Removing one a from `"banana"` leaves two others, and there are still three distinct letters. A partial deletion costs an operation and brings nothing.

## Edge Case Analysis

### 1. All Characters Identical

```text
Input: "aaaaa", k = 1 → Output: 0
```

### 2. k Equal to Distinct Count

```text
Input: "abcde", k = 5 → Output: 0
```

### 3. Empty String Requirement

```text
Input: "aab", k = 0 → Impossible (per constraints)
```

<aside class="danger">

**Critical Note:** Always verify if distinct count ≤ k before processing.

</aside>

## Frequently Asked Questions

<details>
<summary>1. Why does sorting frequencies guarantee optimal solution?</summary>

Sorting lets us prioritize characters contributing most to the string length, minimizing needed deletions.

</details>

<details>
<summary>2. How does the combinatorial approach handle duplicates?</summary>

It considers distinct characters only, as duplicates are handled through frequency counts.

</details>

<details>
<summary>3. What if k exceeds distinct character count?</summary>

Immediate return 0 since no deletions needed (already satisfies condition).

</details>

<details>
<summary>4. Why use bitmask in combinatorial approach?</summary>

Efficiently represents character subsets through binary encoding (each bit = character presence).

</details>

<details>
<summary>5. Can we use dynamic programming here?</summary>

Possible but unnecessary due to effective greedy solution. DP would add complexity without benefit.

</details>

<details>
<summary>6. How to handle frequency ties?</summary>

Arbitrary selection works since tied frequencies contribute equally to total length.

</details>

<details>
<summary>7. What's the worst-case scenario for greedy approach?</summary>

When all characters have equal frequency (still O(m log m) sorting time).

</details>

<details>
<summary>8. Why calculate sum(counts[k:])?</summary>

Represents frequencies of characters excluded after keeping top k frequent ones.

</details>

<details>
<summary>9. How does input size affect approach choice?</summary>

Greedy works for all sizes, combinatorial only viable for m ≤ 16 due to exponential growth.

</details>

<details>
<summary>10. Can we optimize space further?</summary>

Yes, by storing frequencies in-place without sorting, but time efficiency would suffer.

</details>

<aside class="note">

**Final Analysis:** This problem demonstrates the power of frequency analysis in string manipulation problems. The greedy approach provides an optimal O(n) space solution while the combinatorial method offers insight into brute-force possibilities for constrained inputs.

</aside>

## Related Problems

- [3784. Minimum Deletion Cost to Make All Characters Equal](/Leetcode/3784-minimum-deletion-cost-equal-characters.html): keep only the most expensive letter.
- [3541. Find Most Frequent Vowel and Consonant](/Leetcode/3541-find-most-frequent-vowel-and-consonant.html): count vowels and consonants separately.
- [3442. Maximum Difference Between Even and Odd Frequency I](/Leetcode/3442-maximum-difference-even-odd-frequency.html): compare odd and even letter counts.
- [4032. Longest Subarray With at Most K Distinct Prime Factors](/Leetcode/4032-longest-subarray-with-at-most-k-distinct-prime-factors.html): count prime factors in a sliding window.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
