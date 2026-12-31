# קסם טבעוני ללא גלוטן

Demo remake of the course site (React, Vite, TypeScript, plain CSS).

## Changing text, prices and links

Everything is in [`src/data/content.ts`](src/data/content.ts). It can be edited on GitHub in the
browser (the pencil button). Saving to `main` publishes the site again within a few minutes.

- **Price:** `prices`. This only changes what the site shows. The amount actually charged is set
  in the Meshulam (Grow) account.
- **Countdown:** set `countdownEndsAt` to a future date, or `null` to hide it.
- **Photos:** files in `public/img`.

## Running locally

```
npm install
npm run dev
```
