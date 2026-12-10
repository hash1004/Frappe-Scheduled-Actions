import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const websiteRoot = path.resolve(__dirname, '..');
const repoDocsDir = path.resolve(websiteRoot, '..', 'docs');
const targetDocsDir = path.join(websiteRoot, 'src', 'content', 'docs', 'docs');
const publicShotsDir = path.join(websiteRoot, 'public', 'screenshots');

fs.rmSync(targetDocsDir, { recursive: true, force: true });
fs.mkdirSync(targetDocsDir, { recursive: true });
fs.mkdirSync(publicShotsDir, { recursive: true });

const docFiles = [
  '01-overview.md',
  '02-features-and-guide.md',
  '03-architecture.md',
  '04-setup-and-dev.md',
  '05-reference.md',
];

for (const file of docFiles) {
  const src = path.join(repoDocsDir, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(targetDocsDir, file));
  }
}

const repoAssetsDir = path.join(repoDocsDir, 'assets');
const targetAssetsDir = path.join(targetDocsDir, 'assets');
if (fs.existsSync(repoAssetsDir)) {
  fs.cpSync(repoAssetsDir, targetAssetsDir, { recursive: true });
  fs.cpSync(repoAssetsDir, publicShotsDir, { recursive: true });
}

const base = (process.env.ASTRO_BASE || '/').replace(/\/$/, '');
const docsPrefix = `${base}/docs`;

const docsIndex = `---
title: Scheduled Actions Documentation
description: Complete user and developer documentation for Scheduled Actions on Frappe.
---

Welcome to the **Scheduled Actions** documentation. Choose a guide below:

- [01 — Overview](${docsPrefix}/01-overview/)
- [02 — Features & User Guide](${docsPrefix}/02-features-and-guide/)
- [03 — Architecture](${docsPrefix}/03-architecture/)
- [04 — Setup & Development](${docsPrefix}/04-setup-and-dev/)
- [05 — Reference](${docsPrefix}/05-reference/)
`;

fs.writeFileSync(path.join(targetDocsDir, 'index.md'), docsIndex, 'utf8');
console.log('Synced docs/ and screenshots into website/');
