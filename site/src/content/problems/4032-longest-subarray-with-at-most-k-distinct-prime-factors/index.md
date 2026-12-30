---
number: 4032
name: "Longest Subarray With at Most K Distinct Prime Factors"
title: "LeetCode 4032: Longest Subarray With at Most K Distinct Prime Factors"
description: "LeetCode 4032: sliding window over prime factor counts, with a smallest-prime-factor sieve. Tested C++, Java and Python code explained."
level: "medium"
topics: ["Arrays", "Hashing", "Sliding Window", "Mathematics"]
sourceTopics: ["Array", "Hash Table", "Sliding Window", "Number Theory"]
contest: "Weekly Contest 516, Question 3"
leetcode: "https://leetcode.com/problems/longest-subarray-with-at-most-k-distinct-prime-factors/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4032.png"
quick: {"ask": "Collect the different prime factors of all elements in a subarray. Return the length of the longest subarray with at most `k` different prime factors, or 0 if there is none.", "answer": "Factor every number with a table of smallest prime factors. Keep a window and count for each prime how many elements contain it. Shrink the window while more than `k` primes have a positive count.", "insight": "Adding an element can only add prime factors."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n log M + M log log M)", "space": "O(M)"}, {"heading": "Brute Force: Grow a Set of Primes", "name": "Brute Force: Grow a Set of Primes", "time": "O(n² + n × M)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

Collect the different prime factors of all elements in a subarray.

Return the length of the longest subarray with at most `k` different prime factors, or 0 if there is none.

**Limits:** 1 ≤ n ≤ 10<sup>5</sup>, 2 ≤ nums\[i\] ≤ 10<sup>5</sup>, 1 ≤ k ≤ 10<sup>4</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [4, 9, 25], k = 1`

**Output:** `1`

Each number has one prime, and all three are different.

</div>

<div class="card">

### Example 2

**Input:** `nums = [2, 4, 8], k = 1`

**Output:** `3`

All numbers are powers of 2.

</div>

<div class="card">

### Example 3

**Input:** `nums = [30], k = 2`

**Output:** `0`

30 = 2 × 3 × 5 has three primes on its own.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/longest-subarray-with-at-most-k-distinct-prime-factors/)

</aside>

## Key Insight

Adding an element can only add prime factors. So if a subarray has too many, every longer one around it does too. That makes a sliding window possible.

To remove an element correctly, a plain set is not enough. Another element may still contain the same prime. So count the elements per prime.

<aside class="warning">

**Common mistake: counting a prime several times per number** 8 = 2 × 2 × 2 contains the prime 2 three times, but it is only one element. Use each different prime once when adding and once when removing.

</aside>

## Solution

### Steps

1. Build a table with the smallest prime factor of every number up to 100,000.
2. For each new element, find its different primes and increase their counts.
3. When a count goes from 0 to 1, increase the number of different primes.
4. While there are more than `k` different primes, remove the leftmost element the same way.
5. Update the best length.

### Code

<!-- code: 1-solution -->

### Why It Works

After the inner loop, the window is the longest valid one ending at the current element. It may be empty if this element alone has too many primes, which gives length 0.

### Complexity

| Time | Space |
| --- | --- |
| O(n log M + M log log M) | O(M) |

`M` is the largest value. A number up to 100,000 has at most 6 different primes.

## Step-by-Step Example

Take `nums = [6,4,15,9,5]` and `k = 2`.

| Added | Its primes | Removed | Window | Primes in window |
| --- | --- | --- | --- | --- |
| 6 | 2, 3 | - | \[6\] | 2, 3 |
| 4 | 2 | - | \[6, 4\] | 2, 3 |
| 15 | 3, 5 | 6 and 4 | \[15\] | 3, 5 |
| 9 | 3 | - | \[15, 9\] | 3, 5 |
| 5 | 5 | - | \[15, 9, 5\] | 3, 5 |

## Brute Force: Grow a Set of Primes

For every left end, add primes to a set and stop when it is too large.

<!-- code: 2-python-version -->

**Time:** O(n² + n × M). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,154 small inputs and checked against a separate brute-force solution. They were also run on 4 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [7], k = 1` | `1` | A prime number has one factor: itself |
| `nums = [2, 3, 5], k = 3` | `3` | The whole array fits |
| `nums = [6, 2, 3], k = 1` | `1` | The first element alone has too many primes |
| `nums = [99991, 2], k = 1` | `1` | A large prime works like a small one |

## FAQs

<details>
<summary>Why is a smallest-prime-factor table useful?</summary>

It factors a number in O(log x) steps by dividing repeatedly. Trial division would need up to 316 steps per number.

</details>

<details>
<summary>What if one element has more than k primes?</summary>

The window becomes empty and continues after that element. If this happens for all elements, the answer is 0.

</details>

<details>
<summary>Is 1 a possible value?</summary>

No, the values start at 2. A 1 would have no prime factors and could be in any window.

</details>

<details>
<summary>Can the table be shared between calls?</summary>

Yes. It does not depend on the input, so all three versions build it only once.

</details>

## Related Problems

- [4067. Longest Subarray With Restricted Pair Sums](/Leetcode/4067-longest-subarray-with-restricted-pair-sums.html): another window that shrinks on conflicts.
- [4079. Prime Subset Selection I](/Leetcode/4079-prime-subset-selection-i.html): generates primes with a sieve.
- [4141. Longest Subsequence With Prime Differences II](/Leetcode/4141-longest-subsequence-with-prime-differences-ii.html): uses prime differences.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
