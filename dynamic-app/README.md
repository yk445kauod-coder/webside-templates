# Cafe / Restaurant Template (dynamic catalog)

Clean white-label template: no real data, keys, URLs, or brand. Each customer gets their own Firebase project.

1. Create a Firebase project (Realtime Database + Auth), copy `.env.example` to `.env.local`, fill values.
2. Publish `firebase.rules.json` as the DB rules, and add the owner's UID under `/admins`.
3. `npm install && npm run build` (or `npm run dev`). First run seeds a sample menu.
4. Replace `public/logo.svg`, brand strings in `src/lib/i18n.ts`, then manage everything from the admin panel.

Security: the admin PIN is a convenience only; real protection is the database rules. Never commit `.env*`.

## Demo mode (no backend)

`VITE_DEMO=1 VITE_VERTICAL=cafe npm run build` swaps Firebase for in-memory stubs (`src/demo/`), so the full UI runs with no Firebase project. Used for previews, screenshots and sales demos.
