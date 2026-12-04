# MagicAI Android Client

MagicAI is an independent Android client for the MagicAI deployment of
[Open WebUI](https://github.com/open-webui/open-webui).

This app is based on the community project
[Aevumis/Open-WebUI-Client](https://github.com/Aevumis/Open-WebUI-Client),
which is licensed under GPL-3.0.

> MagicAI is not affiliated with, endorsed by, sponsored by, or maintained by
> the Open WebUI project. Open WebUI is a separate open-source project.

## What this app does

- Opens the MagicAI server directly: `https://chat-magicai.webbypage.com`
- Has **no server-URL entry screen** and no multi-server picker
- Uses a WebView so the Open WebUI interface stays inside the app
- Keeps the Open WebUI branding visible inside the web UI
- Supports offline conversation caching and queued messages
- Registers the admin device for MagicAI signup push notifications

## Branding and licensing

- App name: **MagicAI**
- Android package: `com.webbypage.magicai`
- App shell branding: MagicAI
- Web UI branding: Open WebUI (unchanged)
- License: **GPL-3.0** (see [`LICENSE`](./LICENSE))
- Upstream attribution and source are required for any distributed build.
- If the deployment exceeds 50 users in a rolling 30-day period, confirm the
  app-shell branding position with Open WebUI or obtain an applicable
  enterprise license before publishing.

## Requirements

- Node.js **20.19.4+** (the current project warns on 20.19.2)
- npm
- Expo/EAS account for cloud builds, or a local Android SDK
- Firebase project for Android push notifications
- Google Play Console account

## Install dependencies

```bash
npm ci
```

## Run in development

```bash
npm start
```

For a native build, use an Expo development build:

```bash
npx expo run:android
```

## Firebase / push setup

Push is optional at build time. The app contains the registration code, but it
will not register a device until an Expo/EAS project ID and Firebase Android
configuration are available.

1. Create a Firebase project.
2. Add an Android app with package name `com.webbypage.magicai`.
3. Download `google-services.json`.
4. Do **not** commit `google-services.json`; it is ignored by `.gitignore`.
5. Configure the Expo/EAS project and FCM credentials.
6. Set the EAS project ID one of these ways:
   - after `eas init`, add `extra.eas.projectId` in `app.json`, or
   - set `EXPO_PUBLIC_EAS_PROJECT_ID` in the build environment.
7. Provide `google-services.json` without committing it:
   - place it in the project root for a local build, or
   - upload it as an EAS secret file and expose its path through the
     `GOOGLE_SERVICES_JSON` environment variable.
8. `app.config.js` automatically includes `google-services.json` when it exists
   and reads the EAS project ID from the environment.

The app registers its Expo push token with:

```text
POST https://account-magicai.webbypage.com/api/push/register
Authorization: Bearer <Open WebUI user token>
```

Only Open WebUI **admin** accounts are accepted. The MagicAI notifier sends an
Expo push when a new account is pending approval.

## Build with EAS

```bash
npm install -g eas-cli
eas login
eas init
eas secret:create --scope project --name GOOGLE_SERVICES_JSON --type file --value ./google-services.json
eas build --platform android --profile preview
```

For Play Store production:

```bash
eas build --platform android --profile production
```

The `production` profile produces an Android App Bundle (`.aab`).

## Play Store notes

- Package: `com.webbypage.magicai`
- App name: `MagicAI`
- Personal Play Console accounts may require a closed test with at least
  **12 testers for 14 days** before production.
- Add a privacy policy and complete the Data Safety form.
- Store listing must disclose that MagicAI is an independent Open WebUI client.

## Source and attribution

This repository is a modified fork of
[Aevumis/Open-WebUI-Client](https://github.com/Aevumis/Open-WebUI-Client),
distributed under GPL-3.0.

See [`NOTICE`](./NOTICE) for attribution details.
