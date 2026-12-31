---
heading: "What is a context window in an LLM?"
title: "What Is a Context Window in LLMs? Simple Guide | Algopush"
description: "What the context window of a language model is, why chats forget the beginning, how tokens are counted, and tested code that keeps a chat in the limit."
group: "AI and language"
keywords: ["what is context window in llm", "context window", "tokens", "large language model", "llm memory", "prompt length"]
about: "Context window of a large language model"
quick:
  what: "The context window is the largest amount of text a language model can look at in one go. It is measured in tokens, which are words or parts of words."
  how: "Your question, the earlier chat, attached documents and the answer all share this space. What does not fit is not seen by the model."
  idea: "The model has no other memory of your chat. Outside the window, nothing exists for it."
facts: [["Unit", "tokens"], ["Plain attention", "O(n²)"]]
lesson: "What stays when the chat gets too long?"
faq:
  - {q: "What is a token?", a: "The unit in which a model reads text. Short, common words are often one token. Long or rare words are cut into several pieces. For English text, a rough rule is four characters per token."}
  - {q: "Why does the chatbot forget what I said at the start?", a: "The chat has become longer than the space that is available. The program around the model then drops or shortens the oldest messages before it sends the text to the model."}
  - {q: "Is a larger context window always better?", a: "Not always. More text costs more time and money, and models can miss facts in the middle of a very long text. Short, fitting text often gives better answers."}
  - {q: "What is the difference between the context window and training data?", a: "Training data shaped the model in the past and is stored in its weights. The context window holds the text of the current request and is gone afterwards."}
related: ["rag-in-ai", "page-replacement-algorithms", "cyk-algorithm"]
practice: [1695, 4032]
sources: [["Vaswani and others: Attention Is All You Need (2017)", "https://arxiv.org/abs/1706.03762"], ["Liu and others: Lost in the Middle: How Language Models Use Long Contexts (2023)", "https://arxiv.org/abs/2307.03172"]]
published: "2026-12-31"
updated: "2026-12-31"
---

## A desk of limited size

Imagine someone who answers questions with the help of the papers on a desk. The person reads very well, but forgets everything as soon as a paper leaves the desk. If the desk is full and a new paper comes, an old one has to go.

The desk is the context window. Everything the model should consider must lie on it: the instructions, the chat so far, your documents, and also the space for the answer.

## Tokens, not words

Models do not count words. They cut text into tokens. "cat" is usually one token. A long word such as "unbelievable" may become several. For English, about four characters per token is a common estimate. Other languages, and program code, often need more tokens for the same content.

Exact numbers come only from the tokenizer of the model you use. An estimate is fine for planning, but leave some reserve.

## Why there is a limit

In the classic design, called attention, every token is compared with every other token. For 1,000 tokens these are a million pairs. For 10,000 tokens it is a hundred million. Ten times the text means a hundred times the comparisons.

Newer designs save a part of this work, and windows have become much larger over the years. But a limit remains, because memory and training also depend on the length.

<!-- lesson -->

## What happens in a long chat

The model itself does not store your chat. With each new message, the program sends the whole earlier chat again. If it gets too long, something must be left out. There are three usual ways:

- **Drop the oldest messages.** Simple, and shown in the animation. The instructions at the start stay.
- **Summarise.** Old messages are replaced by a short summary. Details get lost.
- **Search.** All messages are stored outside, and only the fitting ones are added. This is the idea behind [RAG](/Blog/rag-in-ai.html).

This is close to a question from operating systems: which page should leave the memory? The article on [page replacement](/Blog/page-replacement-algorithms.html) shows the classic answers.

## A large window is not a perfect memory

Researchers placed a fact at different positions in a long text and then asked for it. In the models they tested, facts at the beginning and at the end were used more reliably than facts in the middle. The paper is called "Lost in the Middle".

So fitting into the window is not the same as being used well.

## Practical advice

1. Put the most important instruction at the start or at the end, not in the middle.
2. Give only the parts of a document that belong to the question.
3. Start a new chat for a new topic.
4. In your own program, reserve space for the answer. If the input fills the window, the answer is cut off.

## Common mistakes

- **Counting only the question.** The history, the instructions and the answer count too.
- **Thinking that the model learns from the chat.** Its weights do not change while you talk to it.
- **Cutting text in the middle of a sentence.** Cut at messages or paragraphs, so that the rest stays readable.
