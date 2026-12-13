# Lotus Boutique (Android)

## Run
1. Install Node 22 or newer, and Expo Go on the Android phone.
2. In Supabase, create a **dev** project. Run `npx supabase login`, `npx supabase link`, `npx supabase db push`.
3. In Authentication, add one user (email and password), then turn **off** new sign-ups.
4. Copy `.env.example` to `.env` and fill the dev URL and publishable key.
5. `npm install`, then `npm start`. Scan the QR code. If Expo Go rejects the SDK version, update Expo Go.

## Checks
`npm run lint`, `npm run typecheck`, `npm test`

## CI/CD setup
- Branches: feature → `develop` → `main`.
- GitHub secrets: `SUPABASE_ACCESS_TOKEN`, `DEV_DB_PASSWORD`, `DEV_PROJECT_REF`, `EXPO_TOKEN`.
- Once: `npx eas-cli init`, then add the two `EXPO_PUBLIC_` values to the EAS **preview** environment.
- Production release is not set up yet.

## Progress
- [x] Project, login, customers, database with row-level security, CI
- [ ] Measurements and pattern proof (test-cut on cheap cloth)
- [ ] Invoices with PDF and share
- [ ] Design catalogue (needs the design images)
- [ ] Offline storage and sync, backup and restore, PIN or fingerprint, production release
