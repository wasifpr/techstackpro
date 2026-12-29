---
layout: post.njk
title: "What Is an LLM, Really? Large Language Models in Plain English"
description: "What is an LLM? A plain-English explanation of large language models, how next-token prediction works, a workplace example, and what an LLM is not."
category: AI 101
date: 2024-02-21
readingTime: 5 min read
updated: 2026-08-26
answer: 'An LLM (large language model) is software trained on huge amounts of text to predict the next chunk of text, called a token, given everything before it. Done at enormous scale, that simple prediction produces fluent writing, summaries and answers. It is not a database of facts and it can state false things confidently, so its output always needs a human check for anything that matters.'
faq:
  - q: "Is an LLM the same as ChatGPT or Gemini?"
    a: "Not quite. The LLM is the underlying model — the engine. ChatGPT, Gemini and Copilot are products built around one or more LLMs, adding a chat interface, safety filters, file uploads and sometimes web search on top."
  - q: "Does an LLM browse the internet to answer?"
    a: "Not by default. A plain LLM answers from patterns learned during training, which has a cut-off date. Some products add search or your company documents on top, but that is an extra feature, not the model itself."
  - q: "Why does an LLM sometimes make things up?"
    a: "Because it predicts plausible text, not verified facts. When the pattern it learned does not contain the answer, it can still produce a smooth, confident-sounding reply — a hallucination. Checking names, numbers and citations yourself is essential."
---

<figure class="diagram">
  <img src="/images/diagram-llm.svg" alt="Diagram: training data is used in pre-training, then fine-tuning, then your prompt produces an answer by next-token prediction." width="880" height="250" loading="lazy">
  <figcaption>From training data to your answer — pre-training, fine-tuning, then next-token prediction.</figcaption>
</figure>

Most LLM explanations either drown you in maths or sell you magic. Here is the plain-English version.

## LLM means large language model

Break the name down. It is a **model** — software that has learned patterns from examples. It works with **language** — text in, text out. And it is **large** — trained on a very large amount of text, with a very large number of internal settings (called parameters) adjusted during that training.

It learned from text — books, websites, documentation, code — absorbing statistical patterns at a scale no human could match. Nobody hand-wrote its knowledge as rules.

## The one trick: predict the next token

Underneath the fluent answers, an LLM does one thing repeatedly: given the text so far, predict the next **token** — a chunk of text, often part of a word. Then it adds that token and predicts the next one, and the next, until the reply is complete. If tokens are new to you, [tokens explained: AI cost, context and your CRM](/posts/tokens-explained-ai-cost-context-crm/) covers why they matter for your bill as well as the technology.

That sounds too simple, but at huge scale, predicting text well forces the model to learn grammar, facts, reasoning patterns and style — all of it helps predict what comes next. The architecture behind this, the **transformer**, lets the model pay attention to relevant earlier words, so a sentence stays connected to its subject. For the fuller story, see [how AI models are trained](/posts/how-ai-models-are-trained/).

## A workplace example

Say a long support ticket lands in your queue: 40 messages, three escalations, a workaround buried in message 27. You paste the thread into an LLM tool your company approves and ask: "Summarise the issue, what was tried, and the current status in five bullet points." It reads the whole thread as context and predicts a summary-shaped continuation. Seconds later you have a draft you can check against the original.

The same trick drafts a user email from rough notes or turns meeting notes into action items. In each case it is completing a pattern — "text like this is usually followed by text like that" — extremely well.

## What an LLM is not

This part matters more than the definition.

- **It is not a database.** It does not look up a stored fact and return it. It generates text that fits the pattern, which is why it can invent a policy clause, a product feature, or a citation that sounds perfect and does not exist. That is called hallucination.
- **It is not browsing by default.** A plain model knows only what was in its training, up to a cut-off date. If a product searches the web or your SharePoint, that is an added feature feeding text into the model — useful, but separate.
- **It does not understand like a person.** It has no experience of your users, your systems, or consequences. It cannot know that the "fix" it suggested would break your month-end process.
- **It has no memory of you between chats** unless the product adds one. Each conversation is fresh context you provide.

## Limits, and how to use one safely at work

Treat an LLM like a fast, well-read assistant with no judgement and occasional overconfidence. That framing gives you the safety rules for free:

1. **Verify anything factual** — names, numbers, dates, commands, policy wording — against a source you trust before you send or act on it.
2. **Give it context.** The model only knows what you paste in. A clear brief with audience, tone and constraints beats a vague one-liner every time; our [prompting template that works](/posts/prompting-that-works-template/) is a good starting structure.
3. **Mind confidential data.** Do not paste customer records, credentials or internal documents into a tool your organisation has not approved. Use the enterprise version your IT team provides, if there is one.
4. **Keep a human accountable.** If the email goes out under your name, you own it — including the parts the model drafted.

Used that way, an LLM removes blank-page work and first-draft drudgery, and leaves checking and deciding to you. Not magic, not a replacement for expertise — a very good prediction engine.

## Frequently asked questions

### Is an LLM the same as ChatGPT or Gemini?

Not quite. The LLM is the underlying model — the engine. ChatGPT, Gemini and Copilot are products built around one or more LLMs, adding a chat interface, safety filters, file uploads and sometimes web search on top.

### Does an LLM browse the internet to answer?

Not by default. A plain LLM answers from patterns learned during training, which has a cut-off date. Some products add search or your company documents on top, but that is an extra feature, not the model itself.

### Why does an LLM sometimes make things up?

Because it predicts plausible text, not verified facts. When the pattern it learned does not contain the answer, it can still produce a smooth, confident-sounding reply — a hallucination. Checking names, numbers and citations yourself is essential.
