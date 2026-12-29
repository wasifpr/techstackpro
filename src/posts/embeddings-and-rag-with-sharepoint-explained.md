---
layout: post.njk
title: "Embeddings and RAG with SharePoint Explained: Chat With Your Company Documents"
description: "What embeddings and retrieval-augmented generation (RAG) are, how a SharePoint policy chatbot works step by step, and the permissions trap to avoid."
category: AI 101
date: 2025-05-21
readingTime: 4 min read
updated: 2026-10-07
answer: 'Embeddings turn text into numbers that capture meaning, so similar ideas sit close together and can be found by similarity search. RAG uses that search to fetch the most relevant chunks of your documents — for example SharePoint policies — and gives them to the LLM, which answers from those chunks with citations. The critical rule: the search index must respect SharePoint permissions, or users will see documents they should not.'
howto:
  - name: "Chunk the documents"
    text: "Split SharePoint policies and SOPs into small, meaningful sections rather than indexing whole files."
  - name: "Create embeddings"
    text: "Convert each chunk into a vector of numbers that captures its meaning."
  - name: "Store in a vector index"
    text: "Save the vectors with metadata such as source file, section and who is allowed to see it."
  - name: "Retrieve top chunks"
    text: "Embed the user question, run similarity search, and fetch the few most relevant chunks the user is permitted to access."
  - name: "Answer with citations"
    text: "Give those chunks to the LLM and require an answer grounded in them, citing the source documents."
faq:
  - q: "What is an embedding in simple terms?"
    a: "An embedding is a list of numbers that represents the meaning of a piece of text. Texts with similar meaning get similar numbers, so a computer can find relevant passages by closeness rather than exact keyword matches."
  - q: "Is RAG better than fine-tuning for company documents?"
    a: "For policies, SOPs and product docs that change, usually yes. RAG answers from your current documents with citations and updates when documents change, while fine-tuning bakes knowledge into the model and goes stale."
  - q: "What is the biggest risk of a SharePoint RAG chatbot?"
    a: "Permissions. If the search index ignores SharePoint access controls, the chatbot can quote HR, finance or legal documents to staff who were never allowed to open them. The index must enforce the same permissions as SharePoint itself."
---

<figure class="diagram">
  <img src="/images/diagram-rag-sharepoint.svg" alt="Diagram: SharePoint documents are split into chunks, turned into embeddings, searched by similarity, and the best chunks are given to the LLM to answer with citations, respecting document permissions." width="880" height="250" loading="lazy">
  <figcaption>How RAG answers from SharePoint — chunks, embeddings, vector search, then an LLM answer with citations. Permissions must be enforced in the search index.</figcaption>
</figure>

"Can we just chat with our SharePoint?" is a common AI request from business teams. The pattern behind it is called RAG — retrieval-augmented generation — and it rests on embeddings. Treat this as a clear-eyed explainer, not a vendor pitch.

## Embeddings: meaning as numbers

Keyword search matches exact words. Search for "annual leave" and it may miss the policy that says "vacation entitlement". Embeddings fix that.

An embedding model converts a piece of text into a list of numbers — a vector — that captures its meaning. Texts about similar topics produce similar vectors, so they sit close together in this mathematical space. Searching becomes: find the chunks whose vectors are closest to the question's vector. That is **similarity search**, and it understands synonyms, phrasing differences and related concepts far better than keywords alone.

## The RAG pipeline, step by step

**1. Chunk the documents.** A 40-page HR policy is split into small sections — a few paragraphs each — because you want to retrieve the one relevant clause, not the whole file.

**2. Embed each chunk.** Every chunk becomes a vector, stored alongside metadata: source file, section heading, last modified date, and crucially, who may access it.

**3. Store in a vector index.** This is a database built for similarity search over millions of vectors.

**4. Retrieve.** When a user asks "How many sick days can I take without a certificate?", the question is embedded, the index returns the closest chunks, and only those the user is allowed to see.

**5. Answer with citations.** The LLM receives the question plus those chunks and is instructed to answer *from them*, citing sources. This grounding is what separates RAG from a model guessing from memory — the [knowledge cutoff](/posts/how-ai-models-are-trained/) stops mattering, because the facts come from your documents at answer time. It also keeps [token](/posts/tokens-explained-ai-cost-context-crm/) costs sane, since you send a few chunks instead of entire manuals.

## The SharePoint example — and the permissions trap

Imagine your policies and SOPs live in SharePoint: HR policies for everyone, salary bands for managers, contracts for legal. A RAG chatbot over that library is genuinely useful — staff get instant, cited answers instead of emailing HR.

But here is the trap that sinks projects: **the index must respect SharePoint permissions.** If you crawl everything with one powerful account and index it all, the chatbot becomes a back door. An intern asks a clever question and gets quoted a document they could never open in SharePoint. The fix is permission-aware indexing: store access control information with each chunk and filter retrieval by the asking user's identity, then test with accounts at different access levels before launch. No exceptions.

## Freshness: re-indexing is not optional

Policies change. If the index still holds last year's leave policy, the chatbot will confidently quote it. Plan for incremental re-indexing when documents are edited or deleted, show the source and its modified date in answers, and make document owners part of the process. A RAG system is only as trustworthy as its stalest document.

## RAG vs fine-tuning

Fine-tuning changes the model's behaviour and style; it is poor at storing facts you need to update or delete. RAG keeps facts in documents you control, with citations and access control. For company knowledge, RAG first. And once the chatbot answers well, the natural next question — should it also *act*, for example raising a ticket — is the chatbot-versus-agent decision I cover in [AI agents vs chatbots for support and CRM](/posts/ai-agents-vs-chatbots-support-crm/).

## Frequently asked questions

### What is an embedding in simple terms?

An embedding is a list of numbers that represents the meaning of a piece of text. Texts with similar meaning get similar numbers, so a computer can find relevant passages by closeness rather than exact keyword matches.

### Is RAG better than fine-tuning for company documents?

For policies, SOPs and product docs that change, usually yes. RAG answers from your current documents with citations and updates when documents change, while fine-tuning bakes knowledge into the model and goes stale.

### What is the biggest risk of a SharePoint RAG chatbot?

Permissions. If the search index ignores SharePoint access controls, the chatbot can quote HR, finance or legal documents to staff who were never allowed to open them. The index must enforce the same permissions as SharePoint itself.
