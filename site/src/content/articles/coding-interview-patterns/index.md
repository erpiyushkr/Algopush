---
heading: "Coding interview patterns every beginner should know"
title: "Coding Interview Patterns With Solved Examples | Algopush"
description: "Ten coding interview patterns, the words in a question that point to each of them, and solved problems to practise. With two pointers code."
group: "Coding basics"
keywords: ["coding interview patterns", "coding interview questions", "coding questions for interview", "two pointers", "sliding window", "dsa patterns"]
about: "Coding interview preparation"
quick:
  what: "Most interview questions are variations of a few basic ideas. If you know the patterns, you recognise the way to a solution instead of guessing."
  how: "Read the question and look for signals: sorted input, longest part, shortest path, all pairs. Each signal points to a pattern. Then check the limits to see if it is fast enough."
  idea: "Learn ten ideas well instead of hundreds of answers by heart."
facts: [["Two pointers, time", "O(n)"], ["Extra space", "O(1)"]]
lesson: "Two pointers find a pair"
faq:
  - {q: "Which pattern should I learn first?", a: "Hash maps, then two pointers and the sliding window. They appear in many easy and medium questions, and they need no other knowledge."}
  - {q: "How many problems do I have to solve?", a: "There is no fixed number. For each pattern, solve problems until you can explain it without looking and find the signals yourself. A few problems done with care help more than many copied answers."}
  - {q: "What should I do if I do not recognise a pattern?", a: "Say the simple solution first, with its running time. Then ask what it calculates twice. Avoiding this repeated work often leads to the pattern."}
  - {q: "Do I have to write perfect code in the interview?", a: "Correct and readable code is enough. Interviewers also watch how you think, so say your plan aloud, test with a small example and mention special cases."}
related: ["python-program-prime-numbers-1-to-100", "kruskal-algorithm", "page-replacement-algorithms"]
practice: [4001, 4032, 4122]
sources: [["Sedgewick and Wayne, Algorithms, 4th edition: Shortest paths", "https://algs4.cs.princeton.edu/44sp/"]]
published: "2026-12-31"
updated: "2026-12-31"
---

## From signal to pattern

| Signal in the question | Pattern | Solved example |
| --- | --- | --- |
| "Have I seen this value?", counting | Hash map | [1. Two Sum](/Leetcode/1-two-sum.html) |
| Sorted input, or two lists to merge | Two pointers | [4001. Aggregate Two Time Series](/Leetcode/4001-aggregate-two-time-series.html) |
| Longest or shortest continuous part | Sliding window | [4032. Longest Subarray With at Most K Distinct Prime Factors](/Leetcode/4032-longest-subarray-with-at-most-k-distinct-prime-factors.html) |
| Many changes to whole ranges | Difference array | [3964. Minimum Lights to Illuminate a Road](/Leetcode/3964-minimum-lights-to-illuminate-a-road.html) |
| Overlapping times or ranges | Sort and merge | [3975. Filter Occupied Intervals](/Leetcode/3975-filter-occupied-intervals.html) |
| The next smallest or earliest thing | Heap | [4122. Earliest Signal Activation Times](/Leetcode/4122-earliest-signal-activation-times.html) |
| Levels, parents, children | Tree search | [4015. Weighted Sum of a Tree](/Leetcode/4015-weighted-sum-of-a-tree.html) |
| Cheapest way through a network | Shortest path | [3970. Shortest Path With At Most K Consecutive Identical Characters](/Leetcode/3970-shortest-path-with-at-most-k-consecutive-identical-characters.html) |
| "How many ways", or take it or leave it | Dynamic programming | [3840. House Robber V](/Leetcode/3840-house-robber-v.html) |
| One local choice is always best | Greedy | [3961. Maximize Sum of Device Ratings](/Leetcode/3961-maximize-sum-of-device-ratings.html) |

The sliding window has its own guide: [The sliding window technique](/Blog/sliding-window-technique.html).

## One pattern in detail: two pointers

**Question:** a sorted list holds 1, 3, 4, 6, 8 and 11. Find two numbers with the sum 10.

The simple solution tries all pairs. For n numbers that is about n² / 2 pairs.

The better one puts a finger on each end. The sum of the two numbers tells you which finger to move:

- The sum is too small: the left number cannot be part of any solution, because it was tried with the largest number that is left. Move the left finger.
- The sum is too large: the right number is out for the same reason. Move the right finger.

Each step removes one number. So n steps are enough.

<!-- lesson -->

## The limits tell you the running time

Interview questions often give the size of the input. It is a strong hint:

| Largest n | Running time that usually fits |
| --- | --- |
| 20 | O(2ⁿ), try all choices |
| 500 | O(n³) |
| 5,000 | O(n²) |
| 100,000 | O(n log n) or O(n) |
| 1,000,000,000 | O(log n) or a formula |

If n is 100,000 and your idea needs two nested loops over the list, look for another pattern before you write code.

## A plan for the interview

1. **Repeat the question in your own words.** Ask about empty input, equal values and negative numbers.
2. **Give a small example** and solve it by hand.
3. **Name the simple solution** and its running time.
4. **Look for the signal** and explain the better idea before you write anything.
5. **Write the code** in small, named parts.
6. **Test it** with your example and one special case.

## How to practise

Take one pattern per week. On the first day, read the idea and one solved example. On the next days, solve two or three problems without help. At the end of the week, explain the pattern aloud, as if to a friend. If you get stuck while explaining, you have found what to repeat.

A longer plan is in the guide [How to crack LeetCode in 2026](/Blog/how-to-crack-leetcode-in-2026-complete-dsa-problem-solving-roadmap.html).

## Common mistakes

- **Using two pointers on a list that is not sorted.** For this question, sort it first or use a hash map.
- **Learning code by heart.** A small change in the question is then enough to get lost.
- **Writing code at once.** Two minutes of planning save ten minutes of repairs.
