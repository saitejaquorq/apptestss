# Developer Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start status -->
_Up to date._
<!-- sdlc:auto:end status -->

<!-- sdlc:auto:start source -->
Generated from commit `2c02be4` · model `claude-sonnet-5`
<!-- sdlc:auto:end source -->

<!-- sdlc:auto:start overview -->
apptestss is a two-part generated project for an analytics-tracker dashboard: a Vite + React 19 single-page frontend (built with shadcn/ui components) that currently runs entirely on seeded sample data, and a FastAPI 0.115 backend that so far only exposes a health check and a basic auth/login flow, with every other route generated as a typed 'not implemented' stub. The backend defaults to a local SQLite database and runs its schema via Alembic migrations on startup; PostgreSQL 16, Redis and Meilisearch are available through docker-compose for a fuller local/deployed setup. The frontend talks to the backend through a generated openapi-fetch client and stores its session token in localStorage.
<!-- sdlc:auto:end overview -->

<!-- sdlc:auto:start prerequisites -->
- Node.js (for npm/Vite, React 19 toolchain)
- Python 3.12
- pip / a Python virtual environment
- Docker and docker-compose (optional, for PostgreSQL/Redis/Meilisearch services)
- PostgreSQL 16 (required to run backend's pytest suite, per TESTING.md)
<!-- sdlc:auto:end prerequisites -->

<!-- sdlc:auto:start setup -->
1. Clone the repository
2. cd backend && pip install -r requirements.txt
3. (optional) docker-compose up -d to start PostgreSQL, Redis and Meilisearch locally
4. (optional) set DATABASE_URL to point at PostgreSQL instead of the SQLite default (sqlite:///./app.db)
5. Run the backend: uvicorn app.main:app --reload (applies Alembic migrations and seeds initial users on startup)
6. cd frontend && npm install
7. (optional) set VITE_API_BASE_URL if the backend isn't on http://localhost:8000
8. Run the frontend: npm run dev
<!-- sdlc:auto:end setup -->

<!-- sdlc:auto:start run -->
| Name | Command | Description |
|---|---|---|
| frontend dev | `npm run dev` | Starts the Vite dev server for the React SPA |
| frontend build | `npm run build` | Bundles the frontend with Vite (does not typecheck) |
| frontend preview | `npm run preview` | Serves the production build locally |
| frontend typecheck | `npm run typecheck` | Runs tsc --noEmit over the frontend |
| backend serve | `uvicorn app.main:app --reload` | Runs the FastAPI app from backend/, applying migrations and seeding users on startup |
| docker services | `docker-compose up` | Starts PostgreSQL, Redis (x2) and Meilisearch containers defined in docker-compose.yml |
| gen:api | `npm run gen:api` | Exports the backend's OpenAPI spec and regenerates frontend/src/api/schema.ts via openapi-typescript |
<!-- sdlc:auto:end run -->

<!-- sdlc:auto:start structure -->
| Path | Purpose |
|---|---|
| `backend` | FastAPI service: app code, Alembic migrations, tests, Dockerfile |
| `backend/app` | Application package: main.py entrypoint, models, schemas, auth, database, routers, services |
| `backend/alembic` | Alembic migration environment and versioned migration scripts |
| `backend/tests` | Pytest unit and integration tests plus fixtures/fakes |
| `backend/scripts` | Helper scripts: export_openapi.py (OpenAPI export) and smoke.py |
| `frontend` | Vite + React SPA: approved screens, components, config, e2e tests |
| `frontend/src` | Application source: blocks (screen components), api client, lib utilities, theme |
| `frontend/e2e` | Playwright end-to-end specs and support helpers |
| `.devcontainer` | VS Code devcontainer configuration |
| `docker-compose.yml` | Local PostgreSQL, Redis (app + queue) and Meilisearch services |
<!-- sdlc:auto:end structure -->

<!-- sdlc:auto:start conventions -->
- Backend request/response models extend ApiModel so JSON fields are camelCase (app/api_model.py)
- One FastAPI router per architecture component; unimplemented routes return a typed StubResponse rather than erroring
- Database schema is managed exclusively through Alembic migrations, never create_all; the app runs migrations on startup
- Backend configuration (DATABASE_URL, ALLOWED_ORIGINS) comes from environment variables with local-friendly defaults
- Frontend API calls go only through the generated client in src/api/client.ts, never raw fetch
- Session token is stored in localStorage and sent as a bearer token ahead of the shared project bearer
- Backend tests are split into tests/unit and tests/integration; both produce JUnit XML under reports/junit
- Frontend component tests live beside the components they test; coverage excludes generated/non-logic files (api/schema.ts, api/client.ts, main.tsx, test-setup.ts)
<!-- sdlc:auto:end conventions -->

<!-- sdlc:auto:start testing -->
| Name | Command | Description |
|---|---|---|
| frontend unit | `npm test` | Runs Vitest component tests under src/, with coverage and JUnit output |
| frontend lint | `npm run lint` | Runs ESLint over the frontend codebase (CI gate) |
| frontend format check | `npm run format:check` | Checks Prettier formatting without writing changes |
| frontend e2e install | `npm run test:e2e:install` | Installs the Chromium browser Playwright needs |
| frontend e2e | `npm run test:e2e` | Runs Playwright acceptance tests from e2e/, booting backend+frontend locally unless E2E_BASE_URL is set |
| backend tests | `pytest` | Runs backend unit/integration tests (requires PostgreSQL; see TESTING.md), writing JUnit XML to reports/junit |
| backend lint | `ruff check .` | Lints the backend Python code |
| backend format | `ruff format .` | Formats the backend Python code |
<!-- sdlc:auto:end testing -->

<!-- sdlc:auto:start troubleshooting -->
| Problem | Solution |
|---|---|
| Frontend requests are blocked by CORS | Set ALLOWED_ORIGINS (comma-separated) on the backend to include the frontend's origin; defaults only allow http://localhost:5173 and http://127.0.0.1:5173 |
| Backend fails to start with 'alembic.ini is missing beside app/' | Ensure alembic.ini and the alembic/ directory are present next to backend/app (the Dockerfile copies both into the image) |
| pytest fails or can't connect to a database | Backend tests require PostgreSQL rather than the default SQLite; configure it per TESTING.md before running pytest |
| npm run build succeeds but the app misbehaves on type errors | Run npm run typecheck (tsc --noEmit) since the build step does not typecheck |
| npm run test:e2e fails because no browser is installed | Run npm run test:e2e:install first to fetch Chromium for Playwright |
| Frontend can't reach the backend API | Set VITE_API_BASE_URL to the backend's URL; it defaults to http://localhost:8000 |
<!-- sdlc:auto:end troubleshooting -->
