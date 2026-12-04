# Shreepad Infotech

A two-app Next.js workspace for the Shreepad Infotech corporate website and API.

## Apps

- `frontend` — responsive corporate website (Next.js App Router, TypeScript, CSS).
- `backend` — JSON API (Next.js App Router, TypeScript).

## Run locally

Install dependencies in each app, then start each development server in a separate terminal:

```powershell
cd frontend
npm install
npm run dev
```

```powershell
cd backend
npm install
npm run dev
```

The website runs at `http://localhost:3000`; the API runs at `http://localhost:3001`.
The backend provides `GET /api/health` and `GET /api/services`.

Before publishing, replace the example contact email in `frontend/src/app/page.tsx` with the
address your team monitors.

