---
# ============================================================
# TEMPLATE POST - copy this file, rename it, replace the text.
# This file itself is NOT published (permalink: false below).
# ============================================================
layout: post.njk
permalink: false
eleventyExcludeFromCollections: true
title: "Your Post Title With the Main Keyword First"
description: One or two sentences that Google shows under your title. Include the error message or keyword people search for. Max about 155 characters ideally.
category: IT Support & Infrastructure
date: 2026-12-26
readingTime: 5 min read
updated: 2026-12-26
# answer = the "Answer first" box. 2-3 sentences that directly answer the
# search query. Google AI Overviews / ChatGPT / Perplexity quote this part.
answer: 'Direct answer in 2-3 sentences: what causes the problem and the exact fix, in the words a reader would search.'
# howto = optional step list. Becomes HowTo schema for Google/AI search.
# Delete this block if the post is not a step-by-step fix.
howto:
  - name: "First step name"
    text: "What to do in this step, one sentence."
  - name: "Second step name"
    text: "What to do in this step, one sentence."
faq:
  - q: "A question people actually Google?"
    a: "A short, direct answer in 2-3 sentences. This also becomes FAQ schema for Google."
  - q: "Second common question?"
    a: "Second short answer."
---

Opening paragraph: state the problem in the words the reader would search,
then promise the fix. Keep it under 4 lines.

## Step 1: First thing to check

Write steps as numbered lists where order matters:

1. Click this.
2. Then this.
3. Restart and test.

## Step 2: The main fix

Use **bold** for buttons and menu names, `code` for commands and file names.

> Use a quote block like this for a quick workaround or warning.

{% callout "tip", "Admin tip", "Use a callout box for the one insight that saves the reader an hour. Types: tip (green), warning (amber), note (blue)." %}

Link to a related post like [this example](/posts/power-bi-scheduled-refresh-fails-fix/) -
internal links help Google, AI search and readers.

{% affiliateBox "Make.com", "https://www.make.com/en/register?pc=atechstackpro", "One honest sentence on why you use this tool for this task." %}

## Frequently asked questions

### A question people actually Google?

Repeat the FAQ answers from the front matter here in normal text, so readers
(and AI search engines) can see them on the page.

### Second common question?

Second short answer.
