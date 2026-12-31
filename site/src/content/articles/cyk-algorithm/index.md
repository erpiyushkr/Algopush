---
heading: "CYK algorithm: does a sentence fit a grammar?"
title: "CYK Algorithm: Parsing Table Example and Code | Algopush"
description: "The CYK algorithm fills a triangle table to test whether a sentence fits a grammar. Full example, Chomsky normal form, and tested code."
group: "AI and language"
keywords: ["cyk algorithm", "cocke younger kasami", "chomsky normal form", "context free grammar", "parsing table", "theory of computation"]
about: "CYK algorithm"
quick:
  what: "It tests whether a sentence can be built with the rules of a context-free grammar. It is named after Cocke, Younger and Kasami."
  how: "Find the grammar symbols for every single word first. Then combine them into parts of two words, three words and so on. If the whole sentence gets the start symbol, it fits."
  idea: "Every longer part is made of two shorter parts that are already in the table."
facts: [["Time", "O(n³ × rules)"], ["Space", "O(n² × symbols)"]]
lesson: "The table for “the dog sees a cat”"
faq:
  - {q: "What is Chomsky normal form?", a: "A grammar in which every rule turns a symbol into exactly two symbols or into exactly one word. Every context-free grammar can be rewritten in this form, apart from the empty sentence."}
  - {q: "Why must the rules have exactly two symbols?", a: "Then every part of the sentence has exactly one cut, and a single loop over the cut is enough."}
  - {q: "How do I get the parse tree?", a: "Store the cut and the rule in each table entry. Start at the entry for the whole sentence and follow the cuts down."}
  - {q: "Do compilers use CYK?", a: "Usually not. Programming languages have grammars that can be read in linear time by simpler parsers. CYK is useful for grammars that allow several readings, as in natural language."}
related: ["viterbi-algorithm", "context-window-in-llm", "naive-bayes-algorithm"]
practice: [4126, 3840]
sources: [["Jurafsky and Martin, Speech and Language Processing: chapter on constituency parsing", "https://web.stanford.edu/~jurafsky/slp3/"]]
published: "2026-12-31"
updated: "2026-12-31"
---

## The task

A grammar is a set of rules for building sentences. Given a sentence, can these rules produce it? If you try all possibilities, their number explodes. CYK solves the question with a table, in the same spirit as other dynamic programming.

## A small grammar

| Rule | Meaning |
| --- | --- |
| S → NP VP | A sentence is a noun phrase and a verb phrase |
| VP → V NP | A verb phrase is a verb and a noun phrase |
| NP → Det N | A noun phrase is an article and a noun |
| Det → the, a | Articles |
| N → dog, cat | Nouns |
| V → sees | Verb |

Every rule has two symbols or one word on its right side. This form is called **Chomsky normal form**, and the algorithm needs it.

## The table

Every entry stands for a part of the sentence. The first row holds the parts with one word. The second row holds the parts with two words, starting at word 1, 2, 3 and 4. The last row has a single entry: the whole sentence.

To fill an entry, try every cut into a left and a right part. If a rule combines a symbol of the left part with a symbol of the right part, write down the symbol of that rule.

<!-- lesson -->

## One entry in detail

Take the part "sees a cat". It has three words, so there are two cuts:

- "sees" and "a cat": V and NP. The rule VP → V NP fits, so the entry gets VP.
- "sees a" and "cat": "sees a" has no symbol, so this cut gives nothing.

The whole sentence has four cuts. Only the cut after "dog" works: NP and VP give S. S is the start symbol, so the sentence belongs to the language.

Empty entries are as useful as full ones. "dog sees" is not a part of any correct sentence, and the algorithm never has to think about it again.

## Why it takes cubic time

A sentence with n words has about n² / 2 parts. Each part has up to n cuts. For each cut you look at the rules. That gives O(n³ × rules). For a sentence of 20 words this is nothing. For a program with 10,000 words it is far too slow, and that is why compilers use other methods.

## Bringing rules into the right form

- **Three symbols on the right.** Replace `A → B C D` by `A → B X` and `X → C D`.
- **A word next to a symbol.** Replace `A → the N` by `A → T N` and `T → the`.
- **A single symbol.** Replace `A → B` by everything that B can become.

## Common mistakes

- **Starting with a grammar that is not in normal form.** The table then misses parts, and the answer can be wrong.
- **Stopping at the first cut that works.** An entry may hold several symbols. Collect them all.
- **Writing the parts of the table in the wrong order.** All shorter parts must be finished before the longer ones.
