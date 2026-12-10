---
title: Architecture
description: System architecture, Mermaid diagrams, atomic execution lifecycle, and security model.
sidebar:
  order: 3
---

# Architecture

## System Overview

**Scheduled Actions** hooks into Frappe Desk's form lifecycle (`app_include_js` / `app_include_css`), global document events (`doc_events["*"]`), and the minute-level scheduler (`scheduler_events["cron"]["* * * * *"]`).

```mermaid
sequenceDiagram
  actor User as Desk User
  participant Form as Desk Form (schedule_menu.js)
  participant API as scheduled_actions/api.py
  participant DB as Scheduled Action DocType
  participant Tick as Scheduler (run_due_actions)
  participant Worker as Queue Worker (execute_action)
  participant Target as Target Document

  User->>Form: Click "Schedule..." & submit
  Form->>API: create_scheduled_action(...)
  API->>DB: Insert SA-##### (status = Pending)
  Note over Target,DB: Editing Target fires doc_events["*"]:<br/>cancels Pending action & notifies User
  Tick->>DB: Reclaim stuck Running (>15m) & find due Pending
  Tick->>Worker: frappe.enqueue(execute_action, deduplicate=True)
  Worker->>DB: Atomic claim (Pending -> Running)
  Worker->>Worker: frappe.set_user(scheduled_by) & check permissions
  Worker->>Target: Evaluate condition -> Submit / Cancel / Set Field
  Worker->>DB: Mark Executed / Skipped / Failed + notify User
```

## Tech Stack

| Layer | Technology |
| --- | --- |
| **Backend** | Frappe Framework (`>=15.0.0,<17.0.0`, tested on Frappe v16), Python `>=3.10` |
| **Desk UI** | Vanilla Frappe Desk JS (`value_control.js`, `schedule_menu.js`) + CSS (`schedule_sidebar.css`) |
| **Queueing** | Frappe RQ (`short` queue with `job_id=f"scheduled_action::{name}"` and `deduplicate=True`) |
| **Testing & Quality** | `bench run-tests`, Node built-in test runner (`node --test`), Ruff, ESLint, Prettier |

## Data Model (`Scheduled Action`)

- **Autoname**: `format:SA-{#####}`
- **Target**: `reference_doctype` (`Link` to `DocType`), `reference_name` (`Dynamic Link`), `scheduled_for` (`Datetime`), `scheduled_by` (`Link` to `User`).
- **Action**: `action_type` (`Submit`, `Cancel`, `Set Field`), `field_name`, `target_fieldtype`, and typed value fields (`field_value_select`, `field_value_link`, `field_value_check`, `field_value_date`, `field_value_datetime`, `field_value_time`, `field_value_color`, `field_value_duration`, `field_value_number`, `field_value`).
- **Guards & Status**: `condition`, `skip_if_late_by`, `status` (`Pending`, `Running`, `Executed`, `Failed`, `Cancelled`, `Skipped`), `executed_on`, `error_message`, `error_log`.

## Security & Reliability Guarantees

- **Blocked & Single DocTypes**: `BLOCKED_DOCTYPES` and `issingle == 1` are excluded both in the client query (`reference_doctype_query`) and server-side validation (`ensure_doctype_allowed`).
- **No Privilege Escalation**: `execute_action` calls `frappe.set_user(action.scheduled_by or "Administrator")` and re-checks `frappe.has_permission` (`submit` or `write`) and field-level permlevel access at execution time.
- **Atomic Claim & Crash Recovery**: `_claim(name)` transitions `Pending` -> `Running` atomically so overlapping scheduler ticks never double-fire. `_reclaim_stuck_running()` marks any row stuck in `Running` for more than `STUCK_RUNNING_MINUTES` (15 minutes) as `Failed`.
- **Audit Attribution**: Target mutations set `target.flags.ignore_scheduled_action_lock = True` and `target.flags.updater_reference` so the target's Version timeline records `"via Scheduled Action"`.
- **Retention**: `cleanup_old_actions()` runs daily and removes finished actions older than `RETENTION_DAYS` (90 days).
