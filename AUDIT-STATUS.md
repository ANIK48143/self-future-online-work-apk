# Audit status — 2026-12-03

## Checks performed in this environment
- Extracted and inspected the delivered project archive.
- `node --check` passed for `src/main.js`, `src/firebase-config.js`, and `functions/index.js` before the hardening edits; rerun through `npm run check` for current files.
- Added Node built-in smoke tests and GitHub Actions CI workflow.
- Hardened withdrawal handling: funds are reserved by decrementing available balance at request time; rejected requests refund; review clears the pending hold. This prevents multiple pending withdrawal requests from overspending the same balance.
- Added server-side `checkAdmin` callable and made UI admin visibility depend on it; admin authorization accepts custom claim or server allowlist.

## Not verified / still required before production
- `npm install` exceeded the environment time limit; therefore dependency installation and `vite build` were not confirmed here.
- No Firebase project credentials or deploy authorization were available; Functions, Auth, Firestore and Rules were not deployed or emulator-tested.
- No GitHub account/connector authorization was available to create/push a remote repository. This is a GitHub-ready source tree ZIP, not a repository already published online.
- Firebase config is intentionally placeholder; configure `src/firebase-config.js` locally.
- Set admin UID(s) in `functions/.env` or use trusted Admin SDK custom claims.
- No payment gateway/webhook or automated payout integration.
- No proof/evidence workflow for work completion; admins approve application submissions as-is.
- UI language switching covers core labels; some admin controls, wallet fields, notices and referral text remain English-only.
- Admin list endpoints are limited to 100 pending records and user listing uses Firebase Auth page batches; the current client user-search UI is not a complete server-side searchable/paginated directory.
- Android APK must be built with Android Studio/SDK and signed on your own machine/CI.

## Production gate
Do not accept deposits or promise earnings until you add provider integration, fraud controls, verified task evidence, privacy/terms, reconciliation, abuse monitoring, and complete Emulator + integration tests.
