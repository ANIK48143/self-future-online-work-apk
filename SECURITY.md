# Security notes

- Never commit service-account keys, private payment credentials, or production `.env` files.
- Firebase Web config is a public client config; enforce authorization in Rules and callable Functions.
- Admin callables accept either Firebase Auth custom claim `admin: true` or a UID in `functions/.env` `ADMIN_UIDS`.
- Set admin custom claims only from a trusted Admin SDK environment. Do not let clients assign their own roles.
- Deploy Firestore Rules before exposing the app. Run Emulator Suite tests before production.
- Wallet deposits are manually reviewed. This repository does not integrate a payment-provider webhook or execute payouts.
- Never treat task application approval as proof of real-world completion without a separately reviewed evidence process.
- Report vulnerabilities privately to the project maintainer; do not publish exploitable details in issues.
