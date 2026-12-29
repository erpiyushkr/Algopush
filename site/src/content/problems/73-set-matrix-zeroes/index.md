---
number: 73
name: "Set Matrix Zeroes"
title: "LeetCode 73 | Set Matrix Zeroes"
description: "LeetCode 73 solution: Efficient approaches to set matrix zeroes in-place including O(1) space optimization and various implementation methods."
level: "medium"
topics: ["Arrays", "Matrix"]
sourceTopics: ["Arrays", "Matrix", "In-place Operations"]
companies: ["Amazon", "Microsoft", "Facebook"]
leetcode: "https://leetcode.com/problems/set-matrix-zeroes/"
published: "2025-05-22"
updated: "2026-12-27"
image: "/Leetcode/Images/73.png"
imageAlt: "Set Matrix Zeroes Visualization"
quick: {"ask": "If a cell of the matrix is 0, set its whole row and its whole column to 0. Change the matrix itself, without returning a new one.", "answer": "Use the first row and the first column as markers. When you find a zero, write 0 at the top of its column and at the start of its row. Then clear every inner cell that has a marker, and clear the first column and first row last.", "insight": "A marked row or column must become zero anyway, so a marker never destroys a value you still need."}
recommended: 3
player: "grid"
approaches: [{"heading": "Approach 1: Brute Force (O(mn) Space)", "name": "Brute Force", "note": "O(mn) Space", "time": "O(mn(m + n))", "space": "O(mn)"}, {"heading": "Approach 2: Linear Space (O(m + n))", "name": "Linear Space", "note": "O(m + n)", "time": "O(mn)", "space": "O(m + n)"}, {"heading": "Approach 3: Optimal In-Place (O(1) Space)", "name": "Optimal In-Place", "note": "O(1) Space", "time": "O(mn)", "space": "O(1)"}]
---

## Problem Statement

Given an m x n integer matrix, set entire row and column to zeros if an element is 0. Must be done in-place.

### Example 1

```text
Input: [[1,1,1],[1,0,1],[1,1,1]] → Output: [[1,0,1],[0,0,0],[1,0,1]]
```

### Example 2

```text
Input: [[0,1,2,0],[3,4,5,2],[1,3,1,5]] → Output: [[0,0,0,0],[0,4,5,0],[0,3,1,0]]
```

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/set-matrix-zeroes/)

</aside>

## Approach 1: Brute Force (O(mn) Space)

### Intuition

Use additional matrix to track zero positions, then update original matrix.

If you cleared cells while still searching, the new zeros would look like original ones, and the whole matrix could turn to zero. A separate matrix of marks keeps searching and clearing apart.

### Algorithm Steps

1. Create copy of original matrix
2. Mark zeros in copy based on original matrix
3. Update original matrix using copy

### Pseudocode

```text
copy = m x n grid of "no"
for each cell (i, j):
    if matrix[i][j] is 0:
        mark all of row i in copy
        mark all of column j in copy
for each cell (i, j):
    if copy[i][j] is marked:
        matrix[i][j] = 0
```

<!-- code: 1-brute-force-approach -->

### Complexity

- **Time:** O(mn(m + n)) in the worst case. Every zero marks a full row and a full column again.
- **Space:** O(mn). The marks need as many cells as the matrix.

### Advantages

- Easy to write, and hard to get wrong.
- Useful for checking a faster solution.

### Limitations

<aside class="warning">

**Drawback:** Uses O(mn) space which is prohibited by problem constraints for optimal solutions.

</aside>

## Approach 2: Linear Space (O(m + n))

### Intuition

Use separate arrays to track rows and columns containing zeros.

You do not need a mark for every cell. A cell becomes zero only if its row or its column contains a zero, so one yes-or-no value for each row and each column is enough.

### Algorithm Steps

1. Create one list for the rows and one for the columns, all set to false
2. Go through the matrix and, for each zero, set its row and its column to true
3. Go through the matrix again and clear each cell whose row or column is true

### Pseudocode

```text
rows = m times "no", cols = n times "no"
for each cell (i, j):
    if matrix[i][j] is 0:
        rows[i] = cols[j] = "yes"
for each cell (i, j):
    if rows[i] or cols[j] is "yes":
        matrix[i][j] = 0
```

<!-- code: 2-linear-space-solution -->

### Complexity

- **Time:** O(mn). The matrix is read twice, whatever it contains.
- **Space:** O(m + n). One value per row and one per column.

### Advantages

- As fast as the best solution, and the easiest one to explain.
- A good first answer in an interview.

### Limitations

<aside class="warning">

**Limitation:** Still uses O(m + n) space which doesn't meet follow-up requirements.

</aside>

## Approach 3: Optimal In-Place (O(1) Space)

### Intuition

Use first row and column as markers, with special handling for first row/column.

These two lines of the matrix take over the job of the lists in approach 2, so no new list is needed. The corner cell belongs to both lines. That is why one extra variable, `firstRow`, remembers if the first row had a zero of its own.

### Algorithm Steps

1. Go through the matrix. For each zero, write 0 at the top of its column
2. If the zero is in the first row, set `firstRow` to true. Otherwise write 0 at the start of its row
3. Go through the inner cells, without the first row and column. Clear a cell if one of its two markers is 0
4. If the corner is 0, clear the first column
5. If `firstRow` is true, clear the first row

### Pseudocode

```text
firstRow = false
for each cell (i, j):
    if matrix[i][j] is 0:
        matrix[0][j] = 0
        if i is 0: firstRow = true
        else: matrix[i][0] = 0
for each cell (i, j) with i >= 1 and j >= 1:
    if matrix[i][0] is 0 or matrix[0][j] is 0:
        matrix[i][j] = 0
if matrix[0][0] is 0: clear the first column
if firstRow: clear the first row
```

<!-- code: 3-constant-space-solution -->

### Complexity

- **Time:** O(mn). Two passes over the matrix, plus one row and one column.
- **Space:** O(1). One extra variable, however large the matrix is.

### Advantages

<aside class="tip">

**Optimization:** Achieves O(1) space by reusing matrix's first row/column as markers.

</aside>

### Limitations

- The order matters. The first row and the first column must be cleared last.
- Harder to explain than approach 2, so it is easier to make a mistake.

## Approach Comparison

| Approach | Time | Space | Readability | Optimal |
| --- | --- | --- | --- | --- |
| Brute Force | O(mn(m + n)) | O(mn) | Simple | ❌ |
| Linear Space | O(mn) | O(m + n) | Good | ❌ |
| Constant Space | O(mn) | O(1) | Complex | ✅ |

<aside class="warning">

**Important:** Optimal approach requires careful handling of first row/column edge cases.

</aside>

## Walkthrough of the Constant Space Method

Take `[[1,2,0],[4,0,6],[7,8,9]]`. It has a zero in the first row and one in the middle.

| Phase | Row 0 | Row 1 | Row 2 |
| --- | --- | --- | --- |
| Start | 1 2 0 | 4 0 6 | 7 8 9 |
| Set the markers | 1 0 0 | 0 0 6 | 7 8 9 |
| Clear the inner cells | 1 0 0 | 0 0 0 | 7 0 0 |
| First column: nothing to do | 1 0 0 | 0 0 0 | 7 0 0 |
| First row had a zero: clear it | 0 0 0 | 0 0 0 | 7 0 0 |

The value 7 survives, because neither row 2 nor column 0 contained a zero.

## Why This Works

A marker is only written into a row or column that has to become zero anyway. So the markers never destroy a value that is still needed. The corner cell belongs to the first row and the first column at the same time, which is why one extra variable is necessary.

## Common Mistake: Clearing the first row too early

The first row stores the column markers. If you fill it with zeros before the inner cells are done, every column looks marked and the whole matrix becomes zero.

## Edge Cases

### 1. Zero in First Row/Column

```text
Input: [[0,1],[1,1]] → Output: [[0,0],[0,1]]
```

### 2. Matrix with No Zeros

```text
Input: [[1,2],[3,4]] → Output: [[1,2],[3,4]]
```

### 3. All Elements Zero

```text
Input: [[0,0],[0,0]] → Output: [[0,0],[0,0]]
```

<aside class="tip">

**Testing Tip:** Always verify cases where first row/column contains zeros initially.

</aside>

## Frequently Asked Questions

<details>
<summary>Why not use O(mn) space approach?</summary>

For large matrices (200x200), it would require 40,000 storage units which is memory inefficient.

</details>

<details>
<summary>How does the optimal approach handle overlapping zeros?</summary>

Markers are set first before modification, preventing interference with subsequent zero detection.

</details>

<details>
<summary>Why separate handling for first row/column?</summary>

The first row/column serve as markers and need special treatment to avoid overwriting marker information.

</details>

<details>
<summary>Can we use boolean variables instead of markers?</summary>

Yes, but requires additional variables for first row/column state tracking as shown in the optimal approach.

</details>

<details>
<summary>What if a zero appears in marker row/column?</summary>

It's handled naturally through the marker system - zeros in markers will trigger corresponding row/column clears.

</details>

<details>
<summary>How to handle negative numbers?</summary>

Marker system works regardless of values since we only care about zero positions.

</details>

<details>
<summary>Why process inner matrix first?</summary>

To prevent marker row/column modification from affecting inner matrix processing.

</details>

<details>
<summary>Can this be extended to 3D matrices?</summary>

Yes, but would require more complex marker tracking across multiple dimensions.

</details>

<details>
<summary>What's the time complexity?</summary>

O(mn) for the linear space and constant space approaches. The brute force approach needs up to O(mn(m + n)), because it marks a full row and column for every zero.

</details>

<details>
<summary>How to verify in-place modification?</summary>

Check that matrix reference remains same, only element values change.

</details>

<details>
<summary>Why not use separate marker values?</summary>

Problem constraints allow any integer values, so special markers could conflict with existing values.

</details>

<details>
<summary>What if matrix is empty?</summary>

Constraints guarantee 1 \<= m, n \<=200, so empty matrix isn't possible.

</details>

<aside class="note">

**Final Recommendation:** The optimal in-place approach provides the best space efficiency while maintaining O(mn) time complexity.

</aside>

## Related Problems

- [3546. Equal Sum Grid Partition I](/Leetcode/3546-equal-sum-grid-partition-i.html): cut a grid with row and column sums.
- [3537. Fill a Special Grid](/Leetcode/3537-fill-a-special-grid.html): fill a grid quadrant by quadrant.
- [3619. Count Islands With Total Value Divisible by K](/Leetcode/3619-count-islands-with-total-value-divisible-by-k.html): sum up islands with a grid search.
- [3882. Minimum XOR Path in a Grid](/Leetcode/3882-minimum-xor-path-in-a-grid.html): track every reachable XOR value in a grid.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
