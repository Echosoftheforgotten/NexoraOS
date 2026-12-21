# Security Policy

**Project:** NEXORA OS  
**Current version:** 3.4.10  
**Copyright:** (c) 2026 NEXORA. All rights reserved.

NEXORA OS is a browser-based desktop simulator. It is not a native operating
system, a multi-user security boundary or a secure environment for untrusted
code. This policy explains how to report security concerns safely.

## Supported versions

Report issues against the latest version published in this repository. The
current packaged version is 3.4.10. Older versions may not receive fixes.

## Reporting a vulnerability

Please do not publish exploitable vulnerability details in a public issue,
discussion, screenshot or pull request.

1. Open the repository's **Security** tab.
2. Use GitHub's **Report a vulnerability** option if private vulnerability
   reporting is enabled.
3. If private reporting is unavailable, contact the maintainer only through a
   private contact method explicitly published on the official project
   profile. Do not guess an email address or send sensitive details to an
   unverified account.

A useful report may include:
- The affected NEXORA OS version, browser and operating system.
- The affected application or component.
- A concise description of the security impact.
- Safe, minimal steps to reproduce the issue in an environment you control.
- Relevant error messages with all secrets and personal information redacted.
- A suggested mitigation, if one is known.

The maintainer may request further information before assessing the report.
Please coordinate disclosure and avoid publishing details of an unresolved
vulnerability.

## Scope

Security reports about NEXORA-owned application code may include:
- Virtual file-system validation, persistence, import and export.
- Terminal, Script Lab, Code Editor and Python Editor execution boundaries.
- Document, spreadsheet, image and project-file parsing.
- Embedded website permissions and external-link handling.
- Window, worker, message and resource lifecycle handling.
- Exposure of credentials or private user data through the application.

Problems in third-party providers, browsers, operating systems, GitHub or
external research APIs should be reported to the relevant service as well.
NEXORA cannot fix or guarantee the availability of third-party infrastructure.

## Safe testing

Only test devices, accounts, files and provider credentials that you own or
have explicit permission to assess. Do not access another person's data,
disrupt third-party services, run destructive tests against public systems,
or exceed a provider's published acceptable-use limits.

Do not use real production secrets or sensitive personal information when
testing. Prefer a local test profile and non-sensitive sample data.

## Credentials and privacy

- Never commit API keys, passwords, access tokens, private URLs or personal
  information.
- Do not paste credentials into public issues, pull requests, screenshots,
  terminal logs or chat messages.
- If a credential is exposed, revoke or rotate it with the relevant provider
  immediately.
- Removing a secret from the latest commit does not remove it from Git history,
  forks, caches, logs or copies already downloaded.

Provider keys entered into a client-side browser application are not protected
by a server-side secret vault. Anyone with access to the relevant browser
profile or developer tools may be able to inspect stored values.

When a cloud AI provider is selected, prompts and relevant conversation
context or attachment content may be sent to that provider. Review its current
privacy and retention terms before sending information.

## Security boundaries and limitations

- NEXORA's file system is virtual and browser-managed; it is not a protected
  replacement for the host operating system's file system.
- The simulated Task Manager only describes NEXORA application windows. It
  does not inspect or control host processes.
- JavaScript and Python tools use browser execution mechanisms and safeguards,
  but should not be treated as a guarantee that arbitrary hostile code is safe.
- Embedded websites and external providers remain third-party content and
  services. Do not enter sensitive information into them unless you trust
  them and understand their policies.
- Browser storage is local to a browser profile and origin. Back up important
  virtual files before clearing site data or changing origins.

## What to expect

Reports will be reviewed when possible. Confirmed issues may be prioritized
according to severity, reproducibility, affected versions and available
mitigations. A report does not guarantee a particular response time or that a
fix will be issued.
