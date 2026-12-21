# NEXORA OS quality assurance checklist

Use this checklist when testing a change or preparing a release. Check only
items that were actually performed and record browser/device details where
useful. This is a practical checklist, not a formal certification.

## Automated checks

- [ ] Run `node --test tests/*.test.cjs` on Node.js 22.
- [ ] Run `node --test tests/*.test.cjs` on Node.js 24.
- [ ] Confirm GitHub Actions CI passes on the commit under review.
- [ ] Review test output for skipped, cancelled or flaky tests.

## Diagnostics

- [ ] Open Diagnostics from Start or the App Library.
- [ ] Run checks with working browser storage and confirm the temporary probe key is restored.
- [ ] Simulate unavailable or quota-limited storage in a disposable test profile and confirm a clear failure is shown.
- [ ] Export a JSON report and confirm it contains no virtual file names, contents, chat history or provider credentials.
- [ ] Run `doctor` from Terminal and compare its summary with the Diagnostics app.

## Startup and navigation

- [ ] Open the hosted application and a local HTTP-server copy.
- [ ] Confirm the displayed version and terminal welcome banner are correct.
- [ ] Open and close the Start menu, Settings and several application windows.
- [ ] Move, resize, minimize, maximize and restore windows.
- [ ] Confirm taskbar and window controls remain responsive.

## Virtual files and persistence

- [ ] Create folders and text files using disposable sample data.
- [ ] Rename, move, copy and delete test items.
- [ ] Export a backup and restore it into a disposable test profile.
- [ ] Confirm invalid or oversized imports are rejected safely.
- [ ] Confirm browser storage errors are shown without claiming a save succeeded.
- [ ] Confirm data separation between file URLs, localhost and the hosted origin
      is explained where relevant.

## Applications and content

- [ ] Open and save sample content in Notepad and Code Editor.
- [ ] Run a harmless sample in the virtual Terminal and Python Editor.
- [ ] Open sample Word and Excel content and verify edited output.
- [ ] Open a disposable Paint project and verify import/save behaviour.
- [ ] Check that failed imports do not replace a working project unexpectedly.

## Permissions, privacy and external services

- [ ] Confirm embedded websites receive only the permissions they need.
- [ ] Confirm external links are handled clearly.
- [ ] Do not enter real secrets or personal information into test prompts.
- [ ] Confirm provider failures, timeouts and rate limits are communicated.
- [ ] Confirm no test keys, private URLs or personal data appear in logs,
      screenshots, issue reports or commits.

## Accessibility and responsive behaviour

- [ ] Navigate essential controls using only the keyboard.
- [ ] Confirm focus is visible and the tab order is understandable.
- [ ] Test browser zoom at 200%.
- [ ] Test a narrow viewport and browser text scaling.
- [ ] Check contrast in light and dark themes.
- [ ] Check status messages, dialogs and menus with available assistive
      technology.
- [ ] Check that reduced-motion preferences are respected where supported.

## Documentation and examples

- [ ] Confirm README repository layout and project-document links are current.
- [ ] Check that architecture, privacy and browser guidance match the release.
- [ ] Run the JavaScript starter example in a supported NEXORA development tool.
- [ ] Check the Python starter example when Python runtime resources are available.
- [ ] Open and inspect the HTML starter page without adding private data.
- [ ] Confirm documentation examples do not imply host access or security
      guarantees that the browser simulator does not provide.

## Record the result

**Version / commit:**  
**Browser and version:**  
**Operating system / device:**  
**Hosted site or local HTTP server:**  
**Checks completed:**  
**Known failures or limitations:**  

Do not publish private user data, browser profiles, credentials, API keys,
access tokens or private conversation content with a QA report.
