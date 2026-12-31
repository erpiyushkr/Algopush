---
heading: "Link state routing algorithm"
title: "Link State Routing Algorithm: Example and Code | Algopush"
description: "Link state routing explained: flooding, the network map, Dijkstra's algorithm, and how a router builds its forwarding table, with an example."
group: "Graphs and networks"
keywords: ["link state routing algorithm", "link state routing", "ospf", "dijkstra algorithm", "forwarding table", "computer networks"]
about: "Link-state routing protocol"
quick:
  what: "A method that routers use to find the best paths. Every router knows the complete map of the network and calculates its own shortest paths."
  how: "Each router measures the cost to its neighbours and sends this list to everyone. When a router has all lists, it runs Dijkstra's algorithm from its own position."
  idea: "Tell everybody about your neighbours. Then each router can do the calculation alone."
facts: [["Dijkstra with a heap", "O(E log E)"], ["Map in every router", "O(V + E)"]]
lesson: "Router A builds its table"
faq:
  - {q: "What is the difference between link state and distance vector routing?", a: "With link state, a router tells everybody about its own neighbours. With distance vector, it tells only its neighbours about everybody. Link state needs more memory but reacts faster to changes."}
  - {q: "Which protocols use link state routing?", a: "The best known are OSPF and IS-IS. Both are used inside the network of one organisation or provider."}
  - {q: "What is flooding?", a: "A router sends its message to all neighbours, and each of them passes it on. A sequence number shows whether a message is new. Old copies are thrown away, so the messages do not circle forever."}
  - {q: "Why does the table store only the next router?", a: "Because every router on the way makes its own decision. If all of them have the same map, their decisions fit together."}
related: ["distance-vector-routing-algorithm", "bellman-ford-algorithm", "prims-algorithm"]
practice: [4122, 3970]
sources: [["RFC 2328: OSPF Version 2", "https://www.rfc-editor.org/rfc/rfc2328"]]
published: "2026-12-31"
updated: "2026-12-31"
---

## Three phases

1. **Meet the neighbours.** Each router finds out who is directly connected and what the link costs. A low cost usually means a fast line.
2. **Tell everyone.** The router packs this list into a link state message and floods it through the network.
3. **Calculate.** After a short time every router has the lists of all others. Together they form a complete map. Each router now runs Dijkstra's algorithm with itself as the start.

If a link breaks, only the two routers next to it send a new list. Everybody updates the map and calculates again.

## The example network

| Link | A-B | A-C | B-C | B-D | B-E | C-D | D-E |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Cost | 2 | 3 | 4 | 6 | 9 | 2 | 1 |

We look at the network as router A. At the start A knows only its own two links: B for 2 and C for 3.

<!-- lesson -->

## From distances to a forwarding table

A packet does not carry the whole path. Router A only needs to know which neighbour comes next. The code therefore stores one more value for every target: the first step on the way.

| Target | Cost | Send to |
| --- | --- | --- |
| B | 2 | B |
| C | 3 | C |
| D | 5 | C |
| E | 6 | C |

The best way to E is A, C, D, E. In the table of A only "C" remains of it. Router C has the same map and will send the packet on to D.

## Why Dijkstra is right here

In every step the algorithm finishes the closest router that is not finished yet. No other way can be shorter, because it would have to pass through a router that is further away, and link costs are never negative.

Look at D in the example. When B is finished, D costs 8. When C is finished, a better way with cost 5 appears. The value may fall until the router is finished, never after that.

## Link state or distance vector?

| | Link state | Distance vector |
| --- | --- | --- |
| A router knows | The whole map | Distances told by neighbours |
| Messages go to | Everybody | Neighbours only |
| Calculation | Dijkstra, alone | Bellman-Ford, together |
| After a broken link | New map, quick result | May count up slowly |
| Example | OSPF | RIP |

The other method is explained with the same network in [distance vector routing](/Blog/distance-vector-routing-algorithm.html).

## Common mistakes

- **Finishing a router too early.** In an exam, always finish the smallest value of all open routers, not the newest one.
- **Writing the previous router into the table.** The previous router of E is D. The next step from A is C. The forwarding table needs the next step.
- **Large networks.** The map grows with every link. OSPF therefore splits a big network into areas.
