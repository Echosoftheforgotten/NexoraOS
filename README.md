# NEXORA OS

**NEXORA OS 3.4.9 · Paint AI Studio Edition**

NEXORA OS is a single-file, browser-based desktop simulator built with HTML, CSS and JavaScript. It provides a desktop-style workspace with movable application windows, a taskbar and built-in productivity and development tools. It runs inside a web browser; it is **not** a native operating system, Windows replacement, or isolated computer environment.

## Repository contents

```text
NEXORA-OS/
├── index.html                 # Complete NEXORA OS application
├── README.md                  # Project overview and setup
├── LICENSE                    # Proprietary rights notice
├── SECURITY.md                # Vulnerability reporting guidance
├── CHANGELOG.md               # 3.4.9 release notes
├── ACCESSIBILITY.md           # Accessibility goals and known limitations
├── tests/
│   └── regression.test.cjs    # Node.js regression tests
└── screenshots/
    └── README.md              # Guidance for adding genuine screenshots
```

## Run locally

The application has no build step and no npm runtime dependencies for its basic desktop experience.

**Option A — open the file:** Open `index.html` in a modern desktop browser. Basic local features should run directly. Some AI-provider, research, embedded-site, worker, or browser APIs may behave differently under a `file://` origin because browsers apply origin and security restrictions.

**Option B — use a local HTTP server (recommended for testing):** From this repository directory, run:

```powershell
py -m http.server 8000
```

Then open `http://localhost:8000/` in your browser. Stop the server with `Ctrl+C` when finished. This is a local development server, not a production hosting backend.

Use a current Chromium-based browser or Firefox. Browser feature support, storage quotas, permission prompts and provider CORS policies can vary.

## Run the regression tests

Install Node.js (18 or newer recommended), open a terminal in the repository root, and run:

```bash
node --test tests/regression.test.cjs
```

The tests inspect selected security and reliability invariants in the application source and exercise isolated helper/worker code. They are **not** a substitute for manual browser testing, end-to-end testing, accessibility testing, or a full security audit.

## Features

The 3.4.9 build includes a browser desktop shell and built-in applications such as a terminal with a virtual filesystem, file explorer, text/code editing, Python execution support, Paint, spreadsheet and document tools, and browser/AI integrations. Feature availability depends on the browser and the external providers used. Consult the in-app interface and `CHANGELOG.md`; do not assume every advertised external service is always available.

## AI providers, privacy and credentials

- AI providers and public research services are third parties. Their uptime, free-tier eligibility, model availability, quotas, rate limits, privacy policies and CORS behaviour are outside this project's control.
- When an external AI provider is used, prompts, relevant conversation context and attached content selected for the request may be transmitted to that provider. Review its current privacy and retention terms before using it.
- Provider keys entered into the application are handled by browser-side code and may be stored in browser storage according to the in-app settings. They are not protected by a server-side secret vault. Anyone with access to the same browser profile or its developer tools may be able to inspect locally stored values.
- Do not enter sensitive personal information, passwords, private documents, production credentials or secrets into external AI services. Do not commit API keys or other secrets to this repository.
- This repository contains no intended production API credentials. Users should supply their own provider credentials only where the selected integration requires them.

## Data and storage

Application data is stored locally by the browser where supported. Browser storage is origin- and profile-specific: data saved while opening the file with `file://` does not automatically transfer to `http://localhost`, GitHub Pages, another browser, another device, or a different browser profile. Export or back up important data before changing origin, clearing site data, reinstalling, or changing browser profiles. Test a restore before relying on a backup.

## Deployment

This is a static single-page application and can be hosted as static files. For GitHub Pages, configure the repository to deploy from the `main` branch and repository root after the project has been uploaded. GitHub Pages does not provide a private backend for API keys, user accounts, or server-side storage. Do not add secrets to client-side HTML or repository settings intended for static sites.

## Project status

Version 3.4.9 is a reviewed development build. The included regression suite passes in the author's Node.js test environment, but live Chromium end-to-end verification has not been completed for this packaged release. Provider calls require separate testing in the target browser and network. Report reproducible problems with the browser/version, operating system, steps and redacted console output.

## Project policies

- [License](LICENSE)
- [Security policy](SECURITY.md)
- [Accessibility statement](ACCESSIBILITY.md)
- [Changelog](CHANGELOG.md)

The repository is public for source visibility. The accompanying license is proprietary and does not grant general permission to redistribute, modify, host or commercially exploit the materials.