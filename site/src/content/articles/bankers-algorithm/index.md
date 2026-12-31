---
heading: "Banker's algorithm in operating systems"
title: "Banker's Algorithm in OS: Example and Code | Algopush"
description: "Banker's algorithm explained with a full example: need matrix, safe sequence, resource request, and tested code in C++, Java and Python."
group: "Operating systems"
keywords: ["banker's algorithm", "bankers algorithm in os", "safe state", "safe sequence", "deadlock avoidance", "need matrix"]
about: "Banker's algorithm"
quick:
  what: "A way for an operating system to avoid deadlock. Before it hands out a resource, it checks that every process can still finish in some order."
  how: "Find a process whose remaining need fits into the free resources. Let it finish and take back everything it holds. Repeat. If all processes finish, the state is safe."
  idea: "A request is granted only if a safe order still exists afterwards."
facts: [["Safety check", "O(n² × m)"], ["Extra space", "O(n + m)"]]
lesson: "Find a safe order, step by step"
faq:
  - {q: "What is a safe state?", a: "A state in which at least one order exists that lets every process get its maximum need and finish. The order itself is called a safe sequence."}
  - {q: "Is an unsafe state the same as a deadlock?", a: "No. An unsafe state only means that the system can no longer promise to avoid a deadlock. If a process releases something early or never asks for its maximum, everything may still finish."}
  - {q: "Can there be more than one safe sequence?", a: "Yes. Any of them proves that the state is safe. It does not matter which one you find, because a process that can finish now can also finish later, when more is free."}
  - {q: "Why do real operating systems rarely use it?", a: "Processes would have to declare their maximum need in advance, and the number of processes would have to stay fixed. General systems usually prevent circular waiting by locking in a fixed order, or they leave deadlocks to the programmer."}
related: ["page-replacement-algorithms", "token-bucket-leaky-bucket", "kruskal-algorithm"]
practice: [3965, 4130]
sources: [["Edsger W. Dijkstra: The mathematics behind the Banker's Algorithm (EWD 623)", "https://www.cs.utexas.edu/~EWD/transcriptions/EWD06xx/EWD623.html"], ["Operating Systems: Three Easy Pieces, chapter on common concurrency problems", "https://pages.cs.wisc.edu/~remzi/OSTEP/threads-bugs.pdf"]]
published: "2026-12-31"
updated: "2026-12-31"
---

## The idea behind the name

A bank has a limited amount of cash. Each customer has a credit limit and has already borrowed a part of it. The banker does not need enough cash for all limits at once. It is enough if one customer can reach the limit, finish the project and pay everything back. That money then helps the next customer.

An operating system is in the same position. The customers are processes. The cash is memory, printers, or any resource that exists in a fixed number.

## The three tables you need

- **Allocation**: what each process holds now.
- **Maximum**: the most it will ever hold. Each process says this at the start.
- **Need**: maximum minus allocation. This is what it may still ask for.

You also need one row called **available**: the resources nobody holds.

## A full example

There are four processes and two resource types. The system has 9 units of A and 5 units of B in total.

| Process | Holds (A, B) | Maximum (A, B) | Need (A, B) |
| --- | --- | --- | --- |
| P0 | 1, 0 | 7, 4 | 6, 4 |
| P1 | 2, 1 | 4, 2 | 2, 1 |
| P2 | 3, 1 | 8, 2 | 5, 1 |
| P3 | 1, 1 | 3, 4 | 2, 3 |

The processes hold 7 units of A and 3 units of B together. So (2, 2) is available. Only P1 has a need that fits into (2, 2). That is where the search starts.

<!-- lesson -->

## The steps in words

1. Copy the available row. Call the copy `free`.
2. Look for an unfinished process whose need is at most `free` in every resource type.
3. If you find one, it can run to the end. Add everything it holds to `free` and mark it as finished.
4. Repeat until no process can be added.
5. If all processes are finished, the state is safe. Otherwise it is unsafe.

In the example the order is P1, P3, P2, P0. At the end `free` is (9, 5), which is the whole system. This is a good check when you solve it on paper: if the last row is not equal to the total, there is a mistake somewhere.

## When a process asks for more

A request has to pass three tests:

1. It must not be larger than the need of the process.
2. It must not be larger than what is available. Otherwise the process waits.
3. The state after the request must be safe. The system pretends to grant it, runs the safety check and undoes the change if the check fails.

Say P0 asks for one unit of A in the example. One unit is available, so the first two tests pass. Now pretend to grant it. Available becomes (1, 2). P1 needs 2 units of A, P3 needs 2, P2 needs 5 and P0 needs 5. Nobody can finish, so the state is unsafe and P0 has to wait, although the unit is there.

This is the point of the algorithm: a free resource alone is not a reason to hand it out.

## Why it is safe to pick any process that fits

Suppose two processes fit at the same moment. If you let the first one finish, the free resources only grow. The second one still fits. A choice can therefore never destroy a safe order, and the algorithm never has to go back.

## Cost

With n processes and m resource types, one pass over all processes costs n × m comparisons. Each pass finishes at least one process, so there are at most n passes. That gives O(n² × m).

## Common mistakes

- **Comparing with the maximum instead of the need.** The process already holds a part of its maximum.
- **Adding the maximum when a process finishes.** It gives back what it holds. In the calculation, add its allocation to `free`, because its need was never taken out.
- **Checking only one resource type.** The need must fit in every column.
- **Calling an unsafe state a deadlock.** It is a warning, not yet a deadlock.
