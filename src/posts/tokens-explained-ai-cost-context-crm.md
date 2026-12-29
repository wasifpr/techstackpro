---
layout: post.njk
title: "Tokens Explained: AI Cost, Context Windows and Your CRM Data"
description: "Tokens explained in plain English: what a token is, why AI is priced per token, what a context window means, and why long CRM ticket histories get expensive."
category: AI 101
date: 2024-06-19
readingTime: 5 min read
updated: 2026-09-09
answer: 'A token is a chunk of text an AI model reads and writes — roughly four characters or three-quarters of a word in English. Providers charge per token sent in and per token generated out, and the context window is the maximum tokens the model can consider at once. Long CRM notes and ticket histories consume that window and your budget, so summarising and trimming what you send is the main cost control.'
faq:
  - q: "How many tokens is 1,000 words?"
    a: "Roughly 1,300 to 1,500 tokens for typical English, using the rule of thumb that one token is about three-quarters of a word. Numbers, code, URLs and non-English text usually tokenise less efficiently, so treat it as an estimate."
  - q: "What happens when a conversation exceeds the context window?"
    a: "The oldest content is dropped or summarised, or the request fails, depending on the product. The model then answers without that earlier context, which is why long chats can seem to forget instructions given at the start."
  - q: "Are input tokens and output tokens priced the same?"
    a: "Usually not. Output tokens typically cost more than input tokens because generating text is more compute-intensive than reading it. Asking for shorter, structured replies is a simple way to control cost."
---

<figure class="diagram">
  <img src="/images/diagram-tokens.svg" alt="Diagram: your text is split into tokens, tokens fill the context window, the model reply is also tokens, and you are priced per token." width="880" height="250" loading="lazy">
  <figcaption>Tokens in one picture — text becomes tokens, tokens fill the context window, and cost is priced per token.</figcaption>
</figure>

If you have seen an AI invoice, you have met the token — the unit everything is measured in. Tokens are where "AI is cheap" meets "why did this workflow cost that much?" If the model itself is still fuzzy, start with [what is an LLM, really?](/posts/what-is-an-llm-really/).

## A token is a chunk of text

An LLM does not read letters, and it does not quite read words. It reads **tokens**: chunks of text the model was trained to treat as units. Common words are often one token. Longer or rarer words split into pieces. Punctuation, spaces and numbers all consume tokens too.

A useful rule of thumb for English: **one token is roughly four characters, or about three-quarters of a word.** So 100 words is roughly 130 tokens, and a page of text is a few hundred. Treat it as an estimate — code, IDs, email headers and Arabic or Hindi text can tokenise quite differently, which matters in our region.

## Why AI is priced per token

Providers charge for tokens in both directions:

- **Input tokens** — everything you send: your prompt, instructions, pasted documents, conversation history.
- **Output tokens** — everything the model generates back.

Output usually costs more, because generating is the expensive part. So the length of what you send is a cost decision: a workflow sending 200 tokens a thousand times is a different budget line from one sending 20,000 each time, even if answers look similar.

## The context window: the model's desk

The **context window** is the maximum number of tokens the model can consider in one go — input plus output together. Think of it as the size of a desk. Everything the model can "see" must fit on the desk: your instructions, the document, the conversation so far, and room for the reply it is writing.

When the desk overflows, something falls off: oldest messages are dropped, earlier content is summarised, or the request errors. The model cannot see what no longer fits — which is why long chats lose early instructions. Bigger windows help, but you still pay per token you fill them with.

## Why CRM and support workflows blow up token cost

A support ticket in Dynamics 365 or Zoho CRM is rarely a neat paragraph: it is months of notes, nested quoted email replies, internal comments and status changes. Send that whole history to a model for every new message and you pay for the same thousands of tokens again and again.

Two problems follow. Cost: history-heavy workflows are usually the priciest AI line item, invisibly, until volume grows. And truncation: when history exceeds the window, the beginning falls off — often where the original problem was stated — so the model drafts a confident reply missing the detail that mattered.

## Practical ways to spend fewer tokens

- **Summarise the history once, reuse the summary.** Keep a short rolling summary on the ticket — issue, environment, what was tried, current status — and send that plus the latest message, instead of the full thread every time.
- **Trim the fields you send.** The model rarely needs record IDs, timestamps on every note, signatures, disclaimers and quoted email chains. Send the fields the task actually uses.
- **Keep the system prompt stable and cache it.** Many providers discount repeated identical instruction blocks through prompt caching. A fixed, well-written instruction set is cheaper than a slightly different one every call.
- **Use a smaller model for simple jobs.** Classification, tagging and routing rarely need your largest model. Reserve big models for drafting and reasoning; let a small, fast one label tickets — the pattern I use in [automating help desk ticket triage with Gemini](/posts/automate-help-desk-ticket-triage-with-gemini/).
- **Ask for short, structured output.** "Reply with category, priority and a one-line reason" costs fewer output tokens than an essay, and is easier to automate.
- **Retrieve, do not dump.** Instead of pasting every document, fetch only the relevant passages. That is the idea behind [embeddings and RAG with SharePoint, explained](/posts/embeddings-and-rag-with-sharepoint-explained/).

None of this needs deep engineering — just asking what is the smallest amount of text that still gets a good answer. Then tokens become a dial you control, not a surprise on the invoice.

## Frequently asked questions

### How many tokens is 1,000 words?

Roughly 1,300 to 1,500 tokens for typical English, using the rule of thumb that one token is about three-quarters of a word. Numbers, code, URLs and non-English text usually tokenise less efficiently, so treat it as an estimate.

### What happens when a conversation exceeds the context window?

The oldest content is dropped or summarised, or the request fails, depending on the product. The model then answers without that earlier context, which is why long chats can seem to forget instructions given at the start.

### Are input tokens and output tokens priced the same?

Usually not. Output tokens typically cost more than input tokens because generating text is more compute-intensive than reading it. Asking for shorter, structured replies is a simple way to control cost.
