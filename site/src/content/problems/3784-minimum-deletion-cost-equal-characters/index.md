---
number: 3784
name: "Minimum Deletion Cost to Make All Characters Equal"
title: "3784: Minimum Deletion Cost to Make All Characters Equal"
description: "LeetCode 3784 - Minimum Deletion Cost to Make All Characters Equal. Learn multiple approaches: frequency array, trying every letter, dynamic programming. Code in C++, Java, Python."
level: "medium"
topics: ["Strings", "Greedy", "Arrays"]
sourceTopics: ["String", "Greedy", "Array"]
companies: ["Google", "Amazon", "Meta"]
acceptance: "54.5%"
leetcode: "https://leetcode.com/problems/minimum-deletion-cost-to-make-all-characters-equal/"
published: "2025-12-25"
updated: "2026-12-26"
image: "/Leetcode/Images/3784.png"
imageAlt: "Minimum Deletion Cost visualization"
quick: {"ask": "You are given a string `s` of length `n` and an integer array `cost` of the same length, where `cost[i]` is the cost to delete the i<sup>th</sup> character of `s`. Return an integer denoting the minimum total deletion cost required.", "answer": "Calculate the total cost of deleting all characters, then for each character (a-z), calculate the total cost of keeping that character. The minimum deletion cost is total cost minus the maximum keep cost.", "insight": "The resulting string must consist of **only one character type** (all 'a's, all 'b's, etc.)"}
recommended: 1
approaches: [{"heading": "Approach 1: Frequency Array (Optimal)", "name": "Frequency Array", "note": "Optimal", "time": "O(n)", "space": "O(1)"}, {"heading": "Approach 2: Try Every Letter", "name": "Try Every Letter", "time": "O(26 × n)", "space": "O(1)"}, {"heading": "Approach 3: Dynamic Programming (Alternative)", "name": "Dynamic Programming", "note": "Alternative", "time": "O(n × 26)", "space": "O(26)"}]
---

<aside class="tip">

**Pro Tip:** This problem can be solved optimally with O(n) time and O(1) space using a frequency array approach. The key insight is that to minimize deletion cost, we should keep the character with the highest total deletion cost and delete all others. Keeping the most expensive character of each consecutive group does not work, because the final string may contain only one distinct letter.

</aside>

## Problem Statement

You are given a string `s` of length `n` and an integer array `cost` of the same length, where `cost[i]` is the cost to delete the i<sup>th</sup> character of `s`.

You may delete any number of characters from `s` (possibly none), such that the resulting string is non-empty and consists of equal characters.

Return an integer denoting the minimum total deletion cost required.

<div class="cards">

<div class="card">

#### Example 1

**Input:** s = "aabaac", cost = \[1,2,3,4,1,10\]

**Output:** 11

**Explanation:**

Deleting the characters at indices 0, 1, 2, 3, 4 results in the string "c", which consists of equal characters, and the total cost is cost\[0\] + cost\[1\] + cost\[2\] + cost\[3\] + cost\[4\] = 1 + 2 + 3 + 4 + 1 = 11.

</div>

<div class="card">

#### Example 2

**Input:** s = "abc", cost = \[10,5,8\]

**Output:** 13

**Explanation:**

Deleting the characters at indices 1 and 2 results in the string "a", which consists of equal characters, and the total cost is cost\[1\] + cost\[2\] = 5 + 8 = 13.

</div>

<div class="card">

#### Example 3

**Input:** s = "zzzzz", cost = \[67,67,67,67,67\]

**Output:** 0

**Explanation:**

All characters in s are equal, so the deletion cost is 0.

</div>

</div>

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/minimum-deletion-cost-to-make-all-characters-equal/)

</aside>

## Key Insight

The solution requires understanding these crucial observations:

1. The resulting string must consist of **only one character type** (all 'a's, all 'b's, etc.)
2. We can delete any characters, but must keep at least one character (non-empty result)
3. To minimize deletion cost, we should **keep the character with the highest total deletion cost**
4. If we choose character `ch` to keep, we must delete all characters that are not `ch`
5. Equivalently, we can think: **minimum deletion cost = total cost - max(cost\_sum for each character)**

Alternative approach: try each of the 26 letters as the one to keep, and add up the cost of deleting everything else.

<aside class="warning">

**Important:** The problem requires the resulting string to be non-empty. This means we must keep at least one character. In cases where all characters are the same, we keep all of them (cost 0). In cases with different characters, we choose one character type to keep entirely.

</aside>

## Approach 1: Frequency Array (Optimal)

Calculate the total cost of deleting all characters, then for each character (a-z), calculate the total cost of keeping that character. The minimum deletion cost is total cost minus the maximum keep cost.

### Algorithm Steps

1. Initialize `total = 0` and `freq[26] = {0}`
2. For each character in s:
   - Add `cost[i]` to `total`
   - Add `cost[i]` to `freq[s[i] - 'a']`
3. Find `max_freq = max(freq[0..25])`
4. Return `total - max_freq`

### How It Works

For each character from 'a' to 'z', `freq[ch]` represents the cost of keeping all occurrences of that character. If we choose to keep character `ch`, we must delete all other characters at cost `total - freq[ch]`. We want to minimize this, which means maximizing `freq[ch]`.

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(1) |

Where n is the length of the string. Single pass through the string with constant extra space for the frequency array.

<!-- code: 1-frequency-array-approach -->

<aside class="note">

**Optimal Solution:** This approach is optimal with O(n) time and O(1) space. It works by considering that we must choose exactly one character type to keep entirely. The character with the highest total cost is the most "expensive" to delete, so we keep it to minimize deletion cost.

</aside>

## Approach 2: Try Every Letter

Apply the definition directly. Pick a letter to keep, add the cost of deleting every other character, and take the smallest total over all 26 letters.

### Algorithm Steps

1. For each letter from 'a' to 'z':
   - Add `cost[i]` for every position where `s[i]` is a different letter
   - Update the best answer with this total
2. Return the best answer

### How It Works

The final string uses a single letter, so one of the 26 choices is optimal. A letter that does not appear in `s` would mean deleting everything. That always costs more than keeping a letter that does appear, so it never wins and the result is never empty.

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(26 × n) | O(1) |

One pass per letter with constant extra variables.

<!-- code: 2-try-every-letter-approach -->

<aside class="note">

**Common Mistake:** Keeping the most expensive character in each consecutive group looks similar, but it solves a different problem. For "aaabbb" it would leave "ab", which does not consist of equal characters.

</aside>

## Approach 3: Dynamic Programming (Alternative)

Use dynamic programming to track the minimum cost to make all characters equal up to position i, considering which character we keep.

### Algorithm Steps

1. Initialize `dp[26]` where `dp[ch]` = minimum cost to make all characters equal to character `ch`
2. For each character `s[i]` with cost `cost[i]`:
   - If we keep character `s[i]`, we don't delete it (cost 0 for this character if it matches target)
   - If we change to different character, we must delete `s[i]` (add `cost[i]`)
3. Update DP table accordingly
4. Return minimum from `dp[0..25]`

### How It Works

For each character position, we consider keeping each possible character (a-z). If the current character matches our target, we don't pay deletion cost. Otherwise, we add the deletion cost.

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n × 26) | O(26) |

Where n is the length of string. This is less efficient than Approach 1 but demonstrates the DP pattern.

<!-- code: 3-dynamic-programming-approach -->

<aside class="note">

**DP Insight:** This dynamic programming approach, while less efficient, illustrates how we can frame the problem as making decisions at each character position. However, for this specific problem, the greedy/frequency array approaches are more optimal.

</aside>

## Visual Example Walkthrough

Let's trace through Approach 1 with s = "aabaac", cost = \[1,2,3,4,1,10\]:

<div class="grid-container">
<div class="grid-item">a</div>
<div class="grid-item">a</div>
<div class="grid-item">b</div>
<div class="grid-item">a</div>
<div class="grid-item">a</div>
<div class="grid-item">c</div>
</div>

<div class="grid-container">
<div class="grid-item">1</div>
<div class="grid-item">2</div>
<div class="grid-item">3</div>
<div class="grid-item">4</div>
<div class="grid-item">1</div>
<div class="grid-item">10</div>
</div>

| Step | Action | Total Cost | Frequency Array Updates | Explanation |
| --- | --- | --- | --- | --- |
| 1 | Process 'a' at index 0 | total = 1 | freq\[0\] = 1 (for 'a') | Add cost 1 to total and freq\['a'\] |
| 2 | Process 'a' at index 1 | total = 3 | freq\[0\] = 3 | Add cost 2 to total and freq\['a'\] |
| 3 | Process 'b' at index 2 | total = 6 | freq\[1\] = 3 (for 'b') | Add cost 3 to total and freq\['b'\] |
| 4 | Process 'a' at index 3 | total = 10 | freq\[0\] = 7 | Add cost 4 to total and freq\['a'\] |
| 5 | Process 'a' at index 4 | total = 11 | freq\[0\] = 8 | Add cost 1 to total and freq\['a'\] |
| 6 | Process 'c' at index 5 | total = 21 | freq\[2\] = 10 (for 'c') | Add cost 10 to total and freq\['c'\] |
| 7 | Find max frequency | total = 21 | max\_freq = max(8, 3, 10, ...) = 10 | Character 'c' has highest total cost (10) |
| 8 | Calculate result | result = 21 - 10 = 11 | Keep 'c', delete others | Minimum cost is 11 |

<div class="cards">

<div class="card">

#### Character Frequencies

<strong>'a':</strong> 1 + 2 + 4 + 1 = **8**

<strong>'b':</strong> 3 = **3**

<strong>'c':</strong> 10 = **10**

**Total:** 1 + 2 + 3 + 4 + 1 + 10 = **21**

</div>

<div class="card">

#### Optimal Solution

**Keep character:** 'c' (cost 10)

**Delete characters:** All 'a's and 'b'

**Deletion cost:** 1 + 2 + 3 + 4 + 1 = **11**

**Result:** String "c"

</div>

<div class="card">

#### Alternative Choice

**If keep 'a':** Delete 'b' and 'c'

**Deletion cost:** 3 + 10 = **13**

**If keep 'b':** Delete all 'a's and 'c'

**Deletion cost:** 1+2+4+1+10 = **18**

Keeping 'c' is optimal

</div>

</div>

<aside class="tip">

**Visual Insight:** The character with the highest total cost ('c' with cost 10) is the most "expensive" to delete, so we keep it and delete all other characters. This gives us the minimum total deletion cost of 11.

</aside>

## Comparison of Approaches

| Approach | Time Complexity | Space Complexity | Key Insight | Best Use Case |
| --- | --- | --- | --- | --- |
| **Frequency Array** | O(n) | O(1) | Keep character with maximum total cost | Optimal solution, simple implementation |
| **Try Every Letter** | O(26 × n) | O(1) | Compute the deletion cost for each letter we could keep | First solution, and checking faster ones |
| **Dynamic Programming** | O(n × 26) | O(26) | Frame as decision problem at each position | Learning DP patterns, generalization |

<aside class="tip">

**Recommendation:** For interviews and practical use, the Frequency Array approach (Approach 1) is optimal in both time and space complexity. It's intuitive: to minimize deletion cost, keep the character that would be most expensive to delete. Trying every letter is a good first answer, and it is still linear.

</aside>

## Edge Cases and Testing

### 1. All Characters Same

```text
Input: s = "aaaaa", cost = [1,2,3,4,5] → Output: 0
All characters are already equal, no deletion needed
Frequency array: 'a' = 15, total = 15, result = 15 - 15 = 0
```

### 2. Single Character

```text
Input: s = "a", cost = [100] → Output: 0
Only one character, must keep it (non-empty result)
Frequency array: 'a' = 100, total = 100, result = 100 - 100 = 0
```

### 3. All Different Characters

```text
Input: s = "abcde", cost = [10,20,30,40,50] → Output: 100
Total = 10+20+30+40+50 = 150
Max frequency: max(10,20,30,40,50) = 50 (for 'e')
Result = 150 - 50 = 100
Keep 'e', delete others
```

### 4. Two Characters with Equal Total Cost

```text
Input: s = "abab", cost = [5,5,5,5] → Output: 10
Total = 20
'a' total = 5+5 = 10
'b' total = 5+5 = 10
Result = 20 - 10 = 10 (can keep either 'a' or 'b')
```

### 5. Very Large Costs

```text
Input: s = "ab", cost = [10^9, 10^9] → Output: 10^9
Total = 2×10^9
'a' = 10^9, 'b' = 10^9
Result = 2×10^9 - 10^9 = 10^9
Must use 64-bit integers to avoid overflow
```

### 6. Consecutive Identical Characters

```text
Input: s = "aaabbb", cost = [1,2,3,4,5,6] → Output: 6
Total = 1+2+3+4+5+6 = 21
'a' = 1+2+3 = 6
'b' = 4+5+6 = 15
Result = 21 - 15 = 6 (keep 'b', delete all 'a's)
```

<aside class="warning">

**Important:** Do not treat each consecutive group separately. Keeping one character per group would leave several different letters. The choice of letter has to be made once for the whole string.

</aside>

## FAQs

<details>
<summary>1. Why does keeping the character with maximum total cost give minimum deletion cost?</summary>

Deletion cost = total cost of all characters - cost of kept characters. Since total cost is fixed, minimizing deletion cost means maximizing the cost of kept characters. We must keep all occurrences of one character type, so we choose the character with maximum total cost across all its occurrences.

</details>

<details>
<summary>2. Can we keep a subset of a character rather than all occurrences?</summary>

Yes, but it wouldn't help. If we keep a subset of character 'a', we're deleting some 'a's, which adds to deletion cost without any benefit. The optimal strategy is to keep all occurrences of the chosen character type.

</details>

<details>
<summary>3. What if multiple characters have the same maximum total cost?</summary>

It doesn't matter which one we choose - the deletion cost will be the same. For example, if 'a' and 'b' both have total cost 100, then total - 100 = same result whether we keep 'a' or 'b'.

</details>

<details>
<summary>4. Why is the result guaranteed to be non-negative?</summary>

The maximum frequency is always ≤ total cost, so total - max\_freq ≥ 0. It's 0 only when all characters are the same (max\_freq = total).

</details>

<details>
<summary>5. How do we handle integer overflow with large costs?</summary>

Use 64-bit integers (long long in C++, long in Java, int in Python handles big integers automatically). Cost\[i\] ≤ 10^9 and n ≤ 10^5, so total ≤ 10^14, which fits in 64-bit.

</details>

<details>
<summary>6. Can we solve this by handling each consecutive group separately?</summary>

No. That keeps at least one character from every group, so the result can still contain different letters. For "aaabbb" it would leave "ab". The optimal solution deletes every character except the chosen letter.

</details>

<details>
<summary>7. Can this problem be solved with sorting?</summary>

Sorting would break the connection between characters and their costs, so no. We need to preserve which cost belongs to which character.

</details>

<details>
<summary>8. What if the string could have uppercase letters or other characters?</summary>

We would need a larger frequency array (size 52 for uppercase+lowercase, or 256 for all ASCII). The algorithm remains the same: total cost - max(cost\_sum for each character).

</details>

<details>
<summary>9. Is there a brute force approach?</summary>

Yes, Approach 2 is the direct one: O(26 × n) time, which is still linear. The frequency array gets the same answer in one pass.

</details>

<details>
<summary>10. Can we solve this with a hash map instead of array?</summary>

Yes, use a hash map to store total cost for each character. For lowercase letters only, array is more efficient. For arbitrary characters, hash map is better.

</details>

<aside class="note">

**About Algopush:** Algopush provides comprehensive algorithm solutions and explanations for coding interview preparation. Visit [algopush.com](/) for more problem solutions and coding resources.

</aside>

## Related Problems

- [3545. Minimum Deletions for At Most K Distinct Characters](/Leetcode/3545-minimum-deletions-for-at-most-k-distinct-characters.html): keep the most frequent letters.
- [1957. Delete Characters to Make Fancy String](/Leetcode/1957-delete-characters-to-make-fancy-string.html): build a string without three equal letters in a row.
- [3223. Minimum Length of String After Operations](/Leetcode/3223-minimum-length-of-string-after-operations.html): reduce letter counts by their parity.
- [3840. House Robber V](/Leetcode/3840-house-robber-v.html): choose houses with a take-or-skip DP.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
