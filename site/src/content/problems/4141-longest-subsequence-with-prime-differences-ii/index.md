---
number: 4141
name: "Longest Subsequence With Prime Differences II"
title: "LeetCode 4141: Longest Subsequence With Prime Differences II"
description: "LeetCode 4141: a prime sieve plus an O(n²) DP finds the longest subsequence with prime gaps. Tested C++, Java and Python code with a trace."
level: "medium"
topics: ["Arrays", "Dynamic Programming", "Mathematics"]
sourceTopics: ["Array", "Dynamic Programming", "Prime Sieve"]
contest: "Weekly Contest 532, Question 3"
leetcode: "https://leetcode.com/problems/longest-subsequence-with-prime-differences-ii/"
published: "2026-12-27"
updated: "2026-12-27"
image: "/img/problems/4141.png"
quick: {"ask": "Pick elements of `nums` in their original order so that the absolute difference between each two consecutive picks is a prime number. Return the length of the longest such pick.", "answer": "Build a sieve up to the largest possible difference. Then let `best[i]` be the longest good subsequence ending at `i` and extend it from every earlier `j` whose difference is prime.", "insight": "This has the same shape as the longest increasing subsequence."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(n² + M log log M)", "space": "O(n + M)"}, {"heading": "Brute Force: Build Every Subsequence", "name": "Brute Force: Build Every Subsequence", "time": "O(2ⁿ)", "space": "O(n)"}]
player: "table"
---

## The Problem in Brief

Pick elements of `nums` in their original order so that the absolute difference between each two consecutive picks is a prime number. Return the length of the longest such pick. A single element is always allowed.

**Limits:** 2 ≤ n ≤ 1000, 1 ≤ nums\[i\] ≤ 10<sup>7</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [2, 9, 4, 11]`

**Output:** `4`

The differences are 7, 5 and 7, all prime.

</div>

<div class="card">

### Example 2

**Input:** `nums = [1, 5, 9]`

**Output:** `1`

The differences 4, 4 and 8 are not prime.

</div>

<div class="card">

### Example 3

**Input:** `nums = [10, 3, 10, 8]`

**Output:** `4`

Values may go down and up again: 7, 7 and 2.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/longest-subsequence-with-prime-differences-ii/)

</aside>

## Key Insight

This has the same shape as the longest increasing subsequence. Only the test between two elements is different: a prime difference instead of a larger value.

With 1,000 elements there are about 500,000 pairs. Trial division on each could need hundreds of steps, so it pays to prepare all primes once with a sieve. After that, each test is a lookup.

<aside class="warning">

**Common mistake: taking the nearest earlier match** Linking each element to the closest valid one before it can miss longer chains. In \[2, 4, 1, 6\] the value 6 can follow 1 (difference 5) or 4 (difference 2). Both must be tried, because their best lengths can differ.

</aside>

## Solution

### Steps

1. Find `limit = max(nums) - min(nums)`, the largest possible difference.
2. Mark all primes up to `limit` with the Sieve of Eratosthenes.
3. Set `best[i] = 1` for each element.
4. For each earlier `j`, if `abs(nums[i] - nums[j])` is prime, set `best[i] = max(best[i], best[j] + 1)`.
5. Return the largest value in `best`.

### Code

<!-- code: 1-solution -->

### Why It Works

Any good subsequence ending at `i` with more than one element has a previous element `j`. Removing the last element leaves a good subsequence ending at `j`, so its length is at most `best[j]`. Trying every `j` covers all cases.

### Complexity

| Time | Space |
| --- | --- |
| O(n² + M log log M) | O(n + M) |

`M` is the largest difference, up to 10<sup>7</sup>. The sieve is built once per test.

## Step-by-Step Example

Take `nums = [3,8,6,7,1]`.

| Element | Earlier elements with a prime difference | best |
| --- | --- | --- |
| 3 | None | 1 |
| 8 | 3 (difference 5) | 2 |
| 6 | 3 (3), 8 (2) | 3, after 3, 8 |
| 7 | None: the differences are 4, 1 and 1 | 1 |
| 1 | 3 (2), 8 (7), 6 (5) | 4, after 3, 8, 6 |

## Brute Force: Build Every Subsequence

Try to extend every good subsequence with each later element, and test primes by division. It is only practical for small arrays.

<!-- code: 2-python-version -->

**Time:** O(2ⁿ). **Space:** O(n).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 1,468 small inputs and checked against a separate brute-force solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [5, 5]` | `1` | A difference of 0 is not prime |
| `nums = [5, 6]` | `1` | A difference of 1 is not prime |
| `nums = [5, 7]` | `2` | 2 is the smallest prime difference |
| `nums = [1, 10000000]` | `1` | 9,999,999 is divisible by 3 |

## FAQs

<details>
<summary>Is there a faster test than a sieve?</summary>

A sieve lookup is constant time. Checking divisibility by the 446 primes below 3,163 also works but does more steps per pair.

</details>

<details>
<summary>Can the parity of numbers help?</summary>

Yes. Apart from 2, every prime is odd. So two numbers of the same parity only match when they differ by exactly 2.

</details>

<details>
<summary>Can the same value be used twice?</summary>

Yes, at different positions, as in \[10, 3, 10\]. Two equal values cannot be next to each other because 0 is not prime.

</details>

<details>
<summary>Why is the sieve limited to max - min?</summary>

No difference can be larger than that, so a bigger sieve would waste time and memory.

</details>

## Related Problems

- [3765. Complete Prime Number](/Leetcode/3765-complete-prime-number.html): tests prefixes and suffixes for primes.
- [4133. Longest Mirror Subsequence](/Leetcode/4133-longest-mirror-subsequence.html): finds the longest subsequence whose two halves have equal sums.
- [4098. Minimize the Maximum Value of GCD-Connected Array](/Leetcode/4098-minimize-the-maximum-value-of-gcd-connected-array.html): uses a prime factor to find the next usable number.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
