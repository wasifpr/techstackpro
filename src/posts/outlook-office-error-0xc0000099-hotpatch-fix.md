---
layout: post.njk
title: "Outlook Error 0xC0000099 After Windows Hotpatch: Microsoft's Official Fix"
description: "Outlook or Office won't open with ERROR_ALLOTTED_SPACE_EXCEEDED (0xC0000099) after a Windows 11 hotpatch? Set HotPatchTableSize to 2000 hex — here is how."
category: IT Support & Infrastructure
date: 2026-12-28
readingTime: 5 min read
updated: 2026-12-28
answer: 'Outlook and Office failing with ERROR_ALLOTTED_SPACE_EXCEEDED (0xC0000099) on Windows 11 hotpatch PCs is a Microsoft known issue (listed on KB5135659, 8 December 2026) linked to apps loading the 32-bit msi.dll. The official workaround is to set HotPatchTableSize to 2000 hexadecimal (8192 decimal) under HKLM\SYSTEM\CurrentControlSet\Control\Session Manager\Memory Management, then restart. Do not reinstall Office first.'
howto:
  - name: "Confirm the exact error"
    text: "Check the error is ERROR_ALLOTTED_SPACE_EXCEEDED (0xC0000099) when installing, launching or using Outlook or another Office app."
  - name: "Confirm the PC is on hotpatch"
    text: "Check Settings, System, About and Windows Update history for a hotpatch update such as KB5135659; standard monthly-update PCs are not expected to be affected."
  - name: "Back up the registry"
    text: "Back up the registry key or create a restore point before editing, as Microsoft advises, because the change is machine-wide."
  - name: "Set HotPatchTableSize to 2000 hex"
    text: "In Registry Editor open HKLM\\SYSTEM\\CurrentControlSet\\Control\\Session Manager\\Memory Management and set HotPatchTableSize to 2000 with Base set to Hexadecimal (8192 decimal in scripts)."
  - name: "Restart and test"
    text: "Restart the device, then test Outlook, another Office app, and installing or updating the app that was failing."
faq:
  - q: "Why does Outlook show error 0xC0000099 after a Windows update?"
    a: "Microsoft lists this as a known issue on hotpatch update KB5135659 (8 December 2026): applications that load the 32-bit Windows Installer DLL (msi.dll) can fail to install, launch or run with ERROR_ALLOTTED_SPACE_EXCEEDED (0xC0000099). Affected apps can include Outlook and other Office products. A permanent resolution is planned for a future Windows update, with no date given."
  - q: "Should I set HotPatchTableSize to 2000 or 8192?"
    a: "Both describe the same stored value in different bases. In Registry Editor, type 2000 with Base set to Hexadecimal. In PowerShell, Intune or any script that takes a decimal number, set 8192 — typing 2000 in a script stores decimal 2000, which is not the value Microsoft intends."
  - q: "Does this affect home PCs on the normal monthly update?"
    a: "Microsoft says devices that installed the November 2026 standard monthly security update are not expected to be affected. This is a hotpatch issue on managed Windows 11 devices. If HotPatchTableSize is missing, the PC may not be on hotpatch — escalate to IT instead of creating values by guesswork."
---

<figure class="diagram">
  <img src="/images/diagram-outlook-0xc0000099.svg" alt="Diagram: confirm error 0xC0000099, check the PC is on Windows hotpatch, back up the registry, set HotPatchTableSize to 2000 hexadecimal (8192 decimal), then restart and test Outlook." width="880" height="250" loading="lazy">
  <figcaption>The 0xC0000099 fix in order — and the hex-versus-decimal trap that catches scripts.</figcaption>
</figure>

If Outlook suddenly refuses to open — or Office will not install — and the error reads **ERROR_ALLOTTED_SPACE_EXCEEDED (0xC0000099)**, stop before you reinstall anything. On managed Windows 11 PCs this is a known Microsoft hotpatch issue with an official registry workaround, and reinstalling Office will not fix it.

## What Microsoft says is happening

Microsoft lists the issue under known issues for hotpatch update **KB5135659** (8 December 2026, Windows 11 24H2/25H2/26H2). Devices may see `ERROR_ALLOTTED_SPACE_EXCEEDED (0xC0000099)` when installing, launching or running some applications. Microsoft's investigation points to applications that load the **32-bit Windows Installer DLL, msi.dll** — more often 32-bit apps, but 64-bit apps can hit it too. Affected applications can include Outlook, other Office products and some third-party apps.

Two scope points matter for triage:

- **Hotpatch only.** Microsoft notes the November 2026 hotpatch is separate from the standard monthly security update, and devices on the standard update are not expected to be affected.
- **No permanent fix date yet.** Microsoft says a resolution is planned for a future Windows update. Until then, the registry workaround below is the supported route.

## Step 1: Confirm the error and the update track

1. Read the exact error code. This guide only applies to **0xC0000099**. A different code needs a different fix — for sign-in loops, see our [Microsoft 365 sign-in loop and HTTP 503 checklist](/posts/microsoft-365-sign-in-loop-http-503-fix/).
2. Open **Settings → System → About** and **Settings → Windows Update → Update history**. Look for a hotpatch update such as KB5135659.
3. If the PC is not on hotpatch, do not apply this change. Work it as a normal Office problem — our [Office sign-in and activation fix](/posts/office-apps-sign-in-activation-issues-fix/) is a better starting point.

## Step 2: Apply Microsoft's registry workaround

> **Admin warning:** this is a machine-wide registry change and needs administrator rights. On a work PC, this belongs to IT — ideally pushed through Intune or Group Policy so every affected device gets the same value, with the same evidence in the ticket.

1. **Back up first.** Microsoft explicitly advises backing up the registry before modifying it. Export the key below, or create a restore point.
2. Open **Registry Editor** as administrator (Start menu, type `regedit`).
3. Navigate to `HKLM\SYSTEM\CurrentControlSet\Control\Session Manager\Memory Management`.
4. Open **HotPatchTableSize** and set the value to **2000**, with **Base** set to **Hexadecimal**.
5. Click **OK**, close Registry Editor, and **restart the device**.
6. Test in order: open Outlook, open another Office app, then install or update the application that was failing.

{% callout "warning", "The 2000 trap", "2000 here is hexadecimal. 0x2000 equals 8192 in decimal. If you automate this with PowerShell or Intune and type -Value 2000, you store decimal 2000 — not Microsoft's intended value — and the error stays. Scripts must set 8192. After restarting, re-open the value and prove it reads 8192 decimal (2000 hex) before closing the ticket." %}

If **HotPatchTableSize** does not exist on the device, pause. That usually means the PC is not on the hotpatch track, or you are in the wrong key. Confirm the update history again and escalate to IT or Microsoft support rather than creating values by guesswork.

## What to tell users, and what to log

Outlook on the web keeps mail flowing while IT pushes the fix, the same bridge we recommend in [Microsoft 365 apps saying "you'll need the Internet for this"](/posts/windows-11-microsoft-365-no-internet-fix/).

For the ticket, log four things: the exact error code, the hotpatch KB in update history, the HotPatchTableSize value before and after (in decimal, to avoid the hex confusion), and the post-restart test result. When Microsoft ships the permanent fix in a future update, that record tells you which devices carried the workaround and can be checked again.

## Frequently asked questions

### Why does Outlook show error 0xC0000099 after a Windows update?

Microsoft lists this as a known issue on hotpatch update KB5135659 (8 December 2026): applications that load the 32-bit Windows Installer DLL (msi.dll) can fail to install, launch or run with ERROR_ALLOTTED_SPACE_EXCEEDED (0xC0000099). Affected apps can include Outlook and other Office products. A permanent resolution is planned for a future Windows update, with no date given.

### Should I set HotPatchTableSize to 2000 or 8192?

Both describe the same stored value in different bases. In Registry Editor, type 2000 with Base set to Hexadecimal. In PowerShell, Intune or any script that takes a decimal number, set 8192 — typing 2000 in a script stores decimal 2000, which is not the value Microsoft intends.

### Does this affect home PCs on the normal monthly update?

Microsoft says devices that installed the November 2026 standard monthly security update are not expected to be affected. This is a hotpatch issue on managed Windows 11 devices. If HotPatchTableSize is missing, the PC may not be on hotpatch — escalate to IT instead of creating values by guesswork.

*Source: Microsoft Support, "December 8, 2026 — Hotpatch KB5135659" known issues (support.microsoft.com), checked 28 December 2026.*
