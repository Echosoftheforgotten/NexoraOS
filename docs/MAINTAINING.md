# Maintaining NEXORA OS

This guide describes routine project upkeep. It supplements the contributor,
QA, security and release documents; it does not grant permission to change
project ownership or publishing settings.

## Routine maintenance

For each meaningful change:

1. Start from the latest intended branch and inspect the complete diff.
2. Keep changes focused; avoid unrelated formatting of the large HTML file.
3. Run `node --test tests/*.test.cjs`.
4. Check the GitHub Actions results for the exact commit.
5. Manually test user-facing behaviour in a real browser where applicable.
6. Update README, CHANGELOG or the relevant guide when behaviour or project
   instructions change.
7. Confirm no credentials, personal data, browser profiles or local backups
   entered the repository.

## Source and architecture discipline

The current application is delivered from `index.html`. The lack of a build
step is intentional for the current project. Do not add a package manager,
bundler, generated output or server dependency without a clear user benefit,
maintenance plan and review of the resulting deployment changes.

When changing persistence or file import/export:

- Preserve existing saved data where possible.
- Validate untrusted input before it becomes application state.
- Keep size, nesting and count limits explicit.
- Ensure failed writes do not claim success or silently destroy prior data.
- Add migration and rollback notes for incompatible format changes.

When changing app lifecycle or execution features:

- Dispose of workers, object URLs, listeners and media resources on close.
- Treat remote pages, files, pasted markup and provider responses as untrusted.
- Keep user-visible permission requests narrow and understandable.
- Document any new external runtime or CDN dependency.

## Automated checks

GitHub Actions runs `tests/*.test.cjs` on Node.js 22 and 24. The current
workflow checks the HTML entry point and runs the regression/project-integrity
suite. It is dependency-free and does not run an npm installation.

A green CI result means those automated checks passed. It does not prove
complete browser compatibility, accessibility conformance, provider uptime or
security against every hostile input.

## Documentation upkeep

Keep the documentation consistent:

- README: user-facing overview, setup, storage, provider caveats and project
  navigation.
- CHANGELOG: user-visible changes and known limitations for each release.
- SUPPORT: common problems and safe bug-report instructions.
- SECURITY: private reporting path, scope and security boundaries.
- ACCESSIBILITY: goals, practical checks and known barriers.
- QA-CHECKLIST: repeatable manual and automated release checks.
- RELEASING: publication and post-release verification.
- `docs/`: architecture, privacy, compatibility and rationale.
- `examples/`: small, safe examples that can be used as practice content.

Do not claim that a check, browser, screen reader, provider or release was
verified unless it was actually tested.

## GitHub repository hygiene

- Keep issue forms and the pull-request template relevant to current policy.
- Review Dependabot proposals as changes, not as automatic upgrades.
- Keep workflow permissions limited to what the workflow requires.
- Avoid adding workflow secrets unless a feature genuinely requires them.
- Keep screenshots genuine and remove private information before committing.
- Use `.gitignore` to prevent local caches, logs, environment files and editor
  backups from entering commits.

## Release process

Follow [RELEASING.md](../RELEASING.md) for versioning, tests, manual checks,
GitHub Pages verification and release publication. Use
[QA-CHECKLIST.md](../QA-CHECKLIST.md) to record checks that were actually
performed.
