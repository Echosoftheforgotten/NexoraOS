# Browser compatibility and runtime requirements

NEXORA OS runs inside a web browser. It does not have the same access or
compatibility guarantees as a native desktop application.

## Recommended starting point

Use a current, up-to-date desktop version of Chromium-based browser software
or Firefox. Keep the browser updated and open the hosted site directly in a
normal browser tab.

The repository's automated CI matrix uses Node.js 22 and 24. That is a
JavaScript test-runtime matrix, not a claim that every browser/device
combination has been tested.

## Browser capabilities used by the application

Depending on the app or feature being opened, NEXORA OS may rely on:

- HTML, CSS, modern JavaScript and DOM event APIs.
- Browser local storage and session storage.
- Canvas and image decoding for creative tools.
- Blob downloads and object URLs.
- Web Workers and sandboxed iframes for selected execution features.
- Clipboard APIs for copy actions.
- Camera/media APIs for camera functionality.
- Network access to configured AI/research providers and the Pyodide
  distribution used by Python Editor.

A missing API, browser policy, extension, permission denial or network filter
may disable only the affected feature rather than the whole desktop.

## Secure-context and permission notes

Some browser APIs are limited to secure contexts or require explicit user
permission. Camera access commonly requires HTTPS or localhost and a browser
permission grant. Clipboard behaviour can depend on the browser, page focus,
permissions and a direct user gesture.

Do not weaken browser security settings to make a feature work. Prefer the
hosted HTTPS site or a local HTTP server for development checks.

## Hosted site, local server and file URL

The hosted site is:

https://echosoftheforgotten.github.io/NexoraOS/

For local development, start a server in the repository folder:

```powershell
py -m http.server 8000
```

Then open:

http://localhost:8000/

Opening `index.html` directly as a `file://` URL can behave differently.
Workers, embedded websites, provider requests, browser permissions and storage
may be restricted or use different origin rules. Use the hosted site or a
local HTTP server when validating those features.

## Optional runtime dependencies

Python Editor downloads the Pyodide runtime from the jsDelivr CDN when the
feature is initialized. Network filtering, CDN availability or browser worker
support can prevent it from starting. NEXORA does not control that CDN's
availability. A failure to load the runtime should not be described as a
failure of the user's Python code.

AI and research integrations also depend on external services, their current
model catalogues, account access, free quotas, rate limits and CORS policies.
NEXORA cannot guarantee third-party uptime or free access.

## Reporting a compatibility issue

Include the following when reporting a reproducible issue:

- NEXORA OS version.
- Browser name and full version.
- Operating system and device type.
- Hosted URL, local HTTP server or file URL.
- Relevant browser permission state.
- Exact steps, expected result and actual result.
- Console or network error text after removing credentials and personal data.

See [SUPPORT.md](../SUPPORT.md) for issue-reporting guidance. Do not include
API keys, session identifiers, private URLs or personal information.
