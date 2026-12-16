<div align="center">

# UNSEEN ATLAS

### A field guide to the extraordinary living world.

Explore overlooked habitats, remarkable species, and the small wonders that reward a closer look.

[**Open the live experience ↗**](https://immersive-web-showcase-chi.vercel.app) · [Source code](https://github.com/MrDoVersaworks/immersive-web-showcase)

![Next.js](https://img.shields.io/badge/Next.js-16-111111?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![Neon](https://img.shields.io/badge/Database-Neon-00e599?logo=neon&logoColor=111111)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-111111?logo=vercel&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-52694d)

</div>

---

## The experience

Unseen Atlas is an editorial-style biodiversity explorer inspired by natural-history field journals, museum catalogues, and the quiet atmosphere of the outdoors.

The interface pairs a warm paper palette, botanical greens, considered typography, and restrained motion with a practical discovery flow. It is designed to feel like browsing a field journal rather than operating a conventional dashboard.

## What you can do

| Experience | Details |
| --- | --- |
| Explore | Browse a curated index of eight sample species from varied habitats. |
| Search | Find entries by common name, scientific name, habitat, region, or category. |
| Filter | Narrow the field index by habitat. |
| Discover | Open an entry for its summary, field note, range, observation context, and conservation label. |
| Save | Keep a personal field journal. Guest saves stay on the current device. |
| Sync | Signed-in users can store and retrieve saved entries through Neon Postgres. |
| Account | Register, sign in, maintain a session, view a protected journal, and sign out. |

## Screenshots

The production site is live at **[immersive-web-showcase-chi.vercel.app](https://immersive-web-showcase-chi.vercel.app)**.

Actual desktop and mobile screenshots are intentionally not embedded yet: the deployment's access protection prevents an unauthenticated screenshot service from capturing the page. This section is reserved for verified captures rather than illustrative mockups presented as real product screenshots.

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
  globals.css
  layout.tsx
  page.tsx
lib/
  auth/
    client.ts
    server.ts
  species.ts
proxy.ts
```

### Request and data flow

- **Discovery:** the home page reads the curated field index from `lib/species.ts`; search and habitat filters run client-side.
- **Guest journal:** saved slugs are stored in browser local storage.
- **Account journal:** authenticated saves call `/api/saved`, which checks the Neon Auth session and performs parameterized SQL against Neon Postgres.
- **Route protection:** Next.js 16 `proxy.ts` uses Neon's middleware. The account page is protected; the health endpoint and saved API are allowed through to their own handlers.
- **Authentication:** `@neon/auth` provides the browser client, server session, and catch-all API handler. The application does not implement its own password storage or session cryptography.

## Run locally

### Requirements

- Node.js 20.9 or later
- npm

### Setup

```bash
git clone https://github.com/MrDoVersaworks/immersive-web-showcase.git
cd immersive-web-showcase
npm install
cp .env.example .env.local
```

Set the following values in `.env.local`:

| Variable | Purpose |
| --- | --- |
| `NEON_AUTH_BASE_URL` | Neon Auth URL for the configured branch |
| `NEON_AUTH_COOKIE_SECRET` | Unique random secret of at least 32 characters |
| `DATABASE_URL` | Pooled Postgres connection string for the app database role |

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Database

The application uses the following table for account-backed field journals:

```sql
CREATE TABLE public.saved_entries (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id TEXT NOT NULL,
  entry_slug TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT saved_entries_user_slug_unique
    UNIQUE (user_id, entry_slug)
);

CREATE INDEX saved_entries_user_created_idx
  ON public.saved_entries (user_id, created_at DESC);
```

The production table and index are provisioned. The application uses a dedicated database role with only the table permissions needed to read, insert, and delete saved entries.

## Quality checks

The production build has completed successfully on Vercel, including TypeScript validation and static-page generation.

The following production checks have also been exercised through Vercel and Neon:

- Homepage returns successfully and includes the Atlas hero and field index.
- Sign-up page renders its registration form.
- Neon Auth session endpoint responds for a signed-out visitor.
- Protected account route redirects signed-out visitors.
- Saved-entry API rejects unauthenticated access with HTTP 401 JSON.
- Health endpoint responds with HTTP 200 JSON.
- Database role can insert, read, and delete a saved-entry test record.
- Vercel reports no runtime error clusters in the checked window.

The full interactive sign-up/sign-in and cross-device save journey still requires an authenticated browser session for final end-to-end confirmation.

## Content and imagery

Species entries are concise demonstration content. Conservation labels and biological details should be cross-checked against authoritative sources before the dataset is used for research or formal decision-making. Photography is loaded from Unsplash image URLs and should be treated as editorial imagery, not verified photographic evidence for each species.

## License

Released under the [MIT License](./LICENSE).
