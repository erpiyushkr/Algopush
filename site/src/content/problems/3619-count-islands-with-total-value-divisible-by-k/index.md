---
number: 3619
name: "Count Islands With Total Value Divisible by K"
title: "LeetCode 3619 | Count Islands With Total Value Divisible by K"
description: "Complete solutions for LeetCode 3619: Learn efficient island counting techniques using DFS, BFS, and iterative methods with detailed implementations."
level: "medium"
topics: ["Matrix", "Graphs"]
sourceTopics: ["Matrix", "DFS", "BFS", "Flood Fill"]
companies: ["Amazon", "Google", "Microsoft"]
leetcode: "https://leetcode.com/problems/count-islands-with-total-value-divisible-by-k/"
published: "2025-07-20"
updated: "2025-07-20"
image: "/Leetcode/Images/3619.png"
imageAlt: "Count Islands With Total Value Divisible by K visualization"
quick: {"ask": "Given an m x n `grid` and a positive integer `k`, count the islands whose total value is divisible by `k`.", "answer": "Recursively explore each island starting from unvisited land cells.", "insight": "Identifying connected components (islands) in a grid"}
recommended: 1
approaches: [{"heading": "Approach 1: Depth-First Search (DFS)", "name": "Depth-First Search", "note": "DFS", "time": "O(mn)", "space": "O(mn)"}, {"heading": "Approach 2: Breadth-First Search (BFS)", "name": "Breadth-First Search", "note": "BFS", "time": "O(mn)", "space": "O(mn)"}, {"heading": "Approach 3: Iterative DFS with Stack", "name": "Iterative DFS with Stack", "time": "O(mn)", "space": "O(mn)"}]
---

<aside class="tip">

**Pro Tip:** For grid problems with connectivity, always consider using DFS, BFS, or Union-Find. DFS is simpler for small grids, but BFS is safer for large grids to avoid stack overflow.

</aside>

## Problem Statement

Given an m x n matrix `grid` and a positive integer `k`, count the number of islands where:

1. An island is a group of positive integers (land) connected 4-directionally (up, down, left, right)
2. The total value of an island is the sum of all its land cells
3. The island count is incremented when total\_value % k == 0

<div class="cards">

<div class="card">

#### Example 1

**Input:** grid = \[\[0,2,1,0,0\],\[0,5,0,0,5\],\[0,0,1,0,0\],\[0,1,4,7,0\],\[0,2,0,0,8\]\], k = 5

**Output:** 2

Island sums: 1+5+1+1+4+7+2 = 21 (not divisible by 5), 5 = 5 (divisible), 8 = 8 (not divisible)

</div>

</div>

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/count-islands-with-total-value-divisible-by-k/)

</aside>

## Key Insight

The problem requires:

1. Identifying connected components (islands) in a grid
2. Calculating the sum of values for each island
3. Counting islands where the sum is divisible by k

<aside class="warning">

**Note:** Water cells (0) are not part of any island and should be skipped during traversal.

</aside>

## Approach 1: Depth-First Search (DFS)

Recursively explore each island starting from unvisited land cells.

### Algorithm Steps

1. Create a visited matrix to track visited cells
2. Iterate through each cell in the grid
3. If cell is land (value \> 0) and not visited:
   - Initialize sum to 0
   - Perform DFS to explore all connected land cells
   - Add current cell's value to sum
   - Mark cell as visited
   - Recursively visit all 4-directional neighbors
4. After DFS completes, check if sum % k == 0
5. If yes, increment island count

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(mn) | O(mn) |

Each cell is visited once. Space is used for visited matrix and recursion stack.

<!-- code: 1-dfs-solution -->

<aside class="note">

**Implementation Note:** DFS is concise but may cause stack overflow for large grids. Use iterative DFS or BFS for production systems.

</aside>

## Approach 2: Breadth-First Search (BFS)

Iteratively explore each island using a queue to avoid recursion depth issues.

### Algorithm Steps

1. Create a visited matrix to track visited cells
2. Iterate through each cell in the grid
3. If cell is land (value \> 0) and not visited:
   - Initialize sum to 0
   - Create a queue and add current cell
   - Mark cell as visited
   - While queue is not empty:
     - Dequeue a cell
     - Add its value to sum
     - Check all 4-directional neighbors
     - If neighbor is valid land cell, add to queue
4. After BFS completes, check if sum % k == 0
5. If yes, increment island count

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(mn) | O(mn) |

Same as DFS but avoids recursion stack limitations.

<!-- code: 2-bfs-solution -->

<aside class="note">

**Implementation Note:** BFS is iterative and avoids recursion depth issues, making it suitable for large grids (m\*n ≤ 10^5).

</aside>

## Approach 3: Iterative DFS with Stack

Implement DFS iteratively using a stack for better memory control.

### Algorithm Steps

1. Create a visited matrix to track visited cells
2. Iterate through each cell in the grid
3. If cell is land (value \> 0) and not visited:
   - Initialize sum to 0
   - Create a stack and push current cell
   - Mark cell as visited
   - While stack is not empty:
     - Pop a cell
     - Add its value to sum
     - Check all 4-directional neighbors
     - If neighbor is valid land cell, push to stack
4. After DFS completes, check if sum % k == 0
5. If yes, increment island count

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(mn) | O(mn) |

Same as BFS but uses stack instead of queue.

<!-- code: 3-iterative-dfs-solution -->

<aside class="note">

**Implementation Note:** Iterative DFS gives DFS-like traversal with BFS-like memory characteristics, avoiding recursion limits.

</aside>

## Approach Comparison

| Approach | Pros | Cons | Best For |
| --- | --- | --- | --- |
| Recursive DFS | Concise code, easy to understand | Stack overflow risk for large grids | Small grids (m,n \< 100) |
| BFS | No recursion limits, predictable memory | Slightly more code | Large grids (m\*n ≤ 10^5) |
| Iterative DFS | DFS traversal without recursion | Uses stack, memory similar to BFS | When DFS order is important |

<aside class="warning">

**Important:** For production systems, always prefer BFS or iterative DFS to avoid stack overflow exceptions.

</aside>

## Edge Cases and Testing

### 1. Single Cell Islands

```text
Input: [[5]], k = 5 → Output: 1
```

### 2. No Islands

```text
Input: [[0,0],[0,0]], k = 5 → Output: 0
```

### 3. All Cells Form One Island

```text
Input: [[3,3],[3,3]], k = 3 → Output: 1 (since 12%3==0)
```

### 4. Large Values

```text
Input: [[1000000]], k = 1000000 → Output: 1
```

<aside class="danger">

**Warning:** Always use long for sum calculations to prevent integer overflow with large values (up to 10^6 per cell).

</aside>

## Frequently Asked Questions

<details>
<summary>1. What defines an "island" in this problem?</summary>

An island is a group of positive integers (values \> 0) connected 4-directionally (up, down, left, right). Water cells (0) are not part of any island.

</details>

<details>
<summary>2. Why use visited matrix instead of modifying grid?</summary>

Modifying the grid might be acceptable in some cases, but using a visited matrix preserves input data and is cleaner for production code.

</details>

<details>
<summary>3. How to handle large sums that might overflow?</summary>

Use long (64-bit integer) for sum calculations since maximum sum could be 10^5 cells \* 10^6 value = 10^11, which fits in long but not in 32-bit int.

</details>

<details>
<summary>4. Can we use Union-Find for this problem?</summary>

Union-Find is possible but less efficient for this scenario since we need to compute the sum for each island. DFS/BFS are more straightforward.

</details>

<details>
<summary>5. Why are we using 4-directional instead of 8-directional?</summary>

The problem specifies 4-directional connectivity (horizontal and vertical). Diagonal connections are not considered.

</details>

<details>
<summary>6. How does BFS avoid stack overflow?</summary>

BFS uses a queue and iterative processing, avoiding deep recursion stacks that can cause overflow in large grids.

</details>

<details>
<summary>7. What is the maximum grid size we can handle?</summary>

With O(mn) space complexity, we can handle grids up to 10^5 cells (as per constraints). For larger grids, we'd need more optimized approaches.

</details>

<details>
<summary>8. Can we optimize the space further?</summary>

We could modify the grid to mark visited cells (e.g., set to 0 or negative), reducing space to O(1), but this alters input data.

</details>

<details>
<summary>9. How to handle k=1?</summary>

Since any integer mod 1 is 0, all islands would be counted. The solution naturally handles this case.

</details>

<details>
<summary>10. Why use directions array?</summary>

Using a directions array makes code cleaner and easier to modify if 8-directional movement is needed later.

</details>

<aside class="note">

**Final Insight:** This problem combines grid traversal with mathematical checks. Understanding flood fill algorithms is crucial for solving similar matrix connectivity problems efficiently.

</aside>

## Related Problems

- [73. Set Matrix Zeroes](/Leetcode/73-set-matrix-zeroes.html): mark rows and columns inside the matrix.
- [4076. Longest Resilient Subarray II](/Leetcode/4076-longest-resilient-subarray-ii.html): find subarrays with a divisibility rule.
- [4135. Minimum Steps to Target Cell](/Leetcode/4135-minimum-steps-to-target-cell.html): search a grid with BFS.
- [3387. Maximize Amount After Two Days of Conversions](/Leetcode/3387-maximize-amount-after-two-days-of-conversions.html): follow exchange rates through a graph.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
