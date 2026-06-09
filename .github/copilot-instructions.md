# Copilot Instructions

Trust these instructions. Only search the codebase if something here is incomplete or appears incorrect.

## What This Repo Is

A minimal **Remix 3** web application starter. It serves a server-rendered home page and uses Remix's own asset pipeline for browser modules. The app is a small, focused codebase (~12 source files). No database, no auth, no frontend build step — the server runs TypeScript directly via Node.js.

## Languages, Frameworks, and Runtime

- **Language**: TypeScript (strict mode, `NodeNext` module resolution, `ESNext` target, `noEmit`)
- **Framework**: `remix` npm package v3.0.0-beta.4 — all imports use subpaths (`remix/<subpath>`), never the bare `remix` package root
- **UI**: `remix/ui` — this is NOT React. Components receive a `handle`, read `handle.props`, and return a zero-argument render function
- **Runtime**: Node.js ≥24.3.0 (validated on v25.9.0). TypeScript is run directly via `--import remix/node-tsx` — there is no separate compile step
- **TypeScript**: v6.0.3, `npm` v11.x

## Commands — Always Run in This Order

```sh
# 1. Install dependencies (always run first after cloning or after package.json changes)
npm install

# 2. Typecheck (no output = success; runs in ~1 second)
npm run typecheck

# 3. Run tests (uses Node's built-in test runner; 0 tests currently = passing)
npm test

# 4. Start the server (default port 44100, or set PORT env var)
npm run start

# 5. Dev mode with file watching
npm run dev
```

**All commands must be run from the repo root** (`/`). There is no separate build or compile step — the test and start commands execute TypeScript files directly.

`npm run typecheck` exits 0 on success with no stdout. Any TypeScript error is a CI failure.

`npm test` uses `node --import remix/node-tsx --test`. Test files are auto-discovered by Node's test runner (files matching `**/*.test.ts`, `**/*.test.tsx`, `**/*.spec.ts`, etc.). Zero tests = passing exit code.

There is no linter configured (no ESLint, Prettier, or similar). There are no GitHub Actions workflows in this repo.

## Project Layout

```
server.ts                    # HTTP server entry point — uses node:http + remix/node-fetch-server
tsconfig.json                # TypeScript config (strict, NodeNext, noEmit)
package.json                 # Scripts: dev, start, test, typecheck
public/
  favicon.svg                # Only static asset; served by remix/middleware/static
app/
  routes.ts                  # URL contract — source of truth for all hrefs
  router.ts                  # Wires routes to middleware and controllers
  assets.ts                  # Server-side asset pipeline (remix/assets)
  actions/
    controller.tsx           # Top-level route action handlers
  assets/
    entry.ts                 # Browser entrypoint (remix/ui run())
    prompt-button.tsx        # Client-interactive component (clientEntry)
  middleware/
    render.tsx               # Request-scoped HTML renderer (remix/middleware/render)
  ui/
    document.tsx             # Shared HTML document shell
    scaffold-home-page.tsx   # Home page UI — delete and replace with your own
.agents/skills/remix/
  SKILL.md                   # Remix 3 skill guide — read this for framework patterns
  references/                # Detailed reference docs per topic area
```

## Architecture Rules

- **`app/routes.ts`** is the source of truth for URLs. Always use `routes.<name>.href(...)` for links, redirects, and tests — never construct URL strings manually.
- **`app/actions/controller.tsx`** owns all top-level route action handlers. For nested route maps, add `app/actions/<route-key>/controller.tsx`.
- **`app/router.ts`** wires middleware and maps routes to controllers. `router.map(routes, controller)` maps only direct leaf routes.
- **Middleware** in `app/middleware/` handles request lifecycle. Keep fast-exit middleware early; enriching middleware later.
- **UI components** live in `app/ui/` (shared) or next to their owning controller (route-local). Do NOT create `app/components/` or `app/lib/`.
- **Client-only code** uses `clientEntry(import.meta.url, ...)` in `app/assets/`. Server-render first; add `clientEntry` only for real browser interactivity.
- **Import style**: always `import { x } from 'remix/<subpath>'` — no top-level `remix` imports.

## Key Dependencies That Aren't Obvious

- `remix/node-tsx` — enables running `.ts`/`.tsx` files directly in Node; used in all npm scripts
- `remix/node-fetch-server` — bridges Node's `http.createServer` to Web `Request`/`Response`
- `remix/middleware/static` — serves `public/` directory; `index: false` means no auto index.html
- `remix/assets` — server-side bundler and URL resolver for browser modules; configured in `app/assets.ts`
- `remix/router` — `createRouter`, `createController`, route mapping, middleware context
- `remix/ui/server` — `renderToStream` for SSR; used in `app/middleware/render.tsx`
- `remix/response/html` — `createHtmlResponse` wraps a stream into an HTML `Response`

## When Adding New Routes

1. Add the route to `app/routes.ts` using `route({...})` or `get(...)`.
2. Add the handler to `app/actions/controller.tsx` (or a nested controller for nested route maps).
3. Wire it in `app/router.ts` if a new nested controller was added.
4. For pages, call `context.render(<YourPage />)` in the action.

## Validation Checklist Before Submitting Changes

1. `npm run typecheck` — must exit 0 with no output
2. `npm test` — must exit 0 (all tests pass)
3. If routes changed: verify `app/routes.ts` is updated and `router.map(...)` call is consistent
4. If new directories added: confirm they follow layout rules (no `app/lib/`, `app/components/`, etc.)

## Remix 3 API Reference

For fuller API docs, read `node_modules/remix/src/<subpath>/README.md`. Examples:
- `remix/router` → `node_modules/remix/src/fetch-router/README.md`
- `remix/ui` → `node_modules/remix/src/ui/README.md`

The `.agents/skills/remix/SKILL.md` file is the primary guide for framework patterns and the correct layer for each type of change. Read it when working on routing, UI, middleware, data, auth, hydration, or tests.
