# MITWA India

> Production uses the newer MyMitwa source snapshot. See [the production patch and release notes](production/README.md) before deploying. The prototype below is separate.
A sexual health education app for adolescents and adults in India. The preview offers 37 articles with English and Hindi titles and summaries, a local answer finder, Body Atlas, Myth Busters, consent scenarios and India support links. Detailed explanations and quizzes are in English.

**Editorial preview only.** The bundled articles, Hindi translations and safeguarding flows await human review. MITWA does not diagnose, prescribe or provide emergency response. See [release decisions](DECISIONS.md).

## Run locally

Use Node.js 22 or later and Python 3. No package installation is needed for the website.

```sh
npm run check
npm run build
npm run dev
```

Open http://localhost:4173. For a portable copy, run `npm run build -- --standalone`. This also writes `MITWA-India.html` in the parent of the project. The portable file includes the same styles, data and local app logic without hosted CMS configuration.

## Data and publishing

- Search and answer matching run in the browser. Searches never go to Sanity. Bookmarks and optional cycle entries use the current browser profile. They are not encrypted.
- Quick Exit replaces the visible screen, title and current fragment. The domain, previous history entries, downloads and saved records may remain.
- The hosted preview can explicitly request approved India summaries from Sanity on the trust page. This is separate from the bundled drafts.
- The Vercel project uses `npm run build` and serves `dist`. The production build is blocked while review is pending. Do not merge to the deployment branch until the release checklist is complete.
- Contact for editorial corrections is app.mitwa@gmail.com. Do not send personal medical information.

Publisher and operator is UK Dreamers Limited (company 14886706). Clinical and editorial lead is Dr Aman Sharma. Ownership does not certify an article.
