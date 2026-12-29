---
number: 3442
name: "Maximum Difference Between Even and Odd Frequency I"
title: "3442 | Maximum Difference Between Even and Odd Frequency I"
description: "LeetCode 3442 solution: Efficient approaches to find maximum difference between even and odd character frequencies in strings, including optimized single-pass methods."
level: "easy"
topics: ["Strings", "Hashing"]
sourceTopics: ["Strings", "Frequency Counting", "Hash Table"]
companies: ["Google", "Amazon", "Adobe"]
leetcode: "https://leetcode.com/problems/maximum-difference-between-even-and-odd-frequency-i/"
published: "2025-06-11"
updated: "2026-12-27"
image: "/Leetcode/Images/3442.png"
imageAlt: "Frequency Difference Visualization"
quick: {"ask": "Find the largest difference between the counts of two letters, where the first letter appears an odd number of times and the second an even number.", "answer": "This approach tracks max odd and min even frequencies in a single pass through frequency counts."}
recommended: 2
approaches: [{"heading": "Approach 1: Frequency Counting with Lists", "name": "Frequency Counting with Lists", "time": "O(n)", "space": "O(1)"}, {"heading": "Approach 2: Optimized Single Pass", "name": "Optimized Single Pass", "time": "O(n)", "space": "O(1)"}, {"heading": "Approach 3: Functional Programming (Python)", "name": "Functional Programming", "note": "Python", "time": "O(n)", "space": "O(1)"}]
---

## Problem Statement

Given a string s consisting of lowercase English letters, find the maximum difference diff = freq(a1) - freq(a2) between the frequency of characters a1 and a2 in the string such that:

1. a1 has an odd frequency in the string
2. a2 has an even frequency in the string

Return this maximum difference.

### Example 1

```text
Input: s = "aaaaabbc"
Output: 3
Explanation: 
- 'a' has odd frequency of 5
- 'b' has even frequency of 2
- Maximum difference: 5 - 2 = 3
```

### Example 2

```text
Input: s = "abcabcab"
Output: 1
Explanation:
- 'a' has odd frequency of 3
- 'c' has even frequency of 2
- Maximum difference: 3 - 2 = 1
```

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/maximum-difference-between-even-and-odd-frequency-i/)

</aside>

## Approach 1: Frequency Counting with Lists

This approach counts character frequencies, separates odd and even frequencies into lists, then calculates max odd frequency minus min even frequency.

### Algorithm Steps

1. Count frequency of each character using a frequency map
2. Separate frequencies into odd and even lists
3. Find maximum value in odd frequencies list
4. Find minimum value in even frequencies list
5. Return max\_odd - min\_even

<!-- code: 1-list-based-solution -->

<aside class="note">

**Complexity:** O(n) time, O(1) space since alphabet size is constant

</aside>

## Approach 2: Optimized Single Pass

This approach tracks max odd and min even frequencies in a single pass through frequency counts.

<!-- code: 2-optimized-single-pass -->

<aside class="tip">

**Optimization:** More efficient memory usage by avoiding intermediate lists

</aside>

## Approach 3: Functional Programming (Python)

Concise implementation using Python's collection processing features.

<pre><code><span class="code-token-keyword">from</span> collections <span class="code-token-keyword">import</span> Counter
<span class="code-token-keyword">class</span> <span class="code-token-function">Solution</span>:
    <span class="code-token-keyword">def</span> <span class="code-token-function">maxDifference</span>(self, s: str) -&gt; <span class="code-token-keyword">int</span>:
        freq = Counter(s)
        odd = [count <span class="code-token-keyword">for</span> count <span class="code-token-keyword">in</span> freq.values() <span class="code-token-keyword">if</span> count % 2 == 1]
        even = [count <span class="code-token-keyword">for</span> count <span class="code-token-keyword">in</span> freq.values() <span class="code-token-keyword">if</span> count % 2 == 0]
        <span class="code-token-keyword">return</span> <span class="code-token-keyword">max</span>(odd) - <span class="code-token-keyword">min</span>(even)</code></pre>

<aside class="note">

**Readability:** Clean and concise but slightly less efficient than single-pass

</aside>

## Approach Comparison

| Approach | Time | Space | Best For |
| --- | --- | --- | --- |
| Frequency Lists | O(n) | O(1) | Readability |
| Optimized Single Pass | O(n) | O(1) | Efficiency |
| Functional | O(n) | O(1) | Conciseness |

<aside class="tip">

**Recommendation:** Optimized single-pass is best for most languages due to constant space usage

</aside>

## Walkthrough: s = "bookkeeper"

Split the letters by the parity of their counts.

| Letter | Count | Parity |
| --- | --- | --- |
| b | 1 | Odd |
| o | 2 | Even |
| k | 2 | Even |
| e | 3 | Odd |
| p | 1 | Odd |
| r | 1 | Odd |

The largest odd count is 3 and the smallest even count is 2. The answer is 3 − 2 = 1.

## Why This Works

The two letters are chosen from separate groups, so the choices do not affect each other. The difference is largest when the first number is as large as possible and the second one as small as possible.

## Common Mistake: Treating missing letters as even

A letter that does not occur has the count 0, and 0 is even. But it is not part of the string. If you include it, the smallest even count is always 0 and the result is too large.

## Edge Cases

### 1. Minimum String Length (n=3)

```text
Input: "aab" → Output: -1
a:2 (even), b:1 (odd) → 1 - 2 = -1
```

### 2. All Characters Same

```text
Input: "aaaa" → not a valid input
a:4 (even) and no odd frequency, which the constraints rule out
```

### 3. Mixed Frequencies

```text
Input: "aabbc" → Output: -1
a:2 (even), b:2 (even), c:1 (odd) → maxOdd=1, minEven=2 → 1-2=-1
```

<aside class="warning">

**Important:** Problem constraints guarantee at least one odd and one even frequency

</aside>

## Frequently Asked Questions

<details>
<summary>Why calculate max odd - min even specifically?</summary>

This combination maximizes the difference because we want the largest possible positive value from (odd\_freq - even\_freq).

</details>

<details>
<summary>Can the difference be negative?</summary>

Yes, if all odd frequencies are smaller than all even frequencies, the result will be negative. The problem asks for maximum difference, which could be negative.

</details>

<details>
<summary>How to handle uppercase letters?</summary>

The problem specifies lowercase English letters, so no handling needed. For case-insensitive versions, convert to lowercase first.

</details>

<details>
<summary>What if there are multiple characters with same frequency?</summary>

The algorithm considers frequency values, not characters, so duplicates don't affect the result.

</details>

<details>
<summary>Why use INT_MIN and INT_MAX in optimized approach?</summary>

This initializes variables to safely compare against the first valid frequency value encountered.

</details>

<details>
<summary>Can we solve without a frequency map?</summary>

No, since we need exact frequency counts for each character to determine odd/even status.

</details>

<details>
<summary>How does this handle non-alphabet characters?</summary>

The problem states only lowercase English letters, so no special handling needed.

</details>

<details>
<summary>Is 0 considered an even frequency?</summary>

Yes, but characters with 0 frequency are not present in the string and are excluded from consideration.

</details>

<details>
<summary>What's the space complexity for these solutions?</summary>

O(1) - constant space since we only store frequencies for 26 possible characters.

</details>

<details>
<summary>Can we optimize further?</summary>

We can combine frequency counting with tracking maxOdd/minEven in a single pass, but big-O complexity remains the same.

</details>

<aside class="note">

**Final Recommendation:** The optimized single-pass approach provides the best combination of efficiency and readability for this problem.

</aside>

## Related Problems

- [3541. Find Most Frequent Vowel and Consonant](/Leetcode/3541-find-most-frequent-vowel-and-consonant.html): count vowels and consonants separately.
- [3591. Check if Any Element Has Prime Frequency](/Leetcode/3591-check-if-any-element-has-prime-frequency.html): combine counting with a prime test.
- [3223. Minimum Length of String After Operations](/Leetcode/3223-minimum-length-of-string-after-operations.html): reduce letter counts by their parity.
- [3960. Frequency Balance Subarray](/Leetcode/3960-frequency-balance-subarray.html): compare value counts inside subarrays.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
