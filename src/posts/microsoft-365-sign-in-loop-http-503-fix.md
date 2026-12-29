---
layout: post.njk
title: "Microsoft 365 Sign-In Loop and HTTP 503: What Broke in December 2026 and the Admin Checklist"
description: "Microsoft 365 sign-in loops and HTTP 503 errors hit desktop apps in December 2026 (MO1596765). Check Service health first — here is the admin checklist."
category: Workplace Technology
date: 2026-12-20
readingTime: 5 min read
updated: 2026-12-27
answer: 'A Microsoft 365 sign-in loop with HTTP 503 errors in December 2026 was, for many tenants, a Microsoft-side incident (MO1596765 on 17 December), not a password problem. Check Service health in the Microsoft 365 admin center and status.cloud.microsoft before resetting passwords or reinstalling Office, move users to the web apps as a workaround, and only clear cached credentials once Microsoft reports the service is recovering.'
howto:
  - name: "Check Service health first"
    text: "Open Service health in the Microsoft 365 admin center and status.cloud.microsoft, and look for the incident ID affecting sign-in before touching user accounts."
  - name: "Move users to web apps"
    text: "Send users to Outlook, Teams and OneDrive in the browser, which worked for some users while desktop apps were stuck in a sign-in loop."
  - name: "Communicate early"
    text: "Tell users it is a Microsoft-side incident, give them the web workaround, and ask them not to keep retrying sign-in or changing passwords."
  - name: "Sign out and back in properly"
    text: "Once Microsoft reports recovery, sign out of the desktop apps completely, close them, reopen, and sign in once with the work account."
  - name: "Clear cached credentials if needed"
    text: "If a user is still looping after recovery, remove stale Microsoft Office entries from Windows Credential Manager and sign in again."
  - name: "Run a post-incident review"
    text: "Record the incident ID, timeline, affected users and workaround in your ticket notes so the next outage starts with evidence, not guesswork."
faq:
  - q: "Why does Microsoft 365 keep asking me to sign in and show HTTP 503?"
    a: "In December 2026 this was linked to a Microsoft-side incident, MO1596765, reported on 17 December, with sign-in loops and HTTP 503 errors and impact reported in Europe. Desktop apps were hit hardest, while web apps worked for some users. Check Service health before assuming the password or device is at fault."
  - q: "Should I reset passwords or reinstall Office during a sign-in loop?"
    a: "No. If Service health shows an active Microsoft incident, password resets and reinstalls will not fix it and can create a second problem to clean up later. Use the web apps as a workaround and wait for Microsoft to report recovery."
  - q: "What should admins do after Microsoft says the incident is resolved?"
    a: "Ask affected users to sign out of the desktop apps fully and sign in once. If someone still loops, clear stale Office credentials in Windows Credential Manager. Then log the incident ID and timeline in a short post-incident review."
---

<figure class="diagram">
  <img src="/images/diagram-m365-signin.svg" alt="Diagram: check Microsoft 365 Service health first, use web apps during an incident, then check licensing, clear cached credentials, and repair Office only if still stuck." width="880" height="250" loading="lazy">
  <figcaption>Sign-in loop checklist in order — Service health first, repair Office last.</figcaption>
</figure>

If Outlook, Teams or OneDrive keeps bouncing users back to the sign-in screen — or shows **HTTP 503** — your first instinct as an admin is to reset a password or reinstall Office. In December 2026, that instinct would have wasted hours. A run of Microsoft-side incidents caused exactly these symptoms, and the fix was mostly to recognise that, communicate clearly, and keep people working in the browser.

This is the checklist every help desk should have pinned up during an incident like this.

## What happened in December 2026

| Date | Incident | What users saw |
|---|---|---|
| 13 December | Azure Storage outage, about 11 hours | Services depending on Azure Storage failed; IndiGo cancelled 287 flights. Microsoft said it was not a cyberattack — an internal security scan triggered a bug in a component called Host Agent, with a permanent fix planned for April 2027. |
| 14 December | MO1591835 | Teams, SharePoint, OneDrive and the Microsoft 365 admin center were disrupted, linked to an Azure DNS issue in West Europe after a faulty resolver release. |
| 17 December | MO1596765 | Sign-in loops and HTTP 503 errors, with impact reported in Europe. Desktop apps were hit; web apps worked for some users. The issue was reported widely, including by admins on Reddit's r/sysadmin. |

Three different root causes, one identical user experience: "Microsoft 365 is down and I cannot sign in." That is why the order of your checks matters more than the checks themselves.

## The admin checklist

### 1. Check Service health before anything else

Before a single password reset, open **Service health** in the Microsoft 365 admin center and check **status.cloud.microsoft**. Look for an active incident ID covering sign-in or the affected app. If MO1596765-style wording is there, you have your answer: it is Microsoft-side, and no amount of local troubleshooting will speed it up.

> Rule of thumb: if five users report the same sign-in loop within an hour, stop treating it as five user problems. It is one platform problem until proven otherwise.

### 2. Move users to the web apps

During the 17 December incident, web apps worked for some users while desktop apps looped. Send people to Outlook, Teams and OneDrive in the browser so work continues. This is the same workaround I recommend in our guide to [Microsoft 365 apps saying "you'll need the Internet for this" on Windows 11](/posts/windows-11-microsoft-365-no-internet-fix/) — the browser bypasses a surprising amount of desktop sign-in trouble.

### 3. Communicate, with wording ready to paste

Silence is what generates duplicate tickets and password-reset requests. Send something like this early:

> "We are aware some users cannot sign in to Microsoft 365 desktop apps and may see HTTP 503 errors. Microsoft has confirmed a service incident (reference MO1596765) and is working on it. Please use Outlook and Teams in your browser for now, and do not change your password. We will confirm once Microsoft reports the service is restored."

Naming the incident ID matters. It tells users — and your management — that this is tracked, real, and not your team guessing.

### 4. After recovery, sign out and back in properly

Once Microsoft reports recovery, affected users should sign out of the desktop apps completely, close them, reopen, and sign in once with their work account. Half-finished sessions from during the outage are a common reason a loop appears to "continue" after the fix.

### 5. Clear cached credentials only for stubborn cases

If a user still loops after recovery, remove stale Microsoft Office entries from **Windows Credential Manager** and sign in again. The step-by-step for this is in [Office apps repeatedly asking to sign in or showing activation errors](/posts/office-apps-sign-in-activation-issues-fix/) — use it after the incident, not during it.

### 6. Write the post-incident review while it is fresh

Record the incident ID, when your users first reported it, which apps and regions were affected, the workaround you gave, and when sign-in recovered. Ten lines now saves the next engineer from re-diagnosing a known Microsoft incident as a local fault.

## Frequently asked questions

### Why does Microsoft 365 keep asking me to sign in and show HTTP 503?

In December 2026 this was linked to a Microsoft-side incident, MO1596765, reported on 17 December, with sign-in loops and HTTP 503 errors and impact reported in Europe. Desktop apps were hit hardest, while web apps worked for some users. Check Service health before assuming the password or device is at fault.

### Should I reset passwords or reinstall Office during a sign-in loop?

No. If Service health shows an active Microsoft incident, password resets and reinstalls will not fix it and can create a second problem to clean up later. Use the web apps as a workaround and wait for Microsoft to report recovery.

### What should admins do after Microsoft says the incident is resolved?

Ask affected users to sign out of the desktop apps fully and sign in once. If someone still loops, clear stale Office credentials in Windows Credential Manager. Then log the incident ID and timeline in a short post-incident review.
