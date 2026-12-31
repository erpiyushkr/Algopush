---
number: 3913
name: "Sort Vowels by Frequency"
title: "LeetCode 3913: Sort Vowels by Frequency Solution"
description: "LeetCode 3913: count the vowels, rank at most five letters, then refill the vowel places in this order. O(n) C++, Java and Python code explained."
level: "medium"
topics: ["Strings", "Sorting", "Hashing"]
sourceTopics: ["String", "Sorting", "Counting"]
contest: "Weekly Contest 499, Question 2"
leetcode: "https://leetcode.com/problems/sort-vowels-by-frequency/"
published: "2027-01-01"
updated: "2027-01-01"
image: "/img/problems/3913.png"
quick: {"ask": "Reorder only the vowels of `s`, so that more frequent vowels come first. With equal counts, the vowel that appears earlier in `s` comes first. All other letters keep their places.", "answer": "Count each vowel and store its first place. Sort the vowels by count, then by first place. Go through `s` again and fill the vowel places in this order.", "insight": "There are only five different vowels, so sorting them costs nothing."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(n)"}, {"heading": "Alternative: Sort All Vowels", "name": "Sort All Vowels", "note": "Alternative", "time": "O(n log n)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

You get a string of lowercase letters. The vowels are a, e, i, o and u. Consonants must stay where they are. The vowels are taken out and put back into the free places.

The new order depends on how often a vowel appears in `s`: the most frequent vowel comes first, with all its copies. If two vowels appear equally often, the one whose first copy stands further left in `s` comes first.

**Limits:** 1 ≤ length of s ≤ 10<sup>5</sup>, lowercase letters only.

<div class="cards">

<div class="card">

### Example 1

**Input:** `s = "banane"`

**Output:** `"banane"`

a appears twice, e once. The order is already right.

</div>

<div class="card">

### Example 2

**Input:** `s = "kiosk"`

**Output:** `"kiosk"`

i and o appear once each, and i comes first in the string.

</div>

<div class="card">

### Example 3

**Input:** `s = "queue"`

**Output:** `"quuee"`

u and e appear twice each. The first vowel is u, so both u come first.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/sort-vowels-by-frequency/)

</aside>

## Key Insight

It is tempting to sort all vowels of the string with a comparison rule. This works, but it sorts up to 100,000 letters, although there are only five different ones.

It is enough to bring these five into the right order. Then you know the complete new list of vowels: all copies of the first, then all copies of the second, and so on.

<aside class="warning">

**Common mistake: using the alphabet for equal counts** In "queue", e and u appear equally often. The alphabet would put e first, but the first vowel in the string is u.

</aside>

## Solution

### Steps

1. Go through `s`. For each vowel, increase its count and store its first position.
2. Sort the vowels that appear by count from high to low, then by first position from low to high.
3. Write a list `order` with all copies of each vowel in this order.
4. Go through `s` again and replace each vowel by the next letter of `order`.

### Code

<!-- code: 1-solution -->

### Why It Works

The list `order` contains every vowel exactly as often as the string does, so the letters stay the same. Its order follows the two rules of the statement. In the second pass the vowel places are visited from left to right, so they receive the letters in exactly this order, and no consonant is touched.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(n) |

Sorting at most five letters takes constant time. The new string needs O(n) memory.

## Step-by-Step Example

Take `s = "potatoes"`.

| Vowel | Count | First position | Rank |
| --- | --- | --- | --- |
| o | 2 | 1 | 1 |
| a | 1 | 3 | 2 |
| e | 1 | 6 | 3 |

The vowel places are 1, 3, 5 and 6. They get o, o, a, e. The result is `pototaes`.

## Alternative: Sort All Vowels

Take out all vowels and sort them with a key of count and first position. Then put them back. This is shorter in Python, and with 100,000 letters it is still fast.

<!-- code: 2-python-version -->

**Time:** O(n log n). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 822 small inputs and checked against a separate simple solution. They were also run on 2 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `s = "rhythm"` | `"rhythm"` | No vowels at all |
| `s = "a"` | `"a"` | A single vowel |
| `s = "eaa"` | `"aae"` | The more frequent vowel moves to the front |

## FAQs

<details>
<summary>Is y a vowel here?</summary>

No. The statement names only a, e, i, o and u.

</details>

<details>
<summary>Are all copies of a vowel next to each other in the result?</summary>

Among the vowels, yes. In the string there may be consonants between them.

</details>

<details>
<summary>Does the count include only the vowels?</summary>

Consonants are not needed. Their counts have no influence on the result.

</details>

## Related Problems

- [3541. Find Most Frequent Vowel and Consonant](/Leetcode/3541-find-most-frequent-vowel-and-consonant.html): also counts vowels and consonants.
- [3775. Reverse Words With Same Vowel Count](/Leetcode/3775-reverse-words-same-vowel-count.html): also depends on the vowels of a string.
- [3992. Rearrange String to Avoid Character Pair](/Leetcode/3992-rearrange-string-to-avoid-character-pair.html): also rearranges letters by a rule.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
