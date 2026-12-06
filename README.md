# Domovoy

Domovoy is the frontend foundation for a multi-tenant residential property and homeowners association management platform. The backend is developed separately; this repository does not define API endpoints or payloads.

## Requirements

- Node.js 22.12 or newer
- Corepack and Yarn 1.22.22

## Development

```bash
corepack yarn install
cp .env.example .env.local
corepack yarn dev
```

On PowerShell, use `Copy-Item .env.example .env.local` for the environment-file step. The `packageManager` field pins the Yarn version Corepack should use.

## Commands

| Command                      | Purpose                                      |
| ---------------------------- | -------------------------------------------- |
| `corepack yarn dev`          | Start the Vite development server            |
| `corepack yarn build`        | Type-check and create a production bundle    |
| `corepack yarn preview`      | Serve the production bundle locally          |
| `corepack yarn lint`         | Run ESLint                                   |
| `corepack yarn format`       | Format supported project files with Prettier |
| `corepack yarn format:check` | Check formatting without writing changes     |
| `corepack yarn typecheck`    | Run strict TypeScript checks                 |
| `corepack yarn test`         | Run the Vitest suite once                    |
| `corepack yarn test:watch`   | Run Vitest in watch mode                     |

## Architecture

The app uses a lightweight Feature-Sliced Design structure:

```text
src/
  app/        application providers, router, layouts, store, theme
  pages/      lazy-loaded route screens
  widgets/    composed application shell and navigation
  features/   user actions and workflows
  entities/   domain concepts and client-owned state
  shared/     API base, reusable UI, configuration, test utilities
```

Redux Toolkit owns client state. RTK Query provides the base for server state and should own fetched data; do not mirror it in slices. Redux hooks are typed in the app layer. `shared/api/baseApi.ts` reads `VITE_API_BASE_URL` and intentionally has no endpoints until backend contracts are available.

Routes are split into public authentication and protected application areas. Protected routes currently have an unauthenticated foundation and redirect to Login. Replace the session placeholder with the backend's agreed authentication integration before enabling production sign-in. Pages are lazy-loaded.

The MUI theme is centralized and supports light and dark modes. Tenant context is represented as an optional client context only. The backend must establish and enforce tenant authorization; do not add tenant headers or infer a tenant contract in this frontend foundation.

## Environment

Copy `.env.example` to `.env.local` and set `VITE_API_BASE_URL` when the backend origin is known. Vite only exposes variables prefixed with `VITE_` to client code. Do not place secrets in frontend environment files.

## Stack

Vite, React, strict TypeScript, Redux Toolkit, RTK Query, React Router, MUI, React Hook Form, Zod, ESLint, Prettier, and Vitest. Dependency versions are pinned by the package manifest and lockfile.
