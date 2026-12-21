# NEXORA OS documentation

This folder contains maintainer-oriented documentation that complements the
root README and the project's support, security, accessibility and release
policies.

## System and user data

- [Architecture overview](ARCHITECTURE.md) — how the single-page desktop is
  assembled and where its main responsibilities live.
- [Data and privacy](DATA-AND-PRIVACY.md) — browser storage, origin boundaries,
  external providers, backups and practical privacy guidance.
- [Browser compatibility](BROWSER-COMPATIBILITY.md) — browser capabilities,
  permissions, runtime dependencies and known environment differences.
- [Maintenance guide](MAINTAINING.md) — routine project upkeep and review
  expectations.

## Architecture decisions

The decision records explain why important project-level choices were made.
They are not promises that the architecture can never change.

- [ADR 0001: Single-file static application](decisions/0001-single-file-static-application.md)
- [ADR 0002: Browser-origin-scoped persistence](decisions/0002-browser-origin-scoped-persistence.md)

## Related project documents

- [Main README](../README.md)
- [Contributing guide](../CONTRIBUTING.md)
- [Support and troubleshooting](../SUPPORT.md)
- [Security policy](../SECURITY.md)
- [Accessibility statement](../ACCESSIBILITY.md)
- [Quality assurance checklist](../QA-CHECKLIST.md)
- [Release checklist](../RELEASING.md)
- [Examples and starter files](../examples/README.md)

Keep these documents factual. When the implementation changes, update the
relevant guidance in the same pull request. Do not describe an intended,
planned or untested capability as if it is already shipped.
