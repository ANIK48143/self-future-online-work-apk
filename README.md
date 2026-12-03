# Self Future Online Work — Updated Source

This source is configured for Firebase Phone Authentication (SMS OTP).

## Features
- Firebase Phone Authentication: SMS OTP registration and login with reCAPTCHA
- User profile
- Jobs listing and one submission per user/job
- Admin publishes jobs and reviews submissions
- Wallet balance and earning records
- Withdrawal requests (bKash/Nagad/Rocket), admin review and manual settlement recording
- PWA manifest, service-worker shell cache, Android browser install support

## One-time Firebase publishing
1. Upload these files to the root of the GitHub Pages repository.
2. In Firebase Console > Authentication > Sign-in method, enable **Phone**.
3. In Authentication > Settings > Authorized domains, add the deployed website hostname (localhost is for local development only).
4. In Authentication > Phone numbers for testing, optionally add test numbers and fixed test OTPs. Real SMS delivery is subject to Firebase quotas, anti-abuse limits, and any billing requirements shown in your Firebase project.
5. In Realtime Database > Rules, paste `database.rules.json` and Publish. Back up existing rules first if you have customized them.
6. Register/login with a phone number. First successful OTP verification creates the user; later verifications sign that user in.
7. In Realtime Database > Data, set `admins/YOUR_AUTH_UID` to boolean `true` (not the string "true"). This grants admin role.
8. Open the deployed HTTPS page on Android Chrome. Menu > Install app / Add to Home screen.

## Important security and financial notes
- The Firebase config is public client configuration; the database rules restrict writes. Never publish database rules that allow global reads/writes.
- Admin privileges must be set manually in Firebase console.
- Admin approval credits an earning; transactions are recorded.
- Withdrawal "paid" status is a record of manual settlement, not an automatic bKash/Nagad/Rocket transfer.
- This client-only build is not a replacement for a trusted backend for real-money operations. Before scaling to real users/large balances, implement Cloud Functions or another server-side payment/ledger workflow, anti-abuse checks and audit logs.
- Firebase Storage is not used.
- Offline caching is for the app shell. Firebase features require internet.

\n## Branded startup screen\n- The supplied Self Future Online Work artwork is shown as the app's opening splash screen.\n- The square app icon is generated from the supplied logo artwork for Android/PWA installation.\n