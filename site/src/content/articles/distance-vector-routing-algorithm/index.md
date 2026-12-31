---
heading: "Distance vector routing algorithm"
title: "Distance Vector Routing: Example and Code | Algopush"
description: "Distance vector routing step by step: how routers learn from their neighbours, the count-to-infinity problem, split horizon, and tested code."
group: "Graphs and networks"
keywords: ["distance vector routing algorithm", "distance vector routing", "count to infinity", "split horizon", "rip protocol", "computer networks"]
about: "Distance-vector routing protocol"
quick:
  what: "A method that routers use to find short paths without a map. Each router only knows its neighbours and what they say."
  how: "Every router keeps a list of its distances to all targets and sends it to its neighbours. A router adds the cost of the link to each received value and keeps the smallest sum."
  idea: "If my neighbour needs 2 to reach D and the link to the neighbour costs 3, I can reach D for 5."
facts: [["Until all is known", "at most V - 1 rounds"], ["Memory per router", "O(V)"]]
lesson: "The list of router A, round by round"
faq:
  - {q: "What is the count-to-infinity problem?", a: "When a target disappears, two routers can tell each other an old path that leads through the other one. Their distances then rise step by step, and the news of the failure spreads very slowly."}
  - {q: "What does split horizon do?", a: "A router does not advertise a path to the neighbour from which it learned that path. This stops the loop between two routers. Larger loops can still happen."}
  - {q: "Why is 16 infinity in RIP?", a: "RIP counts the number of routers on the way and treats 16 as unreachable. Counting up therefore ends soon, but RIP cannot be used in networks with longer paths."}
  - {q: "Is this the same as Bellman-Ford?", a: "It uses the same rule. The difference is that no single computer sees the whole graph. The routers share the work and exchange results."}
related: ["link-state-routing-algorithm", "bellman-ford-algorithm", "token-bucket-leaky-bucket"]
practice: [3970, 4122]
sources: [["RFC 2453: RIP Version 2", "https://www.rfc-editor.org/rfc/rfc2453"]]
published: "2026-12-31"
updated: "2026-12-31"
---

## Asking for the way

You stand at a crossroads in an unknown town and want to go to the station. You have no map. At each of the next crossroads stands a person who knows how far the station is from there. You ask all of them, add your own way to them, and choose the smallest sum.

Routers do the same. The list of distances is the vector, and this gives the method its name.

## The rule

For every target, router x calculates:

`distance(x, target) = minimum over all neighbours v of: cost(x, v) + distance(v, target)`

This is the Bellman-Ford equation. A router repeats the calculation whenever a neighbour sends a new list. If its own list changes, it informs its neighbours.

## The example network

| Link | A-B | A-C | B-C | B-D | B-E | C-D | D-E |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Cost | 2 | 3 | 4 | 6 | 9 | 2 | 1 |

To keep it clear, all routers send their lists at the same time, in rounds. In a real network they send at different times, and the result is the same in the end.

<!-- lesson -->

## What happened

- At the start A knows only B and C.
- After the first exchange, A knows paths with two links. D costs 2 + 6 = 8 through B and 3 + 2 = 5 through C, so 5 wins. E costs 11 through B.
- In the same round, C has learned that E is 3 away, through D. One round later A hears about it: 3 + 3 = 6.

News travels one link per round. That is why a network needs as many rounds as the longest best path has links, minus the one that is known at the start.

## Good news is fast, bad news is slow

Take three routers in a row, X - Y - Z, and each link costs 1. Z reaches X for 2, through Y. Now the link between X and Y breaks.

1. Y no longer reaches X directly. But Z says: "I can reach X for 2." Y does not know that this path leads through Y itself. It writes 3.
2. Z hears that Y now needs 3 and writes 4.
3. Y hears 4 and writes 5. This goes on and on.

This is the **count-to-infinity problem**. Three measures help:

- **A small infinity.** RIP stops at 16.
- **Split horizon.** Z learned the path to X from Y, so Z does not tell Y about it.
- **Poison reverse.** Z does tell Y about it, but with the distance infinity.

## Where it is used

RIP is the classic example. It is simple and needs little memory. Larger networks mostly use [link state routing](/Blog/link-state-routing-algorithm.html), because it reacts faster to failures. The internet between providers runs on BGP, which passes on whole paths instead of plain distances. A router that sees itself in a path knows at once that there is a loop.

## Common mistakes

- **Using new values of the same round.** On paper, calculate each round only from the lists of the previous round.
- **Forgetting to add the cost of the link.** The neighbour's distance starts at the neighbour, not at you.
- **Writing down only the distance.** The router also has to remember which neighbour gave the best value.
