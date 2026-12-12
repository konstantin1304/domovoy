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

Routes are split into public authentication and protected application areas. Protected routes redirect to Login until a session is established. Pages are lazy-loaded.

### Development mock authentication

Set `VITE_MOCK_AUTH=true` in `.env.local` to sign in during Vite development with any email and password that pass the existing form validation. The frontend creates a mock user and demo tenant, stores that mock session in local storage, and restores it after a reload. Use **Sign out** to clear the mock session. Passwords are not stored.

Mock authentication is enabled only when both `import.meta.env.DEV` and `VITE_MOCK_AUTH=true` are true. Production builds cannot enable it, even if the variable is set. This is temporary development scaffolding; replace it with the backend's agreed authentication integration when available.

The MUI theme is centralized and supports light and dark modes. Tenant context is represented as an optional client context only. The backend must establish and enforce tenant authorization; do not add tenant headers or infer a tenant contract in this frontend foundation.

### Internationalization

The UI supports Russian (`ru`), Ukrainian (`uk`), and English (`en`). Russian is the first-visit default and fallback; browser language is intentionally ignored. A user selection is saved in `localStorage` under `domovoy-language` and restored on later visits. Language changes update the page immediately and keep the document `lang`, title, description, and MUI component labels in sync. Dates, numbers, and currencies should use the helpers in `src/shared/lib/formatters/localeFormatters.ts`; pass currency as its own ISO currency code so it does not depend on interface language.

All visible copy, including validation messages and accessible labels, belongs in translation JSON. Resources live under `src/shared/config/i18n/locales/<language>/<namespace>.json` and use semantic keys grouped by functional namespace. TypeScript derives its translation key types from the Russian resources, and `resources.ts` checks that other languages have matching structures.

To add a language:

1. Add its code to `supportedLanguages` and its BCP 47 locale to `languageLocales` in `src/shared/config/i18n/languages.ts`.
2. Add a directory under `src/shared/config/i18n/locales/` with a JSON file for every existing namespace.
3. Add the language's native display name in each `common.json` and register every namespace in `src/shared/config/i18n/resources.ts`.
4. Add the matching MUI locale in `src/app/theme/theme.ts` and extend the i18n tests.
5. Keep every namespace key structure identical and run lint, type checks, tests, formatting checks, and the production build.

## Environment

Copy `.env.example` to `.env.local` and set `VITE_API_BASE_URL` when the backend origin is known. Vite only exposes variables prefixed with `VITE_` to client code. Do not place secrets in frontend environment files.

## Stack

Vite, React, strict TypeScript, Redux Toolkit, RTK Query, React Router, MUI, React Hook Form, Zod, ESLint, Prettier, and Vitest. Dependency versions are pinned by the package manifest and lockfile.
