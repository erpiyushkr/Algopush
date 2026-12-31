---
heading: "Ford-Fulkerson algorithm for maximum flow"
title: "Ford-Fulkerson Algorithm: Maximum Flow Example | Algopush"
description: "How the Ford-Fulkerson algorithm finds the maximum flow: residual graph, augmenting paths, minimum cut, and tested code in three languages."
group: "Graphs and networks"
keywords: ["ford fulkerson algorithm", "maximum flow", "max flow min cut", "residual graph", "augmenting path", "edmonds karp"]
about: "Ford-Fulkerson algorithm"
quick:
  what: "It calculates how much can flow through a network from a source to a target when every pipe has a limit."
  how: "Find any path from the source to the target with room left. Send as much as its narrowest pipe allows. Repeat until no such path exists."
  idea: "Every unit you send can be taken back later. This is what the reverse edges are for."
facts: [["Time (shortest paths first)", "O(V × E²)"], ["Space", "O(V²)"]]
lesson: "Three paths fill the network"
faq:
  - {q: "What is the residual graph?", a: "It shows what can still change. For every pipe it holds the room that is left, and in the other direction the flow that could be taken back."}
  - {q: "What is the difference between Ford-Fulkerson and Edmonds-Karp?", a: "Ford-Fulkerson does not say how to find a path. Edmonds-Karp is the version that always takes a path with the fewest edges, found with breadth-first search. That guarantees a good running time."}
  - {q: "What does max-flow min-cut mean?", a: "Split the points into two sides, with the source on one side and the target on the other. Add up the limits of all pipes from the first side to the second. The smallest such sum is equal to the maximum flow."}
  - {q: "Where is maximum flow used outside of pipes?", a: "In matching problems, for example students and projects. Each student gets a pipe with the limit 1 to every project they want. The maximum flow is the largest number of students who can be served."}
related: ["bellman-ford-algorithm", "prims-algorithm", "kruskal-algorithm"]
practice: [4025, 4007]
sources: [["Sedgewick and Wayne, Algorithms, 4th edition: Maxflow", "https://algs4.cs.princeton.edu/64maxflow/"]]
published: "2026-12-31"
updated: "2026-12-31"
---

## The question

Water flows from a source S to a target T. Every pipe has a limit in litres per second. At each point in between, everything that comes in must go out again. How much can arrive at T per second?

## The example

| Pipe | S→A | S→B | A→B | A→T | B→T |
| --- | --- | --- | --- | --- | --- |
| Limit | 8 | 5 | 3 | 4 | 7 |

13 litres can leave S, but only 4 + 7 = 11 can arrive at T. So the answer is at most 11. The question is whether 11 is possible.

## One round

1. Find a path from S to T on which every pipe has room left.
2. The narrowest pipe decides how much you can send.
3. Subtract this amount from the room of every pipe on the path.
4. Add the same amount to the room in the opposite direction.

Step 4 looks strange. The section after the animation explains it.

<!-- lesson -->

## Why the answer is right

The flow is 4 + 5 + 2 = 11. The two pipes that end at T are full. All water must pass through them, so nobody can do better. Such a set of full pipes is called a **minimum cut**, and it is the proof that the result is the best one.

This is always so. When no path is left, the points that can still be reached from S form one side. All pipes that leave this side are full. Their limits add up to the flow.

## Why reverse edges are needed

Take a small network in which every pipe has the limit 1: S→A, S→B, A→B, A→T and B→T.

Suppose the first path is S→A→B→T. It sends 1 litre. After that S→A and B→T are full. From S you can reach B, but B→T has no room. It looks finished, with a flow of 1.

The best flow is 2, though: S→A→T and S→B→T. The first path used the pipe A→B by mistake.

The reverse edge repairs this. Sending water over A→B created room 1 from B to A. Now there is a second path: S→B→A→T. Using B→A does not mean that water flows backwards. It means that the litre from A no longer goes to B. It goes straight to T, and the water from S→B takes its place.

## Choose the path with care

If you choose paths badly, the number of rounds can depend on the size of the limits. Picture the small network with the limit 1,000,000 on all pipes except A→B, which has the limit 1. If you always go through the middle, every round sends one litre, and you need two million rounds.

Breadth-first search avoids this. It always takes a path with the fewest pipes. Here that means two rounds. This version is called Edmonds-Karp, and it is the one in the code.

## Common mistakes

- **Leaving out the reverse edges.** The result is then sometimes too small, and small tests do not show it.
- **Sending the smallest limit instead of the smallest room.** After the first round the room is what counts.
- **Several sources.** Add one extra source and connect it to all of them with unlimited pipes. The same works for several targets.
