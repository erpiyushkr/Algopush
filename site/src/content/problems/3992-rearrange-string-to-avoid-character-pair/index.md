---
number: 3992
name: "Rearrange String to Avoid Character Pair"
title: "LeetCode 3992: Rearrange String to Avoid Character Pair"
description: "LeetCode 3992: put all copies of y first and all copies of x last, and nothing can go wrong. O(n) code in C++, Java and Python with an example."
level: "easy"
topics: ["Strings"]
sourceTopics: ["Two Pointers", "String", "Sorting"]
contest: "Biweekly Contest 187, Question 1"
leetcode: "https://leetcode.com/problems/rearrange-string-to-avoid-character-pair/"
published: "2027-01-01"
updated: "2027-01-01"
image: "/img/problems/3992.png"
quick: {"ask": "Reorder the letters of `s` so that every `y` stands before every `x`. Any order that fulfils this rule is accepted.", "answer": "Build three parts: first all copies of `y`, then all other letters, then all copies of `x`. Join them.", "insight": "Only two letters have a rule. All others may stand anywhere."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n)", "space": "O(n)"}, {"heading": "Alternative: Sort with a Key", "name": "Sort with a Key", "note": "Alternative", "time": "O(n log n)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

You get a string `s` and two different letters `x` and `y`. Return a string that contains exactly the same letters as `s`, in an order where no `x` comes before a `y`.

If one of the two letters is missing in `s`, every order is fine. There can be many correct answers, and you may return any of them.

**Limits:** 1 ≤ length of s ≤ 100, lowercase letters only, x and y are different.

<div class="cards">

<div class="card">

### Example 1

**Input:** `s = "banana", x = "a", y = "n"`

**Output:** `"nnbaaa"`

Both n stand before the first a.

</div>

<div class="card">

### Example 2

**Input:** `s = "xy", x = "x", y = "y"`

**Output:** `"yx"`

The two letters change places.

</div>

<div class="card">

### Example 3

**Input:** `s = "tree", x = "q", y = "e"`

**Output:** `"eetr"`

There is no q, so any order would be accepted.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/rearrange-string-to-avoid-character-pair/)

</aside>

## Key Insight

The rule sounds as if you had to search for wrong pairs and repair them. It is easier to build a new string from scratch.

If all `y` are at the very beginning and all `x` at the very end, no `x` can ever stand before a `y`. The other letters fill the middle in any order.

<aside class="warning">

**Common mistake: mixing up x and y** The letter `y` has to come first, although `x` is the first of the two parameters. Test with "xy": the result must be "yx".

</aside>

## Solution

### Steps

1. Go through `s` once.
2. Collect every `y` in a first part, every `x` in a last part, and every other letter in a middle part.
3. Return first part + middle part + last part.

### Code

<!-- code: 1-solution -->

### Why It Works

Every letter of `s` goes into exactly one part, so the result has the same letters. All `y` are in the first part and all `x` in the last part, so every `y` stands before every `x`.

### Complexity

| Time | Space |
| --- | --- |
| O(n) | O(n) |

The string is read once, and the result has the same length.

## Step-by-Step Example

Take `s = "cabcab", x = "a", y = "b"`.

| Letter | First part | Middle part | Last part |
| --- | --- | --- | --- |
| c | | c | |
| a | | c | a |
| b | b | c | a |
| c | b | cc | a |
| a | b | cc | aa |
| b | bb | cc | aa |

Joined together this gives bbccaa.

## Alternative: Sort with a Key

Give each letter a number: 0 for `y`, 2 for `x` and 1 for everything else. Sort by this number. In Python this is one line. Sorting does a little more work than needed, but for 100 letters you will not notice it.

<!-- code: 2-python-version -->

**Time:** O(n log n). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 846 small inputs and checked against a program that compares the letters and the places of x and y in the result. They were also run on 1 large input, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `s = "a", x = "a", y = "b"` | `"a"` | One letter |
| `s = "aaaa", x = "b", y = "a"` | `"aaaa"` | Only copies of y |
| `s = "zzz", x = "a", y = "b"` | `"zzz"` | Neither x nor y appears |

## FAQs

<details>
<summary>Is my answer wrong if it differs from the example?</summary>

Not necessarily. Any order with every `y` before every `x` is accepted.

</details>

<details>
<summary>Can I change the string in place?</summary>

In C++ yes. Swap every `y` to the front with one pointer. In Java and Python, strings cannot be changed, so you need a list or a new string.

</details>

<details>
<summary>Do the other letters have to keep their order?</summary>

No. The statement only asks for the same letters and the rule for `x` and `y`.

</details>

## Related Problems

- [3994. Minimum Adjacent Swaps to Partition Array](/Leetcode/3994-minimum-adjacent-swaps-to-partition-array.html): also brings values into three groups, with neighbour swaps.
- [3936. Minimum Swaps to Move Zeros to End](/Leetcode/3936-minimum-swaps-to-move-zeros-to-end.html): also moves one kind of value to the end.
- [3913. Sort Vowels by Frequency](/Leetcode/3913-sort-vowels-by-frequency.html): also rearranges the letters of a string.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
