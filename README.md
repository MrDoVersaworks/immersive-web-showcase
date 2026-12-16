# UNSEEN ATLAS
### A field guide to the extraordinary living world.

Unseen Atlas is an immersive, responsive biodiversity explorer. It brings overlooked habitats and remarkable species into focus through an editorial, natural-history-inspired interface.

> Explore quietly. Look closer. Leave with a little more wonder.

## What works
- Browse a curated field index of species and ecosystems.
- Search by name, habitat, or scientific name.
- Filter entries by habitat.
- Open specimen profiles with facts, range notes, and conservation context.
- Save and revisit a personal field collection.
- Create an account, sign in, keep a session, and sign out.
- Persist saved entries for signed-in users with Neon Postgres.

## Built with
- Next.js App Router + TypeScript
- Tailwind CSS
- Motion for React
- Neon Managed Better Auth for identity and sessions
- Neon Postgres for saved collections
- Vercel for deployment

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Required environment variables:

| Variable | Purpose |
|---|---|
| `NEON_AUTH_BASE_URL` | Neon Auth endpoint |
| `NEON_AUTH_COOKIE_SECRET` | Random secret, at least 32 characters |
| `DATABASE_URL` | Neon Postgres connection string |

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
app/
  account/             Protected saved collection
  api/auth/[...path]/  Neon Auth API handler
  api/saved/           Authenticated saved-entry API
  auth/                Sign-in and sign-up
  globals.css
  page.tsx
lib/
  auth/                Neon Auth server and browser clients
proxy.ts               Protected-route middleware
```

## Authentication and data
Authentication is delegated to Neon Managed Better Auth. Password handling, account identity, and session lifecycle are managed by the provider; this application does not implement its own password storage. The server protects account routes and verifies the active session before reading or changing saved entries.

Saved entries are scoped to the authenticated user. The database connection string is server-only and must never be exposed through a `NEXT_PUBLIC_` variable.

## Design notes
The visual language takes cues from field journals, museum catalogues, and atmospheric habitat photography. Motion is restrained and purposeful. The interface is designed mobile-first, supports keyboard interaction, and respects reduced-motion preferences.

## Quality checks
Before release, run:

```bash
npm run lint
npm run build
```

Then verify sign-up, sign-in, session persistence, sign-out, saved-entry persistence, responsive layouts, and browser navigation on the deployed URL.

## License
MIT
