# KlinicMax website

Static site for **klinicmax.com**, served by the Cloudflare Worker named `klinicmax`.

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole site — hero, 5 services (bento grid), scoreboard, why us, 4-step process, about, FAQ accordion, contact form |
| `styles.css` | All styling — brand teal `#0E6F66`, Fraunces + Inter, responsive down to mobile |
| `script.js` | Sticky header, mobile nav, scroll reveal, FAQ accordion, and the contact form (opens the visitor's email app addressed to hello@klinicmax.com) |
| `logo.svg` | Logo mark — an arrow-K in a rounded teal tile |
| `wrangler.jsonc` | Deploy config |

## Deploy

You need [Node.js](https://nodejs.org) installed first. Then, in a terminal:

```bash
cd klinicmax
npx wrangler login
npx wrangler deploy
```

`npx` downloads Wrangler on first run — no separate install step needed.

This replaces the assets on the existing `klinicmax` Worker. The custom domains
(`klinicmax.com`, `www.klinicmax.com`) stay attached — nothing to re-point.

## Before you go live — placeholders to fill in

1. **Contact email** — currently `hello@klinicmax.com` in `index.html` (contact section + footer) and in `script.js` (the form's `mailto:` target). Change all three if you use a different address.
2. **Instagram** — currently `https://www.instagram.com/klinicmax/`. Update if different.
3. **LinkedIn** — company page is `https://www.linkedin.com/company/145594487/`, linked from the bar at the bottom of the footer. Update if different.
4. **Minimum ad budget** — the FAQ deliberately omits a number. Add your real minimum if you want to publish one.
5. **Proof / case studies** — the Results section describes *what* you measure but quotes no numbers. Add real client results when you have them; do not invent figures.

## Rolling back

Every deploy creates a new Worker version. In the dashboard:
Workers & Pages → `klinicmax` → Deployments → pick a previous version → Rollback.
