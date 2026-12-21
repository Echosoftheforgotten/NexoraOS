# ADR 0002: Use browser-managed, origin-scoped persistence

- **Status:** Accepted
- **Date:** 2026-12-21
- **Decision owner:** NEXORA project maintainer

## Context

NEXORA OS is delivered as a static browser application. The current release
stores its virtual file system and selected preferences in browser storage.
The browser separates storage by origin and profile.

## Decision

Use browser-managed storage for the current local desktop experience. Keep
virtual-file backup and restore workflows visible, and explain that data does
not automatically synchronize between file URLs, localhost, the hosted site,
different browsers or different profiles.

## Consequences

- Users can keep virtual files and preferences without creating a NEXORA
  server account.
- Browser storage limits, privacy modes, user settings and origin changes can
  affect availability.
- Clearing browser/site data can delete locally stored NEXORA data.
- A downloaded backup becomes the user's responsibility to store and protect.
- Static hosting does not provide server-side secret storage or cloud sync.

## Revisit this decision when

Consider a server-backed or synchronized option only with a clear privacy and
security model, explicit user consent, account lifecycle and deletion
workflows, access controls, backup/restore plans, operational ownership and
a migration path for existing local data.
