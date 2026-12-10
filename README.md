# Scheduled Actions

Schedule a document's **Submit**, **Cancel**, or a single **field change** for a future date and time directly from any Frappe Desk form—no custom code required. Actions execute as the scheduling user, re-validate permissions and optional conditions before firing, and cancel cleanly if the document is edited beforehand.

![Schedule Action Dialog](docs/assets/schedule-dialog.png)

## Documentation

| Guide | Audience | Description |
| --- | --- | --- |
| [01 — Overview](docs/01-overview.md) | Non-technical | Problem statement, target users, value proposition, and key highlights |
| [02 — Features & Guide](docs/02-features-and-guide.md) | Non-technical | Feature-by-feature walkthrough, screenshots, and timing behavior |
| [03 — Architecture](docs/03-architecture.md) | Technical | Mermaid architecture, atomic claiming, permission model, and lifecycle |
| [04 — Setup & Development](docs/04-setup-and-dev.md) | Technical | Prerequisites, installation, scheduler tuning, testing, and pre-commit |
| [05 — Reference](docs/05-reference.md) | Technical | Whitelisted APIs, DocType fields, scheduler hooks, and doc events |

## Quick Start

```bash
cd $PATH_TO_YOUR_BENCH
bench get-app $URL_OF_THIS_REPO
bench install-app scheduled_actions
```

Run client and server tests:

```bash
npm test
bench --site $SITE_NAME run-tests --app scheduled_actions
```

## License

MIT — see [license.txt](license.txt).
