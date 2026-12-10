---
title: Features & Guide
description: Feature walkthrough, screenshots, conditions, timing behavior, and managing scheduled actions.
sidebar:
  order: 2
---

# Features & User Guide

## Scheduling an Action from Any Form

1. Open any supported document in Frappe Desk and click **Schedule...** in the form sidebar.
2. Choose an **Action Type**:
   - **Submit** (for Draft submittable documents)
   - **Cancel** (for Submitted documents)
   - **Set Field** (to update a permitted field)
3. When **Set Field** is chosen, select the target field. The **Value** input automatically adapts to the field's exact Frappe type (Select dropdown, Link picker, Check, Date, Datetime, Time, Color, Duration, Number, or Data) and prefills with the document's current value.
4. Pick the **Scheduled For** date and time (interpreted in your personal Frappe user timezone).
5. Optionally expand **Conditions (optional)**:
   - **Only run if**: A Python expression evaluated against `doc` right before execution, e.g., `doc.status == "Open"`. If false, the action is marked **Skipped**.
   - **Skip if late by (minutes)**: Skips execution if the scheduler picks up the action more than `N` minutes past `scheduled_for`.

![The Schedule Action dialog setting a Color field with a run-at time and condition](assets/schedule-dialog.png)

## Pending Heads-Up & Edit Safety

While an action is **Pending**, the target document remains fully editable:
- A non-blocking yellow heads-up banner appears on the form showing what is scheduled and when.
- If someone edits or cancels the document before the scheduled time, the pending `Scheduled Action` is automatically **Cancelled** and the user who scheduled it is notified—preventing stale automation from overwriting intentional manual changes.

![Document form showing a yellow heads-up that an action is scheduled](assets/pending-heads-up.png)

## Managing & Retrying Scheduled Actions

Every scheduled task is stored as a **Scheduled Action** document (`SA-#####`) with clear statuses:
- **Pending** / **Overdue** (Pending past `scheduled_for`)
- **Running**
- **Executed** (read-only audit record; target document's timeline shows *"via Scheduled Action"*)
- **Skipped** (condition false or lateness cutoff exceeded)
- **Cancelled** (manually cancelled or superseded by a document edit)
- **Failed** (shows a plain-language reason plus full traceback, with a **Retry** button)

![Scheduled Action list view showing rows in various statuses](assets/scheduled-action-list.png)

## Timing & Scheduler Lag

`scheduled_for` acts as a **"not before"** timestamp rather than a sub-second alarm clock. Actions run on the next Frappe scheduler pass at or after `scheduled_for`. By default, Frappe's scheduler ticks every **4 minutes**. You can tighten this in `common_site_config.json`:

```json
{ "scheduler_tick_interval": 60 }
```
