---
number: 3136
name: "Valid Word"
title: "3136. Valid Word | LeetCode Solution"
description: "Complete solution for LeetCode 3136 Valid Word problem with multiple approaches, detailed explanations, and code implementations in C++, Java, and Python."
level: "easy"
topics: ["Strings"]
sourceTopics: ["String Validation", "Character Classification"]
companies: ["Google", "Amazon", "Microsoft"]
leetcode: "https://leetcode.com/problems/valid-word/"
published: "2025-06-16"
image: "/img/problems/3136.png"
quick: {"ask": "Given a string `word`, return `true` if word is valid, otherwise return `false`.", "answer": "Check the length first. Then read each character: stop if it is not a letter or a digit, and remember whether you have seen a vowel and a consonant."}
recommended: 1
player: "table"
approaches: [{"heading": "Approach 1: Iterative Check (Optimal)", "name": "Iterative Check", "note": "Optimal", "time": "O(n)", "space": "O(1)"}, {"heading": "Approach 2: Set-Based Validation", "name": "Set-Based Validation", "time": "O(n)", "space": "O(1)"}, {"heading": "Approach 3: Regular Expressions (Python)", "name": "Regular Expressions", "note": "Python", "time": "O(n)", "space": "O(1)"}]
updated: "2025-07-15"
---

## Problem Statement

A word is considered valid if:

1. It contains at least 3 characters
2. It contains only digits (0-9) and English letters (uppercase and lowercase)
3. It includes at least one vowel
4. It includes at least one consonant

Given a string `word`, return `true` if word is valid, otherwise return `false`.

<aside class="note">

**Notes:**

- 'a', 'e', 'i', 'o', 'u', and their uppercase versions are vowels
- A consonant is an English letter that is not a vowel

</aside>

### Example 1

```text
Input: word = "234Adas"
Output: true
Explanation: Satisfies all conditions - length > 3, only valid chars, has vowels (A, a) and consonants (d, s)
```

### Example 2

```text
Input: word = "b3"
Output: false
Explanation: Too short (only 2 chars) and missing vowel
```

### Example 3

```text
Input: word = "a3$e"
Output: false
Explanation: Contains invalid character '$' and missing consonant
```

<aside class="note">

**Constraints:**

- 1 \<= word.length \<=20
- word consists of English uppercase and lowercase letters, digits, '@', '#', and '$'

</aside>

## Key Insights

To solve this problem, we need to verify four conditions:

1. **Length check**: The word must have at least 3 characters
2. **Character validation**: Only digits (0-9) and English letters are allowed
3. **Vowel presence**: At least one vowel must exist in the word
4. **Consonant presence**: At least one consonant must exist in the word

<aside class="tip">

**Important Note:** Digits are allowed in the word but they don't count as vowels or consonants. Only letters are considered for vowel/consonant checks.

</aside>

## Approach 1: Iterative Check (Optimal)

Check the length first. Then read each character: stop if it is not a letter or a digit, and remember whether you have seen a vowel and a consonant.

### Algorithm Steps

1. Check if word length is at least 3
2. Initialize flags for vowel and consonant presence
3. Iterate through each character:
   - If character is invalid (not digit, not letter), return false
   - For letters: convert to lowercase and check if vowel
   - Set vowel/consonant flags accordingly
4. After iteration, check all conditions are satisfied

<!-- code: 1-optimal-solution -->

<aside class="note">

**Complexity Analysis:**

- **Time Complexity:** O(n) - Single pass through the string
- **Space Complexity:** O(1) - Constant space usage

</aside>

## Approach 2: Set-Based Validation

This approach uses sets to track vowels and consonants for improved readability.

<!-- code: 2-set-based-solution -->

<aside class="tip">

**Advantage:** More readable and maintainable when dealing with multiple vowels

</aside>

## Approach 3: Regular Expressions (Python)

This Python-specific approach uses regex for pattern matching and validation.

<pre><code><span class="code-token-keyword">import</span> re
<span class="code-token-keyword">class</span> <span class="code-token-function">Solution</span>:
    <span class="code-token-keyword">def</span> <span class="code-token-function">isValid</span>(self, word: str) -&gt; bool:
        <span class="code-token-keyword">if</span> len(word) &lt; 3:
            <span class="code-token-keyword">return</span> False
        <span class="code-token-comment"># Check for invalid characters</span>
        <span class="code-token-keyword">if</span> re.search(r'[^a-zA-Z0-9]', word):
            <span class="code-token-keyword">return</span> False
        <span class="code-token-comment"># Check for at least one vowel</span>
        <span class="code-token-keyword">if</span> not re.search(r'[aeiouAEIOU]', word):
            <span class="code-token-keyword">return</span> False
        <span class="code-token-comment"># Check for at least one consonant</span>
        <span class="code-token-keyword">if</span> not re.search(r'[bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ]', word):
            <span class="code-token-keyword">return</span> False
        <span class="code-token-keyword">return</span> True</code></pre>

<aside class="note">

**Note:** While concise, regex solutions can be less efficient for small strings and harder to maintain for complex patterns.

</aside>

## Approach Comparison

| Approach | Time | Space | Best For |
| --- | --- | --- | --- |
| Iterative Check | O(n) | O(1) | Optimal solution for all languages |
| Set-Based | O(n) | O(1) | Improved readability |
| Regex (Python) | O(n) | O(1) | Conciseness in Python |

<aside class="tip">

**Recommendation:** The iterative check is the most efficient and language-agnostic solution

</aside>

## Edge Cases

### 1. Minimum length requirement

```text
Input: "a1" → Output: false (too short)
```

### 2. All digits

```text
Input: "123" → Output: false (no vowels/consonants)
```

### 3. Only vowels

```text
Input: "aei" → Output: false (no consonants)
```

### 4. Only consonants

```text
Input: "bcdfg" → Output: false (no vowels)
```

### 5. Mixed valid characters

```text
Input: "Passw0rd" → Output: true (meets all criteria)
```

### 6. Invalid characters

```text
Input: "abc@" → Output: false (invalid character '@')
```

<aside class="warning">

**Important:** Digits are allowed but don't count toward vowel/consonant requirements

</aside>

## Frequently Asked Questions

<details>
<summary>Why are digits allowed if they don't count as vowels or consonants?</summary>

Digits are permitted in valid words as per the problem statement, but they don't fulfill the vowel or consonant requirements. The word must contain at least one vowel and one consonant from letters.

</details>

<details>
<summary>How should uppercase vowels be handled?</summary>

Uppercase vowels ('A', 'E', etc.) should be treated the same as lowercase vowels. The solution should convert letters to a consistent case before checking.

</details>

<details>
<summary>Can a word be valid if it has vowels but no consonants?</summary>

No, the problem requires at least one vowel AND at least one consonant. Words like "aei" would be invalid.

</details>

<details>
<summary>What constitutes an invalid character?</summary>

Any character that is not a digit (0-9) and not an English letter (a-z, A-Z). Special characters like '@', '#', and '$' are explicitly invalid.

</details>

<details>
<summary>Is a word with 2 letters and 1 digit considered valid?</summary>

No, because it has only 3 characters but lacks both vowel and consonant requirements. The digit doesn't count as either, so it would fail the vowel/consonant checks.

</details>

<details>
<summary>How does the solution handle mixed case words?</summary>

By converting all letters to lowercase before checking vowel/consonant status, the solution handles mixed case words consistently.

</details>

<details>
<summary>Can a word be valid with only one vowel and one consonant?</summary>

Yes, as long as it has at least 3 characters and meets all other requirements. For example, "a1b" would be valid.

</details>

<details>
<summary>Why is the iterative approach more efficient than regex?</summary>

The iterative approach processes the string in a single pass with O(n) time complexity and minimal overhead, while regex operations often have higher constant factors.

</details>

<details>
<summary>What's the best approach for very long strings?</summary>

For this problem, strings are constrained to 20 characters, so all approaches are efficient. For longer strings, the iterative approach would be preferred.

</details>

<details>
<summary>How would you modify the solution to count 'y' as a vowel?</summary>

Simply add 'y' to the vowel set/check: `if (lowerC == 'a' || lowerC == 'e' || ... || lowerC == 'y')`

</details>

<aside class="note">

**Final Recommendation:** The iterative approach provides the best balance of efficiency, readability, and language compatibility for this problem.

</aside>

## Related Problems

- [3541. Find Most Frequent Vowel and Consonant](/Leetcode/3541-find-most-frequent-vowel-and-consonant.html): count vowels and consonants separately.
- [2138. Divide a String Into Groups of Size k](/Leetcode/2138-divide-a-string-into-groups-of-size-k.html): cut a string into equal groups.
- [3775. Reverse Words With Same Vowel Count](/Leetcode/3775-reverse-words-same-vowel-count.html): reverse words that match a vowel count.
- [3024. Type of Triangle](/Leetcode/3024-type-of-triangle.html): classify three sides after sorting.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
