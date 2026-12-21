# Support and Troubleshooting

**NEXORA OS 3.4.11 · Paint AI Studio Edition**

**Copyright (c) 2026 NEXORA. All rights reserved.**

This guide covers common usage questions and how to prepare a useful bug report.

## Where to get NEXORA OS

- **Website:** https://echosoftheforgotten.github.io/NexoraOS/
- **Source and documentation:** https://github.com/Echosoftheforgotten/NexoraOS
- **Issues:** https://github.com/Echosoftheforgotten/NexoraOS/issues

## Before reporting a problem

1. Check that you are using the current published version.
2. Reload the page and retry the smallest steps that reproduce the issue.
3. Note the browser name and version, operating system and whether you are using
   the hosted site, a local HTTP server or a file URL.
4. Check whether the issue affects one application or the whole desktop.
5. Export a backup before attempting storage resets or destructive recovery.
6. Remove private information and credentials from all diagnostic material.

## Common questions

### Where are my files saved?

Files created inside File Explorer and Terminal are part of NEXORA's virtual
file system. They are stored by the browser where supported; they are not
automatically written to your Windows Documents or Downloads folders.

Use the Terminal command backup to download a JSON backup of the virtual
file system.

### Why do my files look different on the hosted site?

Browser storage is separated by origin and profile. A local file URL,
localhost development server and GitHub Pages website have separate storage.
Export a backup from the old location before switching.

### Why did a cloud AI request fail?

A provider may be unavailable, busy, rate-limited, restricted in your region,
or affected by browser/network CORS rules. Check the selected provider and its
current status. Do not assume a free-tier model or quota is permanent.

### How do I check whether NEXORA is working correctly?

Open Diagnostics from Start or the App Library, or run `doctor` in Terminal. It checks the local virtual workspace and browser capabilities. Exported reports contain health-check results and counts, not virtual file contents or provider credentials. A warning about network status is only the browser's connectivity hint; it does not prove that a particular provider is reachable.

### Does Task Manager show Windows processes?

No. It lists application windows inside the NEXORA simulator only.

### Can I run ordinary Node.js packages or access my entire computer?

No. NEXORA's Terminal is a browser-based virtual shell with constrained
execution support. It is not a full local Node.js installation and does not
provide unrestricted access to your computer or the network.

## Reporting a bug

Open a GitHub issue:

https://github.com/Echosoftheforgotten/NexoraOS/issues

Include:
- NEXORA OS version.
- Browser and version.
- Operating system.
- Hosted site, localhost or file URL.
- Exact steps to reproduce the issue.
- Expected result and actual result.
- Redacted error text or screenshots, if useful.

Do not post API keys, passwords, access tokens, private conversations,
personal information or sensitive files. For suspected security
vulnerabilities, follow SECURITY.md and use private reporting instead of a
public issue.

## Project rights

NEXORA OS is proprietary software. Copyright (c) 2026 NEXORA. All rights
reserved. See LICENSE for the project notice and the limited GitHub platform
rights that apply to public repositories.
