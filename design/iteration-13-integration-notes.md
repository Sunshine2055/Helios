# HELIOS Dashboard — Iteration 13

## Deliverable
This iteration adds an isolated, visual-only stylesheet at `design/iteration-13-visual-retrofit.css`.

It is written against the current `main` branch's `dashboard/static/app.html` selectors:
- Header/status: `header`, `.logo`, `.pill`, `.url`
- Conversation/feed: `main`, `#feed`, `.msg-j`, `.msg-u`, `.msg-sys`, `.msg-file`
- Notifications: `#notification-center`, `.notification-card`, `.notif-toggle`
- Controls: `.btn`, `.btn-send`, `.btn-attach`, `#mic-btn`, `#screen-btn`, `#wake`, `#inp`
- Screen preview: `#screen-preview`

## Visual decisions
- Hard rectangular geometry with small 3px corner radii, metal edge and a visible lower sidewall.
- Deep, tight under-shadow plus a restrained inset highlight gives a mounted-control appearance.
- Press feedback translates the control down 2px and reduces the lower sidewall; no scale-pop effect.
- Cyan is reserved for focus, active voice/screen share, and primary action; other surfaces remain graphite.
- Mobile controls retain at least 42px targets and the input remains 16px to avoid iOS zoom.
- Reduced-motion preferences are respected.

## Safe integration
1. Keep this file separate while reviewing.
2. In `dashboard/static/app.html`, add one stylesheet link after the existing inline styles (or append the file's rules at the end of the existing style block).
3. Do not replace or rename existing elements, IDs, event handlers, WebSocket endpoints, auth/encryption code, keyboard shortcuts, notification rendering, or upload logic.
4. Test chat send, file upload, notification open/close, microphone start/stop, screen share start/stop, wake command, auth expiry, and mobile viewport before merge.

## Known scope boundary
The current inspected `main` dashboard is a chat/voice control surface; it does not currently expose a dedicated navigation rail or settings panel in its markup. This CSS intentionally does not fabricate controls or add inert buttons. The next structural iteration should add real navigation/settings only after mapping existing backend routes and preferences, then wire each control to a real workflow.
