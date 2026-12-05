# HELIOS Dashboard — Iteration 10: Full Shell Blueprint

## Goal
Add a responsive dashboard shell around the existing JARVIS/HELIOS conversation page. This is a design and integration blueprint, not a claim that the live page has been changed.

## Verified starting point
The current `dashboard/static/app.html` contains:
- Header identity and connection/encryption indicators
- Notification center and integration status
- Conversation feed and file upload cards
- Text command input, microphone, screen-share, wake and send controls
- Existing handlers `doSend()`, `doWake()`, `doMic()`, `doScreenShare()`
- Session token handling, AES-GCM message encryption, WebSocket voice and screen-share flows

Keep those IDs and handlers intact. Do not replace the page script or change endpoint names as part of a visual pass.

## Proposed shell map

```text
.helios-shell
├── .helios-topbar       existing header + status badges
├── .helios-rail         Home / Chat / Activity / Settings navigation
├── .helios-stage
│   ├── .helios-avatar-stage   Lisa render mount (GLB/lip-sync later)
│   └── .helios-feed           existing #feed conversation history
├── .helios-inspector    Activity, integrations, system metrics
├── .helios-control-deck
│   ├── existing #inp
│   ├── existing #file-inp
│   ├── existing #mic-btn
│   ├── existing #screen-btn
│   ├── existing #wake
│   └── existing SEND action
└── .helios-settings     drawer, opened by Settings navigation
```

## Interaction rules
1. **Mic:** reuse `doMic()`; idle, recording, denied and unsupported states must be visually distinct. Never show “listening” until microphone permission and socket connection succeed.
2. **Screen share:** reuse `doScreenShare()`; show live state only while `_screenShareStream` exists. STOP must call the existing handler.
3. **Wake:** keep the existing `doWake()` request. Hide or disable only according to the real wake-state response, not a visual timer.
4. **Send and files:** retain `doSend()` and the current upload progress/error cards.
5. **Notifications:** keep `#notif-toggle`, `#notification-center` and existing unread state. Settings is a separate drawer, not a replacement for notifications.
6. **Settings:** Appearance, Voice, Assistant, System and Privacy sections are presentational until each setting has a real persisted backend/API. Mark unsupported controls disabled with an explanation.
7. **Navigation:** use buttons/links with `aria-current`; do not create duplicate message feeds or duplicate mic controls.

## Responsive behavior
- Desktop (>1050px): 76px navigation rail, central Lisa + feed, 286px activity/integration inspector, fixed control deck.
- Tablet (641–1050px): compact 64px rail; inspector collapses into an Activity view.
- Mobile (≤640px): rail and inspector collapse; Lisa stage remains visible; chat scrolls independently; input and four primary actions occupy a thumb-friendly bottom deck. Respect safe-area insets.

## Physical control treatment
The companion CSS uses hard 3px corners, a visible 4px lower sidewall, restrained top-edge highlight and tight dark contact shadow. Press feedback moves the control down 3px and reduces the sidewall; it does not scale or float. Cyan is reserved for active/focus states; red is reserved for stop/error states.

## Integration sequence (next engineering task)
1. Add a feature-flagged shell wrapper and map the existing header, feed and footer into it without changing IDs.
2. Add the new rail, inspector and settings drawer as additive markup. Connect navigation and drawer open/close only; do not fake metrics or settings persistence.
3. Run the existing dashboard, voice-gate, notification and remote-PWA tests; add a smoke test that asserts the original IDs and handlers remain present.
4. Test desktop, tablet and mobile widths, microphone permission denial, screen-share cancellation, WebSocket disconnect and file upload errors.

## Files
- `ITERATION_10_SHELL.css`: namespaced additive visual layer.
- `ITERATION_10_SHELL_BLUEPRINT.md`: DOM map, behavior contract and integration plan.

**Status:** design deliverables committed on `feature/dashboard-iteration-10`. The existing `dashboard/static/app.html` was not modified; browser and automated tests have not been run in this iteration.