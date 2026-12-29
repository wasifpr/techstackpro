---
layout: post.njk
title: "Ransomware Readiness Checklist for Small Business: 7 Checks Before an Attack"
description: "A practical ransomware readiness checklist for small businesses: tested offline backups, patched edge devices, MFA, least privilege and a written incident plan."
category: Cybersecurity
date: 2021-10-20
readingTime: 5 min read
updated: 2026-10-14
answer: 'A small business is ransomware-ready when it has immutable or offline backups it has actually test-restored, patched VPN and firewall devices, MFA on all remote access and email, least-privilege admin accounts, email filtering with user training, and a written incident plan with named contacts. Work through those seven checks now, before an incident, because during an attack it is too late to set most of them up.'
howto:
  - name: "Set up immutable or offline backups and test a restore"
    text: "Keep at least one backup copy that ransomware cannot encrypt or delete, then restore a real file or server from it to prove it works."
  - name: "Patch VPN, firewall and other edge devices"
    text: "Update internet-facing devices first, because unpatched VPNs and firewalls are a common way in."
  - name: "Turn on MFA for remote access and email"
    text: "Require multi-factor authentication on VPN, remote desktop, Microsoft 365 or Google Workspace, and every admin account."
  - name: "Apply least-privilege admin accounts"
    text: "Give people only the access their job needs, keep separate admin accounts, and remove old accounts promptly."
  - name: "Add email filtering and train users"
    text: "Filter phishing and malicious attachments, and teach staff how to report a suspicious message instead of clicking it."
  - name: "Write an incident plan with contacts"
    text: "Document who to call, what to disconnect, and how staff communicate if email and file shares are down."
  - name: "Check cyber insurance cover"
    text: "Confirm what your policy covers, what controls it requires, and the insurer hotline number to call first."
faq:
  - q: "Are small businesses really a ransomware target?"
    a: "Yes. Reporting has consistently shown small and mid-sized businesses making up the majority of ransomware victims, often because they have valuable data but thinner IT cover than large enterprises. Attackers also know downtime hurts a small firm quickly."
  - q: "What is the single most important ransomware control?"
    a: "Tested, immutable or offline backups. If you can restore clean data without paying, an attack becomes a bad week instead of a business-ending event. An untested backup is only a hope, so restore something real at least quarterly."
  - q: "Should a small business pay a ransomware demand?"
    a: "That is a decision for the owner with legal, insurer and law-enforcement advice, not a decision to improvise under pressure. Payment does not guarantee data back or deletion of stolen copies, and may create legal risk depending on who is behind the attack."
---

Ransomware remains near the top of the threat list, and small businesses make up the majority of victims. A 20-person company often has the same email, VPN and file shares as a large one, but one part-time IT person — or none — keeping them patched and backed up.

The controls that matter are not exotic — they are the seven checks below, scaled down. Work through them with whoever looks after your IT. If an answer is "we think so", treat it as a no until someone proves it.

## 1. Immutable or offline backups — and a test restore

This is the check that decides whether an attack is survivable. Ransomware deliberately hunts for backups it can encrypt or delete, so at least one copy must be out of its reach: an immutable cloud backup (one that cannot be altered or deleted for a set retention period), or an offline copy on a drive that is physically disconnected between backups.

Then prove it works: restore a real folder, mailbox or server image, and time it. "Successful backup" reports can hide corrupt data, so test at least quarterly and after any big system change.

## 2. Patch VPN, firewall and edge devices first

Your VPN, firewall, router and any remote-access gateway sit on the internet all day, and unpatched flaws in exactly those devices are a favourite way in. Turn on automatic updates where the vendor supports them, subscribe to the vendor's security alerts, and set a monthly date to check firmware versions. Do not forget the forgotten box in the corner — an old firewall nobody owns is still internet-facing.

## 3. MFA on all remote access and email

Multi-factor authentication (MFA) should be non-negotiable on VPN, remote desktop, Microsoft 365 or Google Workspace, and every admin account. A stolen password alone should never be enough to get in.

MFA is not magic, though. Attackers now try to trick users into approving prompts or enrolling an attacker's authenticator app — I cover that in [how phishing kits bypass MFA by adding an authenticator](/posts/phishing-kit-bypasses-mfa-adds-authenticator/). Prefer authenticator apps or security keys over SMS where you can, and teach staff to deny any prompt they did not just trigger.

## 4. Least-privilege admin accounts

If everyone is a local admin and shares are open to all, one infected laptop can encrypt everything. Give people only the access their job needs, keep separate admin accounts for IT work, disable leavers' accounts the same day, and review admin rights quarterly.

## 5. Email filtering plus user training

Most ransomware still starts with a message: a fake invoice, a shared-document lure, or a call pretending to be IT support. Filtering removes much of it; short, specific training handles the rest. Staff should know how to report a suspicious message and never be punished for a false alarm.

That phone-call trick deserves its own read: [fake IT support calls and how to verify an MFA reset request](/posts/fake-it-support-calls-helpdesk-mfa-reset-verification/).

## 6. A written incident plan with contacts

On the worst day, nobody thinks clearly. Write a one- or two-page plan now: who disconnects systems, who calls the insurer and IT provider, how staff communicate if email is down, and where backup credentials are kept offline. Print it — a plan stored only on the lost file server is not a plan.

Include a simple first hour: disconnect affected machines from the network, do not wipe anything, note what you saw and when, and call your named contacts before trying heroic fixes.

## 7. Cyber insurance — check the fine print

Insurance can fund recovery help, legal advice and interruption losses. Check what it covers, which controls it requires (MFA and backups are common conditions), and the hotline to call first — many policies require notifying the insurer before engaging your own recovery firm.

> Owner's shortcut: ask your IT person five questions — When did we last test a restore? Are VPN and firewall firmware current? Is MFA on for everyone, including admins? Who has admin access, and why? Where is our printed incident plan? Vague answers are your to-do list.

None of this needs a large budget — just an owner who asks, an IT person with time to do it properly, and a quarterly re-check. Readiness is not a product you buy once; it is a short list you keep true.

## Frequently asked questions

### Are small businesses really a ransomware target?

Yes. Reporting has consistently shown small and mid-sized businesses making up the majority of ransomware victims, often because they have valuable data but thinner IT cover than large enterprises. Attackers also know downtime hurts a small firm quickly.

### What is the single most important ransomware control?

Tested, immutable or offline backups. If you can restore clean data without paying, an attack becomes a bad week instead of a business-ending event. An untested backup is only a hope, so restore something real at least quarterly.

### Should a small business pay a ransomware demand?

That is a decision for the owner with legal, insurer and law-enforcement advice, not a decision to improvise under pressure. Payment does not guarantee data back or deletion of stolen copies, and may create legal risk depending on who is behind the attack.
