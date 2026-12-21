# Security Policy

## Supported versions

The latest published NEXORA OS version is the preferred target for security reports. Version 3.4.9 is the version currently packaged in this repository. Older builds may not receive fixes.

## Reporting a vulnerability

**Please do not publish exploitable vulnerability details in a public issue.** Use GitHub's private vulnerability reporting / **Report a vulnerability** feature in the repository Security tab when it is enabled. If private reporting is unavailable, contact the maintainer only through a private contact method explicitly published on the official project page. Do not guess an email address or send sensitive details to an unverified account.

A useful report should include the affected version and component, a concise impact description, safe reproduction steps, and a proposed mitigation when available. Redact API keys, passwords, access tokens, personal data, private conversations and other secrets from logs, screenshots and test files.

## Safe testing

Only test systems, accounts and provider credentials that you own or have explicit permission to assess. Do not disrupt third-party services, access other users' data, or perform destructive testing. Do not probe the public services used by NEXORA beyond their published acceptable-use policies.

## Exposed credentials

If a credential is exposed, revoke or rotate it with the relevant provider immediately. Removing a secret from the latest commit does not remove it from Git history, forks, caches, logs or external copies. Report accidental disclosures privately and assume a committed credential is compromised.

## Scope and limitations

NEXORA OS is client-side software. Browser-side API keys cannot be made secret from the person controlling that browser profile. The application is not a secure operating-system boundary or a sandbox for untrusted websites. Report security issues in the application itself; issues in third-party providers should be reported to those providers.