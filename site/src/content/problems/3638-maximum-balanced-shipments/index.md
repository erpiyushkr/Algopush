---
number: 3638
name: "Maximum Balanced Shipments"
title: "LeetCode 3638: Maximum Balanced Shipments | O(n) Solutions | Algopush"
description: "Solve LeetCode 3638 with greedy, DP & monotonic stack approaches. Detailed explanations, code implementations, and 12 FAQs for maximum balanced shipments."
level: "medium"
topics: ["Arrays", "Greedy", "Dynamic Programming", "Monotonic Stack"]
sourceTopics: ["Arrays", "Greedy", "Dynamic Programming", "Monotonic Stack"]
companies: ["Amazon", "Google", "Microsoft"]
leetcode: "https://leetcode.com/problems/maximum-balanced-shipments/"
published: "2025-08-03"
updated: "2026-12-26"
image: "/Leetcode/Images/3638.png"
imageAlt: "Maximum Balanced Shipments visualization"
quick: {"ask": "A shipment is a run of neighbouring parcels. It is balanced if its last parcel is lighter than its heaviest one. Return the largest number of balanced shipments that do not overlap.", "answer": "Close a shipment the moment it becomes balanced. That leaves as many parcels as possible for later shipments:", "insight": "Short shipments are better - a shipment of size 2 is easiest to balance"}
recommended: 2
approaches: [{"heading": "Memoized Search (Slow for Large Inputs)", "name": "Memoized Search", "note": "Slow for Large Inputs", "time": "O(n<sup>2</sup>)", "space": "O(n)"}, {"heading": "Greedy Approach (Optimal O(n) Solution)", "name": "Greedy Approach", "note": "Optimal O(n) Solution", "time": "O(n)", "space": "O(1)"}, {"heading": "Dynamic Programming with Monotonic Stack", "name": "Dynamic Programming with Monotonic Stack", "time": "O(n)", "space": "O(n)"}]
---

<aside class="tip">

**Pro Tip:** For contiguous subarray problems, consider greedy approaches first - they often provide efficient solutions with O(n) complexity.

</aside>

## Problem Statement

Given an integer array `weight` of length `n`, representing parcel weights:

- A **shipment** is a contiguous subarray of parcels
- A shipment is **balanced** if the last parcel's weight is strictly less than the maximum weight in that shipment
- Select non-overlapping balanced shipments such that each parcel is in at most one shipment

Return the **maximum number** of balanced shipments that can be formed.

<div class="cards">

<div class="card">

#### Example 1

**Input:** weight = \[2,5,1,4,3\]

**Output:** 2

**Explanation:** Shipment 1: \[2,5,1\] → max=5, last=1 (1\<5)<br>Shipment 2: \[4,3\] → max=4, last=3 (3\<4)

</div>

<div class="card">

#### Example 2

**Input:** weight = \[4,4\]

**Output:** 0

**Explanation:** \[4,4\] → last=4 not \< 4<br>\[4\] → last=4 not \< 4 (invalid)

</div>

<div class="card">

#### Example 3

**Input:** weight = \[10,1,2,3,4,5\]

**Output:** 1

**Explanation:** \[10,1\] is balanced because 1 \< 10.<br>The remaining parcels \[2,3,4,5\] are increasing, so no shipment inside them can end below its maximum.

</div>

</div>

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/maximum-balanced-shipments/)

</aside>

## Key Insight

The optimal solution leverages these observations:

1. Short shipments are better - a shipment of size 2 is easiest to balance
2. We can always form a balanced shipment with two parcels if the second is smaller than the first
3. A shipment first becomes balanced at the first parcel that is lighter than the maximum so far
4. Greedy approach works: scan from the left and close a shipment as soon as it becomes balanced

<aside class="warning">

**Important:** The constraint (last element \< max element) means single-element shipments are never valid since max = last.

</aside>

## Memoized Search (Slow for Large Inputs)

Try every possible shipment from every start, and cache the best count for each start:

### Algorithm Steps

1. Use recursion to explore all possible shipment partitions
2. At each position, try forming shipments of length 2 to remaining length
3. Check if shipment is balanced (last element \< max in shipment)
4. Track the maximum count of balanced shipments

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n<sup>2</sup>) | O(n) |

<!-- code: 1-brute-force-solution-tle -->

<aside class="danger">

**Warning:** This solution is quadratic, so it is too slow when n is around 10^5. The recursion can also be n levels deep.

</aside>

## Greedy Approach (Optimal O(n) Solution)

Close a shipment the moment it becomes balanced. That leaves as many parcels as possible for later shipments:

### Algorithm Steps

1. Traverse parcels from left to right, tracking the maximum weight of the current shipment
2. If the current parcel is lighter than that maximum, the shipment ending here is balanced:
   - Count it
   - Reset the maximum so the next parcel starts a new shipment
3. Otherwise, update the maximum and continue

### Why This Works

Take any optimal answer and look at its first shipment. The greedy shipment ends at the earliest index where a balanced shipment can end, so it never ends later. Swapping it in keeps the count the same and leaves the rest untouched. Repeating the argument shows greedy is optimal.

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(1) |

<!-- code: 2-greedy-solution-optimal -->

<aside class="note">

**Efficiency:** This solution processes each parcel exactly once, achieving optimal O(n) time complexity.

</aside>

## Dynamic Programming with Monotonic Stack

This advanced approach uses DP and monotonic stack for optimal partition:

### Algorithm Steps

1. Precompute previous greater elements using monotonic stack
2. Define dp\[i\] = max shipments for weights\[0..i\]
3. For each parcel:
   - Option 1: Skip current parcel → dp\[i\] = dp\[i-1\]
   - Option 2: Form shipment ending at i if valid
4. Use stack to find valid starting points for shipments

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(n) |

<!-- code: 3-dp-with-monotonic-stack -->

<aside class="note">

**Advanced Technique:** This approach is useful for related problems like "Largest Rectangle in Histogram" and "Maximal Rectangle".

</aside>

## Edge Cases and Testing

### 1. All Increasing Sequence

```text
Input: [1,2,3,4,5] → Output: 0
Explanation: Each shipment would have last element > previous max
```

### 2. All Decreasing Sequence

```text
Input: [5,4,3,2,1] → Output: 2
Explanation: Shipments: [5,4], [3,2] → both valid
```

### 3. Mixed Sequence

```text
Input: [3,1,4,2,5] → Output: 2
Explanation: Shipments: [3,1], [4,2] → both valid
```

### 4. Single Element

```text
Input: [7] → Output: 0
Explanation: Single parcel shipments are invalid
```

### 5. All Equal Values

```text
Input: [8,8,8,8] → Output: 0
Explanation: Last element never less than max
```

<aside class="warning">

**Testing Tip:** Always test with sequences that have multiple valid shipment possibilities to ensure your solution finds the maximum count.

</aside>

## Detailed Explanation of Greedy Approach

Tracing weight = \[2,5,1,4,3\]:

<div class="cards">

<div class="card">

#### Step 1

weight=2, currentMax=0<br>Open a shipment: currentMax = 2

</div>

<div class="card">

#### Step 2

weight=5, currentMax=2<br>Not lighter: currentMax = 5

</div>

<div class="card">

#### Step 3

weight=1 \< 5 → balanced<br>Close \[2,5,1\], count = 1, reset

</div>

<div class="card">

#### Step 4

weight=4, currentMax=0<br>Open a new shipment: currentMax = 4

</div>

<div class="card">

#### Step 5

weight=3 \< 4 → balanced<br>Close \[4,3\], count = 2, reset

</div>

<div class="card">

#### Result

Two balanced shipments: \[2,5,1\] and \[4,3\]

</div>

</div>

1. **Local Optimality:** Forming a shipment as soon as possible allows remaining parcels to form more shipments
2. **Invariant Maintenance:** By resetting currentMax at each shipment start, we ensure condition validity
3. **Termination Condition:** We close a shipment at the first parcel that is lighter than its maximum

<aside class="tip">

**Why greedy works:** The problem has optimal substructure - the best solution for n parcels contains optimal solutions for subarrays.

</aside>

## FAQs

<details>
<summary>1. Why can't single-parcel shipments be balanced?</summary>

For a single parcel, the last element is the only element and equals the maximum weight. The problem requires the last element to be **strictly less** than the maximum, so single parcels never satisfy the condition.

</details>

<details>
<summary>2. What's the minimum size of a balanced shipment?</summary>

The smallest possible balanced shipment has 2 parcels, where the second parcel is smaller than the first. Example: \[5,3\] → max=5, last=3\<5 → valid.

</details>

<details>
<summary>3. Can a shipment have more than 2 parcels?</summary>

Yes, shipments can be any size ≥2 as long as the last parcel is strictly less than the maximum weight in that shipment. Example: \[10,8,12,9\] → max=12, last=9\<12 → valid.

</details>

<details>
<summary>4. How does the greedy approach maximize shipment count?</summary>

By closing a shipment as soon as it is balanced, we leave the most parcels for later shipments. Extending a balanced shipment never helps, because it still counts only once.

</details>

<details>
<summary>5. What's the worst-case scenario for the greedy approach?</summary>

Strictly increasing sequences: \[1,2,3,4\] → no valid shipments. The algorithm correctly returns 0 in this case.

</details>

<details>
<summary>6. When would you use DP over greedy?</summary>

DP is useful when shipments have complex constraints or when we need to consider multiple possibilities at each position. For this problem, greedy suffices and is more efficient.

</details>

<details>
<summary>7. Can parcels be skipped between shipments?</summary>

Yes, the problem allows parcels to remain unshipped. We only count balanced shipments formed from contiguous subarrays.

</details>

<details>
<summary>8. What's the time complexity of the optimal solution?</summary>

The greedy approach runs in O(n) time since each parcel is processed exactly once. The DP approach also runs in O(n) time with monotonic stack optimization.

</details>

<details>
<summary>9. How do you handle duplicate weights?</summary>

Duplicate weights make balanced shipments harder to form since the condition requires **strictly less**. Example: \[4,4\] is invalid because 4 is not \< 4.

</details>

<details>
<summary>10. Can this problem be solved with divide and conquer?</summary>

While possible, divide and conquer would likely be less efficient (O(n log n)) and more complex than the greedy O(n) solution.

</details>

<details>
<summary>11. How would you modify the solution to maximize total weight shipped?</summary>

This would become a knapsack-style problem. We'd need DP where dp\[i\] stores max weight shipped up to i, considering different shipment partitions.

</details>

<details>
<summary>12. What real-world applications does this problem have?</summary>

This models logistics optimization where shipments must meet weight distribution constraints. Similar algorithms are used in inventory management and cargo loading systems.

</details>

## Related Problems

- [3542. Minimum Operations to Convert All Elements to Zero](/Leetcode/3542-minimum-operations-to-convert-all-elements-to-zero.html): group equal values with a monotonic stack.
- [3637. Trionic Array I](/Leetcode/3637-trionic-array.html): recognise a rise, fall and rise pattern.
- [4012. Count of Unfinished Tasks After Each Shift](/Leetcode/4012-count-of-unfinished-tasks-after-each-shift.html): binary search on prefix sums.
- [2110. Number of Smooth Descent Periods of a Stock](/Leetcode/2110-smooth-descent-periods.html): count falling runs of prices.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
