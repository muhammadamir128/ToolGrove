# ToolsGrove

Free online tools for calculating, converting, PDFs, images, text and code. Tools run in the browser; no account is needed to use them.

Live: https://tool-grove-two.vercel.app/

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Prisma + PostgreSQL · zod

## Getting started

Requires Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env   # fill in DATABASE_URL and the admin values
npm run db:push        # create the tables
npm run db:seed        # categories, tools and blog posts
npm run dev            # http://localhost:3003
```

Without a `DATABASE_URL` the site and all tools still work; accounts, reviews, contact and tool requests report that they are unavailable.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server on port 3003 |
| `npm run build` / `npm start` | Production build and server |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript, no output |
| `npm test` | Unit tests (catalogue, routes, auth) |
| `npm run db:push` / `npm run db:seed` | Apply the schema / load starter data |

## Project layout

```
src/app/[[...slug]]   one statically generated page per tool, category and section
src/app/api           auth, reviews, favorites, contact, tool requests, admin
src/components        UI; tool implementations live in components/tools/implementations
src/lib               catalogue (tools-data.ts), routing, sessions, API helpers
prisma                schema and seed
tests                 node:test suites
```

## Adding a tool

1. Write the component in `src/components/tools/implementations/`.
2. Register its `toolType` in `implementations/index.tsx`.
3. Add it to its category in `src/lib/tools-data.ts`.

`npm test` fails if a listed tool has no implementation.

## Deploying to Vercel

Set `DATABASE_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` and `AUTH_SECRET` in the project's environment variables, run `db:push` and `db:seed` against that database once, then deploy.
