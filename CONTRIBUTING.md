# Contributing to NEXORA OS

**Current application version:** 3.4.10  
**Copyright:** (c) 2026 NEXORA. All rights reserved.

Thank you for taking the time to report a problem or suggest an improvement.
NEXORA OS is a browser-based desktop simulator. Contributions are reviewed
with public-user safety, privacy, security, accessibility, reliability and
backward compatibility in mind.

## Before opening an issue

- Check [SUPPORT.md](SUPPORT.md) for common troubleshooting steps.
- Search existing issues to avoid duplicates.
- Include the application version, browser, operating system and hosting
  method when they are relevant.
- Use the issue forms so reports contain the information needed to reproduce
  and assess them.
- Never publish passwords, API keys, access tokens, private URLs, personal
  information or private user content.
- Follow [SECURITY.md](SECURITY.md) for suspected vulnerabilities. Do not
  disclose exploitable details in a public issue.

## Local setup

The application is primarily maintained as a single HTML entry point.

1. Install a supported Node.js version (22 or 24) for the regression tests.
2. Open a terminal in the repository root.
3. Start a local HTTP server:

```bash
python -m http.server 8000
```

4. Open http://localhost:8000/ in a browser.

There is no package installation or build step required for the current
regression suite. Browser features can behave differently when the page is
opened with a `file://` URL, so use a local HTTP server for development
checks.

## Run the tests

From the repository root:

```bash
node --test tests/*.test.cjs
```

The suite includes targeted runtime regression tests and checks for important
project metadata and document structure. GitHub Actions runs it on Node.js 22
and 24 for pushes and pull requests.

A passing Node test run does not replace manual testing in real browsers,
accessibility testing, cross-device checks or an independent security audit.
Use [QA-CHECKLIST.md](QA-CHECKLIST.md) for additional verification.

## Change guidelines

- Keep the experience understandable to ordinary users. Do not expose
  internal training, debugging or provider implementation details in normal
  user-facing screens.
- Do not describe NEXORA as a native operating system or imply that its
  virtual file system controls the host computer.
- Treat all imported files, pasted content, embedded websites, provider
  responses and user-controlled data as untrusted input.
- Preserve existing virtual-file formats and saved data wherever practical.
  Changes to persistence or import/export formats need explicit compatibility
  tests and migration notes.
- Request only the browser permissions a feature genuinely needs.
- Do not add secrets, embedded API keys, analytics, trackers or unnecessary
  network calls.
- Keep external AI and research provider failures clear and recoverable. Do
  not promise quota, uptime, model availability or free service that a third
  party does not guarantee.
- Avoid adding dependencies to the current no-build test setup without a
  concrete need, maintenance plan and security review.
- Keep changes focused. Avoid reformatting the large single-file application
  when the change does not require it.

## Architecture and project references

Before changing application structure, persistence, browser integrations or
execution features, review the [architecture overview](docs/ARCHITECTURE.md)
and [data and privacy guide](docs/DATA-AND-PRIVACY.md). Browser-specific
requirements are described in [browser compatibility](docs/BROWSER-COMPATIBILITY.md).
The [examples folder](examples/README.md) contains small starter files for
manual development-tool checks.

## Pull requests

A pull request should explain the user problem, the change, compatibility
impact, tests performed and known limitations. Complete the repository
pull-request checklist and keep commits focused.

Submitting a pull request does not guarantee acceptance or a release. The
project maintainer reviews changes and determines project direction.

## Project rights

NEXORA OS is proprietary. See [LICENSE](LICENSE) for the copyright notice
and the limited rights associated with public GitHub repositories. Public
visibility does not grant a general-purpose license to reuse or redistribute
the project.
