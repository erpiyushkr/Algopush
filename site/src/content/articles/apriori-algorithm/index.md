---
heading: "Apriori algorithm for association rules"
title: "Apriori Algorithm: Support, Confidence, Example | Algopush"
description: "The Apriori algorithm finds products that are often bought together. Support, confidence and lift explained with five baskets and tested code."
group: "Machine learning"
keywords: ["apriori algorithm", "association rule mining", "support and confidence", "market basket analysis", "frequent itemset", "data mining"]
about: "Apriori algorithm"
quick:
  what: "It finds things that often appear together, for example products in the same shopping basket. From this it makes rules such as: who buys butter also buys bread."
  how: "Count single items and drop the rare ones. Build pairs from the rest, count them and drop the rare ones again. Go on with groups of three, and so on."
  idea: "If a group is rare, every larger group that contains it is rare too. So you never have to count it."
facts: [["Worst case", "O(2^items)"], ["Passes over the data", "one per size"]]
lesson: "Five baskets, step by step"
faq:
  - {q: "What is support?", a: "The share of baskets that contain a group of items. If 3 of 5 baskets contain bread and milk, the support of this pair is 60%."}
  - {q: "What is confidence?", a: "The share of baskets with the first item that also contain the second one. It is the support of both together divided by the support of the first."}
  - {q: "What is lift?", a: "Confidence divided by the general share of the second item. A lift above 1 means that the items attract each other. A lift of 1 means that they have nothing to do with each other."}
  - {q: "Is there a faster method?", a: "Yes. FP-Growth reads the data only twice and stores it in a compact tree. It finds the same groups."}
related: ["k-means-clustering", "precision-and-recall", "hierarchical-clustering"]
sources: [["Agrawal and Srikant: Fast Algorithms for Mining Association Rules (1994)", "https://www.vldb.org/conf/1994/P487.PDF"]]
published: "2026-12-31"
updated: "2026-12-31"
---

## What a supermarket wants to know

Every receipt is a small list of products. Thousands of receipts show which products belong together. This helps to arrange the shelves, to plan offers and to show "often bought together" in an online shop.

The difficulty is the number of combinations. With only 100 products there are 4,950 pairs and 161,700 groups of three. Counting all groups of all sizes is impossible.

## The example

| Basket | Items |
| --- | --- |
| 1 | bread, milk, butter |
| 2 | bread, milk |
| 3 | bread, butter, eggs |
| 4 | milk, butter, bread |
| 5 | milk, eggs |

A group counts as frequent if it appears in at least 3 baskets.

## The trick

Eggs appear in only 2 baskets. Then eggs and bread together cannot appear in 3. Adding an item can never make a group more frequent. So every group with eggs can be forgotten without counting it.

This is called the Apriori property. The name comes from Latin: you know the result in advance.

<!-- lesson -->

## From groups to rules

The frequent pairs are bread with milk and bread with butter. Each pair gives two possible rules. Look at bread and butter, which appear together in 3 baskets:

| Rule | Confidence | In words |
| --- | --- | --- |
| butter → bread | 3 / 3 = 100% | Everyone who bought butter bought bread |
| bread → butter | 3 / 4 = 75% | Three of four bread buyers took butter |

The direction matters. The pair is the same, but the rules have different strength.

## Why confidence is not enough

Bread is in 4 of 5 baskets, so 80% of all customers buy it anyway. A confidence of 100% is not as impressive as it looks. The lift compares the two: 100% / 80% = 1.25. Butter buyers take bread 1.25 times as often as the average customer.

Now look at milk → bread. Its confidence is 3 / 4 = 75%. That sounds good, but it is less than the 80% of all customers. The lift is 0.94. Milk buyers buy bread a little less often than others. The rule is worthless, although its confidence is high.

## A rule is not a cause

"Butter → bread" does not mean that butter makes people buy bread. Both may belong to breakfast. If you lower the price of butter, bread sales may rise or they may not. Only an experiment can tell.

## Choosing the limits

- **A high minimum support** makes the work small, but you only find what everybody knows.
- **A low minimum support** finds rare and interesting groups, but the number of candidates explodes.

Start high and lower the limit slowly while you watch the running time.

## Common mistakes

- **Building candidates from dropped items.** Only frequent groups may be extended.
- **Checking only the parts used for joining.** All smaller parts of a candidate must be frequent. In the example, bread, milk and butter are dropped, because milk and butter are not frequent.
- **Reporting rules without lift.** Popular items produce rules with high confidence that mean nothing.
