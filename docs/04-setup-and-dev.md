---
title: Setup & Development
description: Prerequisites, installation, scheduler configuration, testing, and pre-commit workflow.
sidebar:
  order: 4
---

# Setup & Development

## Prerequisites

- **Frappe Bench** with Frappe `>=15.0.0,<17.0.0` (v16 recommended)
- **Python** `>= 3.10` (`3.14` for Frappe v16)
- **Node.js** `>= 24` (for client unit tests)

## Installation

```bash
cd $PATH_TO_YOUR_BENCH
bench get-app $URL_OF_THIS_REPO
bench install-app scheduled_actions
bench --site $SITE_NAME migrate
```

## Scheduler Tuning

Frappe's default scheduler tick is 4 minutes. To reduce execution lag to ~1 minute, update `common_site_config.json`:

```json
{
  "scheduler_tick_interval": 60
}
```

Ensure the bench scheduler and background workers (`short` queue) are running:

```bash
bench --site $SITE_NAME enable-scheduler
```

## Testing

### Client-Side Unit Tests

The typed value-control mapping and `field_value` mirror logic are tested with Node's built-in test runner (zero external dependencies):

```bash
cd apps/scheduled_actions
npm test
```

### Server-Side Tests

Enable tests on your bench site once, then run the suite:

```bash
bench --site $SITE_NAME set-config allow_tests true
bench --site $SITE_NAME run-tests --app scheduled_actions
```

## Pre-Commit & Linting

```bash
cd apps/scheduled_actions
pre-commit install
pre-commit run --all-files
```

Pre-commit checks Python with `ruff` (import sorting, lint, format), JavaScript with `prettier` and `eslint`, and general YAML/JSON/AST hygiene.
