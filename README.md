# NevUp Trader Dashboard (Track 3 Frontend)

Next.js 14+ frontend for NevUp AI Hackathon 2026 Track 3.

## Stack
- Next.js App Router
- React 18+
- TypeScript (strict)
- Tailwind utility classes
- Axios for HTTP
- EventSource for SSE

## Project Structure
- `app/`: routes, layouts, route handlers
- `components/`: debrief, heatmap, coaching, ui, layout
- `hooks/`: auth, session, metrics, sse
- `lib/`: api, auth, constants, seed helpers
- `types/`: OpenAPI-aligned types

## Setup
1. Install dependencies:
```bash
npm install
```
2. Copy environment file:
```bash
cp .env.local.example .env.local
```
3. Run locally:
```bash
npm run dev
```

## Docker Compose (Prism + Next)
```bash
docker compose up --build
```
- Frontend: `http://localhost:3000`
- Prism mock API: `http://localhost:4010`

## Data Sources
- Seed dataset: `public/data/nevup_seed_dataset.json`
- OpenAPI contract: `nevup_openapi.yaml`
- JWT format reference: `jwt_format.md`

## Implemented Features
- Trader selection from seed dataset
- JWT generation (`HS256`) via `app/api/auth/token`
- Session debrief wizard (5 steps)
- SSE coaching stream with reconnect backoff
- Custom SVG heatmap with tooltip and keyboard support
- Error/loading/empty states across pages
- Mobile responsive layout and keyboard navigation

## Scripts
- `npm run dev`
- `npm run build`
- `npm run start`
- `npm run lint`
- `npm run typecheck`

## Notes
- API requests include retry logic for network/5xx errors.
- SSE route is proxied to support Authorization header handling.
- Tenancy checks enforce `sub === userId` in client auth flow.
