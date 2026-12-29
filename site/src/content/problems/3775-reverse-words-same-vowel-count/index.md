---
number: 3775
name: "Reverse Words With Same Vowel Count"
title: "3775: Reverse Words With Same Vowel Count"
description: "LeetCode 3775 - Reverse Words With Same Vowel Count. Learn multiple approaches: string splitting, in-place processing, and two-pointer techniques."
level: "medium"
topics: ["Strings", "Two Pointers", "Simulation"]
sourceTopics: ["String", "Two Pointers", "Simulation"]
companies: ["Google", "Amazon", "Meta"]
acceptance: "65.6%"
leetcode: "https://leetcode.com/problems/reverse-words-with-same-vowel-count/"
published: "2025-12-15"
updated: "2026-12-26"
image: "/Leetcode/Images/3775.png"
imageAlt: "Reverse Words With Same Vowel Count visualization"
quick: {"ask": "Count the vowels in the first word. Then reverse every later word that has the same number of vowels.", "answer": "Split the string into words, count vowels in first word, then process each subsequent word, reversing when vowel counts match.", "insight": "The **first word is never reversed** - it only serves as the reference for vowel count"}
recommended: 1
approaches: [{"heading": "Approach 1: String Splitting (Most Intuitive)", "name": "String Splitting", "note": "Most Intuitive", "time": "O(n)", "space": "O(n)"}, {"heading": "Approach 2: Two-Pointer In-Place Processing", "name": "Two-Pointer In-Place Processing", "time": "O(n)", "space": "O(1) or O(n) for language-specific needs"}, {"heading": "Approach 3: Stream Processing with StringBuilder", "name": "Stream Processing with StringBuilder", "time": "O(n)", "space": "O(n) for output, O(1) extra"}]
---

<aside class="tip">

**Pro Tip:** This problem tests your ability to work with strings, count specific characters (vowels), and manipulate substrings. The key is to split the problem into three parts: 1) Count vowels in first word, 2) Process each subsequent word, 3) Reverse words when vowel counts match.

</aside>

## Problem Statement

You are given a string `s` consisting of lowercase English words, each separated by a single space.

Determine how many vowels appear in the first word. Then, reverse each following word that has the same vowel count. Leave all remaining words unchanged.

Return the resulting string.

Vowels are `'a'`, `'e'`, `'i'`, `'o'`, and `'u'`.

<div class="cards">

<div class="card">

#### Example 1

**Input:** s = "cat and mice"

**Output:** "cat dna mice"

**Explanation:**

- The first word "cat" has 1 vowel.
- "and" has 1 vowel, so it is reversed to form "dna".
- "mice" has 2 vowels, so it remains unchanged.
- Thus, the resulting string is "cat dna mice".

</div>

<div class="card">

#### Example 2

**Input:** s = "book is nice"

**Output:** "book is ecin"

**Explanation:**

- The first word "book" has 2 vowels.
- "is" has 1 vowel, so it remains unchanged.
- "nice" has 2 vowels, so it is reversed to form "ecin".
- Thus, the resulting string is "book is ecin".

</div>

<div class="card">

#### Visualization

For s = "cat and mice":

<div class="grid-container">
<div class="grid-item">c</div>
<div class="grid-item vowel">a</div>
<div class="grid-item">t</div>
<div class="grid-item space">(space)</div>
<div class="grid-item vowel">a</div>
<div class="grid-item">n</div>
<div class="grid-item">d</div>
<div class="grid-item space">(space)</div>
<div class="grid-item">m</div>
<div class="grid-item vowel">i</div>
<div class="grid-item">c</div>
<div class="grid-item vowel">e</div>
</div>

First word vowels: **1** (just 'a')

Second word reversed because it also has 1 vowel

Third word unchanged (2 vowels ≠ 1)

</div>

</div>

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/reverse-words-with-same-vowel-count/)

</aside>

## Key Insight

The solution requires careful string processing with these key observations:

1. The **first word is never reversed** - it only serves as the reference for vowel count
2. Words are separated by **single spaces** (no leading/trailing spaces)
3. Only lowercase English letters are used
4. We need to count vowels in each word and compare with the first word's vowel count
5. When reversing, we reverse the entire word, not just the vowels

Important edge cases:

- Single word strings (nothing to reverse)
- Words with no vowels (only consonants)
- Words where vowel count matches but the word is already a palindrome
- Long strings up to 10⁵ characters

<aside class="warning">

**Important:** Remember that 'y' is NOT considered a vowel in this problem. Only 'a', 'e', 'i', 'o', 'u' count. This is a common point of confusion in vowel-counting problems.

</aside>

## Approach 1: String Splitting (Most Intuitive)

Split the string into words, count vowels in first word, then process each subsequent word, reversing when vowel counts match.

### Algorithm Steps

1. Split the input string by spaces to get an array of words
2. Count vowels in the first word (word\[0\])
3. For each word from index 1 to the end:
   - Count vowels in the current word
   - If vowel count equals first word's vowel count, reverse the word
4. Join the words back with spaces and return

### How It Works

This approach is straightforward: we isolate each word, count its vowels, and reverse it if needed. The string splitting handles word boundaries for us.

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(n) |

Where n is the length of the string. We traverse the string once to split, then each word once to process. Space is O(n) for storing the word array.

<!-- code: 1-string-splitting-approach -->

<aside class="note">

**Advantage:** This approach is the most intuitive and readable. It clearly separates the problem into logical steps: split, count, compare, reverse, join. The time complexity is optimal for the problem constraints.

</aside>

## Approach 2: Two-Pointer In-Place Processing

Process the string without splitting, using two pointers to identify word boundaries and process in-place.

### Algorithm Steps

1. Find the end of the first word (first space or end of string)
2. Count vowels in the first word
3. Use two pointers to iterate through the string:
   - Pointer `i` marks start of current word
   - Pointer `j` finds end of current word (next space or end)
4. For each subsequent word:
   - Count vowels between `i` and `j`
   - If count matches first word, reverse the substring `[i, j)`
5. Move to next word and continue

### How It Works

This approach avoids creating an array of words by processing the string in place. We maintain pointers to word boundaries and reverse substrings directly when needed.

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(1) or O(n) for language-specific needs |

Single pass through the string. Space is O(1) for extra variables, though some languages (like Python with immutable strings) need O(n) space.

<!-- code: 2-two-pointer-in-place-approach -->

<aside class="note">

**Space Optimization:** This approach minimizes additional space usage by processing the string in-place (or with minimal extra space in Python). It's more efficient for very large strings where creating an array of words might be expensive.

</aside>

## Approach 3: Stream Processing with StringBuilder

Process the string as a stream, building the result incrementally without storing all words.

### Algorithm Steps

1. Initialize a StringBuilder/result string and word counter
2. Traverse the string character by character:
   - Collect characters until a space is encountered
   - When space found or end of string reached:
     - If first word, count vowels and store count
     - If subsequent word, count vowels and reverse if matches
     - Add word to result (with space if not first word)
3. Return the built result

### How It Works

This approach processes the string in a single pass without splitting or creating arrays. It's memory-efficient and works well for streaming scenarios.

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(n) for output, O(1) extra |

Single pass through the string. Space is O(n) for the output string, with minimal extra variables.

<!-- code: 3-stream-processing-approach -->

<aside class="note">

**Stream Processing Advantage:** This approach is efficient for very large strings as it processes characters sequentially without backtracking. It's particularly useful if the input were coming from a stream rather than a complete string.

</aside>

## Comparison of Approaches

| Approach | Time Complexity | Space Complexity | Key Insight | Best Use Case |
| --- | --- | --- | --- | --- |
| **String Splitting** | O(n) | O(n) | Simplest, most readable code | General use, interviews, readability matters |
| **Two-Pointer In-Place** | O(n) | O(1) extra space | Minimizes memory usage, in-place processing | Memory-constrained environments, large strings |
| **Stream Processing** | O(n) | O(n) output, O(1) extra | Processes as stream, no array storage | Streaming data, incremental processing |

<aside class="tip">

**Recommendation:** For interviews, the String Splitting approach is usually best because it's clear and demonstrates understanding of string manipulation. For production code with memory constraints, consider the Two-Pointer approach. All approaches have O(n) time complexity which is optimal.

</aside>

## Edge Cases and Testing

### 1. Single Word

```text
Input: "hello" → Output: "hello"
No other words to compare or reverse
```

### 2. No Vowels in First Word

```text
Input: "xyz abc shh" → Output: "xyz abc hhs"
First word "xyz" has 0 vowels
"abc" has 1 vowel → unchanged
"shh" has 0 vowels → reversed to "hhs"
```

### 3. All Words Same Vowel Count

```text
Input: "cat bat rat" → Output: "cat tab tar"
All words have 1 vowel, so all except first are reversed
```

### 4. Words with Multiple Same Vowels

```text
Input: "aeiou book test" → Output: "aeiou book test"
First word "aeiou" has 5 vowels
"book" has 2 vowels → unchanged
"test" has 1 vowel → unchanged
```

### 5. Palindrome Words

```text
Input: "racecar madam radar" → Output: "racecar madam radar"
First word "racecar" has 3 vowels (a, e, a)
"madam" has 2 vowels (a, a) → NOT reversed
"radar" has 2 vowels (a, a) → NOT reversed
Even if reversed, palindromes look the same
```

### 6. Very Long String

```text
Input: "a" repeated 49,999 times + " " + "b" repeated 50,000 times
Output: the same string
The first word has 49,999 vowels and the second has 0, so nothing is reversed
Tests performance with 10⁵ characters
```

<aside class="warning">

**Important:** Remember that 'y' is NOT a vowel in this problem. Also, uppercase letters don't appear (problem states lowercase English letters only). This simplifies vowel checking.

</aside>

## Detailed Example Walkthrough

Let's trace through the String Splitting approach with s = "book is nice":

| Step | Action | Words Array | First Word Vowels | Current Word | Vowel Count | Action Taken |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Split string | \["book", "is", "nice"\] | - | - | - | Initialize |
| 2 | Count first word vowels | \["book", "is", "nice"\] | 2 (o, o) | book | 2 | Store count = 2 |
| 3 | Process "is" | \["book", "is", "nice"\] | 2 | is | 1 (i) | 1 ≠ 2 → Leave unchanged |
| 4 | Process "nice" | \["book", "is", "nice"\] | 2 | nice | 2 (i, e) | 2 = 2 → Reverse to "ecin" |
| 5 | Join words | \["book", "is", "ecin"\] | 2 | - | - | Return "book is ecin" |

<div class="cards">

<div class="card">

#### Before Processing

<div class="grid-container">
<div class="grid-item">b</div>
<div class="grid-item vowel">o</div>
<div class="grid-item vowel">o</div>
<div class="grid-item">k</div>
<div class="grid-item space">(space)</div>
<div class="grid-item">i</div>
<div class="grid-item">s</div>
<div class="grid-item space">(space)</div>
<div class="grid-item">n</div>
<div class="grid-item">i</div>
<div class="grid-item">c</div>
<div class="grid-item">e</div>
</div>

**Vowel counts:** book(2), is(1), nice(2)

</div>

<div class="card">

#### After Processing

<div class="grid-container">
<div class="grid-item">b</div>
<div class="grid-item vowel">o</div>
<div class="grid-item vowel">o</div>
<div class="grid-item">k</div>
<div class="grid-item space">(space)</div>
<div class="grid-item">i</div>
<div class="grid-item">s</div>
<div class="grid-item space">(space)</div>
<div class="grid-item reversed">e</div>
<div class="grid-item reversed">c</div>
<div class="grid-item reversed">i</div>
<div class="grid-item reversed">n</div>
</div>

**Result:** "book is ecin"

Only "nice" reversed (vowel count = first word's count)

</div>

</div>

## FAQs

<details>
<summary>1. Why isn't the first word ever reversed?</summary>

The problem states: "Determine how many vowels appear in the first word. Then, reverse each following word that has the same vowel count." The first word serves as the reference point. We use its vowel count to decide which subsequent words to reverse.

</details>

<details>
<summary>2. What if the first word has no vowels?</summary>

Then we count 0 vowels. Any subsequent word with 0 vowels (i.e., no vowels at all) will be reversed. Words with any vowels will remain unchanged.

</details>

<details>
<summary>3. Are uppercase vowels considered?</summary>

No, the problem states the string consists of lowercase English letters only. So we only need to check for lowercase 'a', 'e', 'i', 'o', 'u'.

</details>

<details>
<summary>4. What about the letter 'y'? Is it ever a vowel?</summary>

In this problem, 'y' is NOT considered a vowel. Only the five standard vowels 'a', 'e', 'i', 'o', 'u' count. This is specified in the problem statement.

</details>

<details>
<summary>5. Can words have leading or trailing spaces?</summary>

No, the constraints state: "s does not contain leading or trailing spaces." Words are separated by single spaces with no extra spaces at the beginning or end.

</details>

<details>
<summary>6. What's the maximum string length we need to handle?</summary>

Up to 10⁵ characters according to the constraints. All our O(n) approaches handle this efficiently.

</details>

<details>
<summary>7. How do we handle duplicate vowels in a word?</summary>

Each occurrence of a vowel counts separately. For example, "book" has 2 vowels (both 'o'), "beet" has 2 vowels ('e', 'e'), "audio" has 4 vowels ('a', 'u', 'i', 'o').

</details>

<details>
<summary>8. What if two words have the same vowel count but different vowels?</summary>

We only care about the count, not which specific vowels. If word1 has 2 vowels ('a', 'e') and word2 has 2 vowels ('i', 'o'), they both have count 2 and word2 would be reversed if it comes after the first word (and first word also has 2 vowels).

</details>

<details>
<summary>9. Can the string be empty?</summary>

No, constraints say 1 \<= s.length, so the string has at least 1 character. Since it consists of words separated by spaces, the minimum is a single word.

</details>

<details>
<summary>10. What's the most efficient way to check if a character is a vowel?</summary>

For this problem with only lowercase letters, a simple if statement checking c == 'a' \|\| c == 'e' etc. is efficient. For case-insensitive checking, you could convert to lowercase first or check both cases. Using a set (in Python) or unordered\_set (in C++) is also efficient and clean.

</details>

<aside class="note">

**About Algopush:** Algopush provides comprehensive algorithm solutions and explanations for coding interview preparation. Visit [algopush.com](/) for more problem solutions and coding resources.

</aside>

## Related Problems

- [2138. Divide a String Into Groups of Size k](/Leetcode/2138-divide-a-string-into-groups-of-size-k.html): cut a string into equal groups.
- [3541. Find Most Frequent Vowel and Consonant](/Leetcode/3541-find-most-frequent-vowel-and-consonant.html): count vowels and consonants separately.
- [3136. Valid Word](/Leetcode/3136-valid-word.html): check several rules in one pass.
- [3983. Subsequence After One Replacement](/Leetcode/3983-subsequence-after-one-replacement.html): match a subsequence with one change.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
