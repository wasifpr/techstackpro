---
layout: post.njk
title: "How to Fix Power BI Scheduled Refresh Failures (Timeout & Credentials)"
description: Power BI scheduled refresh failing with timeout or credential errors? Diagnose the gateway, expired credentials and the 2-hour limit with this checklist.
category: Data & Analytics
date: 2021-04-21
readingTime: 6 min read
updated: 2026-09-23
answer: 'Power BI scheduled refresh failures usually come from three causes: the on-premises data gateway is offline or outdated, stored data-source credentials expired after a password change, or the refresh hit the 2-hour timeout on shared capacity. Read the exact error in Refresh history first, then fix gateway, credentials, or data volume in that order.'
howto:
  - name: "Read the refresh error"
    text: "In the Power BI Service open the dataset Refresh history and note the exact error before changing anything."
  - name: "Check the data gateway"
    text: "Settings, Manage connections and gateways; if offline, restart the gateway service and update the gateway version."
  - name: "Re-enter data source credentials"
    text: "Dataset Settings, Data source credentials, Edit credentials, ideally with a dedicated service account."
  - name: "Beat the 2-hour timeout"
    text: "Use incremental refresh, query folding, and remove unused columns and tables to refresh less data faster."
  - name: "Check locked SharePoint files"
    text: "Close Excel or CSV files open for editing and remove lock or conflict copies before refreshing."
faq:
  - q: "Why does Power BI scheduled refresh keep failing with a credentials error?"
    a: "The stored data-source credentials expired, the password changed, or the account lost access to the source. Open the dataset settings in the Power BI Service, re-enter the credentials under Data source credentials, and test the connection."
  - q: "What is the Power BI scheduled refresh timeout limit?"
    a: "On shared (Pro) capacity, a single refresh is cancelled after 2 hours. Reduce the data volume with incremental refresh, query folding and removing unused columns, or move the dataset to Premium capacity for longer refresh windows."
  - q: "How do I know if the gateway is the problem?"
    a: "In the Power BI Service go to Settings, then Manage gateways, and check the gateway status. If it shows offline or the version is old, restart the gateway service on the server and update it to the latest version."
---

A Power BI report that refreshed fine yesterday fails today, and the business notices before you do. In practice, scheduled refresh failures come from a short list of causes. Work through them in this order — most failures are fixed at step 1 or 2.

First, read the actual error: in the Power BI Service, open the dataset → **Refresh history**. The error message there tells you which section below applies. Do not guess before reading it.

## Fix 1: The on-premises data gateway is offline or outdated

If your data lives on-premises (SQL Server, file shares), refresh depends on the gateway machine being awake and current.

1. In the Power BI Service: **Settings (gear) → Manage connections and gateways**.
2. Check the gateway status. **Offline** means the service or the server is down.
3. On the gateway server, restart the **On-premises data gateway** service.
4. Check the gateway version — Microsoft releases updates monthly, and very old versions eventually stop being supported. Update it, then test the connection from the gateway settings.

<div class="callout callout-warning">
<strong>Common trap:</strong> the gateway is installed on someone's laptop or a server that sleeps/reboots for patching. Move it to an always-on server, or your refresh schedule will keep colliding with Windows Update restarts — the same patching cycle behind issues like the <a href="/posts/windows-11-microsoft-365-no-internet-fix/">Microsoft 365 "no internet" error</a>.
</div>

## Fix 2: Expired or changed data-source credentials

Password rotations break refresh silently. The dataset keeps using the old stored credential until it fails.

1. Open the dataset → **Settings → Data source credentials**.
2. Click **Edit credentials** for each source and sign in again with an account that has read access to the data.
3. Use a **dedicated service account** whose password does not expire with a human's, and document who owns it.

If the source is SharePoint or OneDrive, also confirm the account still has permission to the site/library — permission changes produce the same failure as a wrong password.

## Fix 3: Refresh hits the 2-hour timeout

On shared capacity, Power BI cancels a refresh that runs longer than **2 hours**. The fix is to refresh less data, faster:

- **Incremental refresh:** only reload recent partitions (for example, the last 7 days) instead of full history.
- **Query folding:** make sure Power Query steps fold back to the source database instead of pulling everything into memory. Check by right-clicking a step → *View native query*; if it is greyed out, folding broke at that step.
- **Remove what reports don't use:** unused columns and tables are the cheapest performance win.
- **Check the source:** a slow view or an unindexed table upstream will look like a Power BI problem.

## Fix 4: Locked files in SharePoint / OneDrive

If the dataset reads Excel or CSV files from SharePoint/OneDrive, a file open for editing (or a sync conflict copy) can make refresh fail or read stale data. Close the file, confirm there is no `~$` lock file or conflict copy, and refresh again. For recurring use, move the file to a library nobody edits directly.

## Prevent the next failure

- Turn on **refresh failure notifications** for the dataset owner (dataset settings → *Send refresh failure notifications*).
- Keep a one-page runbook per critical dataset: source, gateway, credential owner, expected duration.
- Review refresh history monthly; a refresh creeping from 20 minutes to 90 minutes is next month's timeout.

If manual data work around your reports is eating time, our guide on [automating Excel data entry with Gemini AI](/posts/automate-excel-data-entry-with-gemini/) shows how to clean messy inputs before they reach Power BI.

## Frequently asked questions

### Why does scheduled refresh keep failing with a credentials error?

The stored data-source credentials expired, the password changed, or the account lost access to the source. Re-enter credentials under **Data source credentials** in dataset settings and test the connection.

### What is the scheduled refresh timeout limit?

On shared (Pro) capacity, a single refresh is cancelled after 2 hours. Use incremental refresh, query folding and column removal to stay under it, or move to Premium capacity.

### How do I know if the gateway is the problem?

Check **Manage connections and gateways** in the Power BI Service. If the gateway is offline or outdated, restart its service on the server and update it.
