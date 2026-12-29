---
number: 1957
name: "Delete Characters to Make Fancy String"
title: "LeetCode 1957 | Delete Characters to Make Fancy String"
description: "Learn the optimal solution for LeetCode 1957: Delete minimum characters to prevent three consecutive identical characters. Code Implementations included."
level: "easy"
topics: ["Strings", "Two Pointers"]
sourceTopics: ["Strings", "Two Pointers"]
companies: ["Google", "Amazon", "Microsoft"]
leetcode: "https://leetcode.com/problems/delete-characters-to-make-fancy-string/"
published: "2025-07-20"
updated: "2025-07-20"
image: "/Leetcode/Images/1957.png"
imageAlt: "Fancy string transformation visualization"
quick: {"ask": "A fancy string is defined as a string where no three consecutive characters are identical. Given a string `s`, your task is to delete the minimum number of characters to make it fancy.", "answer": "Build the result string by iterating through each character while tracking consecutive counts.", "insight": "The problem requires removing the minimum characters to ensure no three identical characters appear consecutively."}
recommended: 1
approaches: [{"heading": "Optimal Approach: Single Pass Filtering", "name": "Single Pass Filtering", "note": "Optimal", "time": "O(n)", "space": "O(n)"}, {"heading": "Alternative Approach: Two Pointers", "name": "Two Pointers", "note": "Alternative", "time": "O(n)", "space": "O(1) extra space (in-place modification)"}]
---

<aside class="tip">

**Pro Tip:** For string modification problems, always consider using a two-pointer approach or building a new string through iteration to avoid O(n²) complexity.

</aside>

## Problem Statement

A fancy string is defined as a string where no three consecutive characters are identical. Given a string `s`, your task is to delete the minimum number of characters to make it fancy. Return the final string after deletion. The answer is guaranteed to be unique.

<div class="cards">

<div class="card">

#### Example 1

**Input:** s = "leeetcode"

**Output:** "leetcode"

**Explanation:** Remove one 'e' from the first group of three 'e's

</div>

<div class="card">

#### Example 2

**Input:** s = "aaabaaaa"

**Output:** "aabaa"

**Explanation:** Remove one 'a' from the first group and two 'a's from the second group

</div>

</div>

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/delete-characters-to-make-fancy-string/)

</aside>

## Key Insight

The problem requires removing the minimum characters to ensure no three identical characters appear consecutively. The optimal solution is to:

1. Traverse the string while building the result
2. Keep at most two consecutive identical characters
3. Skip any character that would form a third consecutive identical character

<aside class="warning">

**Important:** The solution must be efficient for strings up to 10<sup>5</sup> characters and preserve the original character order.

</aside>

## Optimal Approach: Single Pass Filtering

Build the result string by iterating through each character while tracking consecutive counts.

### Algorithm Steps

1. Initialize an empty list/string builder for the result
2. Iterate through each character in the input string
3. For each character:
   - If result length ≥ 2 and last two characters are same as current: skip
   - Otherwise: append to result
4. Return the built result

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(n) |

Where n is the length of the string. We traverse the string once and store the result.

<!-- code: 1-optimal-solution -->

<aside class="note">

**Implementation Note:** This approach efficiently builds the result by checking only the last two characters, maintaining optimal O(n) performance.

</aside>

## Alternative Approach: Two Pointers

Modify the string in-place using two pointers for reduced space complexity.

### Algorithm Steps

1. Convert string to character array
2. Initialize two pointers: writer (current position) and count (consecutive count)
3. Iterate with reader pointer:
   - If same as previous: increment count
   - Else: reset count to 1
   - If count \< 3: write character and advance writer
4. Return substring up to writer index

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(1) extra space (in-place modification) |

<!-- code: 2-two-pointers-solution -->

<aside class="note">

**Implementation Note:** This approach modifies the string in-place, reducing space complexity to O(1) extra space (excluding input storage).

</aside>

## Edge Cases and Testing

### 1. Short Strings (Length \< 3)

```text
Input: "a" → Output: "a"
Input: "aa" → Output: "aa"
```

### 2. No Consecutive Triplets

```text
Input: "abc" → Output: "abc"
```

### 3. Multiple Consecutive Groups

```text
Input: "aaaabbbcccddd" → Output: "aabbccdd"
```

### 4. All Identical Characters

```text
Input: "aaaaa" → Output: "aa"
```

### 5. Mixed Characters

```text
Input: "aabbccddeee" → Output: "aabbccddee"
```

<aside class="danger">

**Warning:** Always test with maximum length input (10<sup>5</sup> characters) to ensure O(n) performance.

</aside>

## Frequently Asked Questions

<details>
<summary>1. Why is the result guaranteed to be unique?</summary>

Because we always keep the first two characters in any consecutive sequence and remove subsequent duplicates, maintaining the original order.

</details>

<details>
<summary>2. Can this be solved with regular expressions?</summary>

Yes, but regex would be inefficient for large inputs: `re.sub(r'(.)\1{2,}', r'\1\1', s)`. Not suitable for n=10<sup>5</sup>.

</details>

<details>
<summary>3. How does the two-pointer method save space?</summary>

It modifies the input character array in-place, using only O(1) extra space for pointers and counters.

</details>

<details>
<summary>4. What if the string has Unicode characters?</summary>

The algorithm works the same since it compares characters directly. Only storage would be affected.

</details>

<details>
<summary>5. Why not use a stack?</summary>

A stack would work but would use O(n) space without advantages over the simpler iterative approaches.

</details>

<details>
<summary>6. Can we achieve O(1) space without modifying input?</summary>

No, since strings are immutable in some languages. The two-pointer approach requires character array conversion.

</details>

<details>
<summary>7. How to handle empty strings?</summary>

The constraint ensures n ≥ 1, so no special handling is needed.

</details>

<details>
<summary>8. Is there a recursive solution?</summary>

Possible but impractical for large n due to stack overflow and O(n) space complexity.

</details>

<details>
<summary>9. How to extend this to k consecutive characters?</summary>

Change the constant 3 to k and adjust conditionals accordingly.

</details>

<details>
<summary>10. Why is this problem categorized as easy?</summary>

Because the optimal solution requires only a single pass with simple condition checks.

</details>

<aside class="note">

**Final Insight:** This problem demonstrates how careful iteration with state tracking can efficiently solve string modification tasks. The two-pointer approach optimizes space while maintaining clarity.

</aside>

## Related Problems

- [3223. Minimum Length of String After Operations](/Leetcode/3223-minimum-length-of-string-after-operations.html): reduce letter counts by their parity.
- [2138. Divide a String Into Groups of Size k](/Leetcode/2138-divide-a-string-into-groups-of-size-k.html): cut a string into equal groups.
- [3784. Minimum Deletion Cost to Make All Characters Equal](/Leetcode/3784-minimum-deletion-cost-equal-characters.html): keep only the most expensive letter.
- [3970. Shortest Path With At Most K Consecutive Identical Characters](/Leetcode/3970-shortest-path-with-at-most-k-consecutive-identical-characters.html): find a shortest path with a streak limit.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
