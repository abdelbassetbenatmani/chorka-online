# Chorka.online: project guide

Read this first in every new chat. It holds what the project is, what was decided, and what to build next.

**Keep it true:** when a feature is finished or a decision changes, update "Status", "Open questions" and the related section in the same change.

Labels: **Decided** = the user asked for it or approved it. **Proposed** = recommended in chat, not confirmed yet. Confirm a proposed choice before building on it.

## 1. The project

Chorka lets people in Algeria invest together, from 10,000 DZD, in a shared portfolio of 24 e-commerce stores run by Chorka's team. Investors share the monthly profit **and the loss**.

Two goals, in this order:

1. **Learn monorepos with Turborepo.**
2. Build a good product.

It is a demo: **no real money**. Real money would need identity checks and legal approval first. Never promise or guarantee profit in any text.

| Level   | Total invested (DZD) | Reports                            | Withdraw after |
| ------- | -------------------- | ---------------------------------- | -------------- |
| Basic   | 10,000 to 49,999     | Simple, monthly                    | 6 months       |
| Active  | 50,000 to 149,999    | Detailed, monthly, + notifications | 3 months       |
| Premium | 150,000 and more     | Weekly, + meetings with management | Flexible       |

Every new investor can have a free 30-minute consultation before investing.

## 2. Status

**Done**

- Monorepo structure, with a small demo page in `admin`.
- `landing`: full page in Arabic, French and English.
- Auth in `api` (steps 1 and 2 of section 7): Neon `dev` branch connected, tables created, sign-up, email confirmation, login, password reset and roles.
- `web/showcase`: every shadcn component on one page. The user is choosing from it before more pages are built.
- `web` (step 3 of section 7): sign up, log in, log out, reset password, and a private dashboard.
- `admin` (step 4 of section 7): log in, log out, admins only.
- The frame of `web` and `admin`: menu, header, phone menu, light and dark theme, 404 pages. Pages that are not built show "Bientôt disponible". The numbers on both home pages are placeholders until deposits exist.
- Backend plan written in `docs/backend-plan.md` (**Proposed**): all tables, endpoints, rules and questions. Read it before any work in `api`, and update it when a table or a route changes.

**Next:** stores, step 1 of that plan. Wait for the user's OK first.

## 3. Working with the user

- Use simple, short English. The user's English is not native.
- "Answer only" means: explain, change no files.
- When building a feature, add a short lesson about **the monorepo part only**.
- Discuss the plan before starting a new feature.
- Use Context7 for current library docs before writing code with a library.
- Commit or push only when the user asks.
- The user often has `pnpm dev` running. Do not stop it.
- Secrets go in `.env` files, never in chat or Git. Do not ask the user to paste them, and do not print them.

## 4. Structure

| Path                 | What it is                                  | Port |
| -------------------- | ------------------------------------------- | ---- |
| `apps/landing`       | Astro, public site                          | 4321 |
| `apps/web`           | Next.js, for investors                      | 3000 |
| `apps/admin`         | Next.js, for Chorka's team                  | 3001 |
| `apps/api`           | NestJS, the only app that uses the database | 4000 |
| `packages/core`      | Business rules: levels, money, monthly fee  | -    |
| `packages/contracts` | Zod schemas shared by `api` and the apps    | -    |
| `packages/ui`        | shadcn/ui components, logo and colors       | -    |
| `packages/auth`      | Login code shared by `web` and `admin`      | -    |
| `packages/shell`     | Menu, header and theme of `web` and `admin` | -    |
| `packages/tsconfig`  | Shared TypeScript settings                  | -    |

Commands, from the root: `pnpm dev`, `pnpm build`, `pnpm test`, `pnpm check-types`, `pnpm lint`, `pnpm format`.
Database: `pnpm db:generate --name <change>` writes a migration from the `*.schema.ts` files, `pnpm db:migrate` applies it.
One project only: `pnpm turbo run build --filter=landing`.

Before saying a change is done, run build, check-types, test, lint and `pnpm prettier --check .`.

### Rules

- Apps never import from other apps. Shared code goes in `packages/`, and only when two projects really use it.
- `core` and `contracts` are compiled to `dist`. `ui`, `auth` and `shell` are used directly as TypeScript source: an app that uses them needs `transpilePackages` in `next.config.ts` and their CSS file in `globals.css`.
- Versions shared by several projects go in the `catalog:` of `pnpm-workspace.yaml`.
- Keep TypeScript on 6.0: the NestJS CLI and `@astrojs/check` did not support 7 when this was set up.
- **Money is a whole number of centimes** (1 DZD = 100). Never use decimals for money.
- Business rules live in `core`, with a test.
- `shortcut:` comments mark known limits. Search for them before deploying.

### Feature-Sliced Design (`landing`, `web`, `admin`)

- Layers: `_app` → `_pages` → `shared`. Import only downward, through each slice's `index.ts`.
- The underscore avoids a clash with the frameworks' own `app/` and `pages/` folders, which hold routes only.
- Keep code in its page first. Add `features` or `entities` only when several pages share it. Do not use `widgets`.
- `api` uses NestJS modules instead: `src/modules/<name>`.

### Add a page to `web` or `admin`

1. Create the slice in `src/_pages/<name>`, and start it with `PageHeading` from `@chorka/shell`.
2. Add the route `app/(private)/<name>/page.tsx`. It replaces the "Bientôt disponible" page, which comes from `app/(private)/[section]`.
3. Remove `soon` from its line in `src/shared/config/navigation.tsx`.

## 5. Technology

- **In use:** Turborepo, pnpm, Astro, Next.js, React, NestJS (ES modules), Neon (PostgreSQL), Drizzle, Better Auth, Tailwind 4, shadcn/ui (Base UI), Recharts, Zod, Vitest, oxlint, Prettier.
- **Planned, add only when a feature needs it:** TanStack Query, React Hook Form, next-intl, Swagger, NestJS Throttler, Playwright, GitHub Actions.

**Languages:** `landing` has Arabic (default, right to left), French and English. `web` will have Arabic and French. `admin` is French only.

**shadcn/ui (decided)** is the UI library for `web` and `admin`, with the user's preset `b6TqMNb5Wb`: small "mira" style, IBM Plex Sans and Space Grotesk. Its colors were replaced by ours, see **Colors** below. It replaced ReUI, which the user did not like. The source is copied into `packages/ui/src/components`.

- All the components are already there. See them on http://localhost:3000/showcase (a 404 in production). **Look there before building a page**, and add a new component to it.
- Keep the components as shadcn made them, except their size: the user asked for bigger fields and buttons (40px, `h-10`). Do not overwrite `button`, `toggle`, `label` and the field components with `add --overwrite`, or they become small again.
- Import with `@chorka/ui/components/<name>`. Add or update from the root: `pnpm dlx shadcn@latest add <name> -c apps/web`. The command needs an app, so `apps/web/components.json` points to `packages/ui`. Keep the same style in both `components.json` files. Then run `pnpm format`.
- `theme.css` (for `web` and `admin`) gives shadcn our colors. `styles.css` (for `landing`) has only the rug colors and the logo, so the landing page does not load shadcn.
- Icons in `web` and `admin` come from `@phosphor-icons/react`, or `@phosphor-icons/react/ssr` in a server component. Classes are written for right to left (`ps-`, `me-`), ready for Arabic.
- Do not run `shadcn apply` again: it would put the preset's colors back.

**Colors (decided)**, in `packages/ui/src/styles.css` and `theme.css`:

- `primary` indigo = what you can click. `money` saffron = the investor's own money. `profit` pine = gains and "accepted". `loss` madder = losses, errors and "refused". Never use one of the last three as decoration.
- Always write + or − with a profit or a loss: some color-blind people cannot tell our green from our red.
- Saffron is too light for text. Use it for shapes, or with ink text on it.
- Never put indigo on saffron, or in big areas side by side: it looks like Algérie Poste. That is why `landing` keeps black buttons.
- Charts use `chart-1` to `chart-5` in this order. They have no green or red.

**Light and dark theme**, in `packages/shell`:

- `ThemeScript` and `ThemeMenu`, with no library. The choice (light, dark, or same as the device) is saved in the browser. Each site has its own.
- Use color tokens (`bg-card`, `text-muted-foreground`), never fixed colors, so a page works in both themes. Check every page in both, and at 320px wide.
- Show key numbers with `StatList` and `Stat` from `@chorka/ui/components/stat`.

**Design:** the idea is an Algerian woven rug where the pattern is the data. The user rejected a first design that looked "vibe coded", so avoid gradients, glows, emoji and generic layouts. Do not put the giant "Chorka" name back in the footer.

## 6. Features

V1 list (**Proposed**):

| Investors (`web`)                                            | Admins (`admin`)                                      |
| ------------------------------------------------------------ | ----------------------------------------------------- |
| Sign up, confirm email, log in, reset password, edit profile | Log in                                                |
| Invest: choose amount, upload receipt, follow status         | Accept a receipt, or refuse it with a reason          |
| Dashboard: invested, balance, month result, level            | Overview: total invested, investors, waiting requests |
| Portfolio: stores, sector, monthly result                    | Add, edit or close a store                            |
| Monthly results: their share and the fee, + simple report    | Enter store results, preview shares, then publish     |
| Withdraw: see the allowed date, request, follow status       | Approve or refuse a withdrawal, mark it paid          |
| Book the free consultation                                   | See bookings, mark them done                          |
| History of deposits, results and withdrawals                 | Search investors, see their history, block an account |
|                                                              | Activity log: who did what, and when                  |

**Later:** detailed and weekly reports, notifications, Premium meetings, team roles, Google login, phone login, two-step login.

### Money rules

- **Decided:** an admin confirms each receipt. Earnings start on the 1st of the next month. The level comes from the total invested.
- **Proposed:** the fee is 20% of profit, and nothing in a losing month. It is already in `core` and shown on the landing page.
- **Proposed:** monthly profit is added to the investor's balance. The withdrawal wait is counted separately for each deposit.

### Build order

**Decided:** one feature at a time, not the whole backend first. For each one: rules in `core`, schemas in `contracts`, tables and endpoints with tests in `api`, Swagger docs, then the pages in `admin` and `web`.

1. Auth
2. Stores
3. Invest and receipts
4. Monthly results
5. Withdrawals
6. Consultations

## 7. Auth

**Decided.** Users must confirm their email before they can log in.

- Better Auth runs **inside `api`**. `web` and `admin` only call it. Leave Neon's own "Neon Auth" off.
- Neon has two branches: `main` (kept clean for the real site) and `dev` (used for building). No local Docker database.
- Stable Drizzle 0.45 with `pg`, not the 1.0 release candidate.
- `@thallesp/nestjs-better-auth` connects Better Auth to NestJS. It needs `bodyParser: false` in `main.ts`, and it protects every route by default. Use `@AllowAnonymous()` for a public route and `@Roles(["admin"])` for an admin route.
- Its automatic CORS allows GET, POST, PUT and DELETE only. A browser cannot call a PATCH route.
- Code: `apps/api/src/modules/auth`. `auth.options.ts` has no database or secrets, so `auth.test.ts` runs without a network. `auth.schema.ts` is generated: after changing a plugin, run in `apps/api` `pnpm dlx auth@<better-auth version> generate --config src/modules/auth/auth.ts --output src/modules/auth/auth.schema.ts`, then `pnpm db:generate`.
- Login with email and password. Roles: `user` (investor) and `admin`. Sign-up always creates a `user`.
- Create an admin with `pnpm --filter api auth:create-admin`. It asks for the email and password, so the user runs it, not the AI.
- Emails go through **Resend (decided)**, in `auth.email.ts`. There is no domain yet, so Resend only writes to the owner of the Resend account. For everyone else, the link is printed in the `api` terminal. With a verified domain, change `EMAIL_FROM` in `.env`: the links are then no longer printed. Never put the user's name in an email.
- New pages in `web` start in French. Arabic comes later with next-intl.
- Every private page calls `requireUser()` (`web`) or `requireAdmin()` (`admin`) from `@/shared/auth/index.server`. A layout check is not enough. These only hide the page: an admin route in `api` also needs `@Roles(["admin"])`.
- Shared login code is in `packages/auth`: `@chorka/auth` for the browser (forms, `authClient`), `@chorka/auth/server` for `getUser()`.
- `web` and `admin` share one login cookie: logging in or out of one does the same in the other. `admin` has no "forgot password" link, use the page in `web`.

`apps/api/.env`, filled in by the user:

```bash
DATABASE_URL="..."          # pooled (has -pooler), used by the app
DATABASE_URL_UNPOOLED="..." # direct, used by migrations
```

It also holds `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `RESEND_API_KEY` and `EMAIL_FROM`. See `apps/api/.env.example`.

**Steps**

1. Done: connect `api` to Neon and add migrations.
2. Done: add Better Auth and its tables. Mark the portfolio route public.
3. Done: `web` sign up, log in, log out, reset password, and a protected dashboard.
4. Done: `admin` login page. The login code moved from `web` to `packages/auth`.
5. Done in `api`: no login gives 401, an investor on an admin route gives 403, an admin gets in.

**Monorepo lessons given:** env variables and the Turborepo cache; database tasks from the root, uncached; why the database code stays in `api` and is not a package; one `packages/ui` for several apps; `better-auth` in the catalog; when to create a package (`packages/auth`) and its `exports`; a package that uses other packages (`shell` → `auth` → `ui`).

**Online:** all apps must share one domain (`app.chorka.online`, `api.chorka.online`), or the login cookie will not work between them.

## 8. Connecting the stores (Proposed)

Use an existing platform, not custom-built stores: **WooCommerce**, because it costs far less for 24 stores than Shopify and has plugins for local delivery (Yalidine). Shopify fits if nobody can maintain a server. If the stores already exist on another platform, keep them there and connect to that.

1. **V1:** admins type each store's monthly totals.
2. **Then:** connect one real store and compare its numbers with the manual ones.
3. **After that:** connect the others, and add delivery company data for returns.

- `api` reads orders once a night with a read-only key for each store. Live data is not needed. Store the keys encrypted.
- Most sales are cash on delivery, so count **only delivered and paid orders**.
- Store result = money received − products − ads − delivery − returns − other costs.
- An admin always checks a month before it is published. Never publish automatically.
- Business advice given: start with 2 or 3 stores, and add more when they make a profit.

## 9. Open questions

1. Is the 20% fee on profit correct?
2. Is monthly profit added to the balance, or paid out? (suggested: added)
3. Does the 3 or 6 month wait start again for each deposit? (suggested: yes)
4. Do the 24 stores already exist, and on which platform? If not, change the "24" on the landing page before launch.
5. Which phone, WhatsApp or email is used to book the consultation?
6. A native speaker still needs to check the Arabic and French texts.
7. Is all the profit for the investors, or does Chorka own a part of the stores? More questions in `docs/backend-plan.md`, section 6.
