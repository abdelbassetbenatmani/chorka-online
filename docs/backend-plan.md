# Backend plan

Status: **proposed**. Tables and endpoints for all of V1. Nothing here is built yet, except the two parts marked "exists".

Each feature is built alone, from its rules to its pages. This page is the full picture, so the parts fit together.

## 1. Tables

![Tables](./backend-tables.svg)

| Table             | One row is                        | Good to know                                                   |
| ----------------- | --------------------------------- | -------------------------------------------------------------- |
| `store`           | A store                           | Never deleted. `closed_at` empty = open                        |
| `month`           | A month of the portfolio          | `published_at` empty = draft                                   |
| `store_result`    | One store in one month            | Result = revenue − products − ads − delivery − returns − other |
| `deposit`         | Money sent by an investor         | `pending`, then `accepted` or `refused`                        |
| `receipt`         | The file of a deposit             | Private. Separate table, so lists do not load files            |
| `investor_result` | One investor's share of one month | Written once, when the month is published                      |
| `withdrawal`      | Money an investor asks back       | `pending`, then `approved` and `paid`, or `refused`            |
| `consultation`    | A 30-minute time slot             | `user_id` empty = free. One per investor                       |
| `audit_log`       | One action by an admin            | Saved in the same transaction as the action                    |

Rules for all of them:

- Money is a `bigint` in centimes.
- **The balance is never stored.** It is calculated, so it cannot be wrong.
- A user who has deposits cannot be deleted, only blocked.
- "The 1st of the month" uses the time in Algiers.

## 2. How money moves

![From a deposit to a monthly share](./money-flow.svg)

### Calculations (in `packages/core`, with tests)

| Value            | How                                                                                                         |
| ---------------- | ----------------------------------------------------------------------------------------------------------- |
| Balance          | accepted deposits + published results after the fee − withdrawals approved or paid                          |
| Capital of month | the balance that worked that month: deposits already started, minus money asked back before the month ended |
| Monthly share    | portfolio result × capital ÷ `portfolio_value`                                                              |
| Fee              | 20% of a profit, 0 for a loss. The percent is saved with the month                                          |
| Can withdraw     | balance − deposits still waiting (6, 3 or 0 months) − pending requests, never below 0                       |

Example: the stores make 300,000 DZD and the portfolio is worth 10,000,000 DZD. An investor with 100,000 DZD gets 3,000 − 600 fee = **+2,400 DZD**. If the stores lose 300,000 DZD, the investor gets **−3,000 DZD**.

`portfolio_value` is all the money working in the stores, with Chorka's own part. An admin types it each month. It cannot be lower than the investors' capital, and a loss cannot be bigger than it, so nobody loses more than they have.

The multiplication can be too big for a normal JavaScript number, so `core` must use `BigInt` there.

### What the API must refuse

- Accepting, refusing or paying the same request twice, even with two admins at the same second.
- Publishing a month twice, before the month before it, or while an open store has no result.
- Changing a published month. A mistake is corrected in the next month.
- A withdrawal bigger than "can withdraw". It is checked at the request and again at the approval.
- Approving a withdrawal before last month is published: a loss may still arrive.

## 3. Endpoints

Every route needs a login, except "Public". Every `/admin` route needs `@Roles(["admin"])`, set once on the controller. An investor only gets their own rows: the user comes from the session, never from the URL. There is no `PATCH`, because the browser setup of our auth library does not allow it.

### Public

| Route            | What it does                                               |
| ---------------- | ---------------------------------------------------------- |
| `GET /portfolio` | Number of stores, minimum investment (exists, demo number) |
| `/api/auth/*`    | Sign up, log in, edit profile, reset password (exists)     |

### Investors

| Route                            | What it does                                         |
| -------------------------------- | ---------------------------------------------------- |
| `GET /stores`                    | Open stores, with their last published result        |
| `GET /me/summary`                | Invested, balance, month result, level, can withdraw |
| `GET /me/results`                | Their share and fee, month by month                  |
| `GET /me/history`                | Deposits, results and withdrawals, newest first      |
| `POST /deposits`                 | Send an amount and a receipt                         |
| `GET /deposits`                  | Follow the status, see the reason of a refusal       |
| `GET /deposits/:id/receipt`      | The file, for its owner or an admin only             |
| `POST /withdrawals`              | Ask for money back                                   |
| `GET /withdrawals`               | Follow the status                                    |
| `GET /consultations`             | Free time slots, and their own booking               |
| `POST /consultations/:id/book`   | Book a slot and leave a phone number                 |
| `DELETE /consultations/:id/book` | Cancel the booking                                   |

### Admins

| Route                                   | What it does                                |
| --------------------------------------- | ------------------------------------------- |
| `GET /admin/stores`                     | All stores, with the closed ones            |
| `POST /admin/stores`                    | Add a store                                 |
| `PUT /admin/stores/:id`                 | Edit a store                                |
| `POST /admin/stores/:id/close`          | Close a store                               |
| `GET /admin/deposits`                   | List, filter by status                      |
| `POST /admin/deposits/:id/accept`       | Accept, and set the start date              |
| `POST /admin/deposits/:id/refuse`       | Refuse, with a reason                       |
| `GET /admin/months`                     | All months                                  |
| `POST /admin/months`                    | Open the next month                         |
| `GET /admin/months/:id`                 | Store results and preview of the shares     |
| `PUT /admin/months/:id`                 | Set the portfolio value                     |
| `PUT /admin/months/:id/stores/:storeId` | Enter one store's numbers                   |
| `POST /admin/months/:id/publish`        | Save every share. Cannot be undone          |
| `GET /admin/withdrawals`                | List, filter by status                      |
| `POST /admin/withdrawals/:id/approve`   | Approve                                     |
| `POST /admin/withdrawals/:id/refuse`    | Refuse, with a reason                       |
| `POST /admin/withdrawals/:id/pay`       | Mark as paid                                |
| `GET /admin/consultations`              | All slots and bookings                      |
| `POST /admin/consultations`             | Add a free slot                             |
| `DELETE /admin/consultations/:id`       | Remove a free slot                          |
| `POST /admin/consultations/:id/done`    | Mark as done                                |
| `GET /admin/overview`                   | Total invested, investors, waiting requests |
| `GET /admin/investors`                  | Search investors                            |
| `GET /admin/investors/:id`              | One investor and their history              |
| `POST /admin/investors/:id/block`       | Block and log out                           |
| `POST /admin/investors/:id/unblock`     | Unblock                                     |
| `GET /admin/activity`                   | Who did what, and when                      |

Lists return 50 rows at a time. Errors: `400` wrong data, `401` no login, `403` not allowed, `404` not found, `409` already done.

## 4. Tests and docs

- **Rules:** unit tests in `core`, as today.
- **Endpoints:** tests in `api` on a Postgres in memory (PGlite) with our real migrations. No network, and Neon is not touched. It has one connection only, so "two admins at the same second" needs one test on Neon `dev`.
- **For each endpoint, at least:** it works, no login, wrong role, someone else's data, wrong data.
- **Docs:** `@nestjs/swagger` on `http://localhost:4000/docs`, off online. NestJS 12 reads our Zod schemas from `contracts` itself: the same schema checks the request, writes the docs and gives the types to `web` and `admin`.

## 5. Build order

| Step | Feature         | New tables                                 | Blocked by a question |
| ---- | --------------- | ------------------------------------------ | --------------------- |
| 1    | Stores          | `store`, `audit_log`                       | No                    |
| 2    | Deposits        | `deposit`, `receipt`                       | Q4                    |
| 3    | Monthly results | `month`, `store_result`, `investor_result` | Q1, Q2                |
| 4    | Withdrawals     | `withdrawal`                               | Q3                    |
| 5    | Consultations   | `consultation`                             | No                    |

Step 1 also adds the base that the others reuse: Swagger, the test database, and the activity log. Investors and overview pages grow with each step.

## 6. Questions

| #   | Question                                                                      | Used in this plan                                                    |
| --- | ----------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Q1  | Is all the profit for the investors, or does Chorka own a part of the stores? | Shared by `portfolio_value`, so both work                            |
| Q2  | Is the fee 20%, and is the profit added to the balance?                       | Yes to both                                                          |
| Q3  | Does the wait start again for each deposit?                                   | Yes. Profit has no wait                                              |
| Q4  | Where do we keep the receipts?                                                | In the database, 5 MB each, JPG, PNG or PDF. Simple, good for a demo |
| Q5  | Does the level go down after a withdrawal?                                    | Yes, but profit is taken out first and does not lower it             |
| Q6  | Who calls for the consultation?                                               | Chorka calls the investor, so no public phone number is needed       |

## 7. Not in V1

Automatic store orders, notifications, weekly reports, team roles, cancelling a withdrawal, editing a published month.
