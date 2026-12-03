# HELIOS Lisa Companion — v07

This additive dashboard iteration introduces a responsive Lisa presence stage into the existing remote dashboard.

## What this adds
- Compact full-body holographic character shell built with CSS 3D layering (no new package/CDN dependency).
- Desktop/mobile responsive layout, speech caption area and hide/show control.
- Voice-state cues driven by existing authenticated WebSocket `status` and `log` events.
- Existing chat feed, notifications, microphone, screen share, encrypted transport and auth code are retained.

## Honest current limit
This is a lightweight animated 3D-style shell, not the final photorealistic Lisa model. No GLB/VRM character asset exists in the repository tree yet. A real model requires a licensed/approved GLB or VRM asset plus a model renderer and rig mapping. This iteration deliberately avoids downloading an unknown copyrighted model or adding a large runtime dependency.

## Lip-sync status
The mouth animation is currently a caption/event-timed visual cue when a HELIOS log event arrives. It is not sample-accurate lip-sync to the laptop's TTS audio. The next integration needs a safe speech lifecycle/audio-amplitude event from the existing local TTS playback path (start, amplitude frames or phoneme cues, end), broadcast to authenticated dashboard clients.

## Preservation
- Does not change `dashboard/server.py`, `main.py`, `core/confirm.py`, or `core/plugin_loader.py`.
- Does not change the existing mic or screen-share transports.
- Existing app feed, notifications, file upload and message command path remain in place.

## Test checklist
1. Open the dashboard from the existing HTTPS address and log in as before.
2. Confirm the Lisa panel appears above the chat feed.
3. Confirm HELIOS log messages update the caption and animate the mouth.
4. Test hide/show and captions controls.
5. Test mobile width and reduced-motion accessibility.
6. Test mic, screen share, notification center and command composer still work.

## Next implementation
Add a user-approved, properly licensed GLB/VRM Lisa asset and implement model loading + rig mapping. Then publish speech start/end and low-rate audio amplitude events from the existing TTS playback lifecycle to the already-authenticated WebSocket clients. Do not bypass the existing `core.confirm.py` gate for any external action.
