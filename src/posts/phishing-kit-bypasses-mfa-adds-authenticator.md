---
layout: post.njk
title: "Phishing Kits That Bypass MFA and Add Their Own Authenticator: How to Defend Your Tenant"
description: "December 2026 reporting describes adversary-in-the-middle phishing kits that relay MFA in real time and register the attacker's authenticator. Here is the defence checklist."
category: Cybersecurity
date: 2026-12-22
readingTime: 5 min read
updated: 2026-12-28
answer: 'Reported adversary-in-the-middle phishing kits do not break MFA codes — they relay your password and MFA approval in real time through a fake sign-in page, then register the attacker''s own authenticator method within seconds. That is why access can survive a password change. Defend by preferring phishing-resistant passkeys, FIDO2 or Windows Hello, auditing authentication methods per user in Microsoft Entra ID, and alerting on new method registrations.'
howto:
  - name: "Prefer phishing-resistant MFA"
    text: "Move users to passkeys, FIDO2 security keys or Windows Hello, which cannot be relayed through a fake sign-in page the way codes and push approvals can."
  - name: "Audit authentication methods per user"
    text: "In Microsoft Entra ID, review each user's registered authentication methods and remove anything the user does not recognise."
  - name: "Alert on new method registration"
    text: "Set up alerting so a newly added authenticator method on an account is investigated immediately, not discovered weeks later."
  - name: "Use Conditional Access as an admin control"
    text: "Apply Conditional Access policies, for example requiring phishing-resistant authentication for sensitive apps or admin roles."
  - name: "Train users to check the URL"
    text: "Teach users to verify the sign-in page domain before entering a password or approving MFA, especially from email or message links."
faq:
  - q: "Can phishing really bypass MFA?"
    a: "It does not break the MFA code itself. Adversary-in-the-middle kits relay the real sign-in in real time: you enter your password and approve MFA on a fake page, and the attacker passes both to the real service and captures the session. December 2026 reporting describes kits then adding the attacker's own authenticator method within seconds."
  - q: "If I change my password after a phishing incident, am I safe?"
    a: "Not necessarily. If the attacker registered their own authenticator method on your account, a password change alone may not remove their access. An admin should review and remove unrecognised authentication methods in Microsoft Entra ID and revoke sessions."
  - q: "What is the strongest defence against MFA phishing kits?"
    a: "Phishing-resistant authentication: passkeys, FIDO2 security keys or Windows Hello. These are bound to the real site, so a fake sign-in page cannot relay them. Combine that with auditing authentication methods and alerting on new registrations."
---

<figure class="diagram">
  <img src="/images/diagram-phishing-mfa.svg" alt="Diagram: a fake sign-in page relays your password and MFA approval in real time, the attacker gets in and adds their own authenticator." width="880" height="250" loading="lazy">
  <figcaption>How MFA relay phishing works — and why passkeys, FIDO2 and Windows Hello resist it.</figcaption>
</figure>

For years the standard advice was simple: turn on MFA and phishing becomes much harder. December 2026 reporting on adversary-in-the-middle (AiTM) phishing kits is a reminder that "harder" is not "impossible" — and that one specific trick deserves every admin's attention: after relaying your sign-in, the kit registers **the attacker's own authenticator method** on your account, reportedly within seconds.

Treat this as a practical summary of reported research — and verify the details in your own tenant before acting on them.

## How the attack works

1. The user receives a convincing email or message and clicks through to a fake sign-in page that looks like Microsoft 365.
2. The page is not just collecting the password. It sits **in the middle**: everything the user types or approves is relayed in real time to the real Microsoft sign-in.
3. The user enters their password and approves the MFA prompt or code. From Microsoft's side, this looks like a legitimate sign-in — because, in a sense, it is one.
4. With that live session, the kit reportedly adds a new authentication method controlled by the attacker, such as their own authenticator app.
5. Now the attacker can sign in later on their own. Crucially, **changing the password afterwards may not evict them**, because their registered method is still on the account.

That last step is what makes this different from ordinary credential theft, and why incident response that stops at "reset the password" can leave the door open.

## The defence checklist

### 1. Prefer phishing-resistant MFA

Passkeys, FIDO2 security keys and Windows Hello are bound to the real website, so a lookalike page cannot relay them. Codes and push approvals can be relayed; a passkey cannot. Prioritise admins and finance users first if a full rollout takes time.

### 2. Audit authentication methods per user

In **Microsoft Entra ID**, review the authentication methods registered for each user — especially after any suspected phishing incident — and remove anything the user does not recognise. Make this a standard step in your incident process, alongside password reset and session revocation, not an afterthought.

### 3. Alert on new method registration

A new authenticator method appearing on an account is a high-signal event. Set up alerting or a regular report so it is investigated the same day. The gap between "attacker adds a method" and "someone notices" is where the damage happens.

### 4. Use Conditional Access as an admin control

Conditional Access policies can require phishing-resistant authentication for sensitive applications or privileged roles, and add conditions around sign-in risk and location. Work with your identity admin or Microsoft's documentation when designing policies — but do not skip the control because it looks complex.

### 5. Train users to check the URL

Technology aside, the attack still starts with a click. Teach users to check the sign-in page domain before entering a password or approving MFA, and to navigate to Microsoft 365 directly instead of following sign-in links in email. The same verification habit protects your help desk too — see [fake IT support calls and how to verify MFA reset requests](/posts/fake-it-support-calls-helpdesk-mfa-reset-verification/). And if an attacker does get in, your preparation decides the outcome: work through our [ransomware readiness checklist for small businesses](/posts/ransomware-readiness-checklist-small-business/).

## Frequently asked questions

### Can phishing really bypass MFA?

It does not break the MFA code itself. Adversary-in-the-middle kits relay the real sign-in in real time: you enter your password and approve MFA on a fake page, and the attacker passes both to the real service and captures the session. December 2026 reporting describes kits then adding the attacker's own authenticator method within seconds.

### If I change my password after a phishing incident, am I safe?

Not necessarily. If the attacker registered their own authenticator method on your account, a password change alone may not remove their access. An admin should review and remove unrecognised authentication methods in Microsoft Entra ID and revoke sessions.

### What is the strongest defence against MFA phishing kits?

Phishing-resistant authentication: passkeys, FIDO2 security keys or Windows Hello. These are bound to the real site, so a fake sign-in page cannot relay them. Combine that with auditing authentication methods and alerting on new registrations.
