---
layout: post.njk
title: "Fake IT Support Calls Targeting the Help Desk: An MFA Reset Verification Procedure That Works"
description: "Attackers phone the help desk pretending to be employees locked out of MFA. Use out-of-band callback verification, manager approval and short-lived temporary access passes."
category: Cybersecurity
date: 2023-06-14
readingTime: 5 min read
updated: 2026-09-16
answer: 'Never reset a password or MFA method based on an inbound phone call alone, however convincing the caller sounds. Verify out of band: call back the number on file in HR or your CRM — not a number the caller gives you — get manager approval for privileged accounts, issue a temporary access pass with a short expiry, and log the request while notifying the real user on a second channel.'
howto:
  - name: "Never reset on an inbound call alone"
    text: "Treat every inbound MFA or password reset request as unverified, no matter how urgent or senior the caller claims to be."
  - name: "Call back the number on file"
    text: "End the call and dial the phone number recorded in HR or your CRM for that employee, never a number the caller provides."
  - name: "Get manager approval for privileged accounts"
    text: "For admins, finance and other privileged accounts, require the person's manager to approve the reset through a known channel."
  - name: "Issue a temporary access pass with short expiry"
    text: "Instead of a permanent reset, issue a temporary access pass that expires quickly so the user can re-register their own MFA method."
  - name: "Log it and notify on a second channel"
    text: "Record the request in the ticket system and notify the real user via a second channel so a fraudulent reset is spotted immediately."
faq:
  - q: "Why do attackers call the help desk instead of hacking the account directly?"
    a: "Because a helpful agent can be faster than any technical exploit. If an attacker has harvested a password through phishing, the only thing between them and the account is MFA — and a convincing phone call asking for an MFA reset can remove that barrier if verification is weak."
  - q: "What is out-of-band verification for an MFA reset?"
    a: "It means confirming the request through a channel the caller does not control. You end the inbound call and call back the number on file in HR or your CRM, or get manager approval through a known channel, before making any change to the account."
  - q: "What should a help desk agent say to a caller demanding an urgent reset?"
    a: "Use a fixed script: explain that for their security you must call back the number on file and cannot reset MFA on an inbound call. A genuine employee will accept the process; pressure, threats or refusal to be called back are red flags to escalate, not reasons to skip steps."
---

The most effective attack on MFA is not technical. It is a phone call. Attackers harvest credentials through phishing, then ring the help desk pretending to be the employee — locked out, in a hurry, maybe travelling — and ask for an MFA reset. If the agent complies, the attacker registers their own authenticator and the account is theirs. It is the human version of the trick I described in [phishing kits that bypass MFA and add their own authenticator](/posts/phishing-kit-bypasses-mfa-adds-authenticator/).

A busy help desk is under enormous pressure to just help. That is exactly why verification has to be a procedure, not a judgement call. Here is one you can adopt as-is.

## The verification procedure

### 1. Never reset on an inbound call alone

Make this absolute: no password reset and no MFA change based solely on an inbound call, regardless of urgency, seniority claimed, or details the caller knows. Names, employee IDs and manager names are often obtainable from LinkedIn or a previous phishing email, so "they knew a lot about us" proves very little.

### 2. Call back the number on file

End the call politely, then dial the number recorded for that employee in HR records or your CRM. Never use a number the caller gives you — that just calls the attacker back. If the number on file is outdated, that is an HR data problem to fix through your normal process, not a reason to improvise during a reset.

### 3. Manager approval for privileged accounts

For administrators, finance staff and anyone with access to sensitive systems, require approval from their manager through a known channel — a call to the manager's number on file, or an approval in your ticketing system. The more powerful the account, the more people should have to agree before its MFA changes.

### 4. Temporary access pass, short expiry

Instead of fully resetting MFA on the spot, issue a **temporary access pass** with a short expiry so the verified user can sign in and re-register their own authenticator method. A short-lived pass limits the damage if anything about the request later turns out to be wrong.

### 5. Log everything and notify on a second channel

Record the request, the verification steps taken, and who approved it in your ticket system. Then notify the real user through a second channel — for example an email or message saying their MFA was reset and to contact IT immediately if they did not request it. That notification is often how a fraudulent reset gets caught within minutes instead of weeks. Pair this with the broader preparation in our [ransomware readiness checklist for small businesses](/posts/ransomware-readiness-checklist-small-business/), because a compromised account is frequently where a bigger incident starts.

## Script wording for agents

Give agents exact words, so nobody has to improvise under pressure:

> "I can help with that. For your security, I'm not able to reset MFA on an inbound call. I'll call you back on the number we have on file for you, and then we can complete the reset together. It only takes a couple of minutes."

If the caller pushes back, threatens, or insists on a different number, that is information — escalate to a supervisor and log it as a suspected social-engineering attempt. A genuine employee might be annoyed; they will still accept the callback. And back your agents publicly when they follow the procedure, even if the caller turns out to be a senior manager. The first time an agent is overruled for following the process, the process stops existing.

## Frequently asked questions

### Why do attackers call the help desk instead of hacking the account directly?

Because a helpful agent can be faster than any technical exploit. If an attacker has harvested a password through phishing, the only thing between them and the account is MFA — and a convincing phone call asking for an MFA reset can remove that barrier if verification is weak.

### What is out-of-band verification for an MFA reset?

It means confirming the request through a channel the caller does not control. You end the inbound call and call back the number on file in HR or your CRM, or get manager approval through a known channel, before making any change to the account.

### What should a help desk agent say to a caller demanding an urgent reset?

Use a fixed script: explain that for their security you must call back the number on file and cannot reset MFA on an inbound call. A genuine employee will accept the process; pressure, threats or refusal to be called back are red flags to escalate, not reasons to skip steps.
