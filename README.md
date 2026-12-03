# Self Future Online Work

Firebase-backed web application scaffold with Bengali/English UI, Firebase Auth, Firestore, Cloud Functions and admin workflows.

## Important production checklist
This project is an implementation baseline, **not a certified production deployment**. Before accepting real money:
1. Deploy Cloud Functions and Firestore rules; never grant client-side balance writes.
2. Set `ADMIN_UIDS` in Functions config/secrets and verify admin identity.
3. Configure Firebase Authentication providers and authorized domains.
4. Configure a legitimate payment provider and webhook verification. Deposit requests in this project are manual-review records, not automatic payment confirmation.
5. Review local Bangladesh financial, tax, consumer and employment requirements.
6. Run tests, abuse/rate-limit review, and security audit.

## Setup
- Node.js 20+
- `npm install`
- Copy `src/firebase-config.example.js` to `src/firebase-config.js` and fill your Firebase web app config.
- `npm run dev`
- `npm run build`
- Deploy Firebase backend: `firebase deploy --only firestore:rules,functions`

Admin: Set comma-separated trusted UIDs as Functions secret/config `ADMIN_UIDS` (see `functions/index.js` comments). Do not grant admin by a client-editable profile field.

The UI is bilingual (BN/EN). Wallet requests are queued for server-side/admin processing; balances are adjusted only by trusted callable functions.

## Android APK
1. Install Node.js 20 and Android Studio (Android SDK + platform tools).
2. `npm install`
3. Copy `src/firebase-config.example.js` to `src/firebase-config.js`; fill project settings.
4. `npm run android:add` (only first time; creates native Android project)
5. `npm run android:sync`
6. `npm run android:open` then in Android Studio: Build > Build APK(s).
7. Test signed release build and Firebase Auth authorized domains / rules before distribution.

Admin setup:
- Set Functions environment variable `ADMIN_UIDS` to a comma-separated list of verified Firebase Auth UIDs, then deploy Functions.
- A secure user profile role is not client-writable. The backend allowlist is the authority.
- Admin panel supports task publishing, job-application approval/rejection (approval credits the configured task reward), pending deposit/withdrawal review, referral-rate settings, and user disable/enable. Approving deposit increments wallet; approving withdrawal debits balance in a transaction. Integrate verified payment-provider webhooks before considering deposits automated.
- Referral commission is automatically credited by the Cloud Function when an admin approves a job application and a trusted `approvedEarnings` record is created. It is one-level, rate-configurable (0–50%), and idempotent through a ledger. Referral signup code is validated server-side. Before production, add anti-fraud controls, earning caps, reversals/chargebacks and emulator tests.

## Admin + referral additions
Admin UI now includes user lookup (first 100 Auth users), disable action, and server-configured referral rate.
Signup accepts an optional referral code and validates it against existing profiles on the server; `referredBy` is set only by the callable function. Admin approval of a submitted job application atomically marks it approved, credits the applicant's task reward, and creates `approvedEarnings/{applicationId}`. A Firestore trigger then credits the one-level referrer according to the current admin-configured percentage and writes an idempotency ledger. This baseline does not collect task proof/evidence or independently verify that work was performed: admin must inspect/verify before approval. User search scans only the first 100 Firebase Auth users returned by the Admin SDK; it is not fully paginated and may not find later users in large projects.
Not audited or deployed: run security review, tests, Firebase emulator tests, payment webhook verification and compliance checks before handling real funds.

## Important limits of this build

- `src/firebase-config.js` in this archive is a placeholder copied from the example. Replace all `YOUR_*` values with your own Firebase Web App config before running; this is required for the app to connect.
- This source archive is not a deployed hosted website and does not contain a compiled APK.
- `npm install` and `npm run build` could not be verified in this environment because dependency installation timed out; review/build locally before deployment.
- Admin UID allowlist must be configured in the Cloud Functions runtime environment; do not promote admin through Firestore profile fields.
- Withdrawal/deposit review is manual; there is no bank/MFS gateway integration or provider webhook.
- Job approval credits task reward and triggers referral commission, but no work evidence submission feature or fraud checks are present.
- The implementation is a development baseline, not audited or production-ready for accepting public funds.


## Local configuration

`src/firebase-config.js` is intentionally ignored by Git. Before running locally, copy `src/firebase-config.example.js` to `src/firebase-config.js` and replace the placeholder values with your Firebase Web App config. `npm run build` creates a placeholder config automatically if the local file is absent (the built app will not connect until you configure it).

Run `npm run check` and `npm test` for syntax and smoke checks. GitHub Actions runs these plus a Vite production build.
