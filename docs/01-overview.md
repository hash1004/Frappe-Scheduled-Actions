---
title: Overview
description: Problem statement, target users, value proposition, and key highlights for Scheduled Actions.
sidebar:
  order: 1
---

# Scheduled Actions — Overview

**Scheduled Actions** brings time-delayed document automation directly into Frappe Desk. From any standard or custom document form, users can schedule a **Submit**, **Cancel**, or **Set Field** action for a future date and time—without writing server scripts or cron jobs.

## The Problem

Teams frequently need a document to transition at a specific future moment: cancelling an unaccepted quotation on Friday, closing a task next Monday morning, or submitting a leave application when it takes effect. Without native scheduling, users either rely on manual calendar reminders or ask developers to build one-off scheduled scripts.

## Who It Is For

- **Operations, Sales & HR Users** — schedule status flips, submissions, or cancellations right from the form sidebar in their own timezone.
- **Frappe Administrators** — enable safe, permission-checked self-service scheduling across doctypes while keeping security-sensitive doctypes (`User`, `Role`, `System Settings`) off-limits.
- **Developers** — get clean audit trails ("via Scheduled Action"), atomic worker claiming, and conditional execution without maintaining per-doctype boilerplate.

## Value Proposition

| Capability | Benefit |
| --- | --- |
| **Zero-Setup Form Integration** | Works on any non-Single, non-blocked doctype via the **Schedule...** sidebar action. |
| **Real Typed Value Controls** | Dynamically renders Select, Link, Check, Date, Datetime, Time, Color, Duration, or Number controls prefilled with the current value. |
| **User-Scoped Execution** | Runs as the user who scheduled it—never as `Administrator`—and re-verifies doctype and field permissions right before firing. |
| **Safe Against Stale Schedules** | Target documents stay editable; editing or cancelling a document automatically cancels its pending scheduled action and notifies the owner. |
| **Resilient Queueing** | Atomic claim prevents double execution; crashed workers are reclaimed after 15 minutes and flagged for one-click retry. |

## Key Highlights

- **Conditional Execution & Lateness Cutoff**: Guard actions with a Python expression (`doc.status == "Open"`) and a `skip_if_late_by` minute threshold.
- **Plain-Language Failure Reasons**: Explains why an action failed (e.g., *"Document is not in Draft state"*) alongside full error logs.
- **Automatic 90-Day Retention**: Finished actions (`Executed`, `Failed`, `Cancelled`, `Skipped`) are purged after 90 days; `Pending` actions are never deleted.
