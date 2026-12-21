# Changelog

All notable changes recorded for the packaged NEXORA OS build are listed here. This file is maintained manually; it is not an exhaustive commit history.

## [3.4.9] — 2026-12-21

### Security and reliability
- Hardened the isolated Node execution environment against direct network access, guard removal and nested worker creation.
- Limited terminal/Node output and file write sizes; preserved unchanged large virtual files during sandbox snapshots.
- Protected the virtual filesystem root from destructive removal and rename operations.
- Added recursive validation for persisted virtual filesystem data and safer rollback when persistence fails.
- Improved propagation of Node process exit codes to shell command chaining.
- Sanitized imported and pasted document HTML.
- Reduced permissions granted to embedded websites and validated installed website shortcut metadata and URLs.
- Improved cleanup of resources belonging to application windows.
- Moved Python execution into a dedicated worker with stop/timeout handling and bounded output.
- Bounded spreadsheet range evaluation and corrected circular-reference/error propagation.
- Made Paint project loading transactional so a failed layer decode does not replace the currently open artwork.
- Improved file-open/save behaviour for Notepad, Code Editor and Python Editor.
- Improved handling of failed browser storage operations and oversized imports.

### Verification
- Added a 30-test Node.js regression suite covering selected filesystem, worker, editor, import, spreadsheet, permission and resource-cleanup invariants.
- The packaged suite is intended to be run with `node --test tests/regression.test.cjs`.

### Known limitations
- Live Chromium end-to-end verification has not been completed for this package.
- External AI providers, public research APIs, CORS relays, model catalogues and free quotas remain subject to third-party availability and policy changes.
- `file://` and HTTP/HTTPS origins have different browser security and storage behaviour.