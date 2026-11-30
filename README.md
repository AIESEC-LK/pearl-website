# PEARL 2027 Sri Lanka

Website for **Partnerships for Exchange Acceleration and Regional Leadership**, organised by AIESEC in Sri Lanka.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Editing content

All event text lives in [`lib/content.ts`](lib/content.ts).

| Field | Effect when filled in |
| --- | --- |
| `startDate` | Shows the countdown. Use the Sri Lankan offset, e.g. `2027-03-12T09:00:00+05:30` |
| `dateLabel`, `venue` | Replace "To be announced" on the home page |
| `registrationUrl` | Register buttons open this form and the registration section switches to "open" |
| `contactEmail`, `social` | Appear in the footer |
| `agendaIsDraft` | Set to `false` to remove the draft notices |

The FAQ answers, programme, highlights and delegate guide are in the same file. Update the FAQ when dates, venue and fees are confirmed, as those answers are plain text.

## Where things are

- `app/` pages: home, about, agenda, delegate guide, FAQ
- `components/Landscape.tsx` the animated island scene on the home page
- `components/SceneArt.tsx` illustrations for highlights and places
- `app/globals.css` colour palette and shared styles
- `public/brand/` logo files cut from the original artwork

Before going live, set `metadataBase` in `app/layout.tsx` to the real domain so link previews resolve.
