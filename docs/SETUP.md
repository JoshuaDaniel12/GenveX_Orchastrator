# Setup

## Prerequisites

- Node.js **20** (matching `functions/package.json` engines)
- Firebase CLI: `npm install -g firebase-tools`
- A Firebase project with Auth, Firestore, Functions, and Hosting enabled

## Install

```bash
npm install                 # SPA at repo root, builds to dist/
npm --prefix functions install
npm --prefix functions run build
```

## Environment variables

SPA (root `.env.local`, consumed by Vite):

```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
VITE_USE_FIREBASE=true
VITE_DEMO_MODE=false
```

Functions (optional):

- `TELEMETRY_ALLOWED_ORIGINS` — comma-separated origins for `POST /telemetry`; unset means `*`.
- `GENVEX_BASE_CURRENCY` — base currency code, default `USD`. `reportCurrency` mirrors it and
  FX fields stay null.

Set deployed values with `firebase functions:config:set` or Secret Manager / environment config;
do not commit real credentials.

## Emulators

```bash
firebase emulators:start
npm run dev
```

Emulator ports from `firebase.json`: Auth `9099`, Functions `5001`, Firestore `8080`,
Hosting `5000`, Emulator UI `5174` (kept off the Vite dev port `5173`). The SPA connects to the
real Firebase Web SDK by default; use emulator connection helpers in `src/lib/firebase.ts`
during local development if needed.

## Custom claims bootstrap

Claims must be set with the Admin SDK, never from the client. Run once per user (from a
trusted local script or a one-off admin function):

```ts
import { initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

initializeApp();
await getAuth().setCustomUserClaims('USER_UID', {
  role: 'industry_admin',          // super_admin | industry_admin | operator | viewer
  organizationId: 'org-demo-01',
  assignedDevices: ['dev-co2', 'dev-teg'], // used by operator telemetry sessions
});
```

Users must sign out and back in (or refresh their ID token) for claim changes to apply.
`runSimulation` and `generateReport` re-read claims from the user record, so they see updates.

Seed `organizations/{organizationId}`, `users/{uid}`, and reference documents with a matching
`organizationId`. Demo records intended for `viewer` access must include
`visibility: 'approved_demo'`.

## Device registration

Generate a random token, store only its SHA-256 digest, and print the token once:

```ts
import { randomBytes, createHash } from 'node:crypto';
import { getFirestore } from 'firebase-admin/firestore';

const token = randomBytes(32).toString('hex'); // 64 hex chars
const tokenHash = createHash('sha256').update(token).digest('hex');
await getFirestore().doc('devices/dev-teg').set({
  id: 'dev-teg',
  code: 'teg-node-01',
  name: 'TEG Energy Node',
  module: 'waste_heat_to_electricity', // or co2_monitoring
  organizationId: 'org-demo-01',
  status: 'offline',
  active: true,
  credential: { tokenHash, createdAt: new Date().toISOString() },
  lastSeen: null,
});
console.log('Device token (show once):', token);
```

Send telemetry with (the alias `/ingestTelemetry` is also available):

```bash
curl -X POST http://127.0.0.1:5001/YOUR_PROJECT/us-central1/telemetry \
  -H 'Content-Type: application/json' \
  -H 'x-device-id: dev-teg' \
  -H 'x-device-token: TOKEN_FROM_ABOVE' \
  -d '{
    "version": 1,
    "module": "waste_heat_to_electricity",
    "deviceId": "dev-teg",
    "measuredAt": "2026-11-30T12:00:00.000Z",
    "sequence": 42,
    "readings": { "hotSideC": 74.2, "coldSideC": 30.1, "voltageV": 1.28, "currentA": 0.142 }
  }'
```

For CO₂ devices use `module: "co2_monitoring"` with `readings.co2Ppm` and
`readings.temperatureC`. An explicit `null` or `"failed"` value is retained as `null` in the
normalized reading and produces a warning; it never becomes `0`.

## Deploy

```bash
npm run build                          # SPA -> dist/
npm --prefix functions run build
firebase deploy
```

Targeted deploys: `firebase deploy --only firestore:rules,firestore:indexes`,
`firebase deploy --only functions`, `firebase deploy --only hosting`.
