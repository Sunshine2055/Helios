# HELIOS Dashboard — Iteration 08: Full Control Deck

**Status:** Design specification / implementation handoff  
**Branch:** `feature/dashboard-design-v08`  
**Parent:** `feature/lisa-avatar-v07`  
**Scope:** Visual system and interaction layout only. This document does not claim that the dashboard UI has been integrated or browser-tested.

## 1. Design intent

A compact, instrument-like command deck for the existing HELIOS assistant. Use a deep graphite/navy chassis, restrained cyan status light, crisp rectangular controls, and a central Lisa stage. Controls must look seated in a solid console: visible vertical sidewalls, a narrow top bevel, metallic edge highlight, and a tight contact shadow. Avoid floating pills, oversized rounded cards, and decorative glow that competes with status information.

### Visual tokens

| Token | Value | Use |
|---|---|---|
| Console | `#080D16` | page background |
| Deck | `#111B29` | mounted control surfaces |
| Face | `#182638` | button top face |
| Sidewall | `#0A111C` | button extrusion |
| Edge | `#52677D` | restrained metal rim |
| Cyan | `#38CFFF` | active/focus only |
| Ready | `#42D69A` | connected/ready |
| Alert | `#F2B84B` | warning/permission |
| Danger | `#F06470` | recording/stop/error |
| Text | `#E5EDF6` | primary text |
| Muted | `#8B9BAE` | labels/help |

Use 4–6 px corner radii on hardware controls, 8–10 px on panels, and 12 px only on the avatar viewport. Prefer 1 px borders and clear spacing over heavy card decoration.

## 2. Desktop composition (>= 1024 px)

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ H / HELIOS   LOCAL SERVER ●   ENCRYPTED ●   CPU / RAM     Notifications  ⚙   │
├──────────────┬───────────────────────────────────────┬───────────────────────┤
│ HOME         │                                       │ SYSTEM ACTIVITY       │
│ ASSISTANT    │             LISA STAGE                │ • voice state         │
│ AUTOMATIONS  │       avatar + live caption           │ • plugin events       │
│ MESSAGES     │                                       │ • connection status  │
│ FILES        ├───────────────────────────────────────┤                       │
│              │ CONVERSATION / EXISTING FEED           │ INTEGRATIONS          │
│              │ existing messages and notifications    │ Gmail  WhatsApp ...   │
│              ├───────────────────────────────────────┤                       │
│              │ [Attach] [Message................] [Mic] [Send]               │
├──────────────┴───────────────────────────────────────┴───────────────────────┤
│ [MICROPHONE] [SCREEN SHARE] [WAKE WORD] [STOP]       Session / permission     │
└──────────────────────────────────────────────────────────────────────────────┘
```

- **Left rail (200–224 px):** Home, Assistant, Automations, Messages, Files. Settings is not a permanent rail section; open it from the top-right gear.
- **Center (flex):** Lisa stage above the existing conversation feed. The feed remains the canonical place for messages, file cards, and notifications; do not create a parallel chat store.
- **Right rail (260–300 px):** activity stream and integration health. Allow collapse to give the center more room on 8 GB machines.
- **Header:** server/transport state, encryption state only when the backend reports it, compact system metrics, notification center, settings.
- **Bottom hardware strip:** microphone, screen share, wake-word state, and stop/cancel. Keep message composition in the feed footer.

## 3. Mobile composition (< 720 px)

- Single-column full-height layout. Header contains HELIOS mark, connection indicator, notification and settings icons.
- Lisa stage occupies the upper 40–46% of available height; captions sit in a slim plate below her, not across her face.
- Conversation feed occupies the remaining scrollable area. Keep the composer fixed above a bottom control dock.
- Bottom dock: one primary mic toggle, one screen-share control (only where browser/device capability supports it), and a clearly separated Stop control. Place secondary navigation in a compact bottom nav: Home, Messages, Activity, Settings.
- Hide the desktop activity rail; expose activity as a page/drawer. Do not render desktop-only metric tables on a narrow screen.
- On small screens, avatar may shrink or be hidden without disabling voice, message, notifications, or screen-share workflows.

## 4. Physical button specification

Each control uses a top face, visible sidewall, and contact shadow. Pressing moves the face down by 2 px and reduces the shadow; do not scale the whole control.

Reference CSS (apply through a shared class, not by replacing existing element IDs):

```css
.hw-btn {
  --face: #1b2b3e;
  --side: #091321;
  position: relative;
  min-height: 42px;
  padding: 0 14px;
  border: 1px solid #52677d;
  border-bottom: 3px solid var(--side);
  border-radius: 5px;
  color: #e5edf6;
  background: linear-gradient(180deg, #263b52 0%, var(--face) 72%);
  box-shadow: 0 2px 0 var(--side), 0 4px 7px rgba(0,0,0,.48),
              inset 0 1px 0 rgba(255,255,255,.17);
  font: 700 11px/1 system-ui, sans-serif;
  letter-spacing: .09em;
  text-transform: uppercase;
  cursor: pointer;
  transition: transform 80ms ease, box-shadow 80ms ease,
              border-color 120ms ease, filter 120ms ease;
}
.hw-btn:hover { border-color: #7e9ab4; filter: brightness(1.08); }
.hw-btn:active, .hw-btn[aria-pressed="true"] {
  transform: translateY(2px);
  border-bottom-width: 1px;
  box-shadow: 0 1px 0 var(--side), 0 1px 3px rgba(0,0,0,.5),
              inset 0 2px 4px rgba(0,0,0,.32);
}
.hw-btn:focus-visible { outline: 2px solid #38cfff; outline-offset: 3px; }
.hw-btn--primary { --face: #12415a; border-color: #39bfe7; }
.hw-btn--danger[aria-pressed="true"] { --face: #54232b; border-color: #f06470; }
```

Keep text labels visible; icons are supplementary. Minimum touch target is 44×44 px on mobile. Provide disabled, busy, active, and permission-denied states. Use `aria-pressed` for toggles and a live status label for mic/screen-share transitions.

## 5. Settings information architecture

Open a right-side drawer on desktop and a full-screen sheet on mobile. Keep settings out of the main dashboard canvas.

1. **General:** startup behavior, language, theme, dashboard density.
2. **Appearance:** Lisa visibility/size, captions, animation intensity, background.
3. **Voice:** input device, output device, voice, speaking rate, wake-word toggle, test voice.
4. **Assistant:** provider/model selection and fallback status; do not expose secrets.
5. **System:** CPU/RAM diagnostics, service state, logs, restart actions with confirmation.
6. **Privacy & Security:** remote sessions, device revocation, transport/encryption status, permissions.
7. **Notifications:** channel toggles, sound, quiet hours, retention.

Settings controls must read/write existing configuration endpoints where available. If an endpoint is absent, render the setting as unavailable/read-only rather than inventing a backend action.

## 6. Interaction contracts

| Control | States | Existing workflow to preserve |
|---|---|---|
| Mic | idle → requesting → listening → processing → idle/error | Reuse current mic handler and permission path |
| Screen share | off → requesting → sharing → stopped/error | Reuse existing screen capture and preview |
| Send | idle → sending → sent/error | Keep existing composer, message endpoint and feed |
| Notifications | closed/open, unread count | Keep notification center and current event source |
| Lisa | standby/speaking/hidden | Continue listening to existing HELIOS log/status events; no false claim of waveform lip-sync |
| Integration chips | unknown/ready/degraded/offline | Reflect backend-reported health only |
| Stop | idle/active → stopping → idle | Call the existing stop/cancel path; never bind to a new guessed route |

### Safety and confirmation

- Keep the existing send-confirmation gate and its full recipient/message readout. Do not let the new mic strip bypass confirmation.
- Do not put irreversible actions behind a single decorative button; use the current confirmation workflow.
- Show remote-control and screen-share state persistently while active.
- Never display “Encrypted” or “Connected” as green unless the authenticated backend status confirms it.

## 7. Preservation map

Treat the following as protected integration surfaces until their contracts are inspected:

- `dashboard/server.py`: authentication, encrypted transport, WebSocket events, file upload, screen-share relay.
- `dashboard/static/app.html`: existing feed, composer, mic, screen-share, notification center, auth flow, Lisa stage.
- `core/confirm.py`: voice/text confirmation gate.
- `core/plugin_loader.py`: plugin discovery.
- `plugins/*_control.py`: Gmail, WhatsApp, Facebook, SMS adapters.
- Existing TTS/STT, wake-word, and automation modules.

Implementation should be additive: preserve current element IDs and event message shapes; add wrappers and CSS classes around existing controls first. Do not rewrite the server or replace the feed to achieve the new layout.

## 8. Performance and accessibility

- No new UI framework or CDN dependency for this iteration.
- Lazy-load or pause avatar animation when hidden/backgrounded; offer a static-avatar mode for low-memory devices.
- Respect `prefers-reduced-motion`; no continuous high-cost particle effects.
- Keep keyboard focus visible and provide text labels for icon-only controls.
- At 320 px width, no horizontal page scrolling; use stacked settings and hide/collapse nonessential rails.
- Test on the user's 8 GB RAM Windows laptop and Android browser before enabling the new layout by default.

## 9. Next concrete implementation step

Create a feature-flagged **Dashboard Shell V08** in a separate branch/file first. Wrap—not replace—the existing header, feed, composer, mic, screen-share, notification center, and Lisa stage. Then run DOM/ID regression checks and manual desktop/mobile smoke tests. Only after these pass should the new shell become the default. The final photorealistic Lisa model and true audio-driven lip-sync remain separate asset/audio-integration tasks.
