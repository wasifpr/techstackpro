---
layout: post.njk
title: "Prompting That Works: A Copy-Paste Prompt Template for Support and CRM Tasks"
description: "A practical prompt template with role, context, constraints, examples and output format — plus a filled example for summarising tickets and drafting replies."
category: AI 101
date: 2025-02-19
readingTime: 4 min read
updated: 2026-11-04
answer: 'Good prompting is a structure, not a trick: give the AI a role, the context, clear constraints, one or two examples of good output, and the exact format you want back. Then iterate — correct one thing at a time instead of starting over. The copy-paste template in this post works for ticket summaries, draft replies and CRM notes.'
howto:
  - name: "Set the role"
    text: "Tell the AI who it is acting as, for example a support specialist writing for non-technical users."
  - name: "Give the context"
    text: "Paste the ticket, email or notes it should work from, and say who the audience is."
  - name: "Add constraints"
    text: "State limits such as word count, tone, what not to promise, and when to say it does not know."
  - name: "Show an example"
    text: "Include one or two examples of the output you like so the model copies the pattern."
  - name: "Specify the output format"
    text: "Ask for headings, bullets, a table or JSON so the result drops straight into your workflow."
  - name: "Iterate"
    text: "Ask for one change at a time — shorter, warmer, more technical — until it fits."
faq:
  - q: "What makes a good AI prompt?"
    a: "A good prompt states the role, the context, the constraints, an example of good output and the format you want. Vague prompts get vague answers; specific prompts with a clear output shape get usable drafts first time."
  - q: "What is few-shot prompting?"
    a: "Few-shot prompting means including a few examples of input and desired output inside your prompt. The model copies the pattern, which is the fastest way to get consistent tone, length and structure."
  - q: "Is it safe to paste customer tickets into ChatGPT or Gemini?"
    a: "Not into public consumer tools. Remove names, emails, account numbers and other personal or confidential data first, or use your organisation's approved enterprise AI tool with its data protections enabled."
---

Most disappointing AI answers are not the model's fault — they are vague prompts. "Write a reply to this customer" gives the model nothing to work with, so it guesses. In enterprise support work, the prompts that work every time all share the same structure. Here it is, with a template you can copy.

If you are new to how these models work, read [what an LLM really is](/posts/what-is-an-llm-really/) first — prompting makes more sense once you know the model is predicting likely text, not looking up facts.

## The framework: six ingredients

**1. Role.** Who is the AI acting as? "You are a support specialist for a business software product, writing for non-technical users" sets vocabulary and tone instantly.

**2. Context.** What should it work from, and who is the audience? Paste the ticket or email thread (cleaned of personal data — more on that below) and say what outcome you need.

**3. Constraints.** The rules: maximum length, tone, things it must not promise (refunds, dates, root causes you have not confirmed), and an instruction to say "not stated" rather than invent details.

**4. Examples (few-shot).** One or two examples of output you like. This is the highest-leverage ingredient — the model copies patterns far better than it follows abstract instructions.

**5. Output format.** Headings, bullets, a table, or JSON if the result feeds another system. If you want to paste it into a CRM field, say so.

**6. Iterate.** Treat the first answer as a draft. Ask for one change at a time: "shorter", "warmer opening", "add the workaround step". Restarting from scratch throws away what already worked.

## Copy-paste template

```
You are a [ROLE] writing for [AUDIENCE].

Task: [WHAT YOU WANT, in one sentence]

Context:
[PASTE THE TICKET / EMAIL / NOTES HERE]

Constraints:
- Maximum [NUMBER] words
- Tone: [professional and warm / technical / plain English]
- Do not promise [dates, refunds, fixes] that are not in the context
- If something is not stated in the context, write "not stated" — do not invent it

Example of good output:
[PASTE ONE EXAMPLE YOU LIKE]

Output format:
[Headings / bullets / table / JSON — describe the exact shape]
```

## Filled example: summarise a ticket and draft the reply

```
You are a support specialist writing for a non-technical business user.

Task: Summarise this ticket for the CRM, then draft a reply to the user.

Context:
User reports Outlook on Windows keeps asking for password since
yesterday. Webmail works. Colleague on same network is fine.
Tried restarting Outlook. No error code shown.

Constraints:
- Summary: maximum 40 words. Reply: maximum 120 words
- Tone: calm, plain English, no jargon
- Do not promise a fix time
- If something is not stated, write "not stated"

Output format:
Summary: [one paragraph]
Likely category: [account / network / app / device]
Draft reply: [ready to send, with one clear next step]
```

That structure is also what sits behind automation. When I [automate help desk ticket triage with Gemini](/posts/automate-help-desk-ticket-triage-with-gemini/), the prompt inside the workflow is basically this template with variables filled in automatically.

## Common mistakes

- **No audience.** "Explain this error" produces a textbook. "Explain this to a sales manager in two sentences" produces something sendable.
- **Asking for everything at once.** Summary, root cause, reply and escalation note in one prompt usually means four mediocre outputs. Split it, or specify the format tightly.
- **No example.** Describing your house style in words is hard; showing one good reply is easy and works better.
- **Trusting invented details.** Models fill gaps fluently. The "write not stated" constraint, plus a human read-through, is non-negotiable for anything customer-facing.

> Privacy warning: never paste customer names, emails, phone numbers, account details or confidential documents into public AI tools. Clean the text first, or use your organisation's approved enterprise tool. A great prompt is not worth a data leak.

## Frequently asked questions

### What makes a good AI prompt?

A good prompt states the role, the context, the constraints, an example of good output and the format you want. Vague prompts get vague answers; specific prompts with a clear output shape get usable drafts first time.

### What is few-shot prompting?

Few-shot prompting means including a few examples of input and desired output inside your prompt. The model copies the pattern, which is the fastest way to get consistent tone, length and structure.

### Is it safe to paste customer tickets into ChatGPT or Gemini?

Not into public consumer tools. Remove names, emails, account numbers and other personal or confidential data first, or use your organisation's approved enterprise AI tool with its data protections enabled.
