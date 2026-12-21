# NEXORA OS architecture overview

**Application version described:** 3.4.11  
**Implementation:** HTML, CSS and browser JavaScript  
**Delivery:** Static GitHub Pages site

This document describes the current implementation at a practical level. The
source code in [index.html](../index.html) is the final authority when details
change.

## 1. Delivery model

NEXORA OS is currently delivered as a single-page HTML application. The page
contains its interface styles, desktop shell, application definitions and
runtime code. The repository does not require a package installation or build
step for the current application and regression suite.

The static hosting model means the published site does not itself provide a
private application server, user-account service, database or secret vault.
External services are reached from the user's browser when a feature requires
them.

## 2. Desktop shell

The main page owns the desktop experience:

- Desktop surface, wallpaper and desktop shortcuts.
- Start menu, application launcher and taskbar.
- Window creation, focus, minimize, maximize, restore and close behaviour.
- Application registry and application-specific setup/cleanup.
- Settings and browser-backed preferences.
- Virtual file-system helpers shared by the applications.

Applications run as views inside NEXORA OS windows. Closing a window also
invokes an application cleanup hook when one has been registered. This is
important for tools that own workers, object URLs, media streams or event
listeners.

## 3. Application areas

The application registry currently includes desktop, productivity, creative,
browser and developer tools. The exact list and feature availability can
change between releases.

The major areas include:

- **Files:** File Explorer and the virtual file system.
- **Productivity:** Notepad, Word-style documents, Excel-style spreadsheets,
  Calculator, Calendar and Mail.
- **Creative:** Paint Studio, Photos and Camera.
- **Development:** Terminal, Code Editor, Script Lab and Python Editor.
- **Browser and AI:** NEXORA Browser, App Library and NEXORA AI integrations.
- **Diagnostics:** local browser, storage, virtual file-system, application registry and window-registry health checks.

The names above describe application surfaces, not native operating-system
services. For example, the Terminal works with NEXORA's virtual paths; it is
not a general-purpose shell on the host computer.

## 4. Virtual file system and persistence

The virtual file system is represented in application memory and persisted
through browser storage when available. The current implementation validates
saved tree structure and applies limits to the number of nodes, nesting depth
and file content size before accepting persisted data.

The user-facing backup command exports virtual file data as a downloadable
JSON backup. A backup should be kept outside the browser profile before
clearing site data, changing origins or resetting the virtual file system.

The browser profile and origin are part of the storage boundary. Data stored
on the hosted GitHub Pages origin is separate from data stored under a local
file URL or a local development server.

See [Data and privacy](DATA-AND-PRIVACY.md) for more detail.

## 5. Execution environments

Some developer tools create separate browser execution contexts:

- Script Lab runs scripts in separate sandboxed iframe contexts.
- The virtual Node-compatible runner uses a constrained browser execution
  context and a virtual file-system snapshot rather than a full Node.js
  installation on the host.
- Python execution loads Pyodide in a browser worker. The current source
  references the Pyodide 0.27.7 distribution from jsDelivr and disables
  several network-capable APIs inside that worker after initialization.

These mechanisms provide useful separation and resource controls, but they
must not be advertised as a complete security boundary for arbitrary hostile
code. Do not run untrusted code or sensitive workloads on the assumption that
a browser sandbox makes them harmless.

## 6. External content and providers

NEXORA Browser can display external websites where the destination permits
embedding, or open them in a normal browser tab when embedding is unavailable.
External sites remain third-party content and may have their own tracking,
permissions, scripts, cookies and privacy practices.

NEXORA AI and research features may communicate with configured external
providers. Prompt text, relevant conversation context and attachment content
included in a request may leave the browser and be processed under the
provider's terms. Provider availability, quotas, model lists, CORS behaviour
and retention practices are not controlled by NEXORA.

## 7. Static hosting and deployment

The primary site is published through GitHub Pages:

https://echosoftheforgotten.github.io/NexoraOS/

The Diagnostics Center runs in the browser and exports only status/count data; it does not upload a report. Its storage check uses a temporary key and attempts to restore its previous value.

The repository's GitHub Actions workflow runs regression and project-integrity
tests on Node.js 22 and 24. Those tests validate selected behaviours and
source-level invariants; they do not simulate every real browser, device,
assistive technology or third-party service.

## 8. Change boundaries

When changing the architecture:

1. Preserve existing virtual-file data unless a migration is intentional,
   tested and documented.
2. Keep host-computer access claims accurate. A browser simulator is not a
   native operating system.
3. Treat user files, imported documents, pasted markup, remote pages and
   provider responses as untrusted input.
4. Request only the browser permissions needed for the feature.
5. Make provider failures, storage failures and unsupported browser APIs
   visible and recoverable.
6. Dispose of app-owned resources when a window closes.
7. Add a regression test for the behaviour being changed and update the
   documentation that describes it.

For release work, follow [RELEASING.md](../RELEASING.md) and
[QA-CHECKLIST.md](../QA-CHECKLIST.md).
