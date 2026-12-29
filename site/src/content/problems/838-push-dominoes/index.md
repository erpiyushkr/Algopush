---
number: 838
name: "Push Dominoes"
title: "LeetCode 838 | Push Dominoes | Algopush"
description: "Master LeetCode 838 Push Dominoes with two efficient approaches: Force Propagation and BFS Simulation. Complete solutions in C++, Java, and Python."
level: "medium"
topics: ["Two Pointers", "Simulation", "Graphs"]
sourceTopics: ["Two Pointers", "Simulation", "BFS"]
companies: ["Google", "Amazon", "Microsoft"]
leetcode: "https://leetcode.com/problems/push-dominoes/"
published: "2025-05-02"
updated: "2025-05-02"
image: "/Leetcode/Images/838.png"
imageAlt: "Push Dominoes"
quick: {"ask": "There are n dominoes in a line, and we place each domino vertically upright. Return the final state after all forces propagate.", "answer": "Calculate net forces acting on each domino by traversing left-to-right (for 'R' forces) and right-to-left (for 'L' forces)."}
recommended: 1
approaches: [{"heading": "Approach 1: Force Propagation (Optimal)", "name": "Force Propagation", "note": "Optimal", "time": "O(n)", "space": "O(n)"}, {"heading": "Approach 2: BFS Simulation", "name": "BFS Simulation", "time": "O(n)", "space": "O(n)"}]
---

<aside class="tip">

**Pro Tip:** This problem requires understanding force propagation in both directions. The optimal solution runs in O(n) time with O(n) space.

</aside>

## Problem Statement

There are n dominoes in a line, and we place each domino vertically upright. We push some dominoes either left ('L') or right ('R'), while others remain standing ('.'). Return the final state after all forces propagate.

### Example 1

```text
Input: dominoes = "RR.L"
Output: "RR.L"
Explanation: The first domino expends no additional force on the second domino.
```

### Example 2

```text
Input: dominoes = ".L.R...LR..L.."
Output: "LL.RR.LLRRLL.."
```

<aside class="note">

**Problem Link:** [View on LeetCode ↗](https://leetcode.com/problems/push-dominoes/)

</aside>

## Approach 1: Force Propagation (Optimal)

Calculate net forces acting on each domino by traversing left-to-right (for 'R' forces) and right-to-left (for 'L' forces).

### Algorithm Steps

1. Initialize a force array with zeros
2. Left-to-right pass: Calculate rightward forces (decreasing by 1 each step)
3. Right-to-left pass: Calculate leftward forces (decreasing by 1 each step)
4. Determine final state based on net force at each position

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(n) |

<!-- code: 1-force-propagation-solution -->

<aside class="note">

**Implementation Note:** The force propagation approach is elegant because it processes the dominoes in two passes (left-to-right and right-to-left), then combines the results. This avoids the need for complex simulation while maintaining optimal time complexity.

</aside>

## Approach 2: BFS Simulation

Simulate the domino effect using BFS to process forces level by level (second by second).

### Algorithm Steps

1. Initialize a queue with all initially pushed dominoes
2. Process dominoes level by level, tracking time of impact
3. For each domino, push adjacent dominoes if not already falling
4. Handle collisions where forces meet

### Complexity Analysis

| Time Complexity | Space Complexity |
| --- | --- |
| O(n) | O(n) |

<!-- code: 2-bfs-simulation-solution -->

<aside class="tip">

**When to Use BFS:** The BFS approach is particularly useful when you need to simulate the domino effect step-by-step. It's more intuitive for understanding the propagation process but has the same time complexity as the force propagation method.

</aside>

## Comparison of Approaches

| Approach | Time Complexity | Space Complexity | When to Use | Pros | Cons |
| --- | --- | --- | --- | --- | --- |
| Force Propagation | O(n) | O(n) | Optimal solution, clean implementation | Elegant two-pass solution, easy to understand | Less intuitive than simulation |
| BFS Simulation | O(n) | O(n) | When simulation is preferred | More intuitive, models physical process | Slightly more complex implementation |

<aside class="note">

**Interview Tip:** While both approaches are valid, interviewers often appreciate candidates who can explain multiple solutions and discuss their trade-offs. The force propagation method is usually preferred for its elegance.

</aside>

## Edge Cases and Special Considerations

When implementing solutions for this problem, it's crucial to consider various edge cases that might affect the correctness of your code:

### 1. All Dominoes Standing

<pre><code><b>Input:</b> "....."
<b>Output:</b> "....."
<b>Explanation:</b> No forces are applied, all dominoes remain standing.</code></pre>

### 2. All Dominoes Pushed Right

<pre><code><b>Input:</b> "RRRRR"
<b>Output:</b> "RRRRR"
<b>Explanation:</b> All dominoes are already falling to the right.</code></pre>

### 3. All Dominoes Pushed Left

<pre><code><b>Input:</b> "LLLLL"
<b>Output:</b> "LLLLL"
<b>Explanation:</b> All dominoes are already falling to the left.</code></pre>

### 4. Alternating Forces

<pre><code><b>Input:</b> "R.L.R"
<b>Output:</b> "R.L.R"
<b>Explanation:</b> Forces cancel each other in the middle.</code></pre>

### 5. Complex Force Interactions

<pre><code><b>Input:</b> ".L.R...LR..L.."
<b>Output:</b> "LL.RR.LLRRLL.."
<b>Explanation:</b> Demonstrates multiple force interactions.</code></pre>

<aside class="warning">

**Important:** Always test your solution with these edge cases to ensure correctness. The examples above demonstrate how subtle force interactions can affect your results.

</aside>

## Visualization

<aside class="note">

The steps below demonstrates how forces propagate through the dominoes:

1. **Initial state:** .L.R...LR..L..
2. **After 1 second:** LL.RR.LLRRLL..
3. **Final state:** LL.RR.LLRRLL..

Notice how forces cancel each other when they meet at the same time.

</aside>

## Frequently Asked Questions

<details>
<summary>1. Why does the force propagation approach work?</summary>

It calculates net forces by considering both left and right influences separately then combining them, similar to how physical forces interact. The rightward pass captures all 'R' forces diminishing over distance, while the leftward pass does the same for 'L' forces.

</details>

<details>
<summary>2. How does the BFS approach handle collisions?</summary>

When two forces meet at the same time (same BFS level), the domino remains upright ('.') due to balanced forces. The BFS naturally processes all dominoes at each time step before moving to the next step.

</details>

<details>
<summary>3. What's the intuition behind the force values decreasing by 1?</summary>

It represents how force diminishes with distance from the original push (like real physics). Each domino further from the initial push receives less force, captured by decrementing the force value by 1 for each position away.

</details>

<details>
<summary>4. Can this be solved with constant space?</summary>

No, we need O(n) space to track intermediate states or forces. Both approaches require additional storage - the force array in the first approach and the queue/time arrays in the BFS approach.

</details>

<details>
<summary>5. How would you handle circular domino arrangements?</summary>

This problem assumes linear arrangement. Circular would require modulo arithmetic on indices and special handling for forces that wrap around. The force propagation approach would need to be adjusted to account for circular dependencies.

</details>

<details>
<summary>6. What's the worst-case scenario for BFS?</summary>

When dominoes alternate (R.L.R.L), requiring O(n) levels. However, since each domino is processed exactly once, the time complexity remains O(n).

</details>

<details>
<summary>7. Why is the force initialized to 'n'?</summary>

It ensures the force can propagate the maximum possible distance (n-1 steps). This guarantees the force will reach all dominoes in the direction it's propagating, decreasing by 1 at each step.

</details>

<details>
<summary>8. How does the solution handle consecutive 'R's?</summary>

Each 'R' resets the force to maximum, creating a continuous rightward push. Subsequent 'R's will override previous forces, maintaining the maximum propagation distance from the most recent 'R'.

</details>

<details>
<summary>9. Can we use DFS instead of BFS?</summary>

No, BFS is needed to process effects level by level (time steps). DFS would incorrectly simulate the propagation by going depth-first rather than processing all dominoes at each time step together.

</details>

<details>
<summary>10. What's the key insight for the optimal solution?</summary>

Forces can be calculated independently then combined, avoiding simulation. By separating the rightward and leftward force calculations, we can determine the net effect on each domino without explicitly modeling each time step.

</details>

<aside class="note">

**Final Thoughts:** This problem beautifully demonstrates how physical systems can be modeled algorithmically. The force propagation approach is particularly elegant, showing how careful analysis can lead to optimal solutions that avoid unnecessary simulation.

</aside>

## Related Problems

- [3775. Reverse Words With Same Vowel Count](/Leetcode/3775-reverse-words-same-vowel-count.html): reverse words that match a vowel count.
- [3587. Minimum Adjacent Swaps to Alternate Parity](/Leetcode/3587-minimum-adjacent-swaps-to-alternate-parity.html): move odd and even numbers with few swaps.
- [4084. Last Visited Cell in a Directional Grid](/Leetcode/4084-last-visited-cell-in-a-directional-grid.html): follow directions through a grid.
- [3335. Total Characters in String After Transformations I](/Leetcode/3335-total-characters-after-transformations.html): simulate a string with 26 counts.

Browse all [LeetCode solutions on Algopush](/Leetcode/leetcode.html).
