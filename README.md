# NEXORA OS

**NEXORA OS 3.4.11 · Paint AI Studio Edition**

**Copyright (c) 2026 NexoraOS. All rights reserved.**

[![NEXORA OS CI](https://github.com/Echosoftheforgotten/NexoraOS/actions/workflows/ci.yml/badge.svg)](https://github.com/Echosoftheforgotten/NexoraOS/actions/workflows/ci.yml)

NEXORA OS is a browser-based desktop simulator built with HTML, CSS and JavaScript. It brings a desktop-style workspace, movable application windows, a taskbar, a virtual file system, creative tools, productivity apps and developer utilities into one page.

- **Live website:** https://echosoftheforgotten.github.io/NexoraOS/
- **Source repository:** https://github.com/Echosoftheforgotten/NexoraOS
- **Current packaged version:** 3.4.11

NEXORA OS runs inside a web browser. It is **not** a native operating system, a Windows replacement, or a security boundary around your computer. Its file system and Task Manager are simulated by the application; they do not browse your real drive or inspect or control Windows processes.

## What is included

The exact availability of browser and provider features depends on your browser, device, network and selected configuration.

### Desktop and personalization
- Desktop workspace with a Start menu, taskbar and application launcher.
- Movable, resizable, minimizable, maximizable and closable app windows.
- Task Manager for windows running inside the NEXORA simulator.
- Settings for appearance, theme, accent colour and wallpaper.
- Calendar and desktop panels.
- System Diagnostics for local storage, virtual workspace, browser capability and app-registry checks, with privacy-conscious JSON export.

### Files and productivity
- File Explorer and a browser-backed virtual file system.
- Notepad for creating and editing text files.
- Calculator.
- Word-style document editing.
- Excel-style spreadsheets and formulas.
- Paint Studio with editable NEXORA Paint projects.
- Photos, Camera, Mail and Downloads apps.

### Development tools
- Terminal with a virtual shell, virtual paths, command history, pipelines, redirection and command chaining.
- Script Lab for experimenting with multiple JavaScript scripts.
- Code Editor for working with code and HTML files.
- Python Editor with browser-based Python execution support.

### Browser and AI tools
- NEXORA Browser and App Library.
- NEXORA AI with provider and research integrations when configured and available.
- Provider selection and settings for supported free-tier or local options.

External integrations are not guaranteed to be continuously available. Providers can change their APIs, model lists, free quotas, regional access, rate limits and CORS rules without notice.

## Getting started

### Use the hosted website

Open the public GitHub Pages site:

https://echosoftheforgotten.github.io/NexoraOS/

For the best initial experience, use a current desktop version of a Chromium-based browser or Firefox. Open the site directly in a browser tab rather than inside another website's embedded frame.

### Run a local copy

The application is a single HTML file. Its basic desktop experience does not require a build step or an npm install.

**Recommended: use a local HTTP server.**

1. Download or clone this repository.
2. Open a terminal in the repository folder.
3. Start Python's simple HTTP server:

~~~powershell
py -m http.server 8000
~~~

If the py command is unavailable but Python is installed, try:

~~~powershell
python -m http.server 8000
~~~

4. Open http://localhost:8000/ in your browser.
5. Stop the server with Ctrl+C when you are finished.

This server is for local testing. It is not a production backend and does not provide accounts, server-side storage or secret management.

You can also open index.html directly using a file URL. However, browsers apply different origin and security rules to file URLs. Workers, embedded websites, provider requests, storage and some browser APIs may behave differently. Use the hosted site or a local HTTP server when testing those features.

## First steps

1. Open the Start menu or application launcher.
2. Select an app to open it in a desktop window.
3. Use the title-bar controls to minimize, maximize or close a window.
4. Open File Explorer to browse the NEXORA virtual folders.
5. Open Terminal and enter help to see its built-in command reference.
6. Open Settings to change the theme, wallpaper or accent colour.
7. Create a small test file, save it, reload the page and confirm it remains available.

The starter virtual folders include Documents, Downloads, Pictures, Projects and Desktop. Starter files may also be provided.

## Terminal and virtual files

The Terminal is a simulated command-line environment. It works with NEXORA's virtual folders and files, not with arbitrary files on your Windows computer.

Useful commands to try:

doctor

~~~text
help
help cd
apps
pwd
dir
tree
cd /Documents
open notepad
backup
~~~

- help lists available commands.
- doctor runs local diagnostics without sending a report or virtual file contents to a server.
- help command displays information about one command.
- apps lists installed NEXORA applications.
- open app launches an app; open file opens a supported virtual file.
- pwd, dir, tree and cd inspect or navigate virtual folders.
- mkdir, touch, write, copy and related commands manage virtual files.
- backup downloads a JSON backup of the NEXORA virtual file system.

The command reference inside NEXORA is the source of truth for the exact syntax supported by this build. Some familiar system commands are informational simulations. For example, the simulator does not inspect Windows network adapters or host processes.

### JavaScript execution

The Terminal's Node-compatible runner and Script Lab provide constrained browser-based execution environments. They do not provide a full desktop Node.js installation, arbitrary npm packages or unrestricted network access. Treat these tools as development conveniences, not as a security boundary for running untrusted code.

## Saving, backups and browser storage

NEXORA stores application data in browser-managed storage where supported. This is local to the browser profile and web origin.

**Changing how you open NEXORA can make existing data appear to be missing.** These are separate storage origins:

- A local file opened with file://.
- A local development site such as http://localhost:8000.
- The hosted GitHub Pages site at https://echosoftheforgotten.github.io.

Data does not automatically synchronize between those origins, browsers, profiles or devices. NEXORA does not provide automatic cloud synchronization in this release.

Before clearing browser data, changing origin, changing browser profile or resetting virtual files:

1. Open Terminal and run backup to export the virtual file system.
2. Keep the downloaded backup somewhere safe.
3. Confirm you can locate the backup before making changes.

The Settings app includes a virtual-file reset option. Resetting the virtual file system is destructive and replaces user-created virtual files with the starter set. Do not use it as a routine troubleshooting step.

## AI providers, research and privacy

NEXORA can connect to external AI providers and public research services. These services are operated by third parties and have their own terms, privacy policies, retention practices, rate limits and availability.

When a cloud provider is selected, the prompt and relevant conversation context—and any attachment content included in the request—may be transmitted to that provider. Public research actions may contact the relevant public API or service.

Provider keys entered in NEXORA are handled by browser-side code. Depending on the in-app setting, a key may be held in session storage or local browser storage. Browser storage is not a server-side secret vault: someone with access to the same browser profile or its developer tools may be able to inspect locally stored values.

- Never paste a provider key into a chat, public issue, screenshot or source file.
- Never commit API keys, access tokens, passwords or private configuration.
- Do not send sensitive personal information, confidential documents or production credentials to an external AI provider.
- Review the current privacy and retention terms of a provider before using it.
- Do not assume a provider's free tier, model or quota will remain available.

The public repository and Pages website are intended to contain application code and documentation, not user secrets. GitHub Pages is static hosting; it does not create a private backend for API keys or user data.

## Troubleshooting

### The page is blank or does not finish loading
- Open the website directly in a current browser tab.
- Try a current Chromium-based browser or Firefox.
- Reload the page.
- When testing a downloaded copy, use the local HTTP server instructions above instead of relying on file URL behaviour.

### A file or setting does not appear to save
- Confirm browser storage is enabled and not blocked by private-browsing settings or browser policy.
- Check that the browser has available storage.
- Do not clear site data before exporting a backup.
- Remember that file URL, localhost and GitHub Pages data are stored separately.

### AI or research requests fail, time out or return an error
- Check your internet connection and the selected provider's current status.
- Check that the selected provider and model are still available to your account and region.
- Review any provider quota or rate-limit messages.
- Retry once after a short pause; repeated retries do not bypass a provider outage or quota.
- Remember that browser CORS and privacy extensions can block public API requests.

### Python or another browser-dependent tool does not start
- Use the HTTPS website or a local HTTP server.
- Check that your network allows the runtime resources required by that tool.
- Reload the page and try a small example before opening a larger project.

### A feature behaves differently after moving to the hosted site
- Check whether the old data belongs to a different browser origin.
- Export data from the old origin before switching.
- Review the relevant browser permission and privacy settings.

When reporting a bug, include the NEXORA OS version, browser and version, operating system, the steps to reproduce the issue and relevant console messages with all credentials and personal information removed. See SUPPORT.md and SECURITY.md.

## Run the regression tests

Install Node.js 22 or newer, open a terminal in the repository root and run:

~~~bash
node --test tests/*.test.cjs
~~~

The suite includes targeted runtime regression tests, project-integrity checks and documentation/example checks. It covers selected virtual-file-system, worker, editor, import, spreadsheet, permission, resource-cleanup and repository-documentation behaviours.

GitHub Actions runs the complete suite automatically on pushes and pull requests, using Node.js 22 and 24. The workflow is dependency-free: no npm install or build step is required.

A passing Node test run is not a substitute for manual testing in real browsers, full end-to-end testing, accessibility evaluation or an independent security audit. Use QA-CHECKLIST.md for additional release checks.

## Repository layout

~~~text
NexoraOS/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   ├── workflows/ci.yml
│   ├── dependabot.yml
│   └── PULL_REQUEST_TEMPLATE.md
├── docs/
│   ├── decisions/
│   ├── README.md
│   ├── ARCHITECTURE.md
│   ├── DATA-AND-PRIVACY.md
│   ├── BROWSER-COMPATIBILITY.md
│   └── MAINTAINING.md
├── examples/
│   ├── html/
│   ├── javascript/
│   ├── python/
│   └── README.md
├── screenshots/
│   └── README.md
├── tests/
│   ├── regression.test.cjs
│   ├── project-structure.test.cjs
│   └── documentation.test.cjs
├── .editorconfig
├── .gitignore
├── index.html
├── README.md
├── LICENSE
├── ACCESSIBILITY.md
├── CHANGELOG.md
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── QA-CHECKLIST.md
├── RELEASING.md
├── SECURITY.md
└── SUPPORT.md
~~~

The screenshots directory currently contains instructions only. Genuine screenshots can be added after capturing them from the running application. Do not publish screenshots containing personal data, private conversations, API keys or access tokens.

## Project status

The current published application is NEXORA OS 3.4.11 · Paint AI Studio Edition. The project owner reports that the deployed experience is working in their current environment. Browser compatibility, storage behaviour and third-party provider connectivity can still vary by browser, device, network and provider.

See CHANGELOG.md for the current release notes.

## Copyright and permitted use

**Copyright (c) 2026 NEXORA. All rights reserved.**

NEXORA OS is proprietary software. This repository does not provide an open-source license or general permission to redistribute, modify, rehost or commercially exploit the materials.

Because this repository is public, GitHub's Terms of Service grant users certain limited rights to view and fork public repository content within GitHub. The proprietary notice does not override those platform terms. Those GitHub-specific rights do not amount to a general license for use outside the rights provided by GitHub. Read LICENSE and the GitHub Terms of Service before using the repository.

Third-party components, providers, trademarks, APIs and data remain subject to their respective owners' terms and rights.

## Project documents

- Proprietary copyright notice: LICENSE
- Security policy: SECURITY.md
- Accessibility statement: ACCESSIBILITY.md
- Support and troubleshooting: SUPPORT.md
- Release notes: CHANGELOG.md
- Contributor guide: CONTRIBUTING.md
- Community standards: CODE_OF_CONDUCT.md
- Manual quality checklist: QA-CHECKLIST.md
- Release checklist: RELEASING.md
- Screenshots guidance: screenshots/README.md
- Detailed documentation hub: docs/README.md
- Architecture overview: docs/ARCHITECTURE.md
- Data and privacy guide: docs/DATA-AND-PRIVACY.md
- Browser compatibility guide: docs/BROWSER-COMPATIBILITY.md
- Maintainer guide: docs/MAINTAINING.md
- Practice examples: examples/README.md
