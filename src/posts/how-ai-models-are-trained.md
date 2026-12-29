---
layout: post.njk
title: "How AI Models Are Trained: A Plain-English Guide to Pre-Training, Fine-Tuning and RLHF"
description: "How are AI models like ChatGPT actually trained? Data, pre-training, fine-tuning, human feedback, evaluation and inference explained simply, with a workplace analogy."
category: AI 101
date: 2024-10-23
readingTime: 4 min read
updated: 2026-10-21
answer: 'AI models are trained in stages: first they learn language patterns from huge amounts of text during pre-training, then they are fine-tuned to follow instructions and shaped with human feedback to be helpful and safer. After testing, the finished model is deployed for inference — that is the moment you actually chat with it. The model does not keep learning from your chats, which is why it has a knowledge cutoff.'
faq:
  - q: "Does an AI model learn from my conversations?"
    a: "Usually not in real time. Your chats do not retrain the underlying model on the spot. Providers may use feedback to improve future versions, but the model you are talking to today is a fixed, already-trained version."
  - q: "Why do AI models have a knowledge cutoff date?"
    a: "Because pre-training uses data collected up to a certain point, and training takes months. Anything that happened after that data was gathered is not in the model unless the product adds live search or your own documents at answer time."
  - q: "What is the difference between training and inference?"
    a: "Training is the expensive process of building and adjusting the model. Inference is using the finished model to answer a prompt. Training happens rarely in large data centres; inference happens every time you press Enter."
---

"How was this thing actually trained?" is one of the most common AI questions. Here is the pipeline, without the maths.

Think of it like onboarding a new employee. First they read everything, then they learn how your company works, then a manager reviews their work, then they are tested, and only then do they start answering customers.

## Step 1: Collecting and cleaning the data

Training starts with data: books, websites, code, articles and other text, gathered at enormous scale. Raw internet text is messy, so it is cleaned — duplicates removed, low-quality and harmful content filtered, personal information stripped where possible.

This is the new employee reading the entire company library plus a large chunk of the public internet. What goes in at this stage shapes what the model can ever know, which is why data quality matters as much as data quantity.

## Step 2: Pre-training — learning to predict the next word

Pre-training is the big, expensive stage. The model reads text and repeatedly plays one game: given the words so far, predict the next word — or more precisely, the next [token](/posts/tokens-explained-ai-cost-context-crm/). When it guesses wrong, its internal settings (called weights or parameters) are adjusted slightly. Repeat that trillions of times and patterns emerge: grammar, facts, reasoning styles, even how code is structured.

This needs thousands of specialised chips called GPUs running for weeks or months in large data centres. That is why building a frontier model costs so much, and why only well-funded organisations do it from scratch. If you want the basics first, start with [what a large language model really is](/posts/what-is-an-llm-really/).

At the end of pre-training you have a very knowledgeable autocomplete — impressive, but not yet a helpful assistant. Ask it a question and it might continue with more questions, because that is what text on the internet often does.

## Step 3: Fine-tuning and instruction tuning

Next, the model is fine-tuned on carefully prepared examples of good behaviour: a question paired with a helpful answer, an instruction paired with the task done properly. This is called instruction tuning.

In our analogy, the new employee now learns your company's way of working: how to greet a customer, how to format a ticket update, when to escalate. The underlying knowledge was already there; this stage teaches it how to *use* that knowledge in conversation.

## Step 4: Human feedback and safety tuning (RLHF)

Then comes RLHF — reinforcement learning from human feedback. Human reviewers compare two or more model answers and pick the better one. Those preferences train the model to favour answers that are helpful, honest and harmless, and to refuse or redirect requests that are dangerous or disallowed.

This is the manager reviewing draft replies before they go to customers. It does not make the model perfect — models can still be confidently wrong — but it is a large part of why modern assistants feel polite and structured instead of rambling.

## Step 5: Evaluation

Before release, the model is evaluated: tested on exams, coding tasks, reasoning problems, safety scenarios and attempts to trick it into bad behaviour. Teams measure where it fails, fix what they can, and decide whether it is ready. Evaluation continues after launch too, because real users always find cases the test set missed.

## Step 6: Inference — actually using the model

Inference is simply running the finished model to answer you. No weights change; the model reads your prompt and generates tokens one by one. That is why inference is fast and comparatively cheap, while training is slow and expensive — and why you are usually charged per token when you use an API.

## Why the knowledge cutoff exists, and where RAG fits

Because training data is collected up to a point and training takes time, every model has a **knowledge cutoff**: it does not inherently know about later events, or about your company's internal documents.

There are two ways to close that gap. Retraining or fine-tuning bakes new knowledge into the weights — slow, costly, and hard to update or delete. The alternative is retrieval-augmented generation (RAG): keep the model as it is, and fetch relevant documents at question time to ground the answer. I explain that pattern in [embeddings and RAG with SharePoint, explained](/posts/embeddings-and-rag-with-sharepoint-explained/). For most workplace use cases — policies, SOPs, product docs — RAG is the practical first choice.

## Frequently asked questions

### Does an AI model learn from my conversations?

Usually not in real time. Your chats do not retrain the underlying model on the spot. Providers may use feedback to improve future versions, but the model you are talking to today is a fixed, already-trained version.

### Why do AI models have a knowledge cutoff date?

Because pre-training uses data collected up to a certain point, and training takes months. Anything that happened after that data was gathered is not in the model unless the product adds live search or your own documents at answer time.

### What is the difference between training and inference?

Training is the expensive process of building and adjusting the model. Inference is using the finished model to answer a prompt. Training happens rarely in large data centres; inference happens every time you press Enter.
