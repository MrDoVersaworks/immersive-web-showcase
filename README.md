<div align="center">

# UNSEEN ATLAS

### A field guide to the extraordinary living world.

An immersive natural-history experience: a public editorial journey into the living planet, with a private member atlas and field journal.

[**Open the live experience ↗**](https://immersive-web-showcase-chi.vercel.app) · [Source code](https://github.com/MrDoVersaworks/immersive-web-showcase)

![Next.js](https://img.shields.io/badge/Next.js-16-111111?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-149eca?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript)
![Neon](https://img.shields.io/badge/Database-Neon-00e599?logo=neon&logoColor=111111)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-111111?logo=vercel&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-52694d)

</div>

---

## Product architecture

Unseen Atlas separates the public invitation from the actual member product.

| Area | Access | Purpose |
| --- | --- | --- |
| `/` | Public | Cinematic editorial introduction, habitat storytelling, one limited specimen preview, account invitation. |
| `/auth/sign-in`, `/auth/sign-up` | Public | Neon Auth account journeys. |
| `/explore` | Members | Full field index, search, habitat filters, detailed species records, save actions. |
| `/account` | Members | Private saved collection / field journal. |
| `/api/saved` | Members | Session-checked, user-scoped collection API. |
| `/api/health` | Public | Deployment health check only. |

Protected pages verify the session server-side. The saved-entry API independently checks the session and scopes database operations to the authenticated user. Public presentation is not treated as authorization.

## Experience principles

- Natural-history editorial art direction: deep forest surfaces, warm mineral paper, botanical accents, large serif typography, precise field annotations.
- Full-bleed landscape and specimen imagery rather than a generic dashboard layout.
- Motion used for atmosphere and narrative: slow image movement, reveal transitions, tactile hover states, and layered compositions.
- Responsive composition for phones, tablets, laptops, and wide displays.
- Reduced-motion support and semantic, keyboard-accessible controls.
- Public preview is intentionally limited; the searchable catalogue and personal tools live behind sign-in.

The implementation blueprint and acceptance criteria live in [`docs/PRODUCT_BLUEPRINT.md`](docs/PRODUCT_BLUEPRINT.md).

## Technology

| Layer | Implementation |
| --- | --- |
| Framework | Next.js App Router 16 |
| UI | React 19 + TypeScript |
| Styling | Tailwind CSS + responsive custom CSS |
| Motion | Motion for React |
| Icons | Lucide React |
| Authentication | Neon Managed Auth (Better Auth) |
| Database | Neon Postgres |
| Database driver | `@neondatabase/serverless` |
| Hosting | Vercel |
| Source control | GitHub |

## Application structure

```text
app/
  account/
    AccountCollection.tsx
    SignOutButton.tsx
    page.tsx
  api/
    auth/[...path]/route.ts
    health/route.ts
    saved/route.ts
  auth/
    AuthForm.tsx
    sign-in/page.tsx
    sign-up/page.tsx
  explore/
    AtlasExplorer.tsx
    page.tsx
  globals.css
  layout.tsx
  page.tsx
docs/
  PRODUCT_BLUEPRINT.md
lib/
  auth/
    client.ts
    server.ts
  species.ts
proxy.ts
```

## Run locally

Requirements: Node.js 20.9+ and npm.

```bash
git clone https://github.com/MrDoVersaworks/immersive-web-showcase.git
cd immersive-web-showcase
npm install
cp .env.example .env.local
npm run dev
```

Configure the following values in `.env.local`:

| Variable | Purpose |
| --- | --- |
| `NEON_AUTH_BASE_URL` | Neon Auth URL for the configured branch |
| `NEON_AUTH_COOKIE_SECRET` | Unique random secret of at least 32 characters |
| `DATABASE_URL` | Pooled Postgres connection string for the application database role |

## Database

The member field journal uses `public.saved_entries`:

```sql
CREATE TABLE public.saved_entries (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id TEXT NOT NULL,
  entry_slug TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT saved_entries_user_slug_unique UNIQUE (user_id, entry_slug)
);

CREATE INDEX saved_entries_user_created_idx
  ON public.saved_entries (user_id, created_at DESC);
```

A dedicated application role has only the table permissions required to read, insert, and delete saved entries. SQL operations are parameterized.

## Quality and verification status

The initial technical foundation (Neon connection, account route, database role, and saved-entry API) was verified previously. The experience rebuild is being developed on the `experience-rebuild` branch and must pass a fresh production build, route-access checks, responsive visual inspection, and runtime review before promotion.

No screenshots are represented as real until captured from the rebuilt deployment and inspected.

## Content and imagery

Species records are curated demonstration content, not a complete scientific database. Conservation labels and biological details should be cross-checked against authoritative sources before research or formal decision-making. Photography is editorial imagery and should not be treated as verified photographic evidence of the exact species.

## License

MIT — see [LICENSE](LICENSE).
