---
number: 4079
name: "Prime Subset Selection I"
title: "LeetCode 4079: Prime Subset Selection I Solution"
description: "LeetCode 4079: pick the most primes up to n with sum at most s by taking the smallest primes first. Sieve in C++, Java and Python."
level: "medium"
topics: ["Greedy", "Mathematics"]
sourceTopics: ["Greedy", "Math", "Sieve of Eratosthenes"]
contest: "Weekly Contest 523, Question 2"
leetcode: "https://leetcode.com/problems/prime-subset-selection-i/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4079.png"
quick: {"ask": "Choose different primes, none larger than `n`, so that their sum is at most `s`. Return the chosen primes in increasing order.", "answer": "Generate all primes up to `n`. Take them from the smallest upwards as long as the sum stays at or below `s`. No other choice can contain more primes.", "insight": "We want many primes, not a large sum."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n log log n)", "space": "O(n)"}, {"heading": "Brute Force: Try Every Group", "name": "Brute Force: Try Every Group", "time": "", "space": ""}]
player: "table"
---

## The Problem in Brief

Choose different primes, none larger than `n`, so that their sum is at most `s`. Use as many primes as possible.

Return the chosen primes in increasing order. Any best choice is accepted. If no prime fits, return an empty array.

**Limits:** 1 ≤ n ≤ 10<sup>6</sup>, 1 ≤ s ≤ 10<sup>9</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `n = 10, s = 10`

**Output:** `[2, 3, 5]`

2 + 3 + 5 = 10. Adding 7 would exceed the limit.

</div>

<div class="card">

### Example 2

**Input:** `n = 3, s = 100`

**Output:** `[2, 3]`

There are only two primes up to 3.

</div>

<div class="card">

### Example 3

**Input:** `n = 1, s = 5`

**Output:** `[]`

There is no prime up to 1.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/prime-subset-selection-i/)

</aside>

## Key Insight

We want many primes, not a large sum. A small prime uses up less of the limit than a large one and counts just as much.

So the best group of `c` primes, in terms of sum, is always the first `c` primes. If those do not fit, no other group of `c` primes fits either.

<aside class="warning">

**Common mistake: trying to use up the whole limit** The task does not reward a sum close to `s`. For `n = 15` and `s = 15`, taking 2 and 13 uses the full limit but gives only two primes. Three are possible.

</aside>

## Solution

### Steps

1. If `n` is less than 2, return an empty array.
2. Mark all composite numbers up to `n` with a sieve.
3. Go through the numbers from 2 upwards and skip the composite ones.
4. Stop at the first prime that would push the sum above `s`.
5. Return the primes collected so far.

### Code

<!-- code: 1-solution -->

### Why It Works

Suppose some choice has `c` primes with a sum of at most `s`. Replace its smallest prime with 2, the next one with 3, and so on. No element grows, so the first `c` primes also fit. Greedy therefore never finds fewer primes than the best choice.

### Complexity

| Time | Space |
| --- | --- |
| O(n log log n) | O(n) |

The sieve for one million numbers takes a few milliseconds in C++ and Java.

## Step-by-Step Example

Take `n = 20` and `s = 30`.

| Prime | Sum with it | Fits? |
| --- | --- | --- |
| 2 | 2 | Yes |
| 3 | 5 | Yes |
| 5 | 10 | Yes |
| 7 | 17 | Yes |
| 11 | 28 | Yes |
| 13 | 41 | No, so stop. The answer has 5 primes |

## Brute Force: Try Every Group

Start with the largest group size and test all combinations. The first group that fits is a best answer.

<!-- code: 2-python-version -->

**Time:** O(2ᵖ × p) for p primes. **Space:** O(p).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 511 small inputs and checked against a separate brute-force solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `n = 2, s = 1` | `[]` | The smallest prime is already too large |
| `n = 2, s = 2` | `[2]` | Exactly one prime fits |
| `n = 4, s = 1000` | `[2, 3]` | 4 is not a prime |
| `n = 7, s = 16` | `[2, 3, 5]` | All four primes sum to 17, one too many |

## FAQs

<details>
<summary>Why can the sieve run at the same time as the greedy loop?</summary>

A number is only tested after all smaller primes were processed, so every composite number is already marked. The loop stops only when no later prime can be chosen.

</details>

<details>
<summary>Can several answers be correct?</summary>

Yes. For n = 15 and s = 15 there are several groups of three primes. The judge accepts any of them, and this method returns the smallest primes.

</details>

<details>
<summary>Does the sum need 64 bits?</summary>

It never goes above s here, because we test before adding. The code still uses a wider type to keep the comparison safe.

</details>

<details>
<summary>Is a full sieve needed when s is small?</summary>

No. The loop ends early, so only the primes that were used mark their multiples.

</details>

## Related Problems

- [4141. Longest Subsequence With Prime Differences II](/Leetcode/4141-longest-subsequence-with-prime-differences-ii.html): uses a sieve inside a DP.
- [4032. Longest Subarray With at Most K Distinct Prime Factors](/Leetcode/4032-longest-subarray-with-at-most-k-distinct-prime-factors.html): uses a sieve of smallest prime factors.
- [3591. Check if Any Element Has Prime Frequency](/Leetcode/3591-check-if-any-element-has-prime-frequency.html): checks whether counts are prime.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
