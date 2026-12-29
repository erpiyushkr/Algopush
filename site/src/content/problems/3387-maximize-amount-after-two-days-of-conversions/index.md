---
number: 3387
name: "Maximize Amount After Two Days of Conversions"
title: "LeetCode 3387 | Maximize Amount After Two Days of Conversions"
description: "Solve the currency conversion maximization problem using Floyd-Warshall algorithm. Complete solutions in C++, Java, and Python."
level: "medium"
topics: ["Graphs", "Dynamic Programming"]
sourceTopics: ["Graph Theory", "Dynamic Programming", "Floyd-Warshall"]
companies: ["Google", "Bloomberg", "Stripe"]
leetcode: "https://leetcode.com/problems/maximize-amount-after-two-days-of-conversions/"
published: "2025-05-03"
updated: "2026-12-26"
image: "/Leetcode/Images/3387.png"
imageAlt: "Maximize Amount After Two Days of Conversions"
quick: {"ask": "You are given an initial currency and exchange rates for two consecutive days. The task is to maximize the amount of initial currency after performing any number of conversions on both days, using the respective day's exchange rates.", "answer": "Use Floyd-Warshall to compute all-pairs maximum exchange rates for both days."}
recommended: 2
approaches: [{"heading": "Approach 1: Brute Force", "name": "Brute Force", "time": "O(n^k)", "space": "O(n)"}, {"heading": "Approach 2: Floyd-Warshall Algorithm (Optimal)", "name": "Floyd-Warshall Algorithm", "note": "Optimal", "time": "O(V^3)", "space": "O(V^2)"}]
---

<aside class="tip">

**Pro Tip:** This problem requires understanding of graph algorithms and dynamic programming. The optimal solution using Floyd-Warshall runs in O(V^3) time where V is the number of currencies.

</aside>

## Problem Statement

You are given an initial currency and exchange rates for two consecutive days. The task is to maximize the amount of initial currency after performing any number of conversions on both days, using the respective day's exchange rates.

### Example 1

```text
Input:
initialCurrency = "EUR"
pairs1 = [["EUR", "USD"], ["USD", "JPY"]]
rates1 = [2.0, 3.0]
pairs2 = [["JPY", "USD"], ["USD", "CHF"], ["CHF", "EUR"]]
rates2 = [4.0, 5.0, 6.0]

Output: 720.00000
```

### Example 2

```text
Input:
initialCurrency = "NGN"
pairs1 = [["NGN", "EUR"]]
rates1 = [9.0]
pairs2 = [["NGN", "EUR"]]
rates2 = [6.0]

Output: 1.50000
```

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/maximize-amount-after-two-days-of-conversions/)

</aside>

## Approach 1: Brute Force

Calculate all possible conversion paths for both days and find the maximum amount.

### Algorithm Steps

1. Build graphs for Day 1 and Day 2 exchange rates
2. Calculate all possible conversion paths for Day 1
3. For each Day 1 result, calculate conversions for Day 2
4. Track the maximum amount of initial currency

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n^k) | O(n) |

## Approach 2: Floyd-Warshall Algorithm (Optimal)

Use Floyd-Warshall to compute all-pairs maximum exchange rates for both days.

### Algorithm Steps

1. Build adjacency lists for Day 1 and Day 2
2. Apply Floyd-Warshall to compute maximum rates between all currency pairs
3. Calculate all reachable amounts on Day 1
4. Use Day 2 rates to determine final maximum amount

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(V^3) | O(V^2) |

<!-- code: 1-floyd-warshall-solution -->

<aside class="note">

**Implementation Note:** The Floyd-Warshall approach efficiently computes all possible conversion paths by dynamically updating the maximum exchange rates between all currency pairs. This avoids the exponential complexity of the brute force method.

</aside>

## Comparison of Approaches

| Approach | Time Complexity | Space Complexity | When to Use | Pros | Cons |
| --- | --- | --- | --- | --- | --- |
| Brute Force | O(n^k) | O(n) | Small input sizes | Simple to implement | Exponential time complexity |
| Floyd-Warshall | O(V^3) | O(V^2) | Optimal solution | Efficient for all currency pairs | Higher space complexity |

<aside class="note">

**Interview Tip:** While explaining the Floyd-Warshall solution, emphasize how it efficiently computes all-pairs shortest paths (or in this case, maximum exchange rates) by dynamic programming, avoiding redundant calculations.

</aside>

## Edge Cases and Special Considerations

When implementing solutions for this problem, consider these edge cases:

### 1. No Conversion Possible

<pre><code><b>Input:</b> initialCurrency = "USD", pairs1 = [["EUR", "GBP"]], rates1 = [1.2], 
pairs2 = [["JPY", "AUD"]], rates2 = [1.5]
<b>Output:</b> 1.0
<b>Explanation:</b> No path exists to convert USD to other currencies and back.</code></pre>

### 2. Single Currency

<pre><code><b>Input:</b> initialCurrency = "USD", pairs1 = [], rates1 = [], pairs2 = [], rates2 = []
<b>Output:</b> 1.0
<b>Explanation:</b> No conversions possible, amount remains the same.</code></pre>

### 3. Circular Conversions

```text
Input: initialCurrency = "USD", pairs1 = [["USD", "EUR"], ["EUR", "GBP"], ["GBP", "USD"]], 
rates1 = [2.0, 0.5, 1.0], pairs2 = [["USD", "EUR"], ["EUR", "GBP"], ["GBP", "USD"]], 
rates2 = [2.0, 0.5, 1.0]
Output: 1.0
Explanation: The rates are consistent and identical on both days, so every round trip returns the original amount.
```

<aside class="warning">

**Important:** Always test your solution with these edge cases to ensure correctness. The examples demonstrate how different conversion paths can affect the final amount.

</aside>

## Visualization

<aside class="note">

The Floyd-Warshall algorithm works by progressively improving estimates on the maximum exchange rate between currencies:

1. **Initialization:** Direct exchange rates between connected currencies
2. **Iteration:** For each intermediate currency k, update rates between i and j if i→k→j is better
3. **Result:** Matrix of maximum exchange rates between all currency pairs

This dynamic programming approach efficiently captures all possible conversion paths.

</aside>

## Frequently Asked Questions

<details>
<summary>1. Why use Floyd-Warshall instead of Dijkstra's algorithm?</summary>

Floyd-Warshall computes all-pairs maximum rates in O(V^3) time, which is more efficient than running Dijkstra's (O(V^2)) for each currency. It's particularly suited when we need maximum rates between all pairs, not just from a single source.

</details>

<details>
<summary>2. How does the algorithm handle reciprocal rates?</summary>

The graph construction includes both directions with reciprocal rates (e.g., if USD→EUR = 2.0, then EUR→USD = 0.5). This ensures the conversion works both ways with mathematically correct rates.

</details>

<details>
<summary>3. What's the significance of initializing diagonal elements to 1.0?</summary>

The diagonal (currency to itself) is set to 1.0 because converting a currency to itself should yield the same amount (no change). This is crucial for the dynamic programming approach to work correctly.

</details>

<details>
<summary>4. Can negative exchange rates be handled?</summary>

This problem assumes positive exchange rates. Negative rates would require different algorithms (like Bellman-Ford for detecting negative cycles) and have different economic implications.

</details>

<details>
<summary>5. How would you modify this for more than two days?</summary>

For n days, you would apply the Floyd-Warshall algorithm sequentially for each day's rates, using the previous day's result as input to the next. The complexity would be O(nV^3).

</details>

<details>
<summary>6. What optimizations are possible for sparse graphs?</summary>

For sparse graphs (few currency pairs), Johnson's algorithm (O(V^2 log V + VE)) might be more efficient, though Floyd-Warshall is often preferred for its simplicity and small constant factors.

</details>

<details>
<summary>7. How does this compare to matrix exponentiation methods?</summary>

Matrix exponentiation can also solve all-pairs problems but is less intuitive for this specific case. Floyd-Warshall's dynamic programming approach is more straightforward for currency conversion scenarios.

</details>

<details>
<summary>8. What's the practical limit for the number of currencies?</summary>

With V=100 currencies, Floyd-Warshall's O(V^3) = 1,000,000 operations is manageable. For V=1000 (1 billion operations), you might need optimizations or parallel processing.

</details>

<details>
<summary>9. How would you handle floating-point precision issues?</summary>

For very small/large rates, use logarithms to convert multiplications to additions, reducing floating-point errors. Alternatively, use arbitrary-precision arithmetic libraries if precision is critical.

</details>

<details>
<summary>10. Can this be adapted for cryptocurrency arbitrage?</summary>

Yes, by looking for cycles where the product of exchange rates is \>1 (profit). The same Floyd-Warshall approach can detect such opportunities by checking diagonal entries after log transformation.

</details>

<aside class="note">

**Final Thoughts:** This problem demonstrates how graph algorithms can model real-world financial scenarios. The Floyd-Warshall solution provides an elegant way to maximize currency conversions while avoiding exponential complexity.

</aside>

## Related Problems

- [3970. Shortest Path With At Most K Consecutive Identical Characters](/Leetcode/3970-shortest-path-with-at-most-k-consecutive-identical-characters.html): find a shortest path with a streak limit.
- [3619. Count Islands With Total Value Divisible by K](/Leetcode/3619-count-islands-with-total-value-divisible-by-k.html): sum up islands with a grid search.
- [4085. Find Root of a Colored Tree](/Leetcode/4085-find-root-of-a-colored-tree.html): restore parents from a tree.
- [1. Two Sum](/Leetcode/1-two-sum.html): find a pair with a hash table.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
