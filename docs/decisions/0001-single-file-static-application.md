# ADR 0001: Keep the application as a single static HTML entry point

- **Status:** Accepted
- **Date:** 2026-12-21
- **Decision owner:** NEXORA project maintainer

## Context

NEXORA OS is currently a browser-based desktop simulator delivered as a
single HTML application. Its CSS, desktop shell, application views and
JavaScript runtime are maintained in `index.html`. The static site can be
hosted with GitHub Pages and opened without installing a package manager or
running a build process.

## Decision

For the current release line, keep `index.html` as the application entry
point and preserve a no-build, static-hosting workflow. Keep tests,
documentation, examples and GitHub maintenance configuration in separate
repository folders.

## Consequences

Positive:

- The published application remains straightforward to host.
- Local startup does not require a build pipeline or dependency installation.
- Users and maintainers can inspect the complete application source in one
  place.

Trade-offs:

- A large single file can be harder to navigate, review and maintain.
- Source-level tests can become brittle if they depend on exact formatting
  rather than observable behaviour.
- Large changes need careful diff review to avoid accidental unrelated edits.

## Revisit this decision when

Reconsider modularization if application size, collaboration, testing or
browser performance makes the current structure materially harder to maintain.
Any migration should preserve the existing public URL, saved-data compatibility,
static deployment model and user-facing behaviour unless a deliberate
versioned change is documented.
