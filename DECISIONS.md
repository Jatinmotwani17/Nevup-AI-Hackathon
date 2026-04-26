# Architecture Decisions

## 1. Why Seed Dataset + API Hybrid?
- The provided API spec does not expose a trader list endpoint.
- Trader/session selection is sourced from `public/data/nevup_seed_dataset.json`.
- Protected contract endpoints (`/sessions`, `/debrief`, `/coaching`, `/metrics`, `/profile`) are consumed via Axios from Prism at `http://localhost:4010`.

## 2. Why Next.js App Router?
- Matches Track 3 requirement (Next.js 14+).
- File-based route nesting maps cleanly to `dashboard/[userId]/sessions/[sessionId]/debrief` and `heatmap` views.
- Route handlers are used for token minting and SSE proxying.

## 3. Why Axios Wrapper + Retry?
- Centralized error normalization and bounded retry with exponential delays for all API requests.
- Prevents one-off fetch logic scattered through components.
- Supports graceful retry UX via `ErrorState` retry actions.

## 4. Why SSE Proxy Route?
- Browser `EventSource` cannot reliably attach custom Authorization headers.
- `app/api/sessions/[sessionId]/coaching` forwards request to Prism with Bearer token and streams response.
- Keeps client implementation standards-compliant and stable.

## 5. Why Custom SVG Heatmap?
- Explicit requirement: no chart libraries.
- SVG provides keyboard focus, semantic labels, and easy responsive scaling.
- Colors map to behavioral score bands derived from daily metrics (`avgPlanAdherence` + `winRate`).

## 6. Debrief Wizard Flow Design
- 5-step flow implemented as: Trade Replay → Emotions → Plan → Coaching → Save.
- Submission occurs only at final step, posting `DebriefInput` to API.
- `Escape` key navigates backward, all controls are reachable via keyboard.

## 7. Auth and Tenancy
- JWTs are generated with HS256 using the provided secret through `app/api/auth/token`.
- Client checks token validity and tenant match (`sub === userId`) before accessing user routes.
- Invalid or mismatched tokens are rejected in UI flow.

## 8. Docker Strategy
- `docker-compose.yml` runs Prism and Next.js together.
- Next app is built in multi-stage Dockerfile and served via `next start`.
- Composition supports one-command startup: `docker compose up --build`.
