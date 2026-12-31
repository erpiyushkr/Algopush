---
heading: "Page replacement algorithms: FIFO, LRU and optimal"
title: "Page Replacement Algorithms: FIFO, LRU, Optimal | Algopush"
description: "FIFO, LRU and optimal page replacement compared on one example, with a step-by-step animation, Belady's anomaly and tested code."
group: "Operating systems"
keywords: ["page replacement algorithm", "optimal page replacement algorithm", "lru page replacement", "fifo page replacement", "page fault", "belady's anomaly"]
about: "Page replacement algorithm"
quick:
  what: "Memory holds only a few pages of a program. When a new page is needed and every frame is full, a page replacement algorithm chooses the page that has to leave."
  how: "FIFO removes the page that came in first. LRU removes the page that was not used for the longest time. Optimal removes the page whose next use is furthest away."
  idea: "The past is used to guess the future. Only the optimal algorithm knows it, so it serves as a measure for the others."
facts: [["LRU, per request", "O(1)"], ["Memory", "O(frames)"]]
lesson: "LRU with three frames, step by step"
faq:
  - {q: "What is a page fault?", a: "The program asks for a page that is not in memory. The system stops the program for a moment, loads the page from disk and continues."}
  - {q: "Why can the optimal algorithm not be used in practice?", a: "It must know which pages the program will ask for next. You can only calculate it afterwards, from a recorded list of requests."}
  - {q: "Does more memory always mean fewer page faults?", a: "Not with FIFO. For some lists it makes more faults with more frames. This is Belady's anomaly. LRU and optimal never do this."}
  - {q: "Do operating systems use exact LRU?", a: "Usually not. Updating an order at every memory access would be too slow. They use approximations such as the clock algorithm, which only needs one bit per page."}
related: ["bankers-algorithm", "context-window-in-llm", "token-bucket-leaky-bucket"]
practice: [4142, 4130]
sources: [["Operating Systems: Three Easy Pieces, chapter on page replacement policies", "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-beyondphys-policy.pdf"]]
published: "2026-12-31"
updated: "2026-12-31"
---

## Why pages have to leave

A program sees a large, continuous memory. The system cuts it into pages of equal size and keeps only some of them in real memory, in places called frames. As long as the requested page is there, access is fast. If it is missing, it must come from the disk, which is thousands of times slower.

When all frames are full, one page must go. A good choice is a page that the program will not need soon. The three classic algorithms differ only in how they choose it.

## One example for all three

There are three frames, and the program asks for these pages:

`1, 2, 3, 1, 4, 1, 2, 3`

| Algorithm | Rule | Page faults |
| --- | --- | --- |
| FIFO | Remove the page that was loaded first | 7 |
| LRU | Remove the page that was used least recently | 6 |
| Optimal | Remove the page that is needed latest | 5 |

The first three requests are always faults, because memory starts empty. The first real decision comes with page 4.

- FIFO removes page 1, because it was loaded first. The very next request is page 1 again. That is bad luck, and FIFO has a lot of it: it ignores how often a page is used.
- LRU removes page 2. Page 1 was used a moment ago, so it stays.
- Optimal looks ahead. Pages 1 and 2 come before page 3, so page 3 leaves.

<!-- lesson -->

## How LRU is built

The code uses a map that remembers the order of its entries. Every time a page is used, it moves to the end. The first entry is then always the page that was not used for the longest time.

Java has this structure ready: a `LinkedHashMap` with access order. In Python an `OrderedDict` does the same. In C++ you combine a linked list with a hash map: the list keeps the order, and the map finds a page in the list at once. Each request takes constant time.

The same idea appears far away from operating systems. Browsers, databases and web servers keep recently used data and throw away the rest. Interviewers like it too: "LRU Cache" is a well-known design question.

## Belady's anomaly

More memory should help. For FIFO that is not always true. Take this list:

`1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5`

With three frames FIFO has 9 faults. With four frames it has 10.

LRU cannot do this. With k frames it always holds the k pages that were used last. With k + 1 frames it holds the same pages plus one more. A request that is found with k frames is therefore also found with k + 1 frames.

## How to solve it on paper

1. Draw one column for each request and one row for each frame.
2. Write the content of the frames under every request, even if nothing changes.
3. Mark every column where the page was missing.
4. For LRU, look to the left to find the last use of each page. For optimal, look to the right to find the next use.

If a page is never used again, optimal removes it first. If several pages are never used again, any of them is fine.

## Common mistakes

- **Counting only replacements.** The first loads into empty frames are page faults too.
- **Updating the order in FIFO.** A hit changes nothing in FIFO. It only matters when a page was loaded.
- **Forgetting the update in LRU.** A hit does change the order in LRU.
