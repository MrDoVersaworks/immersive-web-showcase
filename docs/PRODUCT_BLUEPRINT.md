# Unseen Atlas — Experience Blueprint

## Product promise
An immersive natural-history atlas that rewards curiosity. The public site is an invitation into a living world; the authenticated product is the actual instrument for exploring, researching, and keeping a personal field record.

## Experience architecture

### Public
- `/`: cinematic editorial introduction, story-led visual sequences, a tightly limited preview, clear account invitation.
- `/auth/sign-in`, `/auth/sign-up`: public authentication journeys.
- `/api/auth/*`, `/api/health`: public infrastructure endpoints only.

### Member-only
- `/explore`: full field index, search, habitat filters, species detail views.
- `/account`: private saved collection / field journal.
- `/api/saved`: session-required read/write/delete. No anonymous local journal masquerading as full product access.
- Future member features (journal entries, collections, observations, preferences) belong behind the same server-side boundary.

Every protected page must verify the session on the server. Every protected API must independently verify the session and scope queries to the authenticated user. Hiding a button is not access control.

## Public narrative
1. **Arrival — The world, closer.** Full-bleed wilderness image, oversized editorial type, subtle parallax/atmospheric movement, one unmistakable path into the atlas.
2. **Scale — A planet of hidden lives.** A cinematic horizontal/vertical sequence of habitat worlds; strong art direction and restrained data-like annotations.
3. **Attention — Look again.** One featured species as a large editorial plate, with the public preview deliberately limited to a teaser rather than the full searchable catalogue.
4. **Invitation — Keep what you discover.** Explain the private field journal and member workspace; account creation is the threshold.
5. **Departure — Enter the atlas.** Strong final conversion moment and quiet footer.

## Member product
The explorer should feel like an instrument, not a marketing page: persistent navigation, rich species cards, deliberate filtering, meaningful detail views, save-to-journal action, and an account area. Keep the existing database-backed collection foundation, but move the discovery experience out of the public route.

## Visual system
- Natural-history editorial: deep ink/forest surfaces, mineral/lichen accents, warm paper for reading surfaces, serif display typography paired with a highly legible sans.
- Full-bleed landscape and wildlife imagery used as art direction, not a grid of generic cards.
- Large scale shifts, asymmetric compositions, precise captions, index marks, fine rules, and layered depth.
- Motion is narrative: slow image drift, reveal-on-scroll, scene transitions, tactile hover/focus states. Avoid gratuitous perpetual animation.
- Motion must respect `prefers-reduced-motion`; all navigation and controls remain keyboard accessible.

## Performance and responsive requirements
- Mobile-first composition with crop-aware imagery, no horizontal overflow, and touch-sized controls.
- Prioritize the hero image and defer below-fold imagery. Use CSS transforms/opacity for motion; avoid scroll handlers that trigger layout.
- Keep visual effects graceful on low-power phones and reduced-data connections.
- Ensure readable contrast over all photography; use deterministic fallbacks if remote images fail.

## Acceptance gates
- Signed-out visitor can see only the story-led public experience and auth pages.
- Signed-out visitor is redirected from `/explore` and `/account`; `/api/saved` rejects anonymous requests.
- Full catalogue/search/filter/detail interactions exist only in the member explorer.
- Sign-in/sign-up remain reachable and functional.
- Layout is coherent at narrow phone, tablet, laptop, and wide desktop widths.
- Reduced-motion preference is honored; focus states and semantic landmarks exist.
- Production build, lint, type checks, and endpoint checks pass before calling the rebuild complete.
- No claim of visual QA or screenshots unless they have actually been produced and inspected.
