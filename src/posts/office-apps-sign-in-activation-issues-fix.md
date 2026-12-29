---
layout: post.njk
title: "Office Apps Repeatedly Asking to Sign In or Activation Errors: Step-by-Step Fix"
description: "Word, Excel and Outlook keep asking to sign in or show activation errors since mid-December 2026. Confirm licensing, clear cached credentials and repair Office in the right order."
category: IT Support & Infrastructure
date: 2026-12-21
readingTime: 5 min read
updated: 2026-12-27
answer: 'Office desktop apps repeatedly asking to sign in, or showing activation errors, is usually a licensing or cached-credential problem on the device — unless Microsoft Service health shows an active incident. Confirm the user''s licence in the Microsoft 365 admin center, sign out of all Office accounts and back in, clear Office entries in Windows Credential Manager, check the device date and time, and only then run Office Quick Repair or Online Repair.'
howto:
  - name: "Check Service health first"
    text: "Look at Service health in the Microsoft 365 admin center to decide whether this is a Microsoft-side incident or a problem on the user's device."
  - name: "Confirm licensing in the admin center"
    text: "Verify the user has an active Microsoft 365 licence that includes the desktop apps, and that the licence is actually assigned to their account."
  - name: "Sign out of all Office accounts"
    text: "In any Office app, sign out of every account shown, close all Office apps, reopen one, and sign in once with the correct work account."
  - name: "Clear cached credentials"
    text: "Remove Microsoft Office entries from Windows Credential Manager so Office stops presenting a stale or wrong token."
  - name: "Check date and time"
    text: "Confirm the device date, time and time zone are correct and syncing automatically, as clock drift breaks sign-in tokens."
  - name: "Repair Office"
    text: "Run Quick Repair first, then Online Repair if activation errors remain after licensing and credentials are confirmed clean."
faq:
  - q: "Why does Office keep asking me to sign in every time I open Word or Excel?"
    a: "Usually Office is holding a stale or conflicting cached credential, or the account signed in does not match the account holding the licence. Signing out of all Office accounts, clearing Office entries in Windows Credential Manager, and signing in once with the work account fixes most cases."
  - q: "How do I know if the activation error is Microsoft's fault or my PC's?"
    a: "Check Service health in the Microsoft 365 admin center. If there is an active sign-in incident and many users are affected at once, it is Microsoft-side. If it is one user on one device, work through licensing, cached credentials and repair on that device."
  - q: "Will Quick Repair delete my documents or settings?"
    a: "No. Quick Repair fixes the Office installation files without touching your documents. Online Repair is a deeper reinstall of Office itself, so it takes longer, but your files stored locally or in OneDrive are not deleted."
---

Since around 14 December 2026, admins on Reddit's r/sysadmin have been reporting the same frustrating pattern: Office desktop apps — Word, Excel, Outlook — repeatedly asking users to sign in, or throwing activation errors, sometimes on machines that worked fine the day before. This is exactly the kind of ticket that eats a morning if you troubleshoot it in the wrong order.

Here is the order that works.

## First, decide: Microsoft-side or this device?

Before touching the user's PC, check **Service health** in the Microsoft 365 admin center. December 2026 had real Microsoft-side sign-in incidents — I covered the timeline in [Microsoft 365 sign-in loop and HTTP 503: what broke in December 2026](/posts/microsoft-365-sign-in-loop-http-503-fix/). If Service health shows an active incident and several users are affected, stop here: give users the web apps and wait for recovery. If it is one user on one device, keep going.

## Step 1: Confirm licensing in the admin center

Activation errors are often just licensing errors wearing a disguise.

1. Open the **Microsoft 365 admin center → Users → Active users**.
2. Select the user and check **Licenses and apps**.
3. Confirm they have an active licence that includes the desktop apps, and that it is assigned — not just purchased.
4. Also confirm the email address they sign in with matches the licensed account. A personal Microsoft account signed in alongside the work account is a classic cause of loops.

## Step 2: Sign out of all Office accounts, then back in once

1. Open Word or Excel and go to **File → Account**.
2. Sign out of **every** account listed, not just the work one.
3. Close all Office apps completely.
4. Reopen one app and sign in once, with the correct work account.

Multiple half-signed-in accounts are the single most common reason Office "forgets" a sign-in between launches.

## Step 3: Clear cached credentials in Windows Credential Manager

If the prompt keeps returning, Office is probably presenting a stale token.

1. Search Windows for **Credential Manager** and open **Windows Credentials**.
2. Remove entries starting with `MicrosoftOffice` or referencing Office/Outlook sign-in.
3. Restart the Office app and sign in again so fresh credentials are stored.

> Warn the user first: they will be asked to sign in again, and should have their password and MFA method handy before you clear anything.

## Step 4: Check the device date and time

Sign-in tokens are time-sensitive. A device clock that has drifted — common after a flat battery or a manual time change — can cause repeated sign-in and activation failures that look like account problems. Set **Settings → Time & language → Date & time** to automatic and sync now, then test again.

## Step 5: Repair Office — Quick first, then Online

Only now, with licensing and credentials confirmed clean, repair the installation:

1. **Settings → Apps → Installed apps → Microsoft 365 → Modify**.
2. Run **Quick Repair** and test.
3. If activation errors remain, run **Online Repair**. It takes longer and needs an internet connection, but it rebuilds the Office installation properly.

If users also see a "no internet" message in the apps, that is a different fault — see our fix for [Microsoft 365 apps saying "you'll need the Internet for this" on Windows 11](/posts/windows-11-microsoft-365-no-internet-fix/).

## Frequently asked questions

### Why does Office keep asking me to sign in every time I open Word or Excel?

Usually Office is holding a stale or conflicting cached credential, or the account signed in does not match the account holding the licence. Signing out of all Office accounts, clearing Office entries in Windows Credential Manager, and signing in once with the work account fixes most cases.

### How do I know if the activation error is Microsoft's fault or my PC's?

Check Service health in the Microsoft 365 admin center. If there is an active sign-in incident and many users are affected at once, it is Microsoft-side. If it is one user on one device, work through licensing, cached credentials and repair on that device.

### Will Quick Repair delete my documents or settings?

No. Quick Repair fixes the Office installation files without touching your documents. Online Repair is a deeper reinstall of Office itself, so it takes longer, but your files stored locally or in OneDrive are not deleted.
