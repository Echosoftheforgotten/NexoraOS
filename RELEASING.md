# NEXORA OS release checklist

This checklist is for preparing a release of the browser-based NEXORA OS
application and its public documentation. It is a process guide, not a claim
that every check has been completed.

## 1. Prepare the change

- [ ] Start from a clean, reviewed commit on the intended release branch.
- [ ] Preserve a copy of the last published `index.html` and relevant release
      notes before changing the application.
- [ ] Confirm the proposed version number and update the in-app version banner,
      page title and version references consistently.
- [ ] Add user-visible changes, compatibility notes and known limitations to
      CHANGELOG.md.
- [ ] Review README.md, SECURITY.md, ACCESSIBILITY.md and SUPPORT.md for
      statements that became outdated.
- [ ] Review docs/README.md and the architecture, privacy and browser guides.
- [ ] Verify that example files still work or clearly document any known limitations.
- [ ] Confirm no test credentials, API keys, access tokens, private URLs or
      personal data are present in the diff.

## 2. Run automated checks

- [ ] Use Node.js 22 and run `node --test tests/*.test.cjs`.
- [ ] Use Node.js 24 and run the same command.
- [ ] Confirm the NEXORA OS CI workflow passes on the exact commit proposed
      for release.
- [ ] Review failures rather than dismissing or skipping them.

## 3. Perform manual application checks

- [ ] Open the application through a local HTTP server.
- [ ] Open the published website after deployment.
- [ ] Check desktop startup, window controls, taskbar, Start menu and Settings.
- [ ] Check virtual file creation, rename, move, delete, backup and restore
      using disposable sample data.
- [ ] Check Notepad, Code Editor, Python Editor, Word, Excel and Paint for the
      features affected by the release.
- [ ] Check import/export boundaries and confirm external links and embedded
      sites do not receive unnecessary permissions.
- [ ] Check narrow screens, zoom, keyboard-only use, visible focus and
      reduced-motion behaviour where relevant.
- [ ] Test optional provider integrations only with non-sensitive test prompts
      and accounts you are authorized to use. Provider outages or quotas must
      not be presented as NEXORA guarantees.

Use QA-CHECKLIST.md for the fuller manual checklist. Do not run destructive
experiments against another person's data or a public third-party service.

## 4. Publish and verify

- [ ] Review the final diff and confirm the proprietary notice is intact.
- [ ] Commit the release notes and application together.
- [ ] Confirm the GitHub Pages deployment workflow completes successfully.
- [ ] Open the published URL in a fresh browser tab and verify the displayed
      version and core startup experience.
- [ ] Create the Git tag and GitHub release only after the published site has
      been checked.
- [ ] Attach only the intended release files. Do not include browser profiles,
      local storage exports, provider keys or private diagnostics.
- [ ] Record any deferred checks and known limitations in the release notes.

## 5. After release

- [ ] Monitor incoming issues for reproducible regressions.
- [ ] Keep supported-version information current in SECURITY.md.
- [ ] Prioritize fixes according to impact, reproducibility and mitigation.
- [ ] Do not promise response times or provider availability that cannot be
      guaranteed.
