# Accessibility Statement

**Project:** NEXORA OS  
**Version:** 3.4.11  
**Copyright:** (c) 2026 NEXORA. All rights reserved.

## Commitment

NEXORA OS aims to be usable by people with different access needs, including
people who use keyboards, screen readers, magnification, voice input, captions
or other assistive technologies.

Accessibility is an ongoing development goal. This statement describes
project goals and known limitations. It is not a claim that every screen or
application conforms to WCAG or another accessibility standard.

## Accessibility goals

The project aims to:
- Use semantic HTML and meaningful page structure.
- Give buttons, inputs, dialogs and other controls useful accessible names.
- Keep keyboard focus visible and navigation order logical.
- Support keyboard operation wherever practical.
- Use readable text, sufficient contrast and layouts that adapt to zoom and
  smaller screens.
- Avoid using colour as the only way to communicate important status.
- Provide clear feedback for loading, success, warnings and errors.
- Respect reduced-motion preferences where practical.
- Make dynamic content understandable to assistive technologies.
- Avoid trapping keyboard focus in application windows or dialogs.

## Practical testing checklist

When testing a new release, try:
1. Navigate the desktop and open/close apps using only the keyboard.
2. Confirm that focus remains visible and moves in a predictable order.
3. Check dialogs, menus, menus opened from the taskbar and window controls.
4. Zoom the browser to 200% and check that essential controls remain usable.
5. Test a narrow viewport and browser text scaling.
6. Check important status messages with a screen reader.
7. Review text and control contrast in both dark and light themes.
8. Check that motion and animations do not make the interface difficult to use.

This list is a practical development aid, not a formal conformance test.

## Known limitations

Accessibility coverage can vary across applications and browsers. In
particular:
- Canvas-based Paint content is not equivalent to an accessible structured
  drawing document.
- Spreadsheet grids and complex document editing may need additional keyboard
  and screen-reader refinement.
- Terminal output, chat updates and provider status messages are dynamic and
  may not always be announced as expected.
- Custom window controls, application menus, dialogs and embedded sites need
  continued assistive-technology testing.
- Keyboard shortcuts do not guarantee that every feature is keyboard
  accessible.
- Third-party content and embedded websites have accessibility behaviour
  outside NEXORA's direct control.

No blanket compatibility guarantee is made for every browser, screen reader,
operating system or assistive technology combination.

## Reporting an accessibility barrier

Open an issue in the repository and include, where possible:
- The version and the affected application or control.
- What you were trying to do.
- What happened and what you expected.
- Browser, operating system and assistive technology names and versions.
- A screenshot or short recording only when it is safe and does not expose
  private information.

Do not include passwords, API keys, access tokens, personal data or private
conversation content in a report.

## Continuous improvement

Accessibility feedback is welcome. Reports and testing will be used to
identify barriers, prioritize improvements and keep this statement current.
