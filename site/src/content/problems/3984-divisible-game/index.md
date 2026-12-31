---
number: 3984
name: "Divisible Game"
title: "LeetCode 3984: Divisible Game Solution"
description: "LeetCode 3984: only prime divisors need to be tested, and each one is a Kadane search for the best subarray. C++, Java and Python code explained."
level: "medium"
topics: ["Arrays", "Dynamic Programming", "Mathematics"]
sourceTopics: ["Array", "Math", "Dynamic Programming", "Enumeration", "Number Theory"]
contest: "Weekly Contest 509, Question 3"
leetcode: "https://leetcode.com/problems/divisible-game/"
published: "2027-01-01"
updated: "2027-01-01"
image: "/img/problems/3984.png"
quick: {"ask": "Choose a number `k > 1` and a subarray. Elements divisible by `k` count for you, all others count against you. Find the best difference, use the smallest `k` that reaches it, and return their product modulo 10<sup>9</sup> + 7.", "answer": "Test only 2 and the prime factors of the elements. For each one, keep the sign of the multiples, turn all other elements negative, and find the best subarray with Kadane's method.", "insight": "If a composite `k` divides an element, its smallest prime factor does too."}
recommended: 1
approaches: [{"heading": "Solution", "name": "Recommended solution", "time": "O(P · n + n · √M)", "space": "O(P)"}, {"heading": "Brute Force: Try Every k", "name": "Try Every k", "note": "Brute force", "time": "O(M · n²)", "space": "O(1)"}]
player: "table"
---

## The Problem in Brief

Alice picks an integer `k` greater than 1 and a non-empty subarray of `nums`. For each element in it that is divisible by `k`, she gets its value. For each other element, Bob gets the value.

She wants the largest possible difference, her points minus his. If several `k` give this difference, she takes the smallest. Return the difference times `k`, modulo 10<sup>9</sup> + 7.

**Limits:** 1 ≤ length of nums ≤ 1000, 1 ≤ nums\[i] ≤ 10<sup>6</sup>.

<div class="cards">

<div class="card">

### Example 1

**Input:** `nums = [9, 5, 3]`

**Output:** `27`

k = 3 with only the 9 gives 9. The whole array gives 9 - 5 + 3 = 7.

</div>

<div class="card">

### Example 2

**Input:** `nums = [5, 1, 10]`

**Output:** `70`

k = 5: 5 - 1 + 10 = 14, and 14 × 5 = 70.

</div>

<div class="card">

### Example 3

**Input:** `nums = [1, 1]`

**Output:** `1000000005`

No k divides 1. The best is -1 with k = 2, so -2 modulo 10<sup>9</sup> + 7.

</div>

</div>

<aside class="note">

**Original problem** [Read the full statement on LeetCode ↗](https://leetcode.com/problems/divisible-game/)

</aside>

## Key Insight

For a fixed `k`, write a plus in front of every multiple of `k` and a minus in front of everything else. The best subarray of this list is the classic maximum subarray sum.

Which `k` are worth testing? Compare 6 with 2. Every multiple of 6 is a multiple of 2. So with 2, Alice gets at least the same elements, and 2 is smaller. The same is true for every composite number and one of its prime factors. So only primes matter, and only those that divide an element.

<aside class="warning">

**Common mistake: forgetting k = 2 for an array of ones** If all elements are 1, there is no prime factor to test. Alice still has to choose, and 2 is the smallest possible `k`. So always put 2 on the list.

</aside>

## Solution

### Steps

1. Collect the prime factors of all elements in a sorted set, and add 2.
2. For each prime `p` from small to large, run Kadane's method. An element adds its value if `p` divides it, and subtracts it otherwise.
3. If the result is larger than the best one so far, store it together with `p`.
4. Return best × `p` modulo 10<sup>9</sup> + 7, and make sure that the result is not negative.

### Code

<!-- code: 1-solution -->

### Why It Works

A composite `k` is never better than its prime factor, and never smaller. A `k` that divides no element gives a negative difference, at best minus the smallest element. The number 2 does at least as well. So the best `k` is always on the list.

The primes are tested in increasing order, and only a strictly better result replaces the old one. So the smallest `k` wins a tie.

### Complexity

| Time | Space |
| --- | --- |
| O(P · n + n · √M) | O(P) |

`P` is the number of different primes and `M` the largest element. A number up to 10<sup>6</sup> has at most 7 different prime factors.

## Step-by-Step Example

Take `nums = [6, 5, 10, 3, 9]`.

| k | Signed values | Best subarray | Difference |
| --- | --- | --- | --- |
| 2 | 6, -5, 10, -3, -9 | 6, -5, 10 | 11 |
| 3 | 6, -5, -10, 3, 9 | 3, 9 | 12 |
| 5 | -6, 5, 10, -3, -9 | 5, 10 | 15 |

The best difference is 15 with k = 5, so the result is 75.

## Brute Force: Try Every k

Test every `k` from 2 up to the largest element, and every subarray for each of them. This is only possible for small numbers, but it needs no idea about primes.

<!-- code: 2-python-version -->

**Time:** O(M · n²). **Space:** O(1).

<aside class="note">

**How this code was tested** The C++, Java and Python solutions on this page were run on 754 small inputs and checked against a separate simple solution. They were also run on 3 large inputs, where all three gave matching results.

</aside>

## Edge Cases

| Input | Output | Why it matters |
| --- | --- | --- |
| `nums = [1]` | `1000000005` | A single 1: the difference is -1 |
| `nums = [7]` | `49` | Take the element itself: 7 × 7 |
| `nums = [6]` | `12` | 2, 3 and 6 all give 6, so the smallest one is used |

## FAQs

<details>
<summary>Why can the answer be a very large number for a small array?</summary>

A negative result is moved into the range from 0 to 10<sup>9</sup> + 6. So -2 becomes 1000000005.

</details>

<details>
<summary>How do I find the prime factors quickly?</summary>

Divide by 2, 3, 4 and so on up to the square root. Whatever is left above 1 is a prime factor too. For 1,000 elements this takes at most a million steps.

</details>

<details>
<summary>Which types do I need?</summary>

The difference is at most 10<sup>9</sup> and `k` at most 10<sup>6</sup>. Their product needs 64 bits.

</details>

## Related Problems

- [3976. Maximum Subarray Sum After Multiplier](/Leetcode/3976-maximum-subarray-sum-after-multiplier.html): also builds on Kadane's method for the best subarray.
- [4032. Longest Subarray With at Most K Distinct Prime Factors](/Leetcode/4032-longest-subarray-with-at-most-k-distinct-prime-factors.html): also breaks all elements into prime factors.
- [3927. Minimize Array Sum Using Divisible Replacements](/Leetcode/3927-minimize-array-sum-using-divisible-replacements.html): also works with divisors of the array elements.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
