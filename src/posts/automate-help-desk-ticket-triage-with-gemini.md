---
layout: post.njk
title: "How to Automate IT Help Desk Ticket Triage Using Gemini AI"
description: Use Google Gemini with Make.com or n8n to read incoming support tickets, categorise them, set priority and route them automatically — step-by-step setup with the exact prompt.
category: AI & Automation
date: 2025-11-19
readingTime: 8 min read
updated: 2026-12-02
answer: 'You can automate help desk ticket triage without code: connect your support mailbox to Google Gemini using Make.com or n8n, force Gemini to reply with strict JSON containing Category, Priority and Summary, then route tickets automatically by category and priority. Humans keep control and can override the AI''s suggestion.'
howto:
  - name: "Trigger on new ticket emails"
    text: "In Make.com watch the support inbox with the Microsoft 365 Email or Gmail module, filtering out replies and system mail."
  - name: "Send the ticket to Gemini"
    text: "Add the Google Gemini module with your Google AI Studio API key and map subject plus body into the prompt."
  - name: "Use a strict JSON triage prompt"
    text: "Force Category, Priority and Summary fields with fixed allowed values so the next module can parse reliably."
  - name: "Route by category and priority"
    text: "Use a Router: critical alerts to Teams or Slack immediately, access tickets to the identity queue, and so on."
  - name: "Pilot, then roll out"
    text: "Start with a pilot mailbox, review AI decisions, and keep a human override before full rollout."
faq:
  - q: "Do I need to code to automate ticket triage with Gemini?"
    a: "No. With a visual automation tool like Make.com or n8n you connect your mailbox, send the ticket text to Gemini with a prompt, and route the result — no custom code required. A developer can later rebuild the same flow in Python if volume grows."
  - q: "Will AI triage replace help desk staff?"
    a: "No. It removes the reading-and-sorting step so technicians start on the actual problem sooner. Keep a human in control: the AI suggests category and priority, and staff can override both."
  - q: "Is it safe to send ticket contents to an AI API?"
    a: "Only send what the workflow needs, avoid passwords and sensitive personal data in tickets, and check your organisation's data policy and the AI provider's data terms before going live. Start with a pilot mailbox."
---

Level 1 support spends a surprising part of the week just **reading** tickets: is this a password reset or a server outage? Network or access? Who should take it? That reading-and-sorting step is exactly what a large language model is good at — and you can automate it without writing code.

In this guide we connect a support mailbox to **Google Gemini** using a visual automation tool, so every incoming ticket is automatically categorised, given a priority, and routed to the right queue.

{% affiliateBox "Make.com", "https://www.make.com/en/register?pc=atechstackpro", "a visual automation platform with a free tier that connects email, Gemini and your tools without code. Prefer open source? The same flow works in n8n." %}

## What you need

- A support mailbox (Microsoft 365 or Gmail) that receives tickets
- A free Google AI Studio account for a Gemini API key
- A Make.com (or n8n) account
- Somewhere to send the result: your ticketing system, a Teams/Slack channel, or a spreadsheet to start

## Step 1: Trigger on new ticket emails

In Make, create a new scenario and add the **Microsoft 365 Email** (or Gmail) module: *Watch emails* in the support inbox. Filter so it only runs on genuine new tickets — for example, subject does not start with "RE:" and sender is not your own system.

## Step 2: Send the ticket to Gemini

Add the **Google Gemini** module (*Create a completion* / *Generate content*) and connect it with your API key from Google AI Studio. Map the email subject + body into the prompt below.

## Step 3: Use this triage prompt

The secret to reliable triage is forcing a strict output format. Use this prompt:

> You are an expert IT Help Desk Dispatcher. Read the following IT support ticket: [insert email subject and body].
>
> Reply with **strict JSON only**, no extra text, in this format:
> `{"Category": "...", "Priority": "...", "Summary": "..."}`
>
> Category must be exactly one of: Network, Hardware, Software, Access, Microsoft 365, Dynamics 365, Power BI.
> Priority must be exactly one of: Low, Medium, High, Critical. Use Critical only if multiple users are affected or a system is down.
> Summary: one sentence, maximum 20 words.

Strict JSON matters: the next module can parse it reliably instead of guessing where the category is in a paragraph. This idea — controlling the model's output — is covered in plain English in our AI 101 articles.

## Step 4: Route by category and priority

Add a **Router** module after Gemini:

- **Critical / High** → post an alert to your Teams or Slack support channel immediately, with the summary and a link to the ticket.
- **Access** → assign to the identity/access queue.
- **Microsoft 365 / Dynamics 365 / Power BI** → assign to the applications team. (These are the systems behind common tickets like the [Microsoft 365 "no internet" error](/posts/windows-11-microsoft-365-no-internet-fix/) and [Power BI refresh failures](/posts/power-bi-scheduled-refresh-fails-fix/).)
- **Everything else** → default L1 queue.

If your ticketing tool has an API or email-to-ticket with tags, write the category and priority back onto the ticket so reporting stays clean.

## Step 5: Pilot before you trust it

1. Run the scenario on a **test mailbox** first with 20–30 real (anonymised) past tickets.
2. Compare AI category/priority against what your team chose. Tune the prompt's category definitions where it disagrees.
3. Go live with a human override: the AI suggests, the dispatcher can change it in one click.
4. Review a sample weekly for the first month.

<div class="callout">
<strong>Data safety:</strong> never let users email passwords to support, and strip signatures/attachments before sending text to the API. Check your organisation's AI/data policy and Gemini's data terms before processing real tickets.
</div>

## Where to take it next

Once triage works, the same pattern automates other repetitive reading tasks — for example [cleaning and entering Excel data with Gemini](/posts/automate-excel-data-entry-with-gemini/), or drafting first replies for common questions (always human-approved before sending).

## Frequently asked questions

### Do I need to code to automate ticket triage with Gemini?

No. With Make.com or n8n you connect the mailbox, send ticket text to Gemini with a prompt, and route the result. A developer can rebuild the same flow in Python later if volume grows.

### Will AI triage replace help desk staff?

No. It removes the reading-and-sorting step so technicians start on the actual problem sooner. Keep a human in control who can override category and priority.

### Is it safe to send ticket contents to an AI API?

Only send what the workflow needs, keep passwords and sensitive data out of tickets, and check your organisation's data policy and the provider's terms before going live. Start with a pilot mailbox.
