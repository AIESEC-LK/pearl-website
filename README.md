# PEARL 2027 Sri Lanka

Website for **Partnerships for Exchange Acceleration and Regional Leadership**, the international AIESEC conference in Sri Lanka, organised by AIESEC in Sri Lanka.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

Needs Node.js 24.

## Editing content

All event text lives in [`lib/content.ts`](lib/content.ts).

| Field | Effect when filled in |
| --- | --- |
| `startDate` | Shows the countdown. Use the Sri Lankan offset, e.g. `2027-03-12T09:00:00+05:30` |
| `dateLabel`, `venue`, `duration`, `fee` | The key details on the home page. The FAQ and delegate guide mention them in plain text, so update those too |
| `contacts`, `social` | The people on the Contact page, and the links in the footer |
| `registerUrl`, `registerEmbedUrl` | The sign-up form: the shared link, and the same Google Form shown on the Register page |
| `agendaIsDraft` | While `true`, the Agenda page only says "coming soon". Set to `false` to show the programme |

The FAQ answers, programme, highlights and delegate guide are in the same file. Update the FAQ when dates, venue and fees are confirmed, as those answers are plain text.

## Where things are

- `app/` pages: home, about, agenda, delegate guide, FAQs, contact and register
- `components/Journey.tsx` the words of the opening 3D scene; `lib/journey3d.ts` the scene itself (three.js). If you change the height of a text block, adjust `STOPS` to match
- `public/3d/` data for that scene: world map points, the coast of Sri Lanka, and the logo cut into 3D pieces. The emblem lines up with the wordmark as in `logo-full.png`
- `public/art/` illustrations: the dancer, drummer, welcome figure, peacock, elephant, train and landscape are AI-generated; the flower and the `moment-*` scenes are 3D renders
- `lib/photos.ts` every photograph, its alt text and its licence credit (shown in the footer). They are licensed stand-ins from Wikimedia Commons: replace them with AIESEC in Sri Lanka's own photographs when available
- `app/globals.css` colour palette, type scale, ornament and motion
- `public/brand/` logo files

Sign-up runs through a Google Form. The built-in registration and payment flow was removed. The earlier test version is in the git history (commit `c16ca99`).

The site is hosted on Vercel at https://pearl.aiesec.lk. Every push to `master` goes live automatically; other branches get a preview link. If the address changes, update `siteUrl` in `lib/content.ts` so link previews resolve.
