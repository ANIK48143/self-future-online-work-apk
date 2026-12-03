# Self Future Online Work — Updated Source

This source has the Firebase web config filled in from the config details supplied earlier.

## Features
- Firebase Email/Password sign-up and sign-in
- User profile
- Jobs listing and one submission per user/job
- Admin publishes jobs and reviews submissions
- Wallet balance and earning records
- Withdrawal requests (bKash/Nagad/Rocket), admin review and manual settlement recording
- PWA manifest, service-worker shell cache, Android browser install support

## One-time Firebase publishing
1. Upload these files to the root of the GitHub Pages repository.
2. In Firebase Authentication, ensure Email/Password is enabled.
3. In Realtime Database > Rules, paste `database.rules.json` and Publish.
4. Register your own user through the app.
5. In Realtime Database > Data, set `admins/YOUR_AUTH_UID` to boolean `true` (not the string "true"). This grants admin role.
6. Open the deployed HTTPS page on Android Chrome. Menu > Install app / Add to Home screen.

## Important security and financial notes
- The Firebase config is public client configuration; the database rules restrict writes. Never publish database rules that allow global reads/writes.
- Admin privileges must be set manually in Firebase console.
- Admin approval credits an earning; transactions are recorded.
- Withdrawal "paid" status is a record of manual settlement, not an automatic bKash/Nagad/Rocket transfer.
- This client-only build is not a replacement for a trusted backend for real-money operations. Before scaling to real users/large balances, implement Cloud Functions or another server-side payment/ledger workflow, anti-abuse checks and audit logs.
- Firebase Storage is not used.
- Offline caching is for the app shell. Firebase features require internet.
