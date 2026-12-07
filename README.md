# High-Risk Processing Guide

Sourced notes on card processing for lawful businesses that Stripe, Square, or PayPal restrict: what those companies publish, by industry.

Live site (GitHub Pages): <https://bananamanrandy.github.io/high-risk-processing-guide/>

## Develop

```bash
npm install
npm run dev
```

`npm run check` builds the production site and checks links.

Node 20 or newer. Pages are markdown files in `src/content/guides/`. How to add one is in [AGENTS.md](AGENTS.md).

## Deploy

Pushes to `main` run `.github/workflows/pages.yml`, which publishes the `dist/` folder with GitHub Pages Actions. The Pages source in the repo settings has to be **GitHub Actions**.

The site URL and the `/high-risk-processing-guide` base path live in `site.config.mjs`. To move to a custom domain later, set `customDomain` there, add `public/CNAME`, and save the domain in Pages settings. Do not add the CNAME file before the domain is real.

## Placeholders

- Affiliate URLs in `src/data/affiliates.json` are official company pages. `affiliate` is `false` until a real program exists. Paid links then get `rel="sponsored nofollow"`.
- Analytics is off (`analytics.enabled` in `site.config.mjs`). Ad slots are empty.
- The contact address is `prop.dees@gmail.com`, linked as mailto. No form host is connected.
