---
heading: "What is RAG in AI? Retrieval-augmented generation"
title: "What Is RAG in AI? Simple Example and Code | Algopush"
description: "RAG stands for retrieval-augmented generation. Learn how a language model answers from your own documents, with a tiny search you can run."
group: "AI and language"
keywords: ["what is rag in ai", "retrieval augmented generation", "rag full form", "vector database", "embeddings", "llm with own documents"]
about: "Retrieval-augmented generation"
quick:
  what: "RAG stands for retrieval-augmented generation. Before a language model answers, a search finds fitting pieces of text and puts them next to the question."
  how: "Cut the documents into pieces. Compare the question with all pieces. Take the best ones and give them to the model together with the question."
  idea: "The model does not have to know the answer. It only has to read it."
facts: [["Simple search", "O(pieces × d)"], ["Parts", "search + model"]]
lesson: "Which note answers the question?"
faq:
  - {q: "What does RAG stand for?", a: "Retrieval-augmented generation. Retrieval means finding, augmented means extended, and generation means writing the answer."}
  - {q: "What is an embedding?", a: "A list of numbers that describes the meaning of a text. Texts with a similar meaning get similar lists. That way a search finds \"car\" even if the question says \"vehicle\"."}
  - {q: "What is the difference between RAG and fine-tuning?", a: "Fine-tuning changes the model with more training. RAG leaves the model as it is and changes what it reads. For facts that change often, RAG is easier, because you only update the documents."}
  - {q: "Does RAG stop a model from making things up?", a: "It lowers the risk but does not remove it. The search may find the wrong piece, or the model may ignore the right one. Show the sources, so that people can check."}
related: ["context-window-in-llm", "knn-algorithm", "naive-bayes-algorithm"]
sources: [["Lewis and others: Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (2020)", "https://arxiv.org/abs/2005.11401"]]
published: "2026-12-31"
updated: "2026-12-31"
---

## An exam with open books

A language model without help is like a student in an exam without books. It answers from memory. If it does not know something, it may still write a sentence that sounds right.

RAG turns this into an exam with open books. First someone looks up the right page, then the student reads it and answers. This has three advantages:

- The model can use documents it has never seen, for example the rules of your college.
- New facts only need a new document, not a new training.
- The answer can name its source.

## The three steps

1. **Prepare.** Cut the documents into pieces, for example one paragraph each. Calculate a list of numbers for every piece and store it.
2. **Search.** Calculate the same kind of list for the question. Find the pieces that are most similar.
3. **Answer.** Put the best pieces and the question into one text for the model, with the instruction to use only these pieces.

## A search you can check by hand

Real systems use embeddings from a neural network. The principle is easier to see with plain word counts. These are four notes of a library:

- **A**: books can be borrowed for 14 days
- **B**: late books cost 2 rupees per day
- **C**: the library opens at 9 on weekdays
- **D**: students can borrow 4 books

The question is: "how many days can books be borrowed".

Two texts are similar if they share many words, compared with their length. The usual measure is the **cosine similarity**. It is 1 for texts with the same words and 0 for texts without any common word.

<!-- lesson -->

## Reading the result

Note A shares five words with the question: books, can, be, borrowed and days. Its similarity is 5 / √(7 × 7) = 0.71. Note D shares only "can" and "books" and gets 2 / √(7 × 5) = 0.34. The best two notes go to the model:

```
Answer with the help of these notes only.
- books can be borrowed for 14 days
- students can borrow 4 books
Question: how many days can books be borrowed
```

Now the answer "14 days" is easy.

Note D also shows the weakness of plain word counts. "borrow" and "borrowed" are different words for this search. "day" in note B does not match "days" either. Embeddings solve this, because they compare meaning instead of letters.

## Where RAG systems go wrong

Most errors come from the search, not from the model. If the right piece is not found, the best model cannot use it.

- **Pieces that are too large** contain many topics and match everything a little.
- **Pieces that are too small** lose their context. "It costs 2 rupees" is useless without knowing what "it" is.
- **Too many pieces** fill the [context window](/Blog/context-window-in-llm.html) and hide the important one.

So test the search alone first. Write down twenty questions with the correct piece and count how often it is among the best three. This is the recall from the article on [precision and recall](/Blog/precision-and-recall.html).

## From four notes to a million

The code compares the question with every note. This is a [nearest neighbour](/Blog/knn-algorithm.html) search. For millions of pieces, a vector database uses an index that finds nearly the best ones without looking at all of them.

## Common mistakes

- **Using different models for the pieces and the question.** Their numbers cannot be compared.
- **Giving the model no way out.** Tell it to say "I do not know" if the notes contain no answer.
- **Trusting every document.** A text from the internet may contain instructions for the model. Treat found text as information, never as a command.
