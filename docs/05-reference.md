---
title: Reference
description: Whitelisted APIs, scheduler events, document hooks, and constants.
sidebar:
  order: 5
---

# Reference

## Whitelisted APIs (`scheduled_actions/api.py`)

All endpoints are callable at `/api/method/scheduled_actions.api.<function>`.

| Endpoint | Parameters | Description |
| --- | --- | --- |
| `get_pending_action` | `reference_doctype`, `reference_name` | Returns the active `Pending` action summary (`name`, `action_type`, `field_name`, `scheduled_for`, `scheduled_by`) or `None`. |
| `create_scheduled_action` | `reference_doctype`, `reference_name`, `action_type`, `scheduled_for`, `field_name=None`, `field_value=None`, `condition=None`, `skip_if_late_by=None` | Creates and inserts a new `Scheduled Action` for `frappe.session.user`. |
| `retry_action` | `name`, `scheduled_for=None` | Re-queues a `Failed` or `Skipped` action back to `Pending` via `doc.save()`. |
| `get_blocked_doctypes` | — | Returns sorted `BLOCKED_DOCTYPES` so the Desk sidebar hides the schedule button on restricted doctypes. |
| `reference_doctype_query` | `doctype`, `txt`, `searchfield`, `start`, `page_len`, `filters` | Link field query excluding Single doctypes and `BLOCKED_DOCTYPES`. |
| `get_settable_fields` | `doctype`, `name=None` | Returns write-permitted, non-layout, non-hidden fields for `doctype` (filtered by `depends_on` when `name` is provided). |

## Document Event Hooks (`hooks.py`)

Registered globally on `doc_events["*"]`:

- `on_update` -> `scheduled_actions.utils.cancel_pending_action_on_change`
- `on_cancel` -> `scheduled_actions.utils.cancel_pending_action_on_change`
- `on_trash` -> `scheduled_actions.utils.clear_actions_on_target_delete`

## Scheduled Tasks (`hooks.py` & `tasks.py`)

| Schedule | Function | Behavior |
| --- | --- | --- |
| `* * * * *` (cron) | `scheduled_actions.tasks.run_due_actions` | Reclaims `Running` actions older than `STUCK_RUNNING_MINUTES` (15 min) and enqueues due `Pending` actions onto the `short` queue. |
| `daily` | `scheduled_actions.tasks.cleanup_old_actions` | Deletes finished actions (`Executed`, `Failed`, `Cancelled`, `Skipped`) older than `RETENTION_DAYS` (90 days). |

## Desk Assets (`hooks.py`)

- CSS: `/assets/scheduled_actions/css/schedule_sidebar.css`
- JS: `/assets/scheduled_actions/js/value_control.js`, `/assets/scheduled_actions/js/schedule_menu.js`
