# Changelog

## [3.4.11] — 2026-12-21

### Diagnostics and developer experience
- Added a built-in Diagnostics Center and the `doctor` Terminal command for local workspace, browser storage, capability, network-hint, app-catalogue and window-registry checks.
- Added a temporary browser-storage write/read-back probe that restores its previous value and reports restoration failures.
- Added privacy-conscious JSON diagnostics export containing status and counts, not virtual file names, file contents, chat history or provider credentials.
- Added automated tests for healthy checks, protected recovery state, storage quota failures, probe restoration and report privacy.
- Updated the app catalogue and release documentation to 3.4.11.

This file records notable application and documentation changes. It is
maintained manually and is not a complete commit history.

## [3.4.10] — 2026-12-21

### Reliability and release validation
- Protected existing virtual files when persisted filesystem data fails validation or browser storage is unavailable; automatic writes remain blocked until an explicit reset.
- Preserved a recovery snapshot before resetting an invalid saved workspace, and included that recovery snapshot in the explicit Clear local data action.
- Added regression coverage for corrupt or inaccessible saved data, safe reset recovery, and JavaScript syntax parsing for the inline application scripts.
- Added a release-version consistency check across the application, terminal, documentation and regression suite.
- Synchronized the packaged application version and current-version documentation to 3.4.10.
- CI runs the complete automated suite on Node.js 22 and 24.

### Project quality and maintainer workflow
- Added GitHub Actions CI for pull requests, pushes and manual runs, testing
  the regression suite on Node.js 22 and 24 without installing dependencies.
- Added repository-integrity tests for the HTML entry point, version banner,
  canonical project links and security-boundary documentation.
- Added structured bug, feature and accessibility issue forms, plus a
  pull-request checklist.
- Added contributor, community conduct, manual QA and release-process guides.
- Added weekly Dependabot checks for GitHub Actions dependencies.
- Added EditorConfig defaults for consistent text-file formatting.

## [3.4.9] — 2026-12-21

### Security and reliability
- Hardened the isolated Node execution environment against direct network
  access, guard removal and nested worker creation.
- Limited terminal/Node output and file write sizes; preserved unchanged large
  virtual files during sandbox snapshots.
- Protected the virtual file-system root from destructive removal and rename
  operations.
- Added recursive validation for persisted virtual file-system data and safer
  rollback when persistence fails.
- Improved propagation of Node process exit codes to shell command chaining.
- Sanitized imported and pasted document HTML.
- Reduced permissions granted to embedded websites and validated installed
  website shortcut metadata and URLs.
- Improved cleanup of resources belonging to application windows.
- Moved Python execution into a dedicated worker with stop/timeout handling
  and bounded output.
- Bounded spreadsheet range evaluation and corrected circular-reference and
  formula-error propagation.
- Made Paint project loading transactional so a failed layer decode does not
  replace the currently open artwork.
- Improved file-open/save behaviour for Notepad, Code Editor and Python Editor.

### Documentation and project notices
- Expanded the README with the application catalogue, local setup, hosted
  website, virtual Terminal guide, data backup, privacy notes and troubleshooting.
- Clarified the proprietary copyright notice and the limited view/fork rights
  associated with public GitHub repositories.
- Expanded security, accessibility and support guidance.
- Added a dedicated support and troubleshooting guide.

### Verification
- The Node.js regression suite contains 30 targeted tests covering selected
  file-system, worker, editor, import, spreadsheet, permission and
  resource-cleanup invariants.
- The suite was run for this documentation update with Node.js; 30 tests
  passed and 0 failed.
- The project owner reports that the deployed application is working in
  their current environment. This does not certify every browser, device or
  third-party provider combination.

### Known limitations
- External AI providers, public research APIs, CORS relays, model catalogues,
  free quotas and regional availability remain subject to third-party
  changes.
- Browser storage is specific to the browser profile and origin. Data does
  not automatically transfer between file URLs, local servers and the
  hosted website.
- NEXORA OS is a browser simulator, not a native operating system or a
  security boundary for untrusted code.

