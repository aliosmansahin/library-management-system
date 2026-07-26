# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Important: bleeding-edge dependency versions

This project pins **Next.js 16** and **Prisma 7**, both recent major versions whose APIs differ from
older, more commonly-trained-on versions. Before assuming an API or convention, check the installed
version's actual behavior rather than relying on general knowledge:

- Next.js: `node_modules/next/dist/docs/` has the current docs. Notably, the `middleware.ts` file
  convention is **deprecated in favor of `proxy.ts`** (same API/exports, new filename) — this repo
  already uses `proxy.ts`.
- Prisma: `.agents/skills/prisma-*/` contains CLI/client reference docs generated for this exact
  installed version — check there before guessing at Prisma 7 syntax (it changed significantly from
  Prisma 5/6: config now lives in `prisma.config.ts` instead of `package.json`, SQLite requires a
  driver adapter, seeding is not auto-run by migrations, etc.)

## Commands

```bash
npm run dev              # start dev server (Turbopack) on http://localhost:3000
npm run build             # production build (Turbopack)
npm run lint               # eslint (flat config, eslint-config-next)

npx prisma migrate dev --name <name>   # create + apply a migration after editing schema.prisma
npx prisma generate                     # regenerate the Prisma client (into app/generated/prisma)
npx prisma db seed                      # run prisma/seed.ts (demo admin/member/books/loans)
npx prisma migrate reset --force        # wipe dev.db and reapply migrations (then reseed)
```

There is no test suite/framework configured in this repo.

Demo accounts created by the seed script: `admin@library.local` / `admin123` (ADMIN role) and
`uye@library.local` / `member123` (MEMBER role).

## Architecture

This is a library management system (Turkish UI) with two roles — **ADMIN** (manages books, members,
and loans) and **MEMBER** (views their own borrowed books). Everything is server-rendered App Router
pages + Server Actions; there is no client-side data-fetching layer.

**Auth is deliberately split across two files** because of a native-module constraint:
- `auth.config.ts` — edge-safe `NextAuthConfig` (jwt/session callbacks only, no providers). Used by
  `proxy.ts` (route-protection middleware).
- `auth.ts` — full `NextAuth()` config, adds the `Credentials` provider whose `authorize()` hits
  Prisma/bcrypt. This file (and anything importing `@/lib/prisma`) cannot be imported from
  `proxy.ts`/edge code, because the SQLite driver (`better-sqlite3`) is a native Node addon and won't
  bundle for the edge runtime. If you add new providers or DB-backed logic to auth, put it in
  `auth.ts`, not `auth.config.ts`.
- `proxy.ts` builds its own `NextAuth(authConfig)` instance and manually redirects: no session →
  `/login`; wrong role for `/admin/*` or `/member/*` → the other role's home. Role/id are attached to
  the JWT in `auth.config.ts`'s `jwt`/`session` callbacks and typed via `types/next-auth.d.ts`.
- Server Actions re-check the role via `requireAdmin()`/`requireMember()` (`lib/session.ts`) even
  though `proxy.ts` already gates the routes — this is intentional defense in depth, not redundant.

**Data model** (`prisma/schema.prisma`): `User` (role: `"ADMIN" | "MEMBER"`), `Book`, `Loan` (status:
`"ACTIVE" | "RETURNED"`). Roles/statuses are plain `String` fields, not Prisma enums, because SQLite
doesn't support enums. "Kalan gün" (days remaining) is never stored — it's derived on read in
`lib/dates.ts`:
- `remainingDays(dueDate)` — days until a loan's due date (negative = overdue), used for loan badges.
- `daysSince(addedAt)` — days a book has been in the catalog, shown in the admin book list.

**Prisma client access** goes through the singleton in `lib/prisma.ts`, which constructs
`PrismaBetterSqlite3` from `@prisma/adapter-better-sqlite3` and passes it to `PrismaClient({ adapter })`
— required because Prisma 7 has no bundled query engine for SQLite. The generated client lives at
`app/generated/prisma` (gitignored, regenerate with `npx prisma generate` after any schema change) and
is ESM (`import.meta.url` internally), so it can only be imported from Node.js contexts, never edge.

**Route structure**: `app/admin/*` and `app/member/*` each have a `layout.tsx` that calls
`requireAdmin()`/`requireMember()` and renders the shared `<Nav>` (`components/Nav.tsx`, a client
component using `usePathname` for active-link highlighting). Each admin sub-route
(`books/`, `members/`, `loans/`) colocates its Server Actions in a local `actions.ts` — mutations call
`revalidatePath` and either `redirect()` (create/update forms) or just return (inline delete/return
actions bound via `.bind(null, id)` on a plain `<form action={...}>`).

**Styling**: Tailwind v4, CSS-first config (no `tailwind.config.js`; theme vars live in
`app/globals.css`). All shared visual primitives (buttons, inputs, selects, cards, table rows, status
badges) are centralized as class-string constants in `lib/ui.ts` — reuse these instead of writing new
ad-hoc Tailwind class combinations, both for visual consistency (pink accent theme) and because every
interactive element (`buttonPrimary`, `buttonSecondary`, `linkAction`, `dangerAction`, `select`) already
carries the shared hover/transition/`cursor-pointer` treatment.
