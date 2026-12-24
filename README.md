<p align="center"><img src="brand/banner.svg" alt="WebSide templates" width="100%"></p>

# WebSide templates

One catalog application, re-skinned per business type. The same codebase builds a
cafe menu, a restaurant menu, a bakery, a salon price list, a clinic service list,
a gym schedule or a shop catalogue, chosen at build time.

```bash
cd dynamic-app
npm install
cp .env.example .env.local     # your own Firebase project, or skip for demo mode
VITE_VERTICAL=salon npm run build
```

## Verticals

`VITE_VERTICAL` selects the brand, palette, wording and sample catalogue from
`dynamic-app/src/verticals/`:

| `VITE_VERTICAL` | Business |
|---|---|
| `cafe` (default) | Cafe, drinks and snacks |
| `restaurant` | Restaurant menu |
| `bakery` | Bakery and sweets |
| `salon` | Salon services |
| `clinic` | Clinic services |
| `gym` | Gym plans and schedule |
| `shop` | Retail catalogue |

Anything a vertical does not override falls back to the cafe defaults.

## What is inside

- **Customer-facing catalogue** with categories, search, cart and order flow, in
  Arabic and English.
- **Admin panel**: menu editing, staff, orders, settings.
- **Firebase** Realtime Database + Auth for live data, with `firebase.rules.json`
  as the shipped rules. There is also a **demo mode** that swaps Firebase for
  in-memory stubs, so the UI runs with no backend:

  ```bash
  VITE_DEMO=1 VITE_VERTICAL=cafe npm run build
  ```

- **AI admin assistant** (`src/components/AIAdminAssistant.tsx`): the operator
  pastes their own Gemini key into the admin screen. No key is stored in the
  repository or in the build.

## Configuration

`dynamic-app/.env.example` lists every variable. Each customer gets their own
Firebase project; nothing in the repository points at a live one.

The admin PIN and `VITE_CRYPTO_SALT` are conveniences, not security: the real
protection is the database rules in `firebase.rules.json`. Read
[`dynamic-app/README.md`](dynamic-app/README.md) for the deployment steps.

## Status

Builds and typechecks clean (`npm run build`, `npx tsc --noEmit`). CI builds the
default vertical and the demo mode on every push. There are no automated tests
yet.

## License

MIT, see [LICENSE](LICENSE).

---

Built by [Egytronic](https://egytronic.pages.dev/) — Youssef Khamis Ibrahim
