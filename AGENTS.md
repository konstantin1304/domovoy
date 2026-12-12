# Domovoy engineering guidelines

## Architecture

- Use the lightweight Feature-Sliced Design layers: `app`, `pages`, `widgets`, `features`, `entities`, and `shared`.
- Keep dependency direction one-way: app → pages → widgets → features → entities → shared. A layer may import only from layers below it.
- Put route composition, providers, store setup, and global styles in `src/app`. Keep route screens in `src/pages` and reusable domain behavior in the corresponding feature/entity slices.
- Put generic UI, API infrastructure, configuration, and utilities in `src/shared`.
- Use the `@/` alias for imports rooted at `src/`. Prefer named exports.

## State and API

- Use RTK Query for server state. Do not copy API responses into Redux slices.
- Keep Redux slices for client-owned state such as session and interface preferences.
- Keep backend URL configuration in Vite environment variables. Never commit secrets; only `VITE_` values are exposed to the browser.
- Do not assume endpoint paths, request/response shapes, authentication flows, or tenant headers. Define API endpoints and transport behavior only after the backend contract is agreed.
- Treat tenant identity as authorization-sensitive. Never trust a client-selected tenant as authorization; the backend must enforce tenant access.

## TypeScript and React

- Keep TypeScript strict and avoid `any`, unsafe casts, and non-null assertions.
- Use typed Redux hooks and explicit public types at slice boundaries.
- Prefer small functional components, semantic HTML, and accessible labels.
- Lazy-load application pages and keep loading/error boundaries close to routes.
- Keep forms schema-validated with Zod and React Hook Form when they are introduced.

## Internationalization

- All user-facing text must use translation keys.
- Every new feature must include translations for Russian (`ru`), Ukrainian (`uk`), and English (`en`).
- Translation keys must be semantic and organized by functional namespace.
- Maintain identical translation key structures across all supported languages.
- Avoid duplicated translations and unnecessary abstractions.
- Never introduce hardcoded user-facing strings.

## Quality

- Add focused Vitest tests for business logic and user-visible behavior.
- Run `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build` before handoff.
- Format with Prettier. Keep dependencies justified and avoid abstractions without a concrete use case.
