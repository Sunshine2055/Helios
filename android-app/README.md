# HELIOS Android app (Capacitor)

This is an isolated Capacitor project. It does not replace the existing Python desktop app or dashboard.

## Requirements

- Node.js 22 or newer (LTS recommended)
- Android Studio 2026.1.4 or newer for Capacitor 9
- Android SDK Platform 26 or newer
- A physical Android phone or Android emulator for testing

Capacitor 9 supports Android API 26+.

## First-time setup (Windows PowerShell)

From the repository root:

```powershell
cd android-app
npm install
npm run cap:add:android
npm run cap:sync
npm run cap:open:android
```

In Android Studio, allow Gradle sync, select a device, then run the app. To build a debug APK:

```powershell
npm run android:build:debug
```

The generated Android project is tracked under `android-app/android/`; do not delete it after generation. The generated APK is normally under:

`android-app/android/app/build/outputs/apk/debug/app-debug.apk`

## Connecting

Open HELIOS on the laptop and use the dashboard's secure HTTPS/Tailscale address, or a private LAN address on the same trusted network. The launcher stores only the base dashboard address. HELIOS still performs its existing login and device-pairing checks.

Do not expose the dashboard over public plain HTTP. Do not put API keys, pairing keys, or bearer tokens into this app's configuration.

## Current scope

- Capacitor Android project configuration and isolated web launcher.
- Existing HELIOS dashboard is reused; no Python desktop functionality is moved or removed.
- A native Android project is generated locally by `npx cap add android`; generated Gradle files are intentionally not hand-written in this repository change.
- Native Android screen capture / MediaProjection, persistent background services, push notifications and advanced device controls are follow-up native integrations. The existing web screen-share API may not be available in Android WebView until the native capture bridge is implemented.
- Test camera, microphone, pairing, WebSocket audio, screen sharing and secure remote access on the actual phone before treating the APK as production-ready.
