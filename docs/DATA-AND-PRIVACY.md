# Data and privacy in NEXORA OS

NEXORA OS is a browser-based application. Its storage and network behaviour
are different from a native desktop application with a private server.

This document describes the current design at a high level. Browser behaviour,
provider integrations and implementation details can change; the current
application and each provider's own terms remain authoritative.

## 1. Where application data lives

The current application uses browser-managed storage, including local storage
for the virtual file system and preferences. Examples of information kept
locally may include:

- Virtual folders and file contents.
- Theme, accent colour, wallpaper and accessibility/performance preferences.
- Terminal working directory, command history and virtual environment values.
- Installed website shortcuts and browser favourites.
- Local download-history metadata.

A small agent/task checkpoint is stored in the current tab's session storage.
That checkpoint is intended to hold task metadata and evidence, not file
contents.

These values are stored in the browser profile for the relevant origin. They
are not automatically synchronized to another device, browser profile or
origin. Browser policies, private-browsing modes, quota limits or storage
clearing can make data unavailable.

## 2. Origins are separate

These locations have separate browser storage:

- A page opened from a local `file://` URL.
- A local HTTP development address such as `http://localhost:8000`.
- The published site at
  `https://echosoftheforgotten.github.io/NexoraOS/`.

Moving between these origins does not move the data. Before switching,
export a virtual-file backup from the old origin and verify that the downloaded
backup is available.

## 3. Backups, resets and deletion

The Terminal's `backup` command exports the virtual file system as JSON.
Keep a copy outside the browser profile. The export is a user-managed backup;
it is not encrypted by NEXORA and should be protected like any other file
containing personal or confidential information.

The Settings app includes a reset option for the virtual file system. It is
destructive and replaces the current virtual files with the starter set.
Clearing site data through the browser can also remove saved files and
preferences. Do not use either action as a first-line troubleshooting step.

## 4. External AI and research providers

When a cloud AI provider is selected, NEXORA may send the current prompt,
relevant conversation context and attachment content included in the request
to that provider. Research features may contact public search or reference
services.

Those providers operate independently. Their processing, retention, location,
security controls, terms, rate limits and free-tier availability are governed
by their own current policies. Read those policies before sending information.

Do not submit passwords, API keys, payment information, private conversations,
sensitive personal data, confidential documents or production credentials
unless you have assessed the destination and are authorized to share them.

## 5. Provider credentials

Provider credentials entered into browser-side code are not protected by a
server-side secret vault. Depending on the provider integration and its
settings, credentials may be held in browser storage or in memory. Someone
with access to the same browser profile or developer tools may be able to
inspect locally stored values.

Never put credentials in chat messages, screenshots, repository files, public
issues or logs. If a key is exposed, revoke or rotate it with its provider.

## 6. External websites and permissions

Websites displayed inside NEXORA Browser remain third-party websites. Their
content, scripts, cookies and privacy practices are not controlled by NEXORA.
Some sites refuse embedding and open in a separate browser tab instead.

Camera access and clipboard-related operations depend on browser support,
permissions and user gestures. Grant permissions only when you understand why
the feature needs them. Do not grant a website broader access than required.

## 7. Practical privacy checklist

- Use non-sensitive sample data when exploring or testing NEXORA.
- Export virtual files before clearing browser data or changing origins.
- Review a provider's terms before sending prompts or attachments.
- Do not store production credentials in the virtual file system.
- Avoid screenshots that reveal private chats, local files or credentials.
- Use browser settings to review site permissions and clear data when
  appropriate, understanding that clearing data may be destructive.

For vulnerability reports, use [SECURITY.md](../SECURITY.md). For ordinary
storage or provider issues, see [SUPPORT.md](../SUPPORT.md).
