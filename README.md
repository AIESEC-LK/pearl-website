# PEARL 2027 Sri Lanka

Website for **Partnerships for Exchange Acceleration and Regional Leadership**, organised by AIESEC in Sri Lanka.

```bash
npm install
npm run dev      # http://localhost:3000, with test registration switched on
npm run build    # production build
```

Needs Node.js 24.

## Registration and payment

> **Test version.** The payment page is a dummy: no money moves, and anyone can mark a payment as successful. Do not collect real sign-ups with it.

1. A delegate fills in `/register`. The details are saved as `pending_payment`.
2. Their private page, `/register/<token>`, offers payment.
3. The dummy gateway at `/pay/sandbox/<id>` simulates success, decline or cancel.
4. The result arrives as a signed webhook. A success marks the registration `confirmed`.

`npm run dev` is always in test mode. A production build keeps registration closed unless `REGISTRATION_DEMO=true` is set **both when building and when running** (see [`.env.example`](.env.example)).

The delegate fee is `event.fee` in `lib/content.ts`. The current figure is a sample.

### Database

SQLite, built into Node.js. The tables are in [`db/schema.sql`](db/schema.sql) and are created on first use in `data/pearl.db`, which is ignored by git because it holds personal details. To list sign-ups:

```bash
node -e "const {DatabaseSync}=require('node:sqlite');console.table(new DatabaseSync('data/pearl.db').prepare('SELECT reference, full_name, email, entity, status, created_at FROM registrations').all())"
```

Changing the tables later needs a migration: the schema file only creates what is missing.

**Vercel cannot keep a SQLite file.** In demo mode there it writes to `/tmp`, so sign-ups disappear and a delegate's page may stop being found.

### Before taking real sign-ups

- [ ] Move to a hosted SQL database (for example Postgres or MySQL). Update `lib/server/db.ts`, the queries in `lib/server/registrations.ts` (these become asynchronous) and the schema syntax.
- [ ] Add the real gateway as a new `PaymentProvider` in `lib/server/payments/`, and select it in `index.ts`.
- [ ] Point the gateway's webhook at `/api/payments/webhook` and match its signature header and event format.
- [ ] Send full `https://` return addresses to the gateway (see `startPayment` in `app/register/actions.ts`).
- [ ] Change the rule in `lib/server/config.ts` so registration opens only with the real gateway.
- [ ] Email delegates their reference and private link.
- [ ] Give organisers a protected way to view and export registrations.
- [ ] Publish a privacy notice and decide how long personal data is kept.
- [ ] Replace the in-memory rate limit with a shared one.

## Editing content

All event text lives in [`lib/content.ts`](lib/content.ts).

| Field | Effect when filled in |
| --- | --- |
| `startDate` | Shows the countdown. Use the Sri Lankan offset, e.g. `2027-03-12T09:00:00+05:30` |
| `dateLabel`, `venue` | Replace "To be announced" on the home page |
| `fee` | Delegate fee, in cents |
| `contactEmail`, `social` | Appear in the footer |
| `agendaIsDraft` | Set to `false` to remove the draft notices |

The FAQ answers, programme, highlights and delegate guide are in the same file. Update the FAQ when dates, venue and fees are confirmed, as those answers are plain text.

## Where things are

- `app/` pages: home, about, agenda, delegate guide, FAQ, registration and test payment
- `lib/server/` database queries and payment provider
- `lib/photos.ts` every photograph, its alt text and its licence credit (shown in the footer)
- `public/photos/` the photographs. They are licensed stand-ins from Wikimedia Commons: replace them with AIESEC in Sri Lanka's own photographs when available
- `components/WordHighlight.tsx`, `components/PhotoChapters.tsx` the two scroll moments on the home page
- `app/globals.css` colour palette, type scale, buttons, links and motion
- `public/brand/` logo files cut from the original artwork

Before going live, set `metadataBase` in `app/layout.tsx` to the real domain so link previews resolve.
