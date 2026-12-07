# Shreepad Infotech (SIT)

An enterprise Next.js website and Node.js API for Shreepad Infotech.

## Project structure

- `frontend/` — Next.js App Router enterprise website with six capability practices, interactive industry showcase, solution blueprints, thought-leadership perspectives, interactive AI solution guide, careers modal, and contact intake.
- `backend/` — Node.js API for health checks, contact inquiry persistence (`backend/data/contact-inquiries/`), career application uploads (`backend/data/career-applications/`), and AI solution-guide recommendations.

## Run locally

Install dependencies if needed:

```bash
npm --prefix frontend install
npm --prefix backend install
```

In separate terminals, start the API and frontend:

```bash
npm run dev:backend
npm run dev:frontend
```

The website runs at `http://localhost:3000`; the API listens on `http://localhost:4000`.
Set `PORT` to change the API port or `FRONTEND_ORIGIN` to configure the allowed browser origin.
For deployment, set `NEXT_PUBLIC_API_URL` in the frontend to the public API origin and configure `FRONTEND_ORIGIN` on the backend.

The AI Solution Guide currently uses a rules-based architecture recommendation starter on the backend (with an automatic client-side fallback when offline). Connect a hosted LLM provider on the backend before describing responses as model-generated.
