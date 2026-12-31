---
number: 3926
name: "Count Valid Word Occurrences"
title: "LeetCode 3926: Count Valid Word Occurrences Solution"
description: "LeetCode 3926: join the chunks, cut out the words with one rule for hyphens, and count them in a map. O(n) solution in C++, Java and Python."
level: "medium"
topics: ["Strings", "Hashing"]
sourceTopics: ["Array", "Hash Table", "String", "Counting"]
contest: "Weekly Contest 501, Question 2"
leetcode: "https://leetcode.com/problems/count-valid-word-occurrences/"
published: "2026-12-31"
updated: "2026-12-31"
image: "/img/problems/3926.png"
quick: {"ask": "Join all chunks to one text. A word consists of lowercase letters, and a hyphen belongs to it only if letters stand directly on both sides. Return how often each query appears as a complete word.", "answer": "Join the chunks first. Then read the text once: a letter, or a hyphen between two letters, continues the current word. Everything else ends it. Count the finished words in a hash map and look up the queries.", "insight": "Joining first is important, because a word can be spread over several chunks."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(L + Q)", "space": "O(L)"}, {"heading": "Alternative: Use a Regular Expression", "name": "Use a Regular Expression", "note": "Alternative", "time": "O(L + Q)", "space": "O(L)"}]
player: "table"
---

## The Problem in Brief

You get a list of strings `chunks`. Written one after the other, without anything in between, they form the text `s`. It contains lowercase letters, spaces and hyphens.

A hyphen joins two parts of a word if the characters directly before and after it are letters. A word is a longest possible piece made of letters and such hyphens. All other characters separate words.

For each string in `queries`, return how often it appears as a word in `s`.

**Limits:** The total length of the chunks and the total length of the queries are at most 10<sup>5</sup> each.

<div class="cards">

<div class="card">

### Example 1

**Input:** `chunks = ["sun", "ny day"], queries = ["sunny", "sun", "day"]`

**Output:** `[1, 0, 1]`

The text is "sunny day". "sun" is only a part of a word.

</div>

<div class="card">

### Example 2

**Input:** `chunks = ["well-known well - known"], queries = ["well-known", "well"]`

**Output:** `[1, 1]`

The second hyphen has spaces around it, so it separates.

</div>

<div class="card">

### Example 3

**Input:** `chunks = ["-red-"], queries = ["red"]`

**Output:** `[1]`

The hyphens at the ends do not belong to the word.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/count-valid-word-occurrences/)

</aside>

## Key Insight

Two traps are hidden in this problem, and both disappear with the right order of work.

The first trap are words that go over the border of two chunks. After joining, there are no borders any more. The second trap are the hyphens. For each hyphen you only need its two neighbours: letter, hyphen, letter means "part of the word". Any other case means "separator".

<aside class="warning">

**Common mistake: cutting the text at every space only** In "a--b" there is no space, but the text contains two words. The two hyphens stand next to each other, so neither has a letter on both sides.

</aside>

## Solution

### Steps

1. Join all chunks.
2. Go through the text and add a character to the current word if it is a letter, or a hyphen between two letters.
3. At any other character, save the current word if it is not empty, and start a new one.
4. Save the last word at the end of the text.
5. Look up each query in the map, with 0 for missing words.

### Code

<!-- code: 1-solution -->

### Why It Works

A character is added exactly if it is allowed inside a word, and a word ends exactly at a separator or at the end of the text. So each saved word is as long as possible, as the statement demands. The map then holds the exact number for each word.

### Complexity

| Time | Space |
| --- | --- |
| O(L + Q) | O(L) |

`L` is the length of the text and `Q` the total length of the queries.

## Step-by-Step Example

Take `chunks = ["on-", "off on", " - off"], queries = ["on-off", "on", "of"]`.

The joined text is `on-off on - off`.

| Piece | What happens |
| --- | --- |
| on-off | The hyphen stands between letters: one word |
| on | a word |
| - | spaces around it: a separator |
| off | a word |

"of" is only a part of "off", so its count is 0.

## Alternative: Use a Regular Expression

The pattern `[a-z]+(-[a-z]+)*` describes a word exactly: letters, followed by any number of groups made of one hyphen and more letters. The search always takes the longest match.

<!-- code: 2-python-version -->

**Time:** O(L + Q). **Space:** O(L).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 907 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `chunks = ["a", "-", "b"], queries = ["a-b", "a"]` | `[1, 0]` | The hyphen is a chunk of its own |
| `chunks = [" - "], queries = ["x"]` | `[0]` | A text without words |
| `chunks = ["a--b"], queries = ["a", "b"]` | `[1, 1]` | Two hyphens separate |

## FAQs

<details>
<summary>Can a word contain more than one hyphen?</summary>

Yes. In "up-to-date" each hyphen has a letter on both sides, so it is one word.

</details>

<details>
<summary>What if the same query appears twice?</summary>

Both get the same number. The map is only read, never changed, while answering.

</details>

<details>
<summary>Why not search the text for each query?</summary>

With many queries this would take too long. You would also have to check that the match is a complete word.

</details>

## Related Problems

- [3775. Reverse Words With Same Vowel Count](/Leetcode/3775-reverse-words-same-vowel-count.html): also splits a text into words.
- [3136. Valid Word](/Leetcode/3136-valid-word.html): also checks which characters a word may contain.
- [4131. Decrypt the Message](/Leetcode/4131-decrypt-the-message.html): also reads a text by special rules.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
