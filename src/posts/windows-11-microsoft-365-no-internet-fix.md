---
layout: post.njk
title: "Fix: Microsoft 365 Apps Say 'You'll Need the Internet for This' on Windows 11"
description: Outlook, Teams and OneDrive suddenly claim there is no internet after a Windows 11 update, even though Wi-Fi works. Here is the cause and the step-by-step fix.
category: Workplace Technology
date: 2022-05-17
readingTime: 5 min read
updated: 2026-11-18
answer: 'Outlook, Teams and OneDrive saying "You''ll need the Internet for this" on Windows 11 is usually not an internet problem — a Windows update has broken the network detection Microsoft 365 apps rely on. Install the latest Windows cumulative update, restart the PC, and sign in again. While you wait, use Outlook/Teams on the web at office.com, which bypasses the broken check.'
howto:
  - name: "Confirm it is this issue"
    text: "Check a browser loads websites while only Microsoft 365 desktop apps complain, especially right after a Windows update."
  - name: "Install the latest Windows update"
    text: "Settings, Windows Update, Check for updates, install everything including optional cumulative updates."
  - name: "Restart the PC"
    text: "Restart is not optional; the network state service only resets cleanly on reboot, then sign in to Outlook or Teams again."
  - name: "Reset the network stack if still broken"
    text: "Settings, Network and internet, Advanced network settings, Network reset, then restart and reconnect to Wi-Fi."
  - name: "Check Network Location Awareness"
    text: "Ensure the NlaSvc service is running, as it tells apps the PC is online."
faq:
  - q: "Why do Outlook and Teams say no internet when my Wi-Fi is working?"
    a: "A Windows update can break the network connectivity detection that Microsoft 365 desktop apps rely on. The connection is fine; the apps are being told it is not. Installing the latest cumulative update and restarting normally fixes it."
  - q: "Can users keep working while IT fixes this?"
    a: "Yes. The web versions of Outlook, Teams and OneDrive at office.com bypass the desktop network check, so users can work in the browser until the patch is installed."
  - q: "Will reinstalling Office fix the 'need the internet' error?"
    a: "Usually not, because the fault is in Windows network detection, not in Office. Update Windows first; only repair Office if the error remains after Windows is fully patched and restarted."
---

If your users suddenly cannot sign in to Outlook, Teams or OneDrive and see **"You'll need the Internet for this"** — while their Wi-Fi is clearly working — do not start by reinstalling Office. This is a known class of Windows 11 update issue: a cumulative update disturbs the network connectivity state that Microsoft 365 desktop apps check before signing in. The internet is fine. Windows is telling the apps it is not.

Here is the fix sequence I use, from fastest to last resort.

## Step 1: Confirm it is this issue (2 minutes)

- Open a browser and load any website. If it loads, the connection works.
- Check whether **only** Microsoft 365 desktop apps complain, while the browser and other apps are fine.
- Ask when it started. If several users report it right after Patch Tuesday or a forced restart, that strongly points to the update.

> Quick workaround so users can keep working: send them to the web versions at **office.com** — Outlook, Teams and OneDrive in the browser do not use the broken desktop check.

## Step 2: Install the latest Windows update

Microsoft normally ships a follow-up cumulative (or out-of-band) update that corrects network detection.

1. Go to **Settings → Windows Update**.
2. Click **Check for updates** and install everything offered, including optional cumulative updates.
3. **Restart the PC** — this step is not optional; the network state service only resets cleanly on reboot.
4. After restart, open Outlook or Teams and sign in again.

If your organisation uses WSUS or an endpoint manager that delays updates, check whether the latest cumulative update is approved for the affected machines. A blocked patch is the most common reason this issue "comes back".

## Step 3: Reset the network stack (if still broken)

If Windows is fully updated and restarted and apps still complain, reset the network components:

1. Open **Settings → Network & internet → Advanced network settings → Network reset**.
2. Click **Reset now** and restart when prompted.
3. Reconnect to Wi-Fi (saved networks are removed, so warn the user first).

For admins who prefer the command line, run these in an elevated terminal, then restart:

```
netsh winsock reset
netsh int ip reset
ipconfig /flushdns
```

## Step 4: Check the Network Location Awareness service

The service that tells apps "you are online" is **Network Location Awareness (NlaSvc)**.

1. Press `Win + R`, type `services.msc`, press Enter.
2. Find **Network Location Awareness** — it should be **Running** with startup type **Automatic**.
3. If it is stopped, start it, then reopen the Microsoft 365 app.

## Step 5: Only now, repair Office

If everything above fails, repair the Office installation: **Settings → Apps → Installed apps → Microsoft 365 → Modify → Quick Repair**, then **Online Repair** if needed. In my experience this is rarely the answer for this specific error — which is why it is last, not first.

<div class="callout">
<strong>Admin tip:</strong> track which KB update the affected machines received and when the fix update landed. That one line in your ticket notes saves the next engineer an hour when the next Patch Tuesday surprise arrives. If ticket volume spikes like this often, see how I <a href="/posts/automate-help-desk-ticket-triage-with-gemini/">automate help desk ticket triage with Gemini AI</a> so repeat issues get categorised instantly.
</div>

## Frequently asked questions

### Why do Outlook and Teams say no internet when my Wi-Fi is working?

A Windows update can break the network connectivity detection that Microsoft 365 desktop apps rely on. The connection is fine; the apps are being told it is not. Installing the latest cumulative update and restarting normally fixes it.

### Can users keep working while IT fixes this?

Yes. The web versions of Outlook, Teams and OneDrive at office.com bypass the desktop network check, so users can work in the browser until the patch is installed.

### Will reinstalling Office fix the error?

Usually not, because the fault is in Windows network detection, not in Office. Update Windows first; only repair Office if the error remains after Windows is fully patched and restarted.
