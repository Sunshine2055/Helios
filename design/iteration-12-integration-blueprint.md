# HELIOS Dashboard — Iteration 12 integration blueprint

## Scope
This is a visual-only retrofit layer for the existing authenticated chat dashboard. It deliberately does not replace the dashboard structure or alter JavaScript behavior.

## Verified existing integration points in `dashboard/static/app.html`
- Authentication/session: `helios_token`, `helios_key`, `/login`, `_authFetch()`
- Encryption: Web Crypto PBKDF2 + AES-256-GCM (`_initCrypto`, `_encrypt`)
- Notifications: `#notif-toggle`, `#notification-center`, `#integration-status`, `#notification-list`
- Screen share: `#screen-btn`, `#screen-preview`, `#screen-preview-video`, `doScreenShare()`
- Voice: `#mic-btn`, `doMic()`, wake control `#wake`, `doWake()`
- Chat/file workflow: `#feed`, `#inp`, `doSend()`, `#file-inp`
- Connection indicators: `#pill`, `#enc`

## Design decisions
1. Keep the existing chat feed as the primary workspace; do not invent a replacement navigation framework before mapping the server's routes and event handlers.
2. Apply the sharp steel treatment to existing controls only: squared corners, visible edge, upper metal glint, dark vertical impression via layered shadows, and a 3px pressed travel.
3. Preserve existing semantic IDs and inline handler entry points. The CSS patch does not rename, wrap, hide or detach any interactive element.
4. Keep notification cards and integration status in the existing notification center; it remains an overlay, not a duplicate dashboard panel.
5. Keep screen-share preview and stop action in place. The retrofit removes the animated neon frame in favor of a restrained steel edge; it does not alter capture lifecycle.
6. Mobile controls retain their existing order and remain touch-sized (minimum 42px).

## Apply
Append `iteration-12-preservation.css` after the current inline stylesheet in `dashboard/static/app.html`, or link it after the existing style block. Do not overwrite the HTML or its script.

## Verification checklist before merging
- Login redirect and bearer token still work.
- AES-GCM pairing/encryption path remains unchanged.
- Notification toggle, unread badge, integration chips and incoming notification cards work.
- Mic recording start/stop and unsupported state work.
- Screen-share start, preview, stop and disabled state work.
- File upload, progress, error and download links work.
- Send by button and Enter/keyboard shortcuts work.
- Test widths 360px, 520px, 768px and desktop; verify no footer overflow.
- Test keyboard focus and reduced-motion preference.

## Not included
This patch does not add live CPU/RAM/GPU telemetry, new navigation destinations, a settings store, or a new assistant avatar. Those require verified backend endpoints and existing preference contracts; they should not be simulated in production UI.
