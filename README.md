# MITWA Phase 1 prototype

An accessible, responsive public utility based on the MITWA Enterprise Product Design Specification. It includes task-led navigation, explicit privacy modes, a fixed-answer Ask MITWA demonstration, UK nation-aware care routing, trust gates, and a governed Sanity content query.

This is not a clinical service. It does not diagnose, recommend treatment, collect health information, create accounts, or perform clinical transactions.

## Run and build

Requires Node.js 22+ and no third-party packages.

```bash
npm run check
npm run build
npm run dev
```

## Connect Sanity → GitHub → Vercel

1. In Sanity project `98g4lhli`, create separate `development`, `staging`, and `production` datasets. Install the definitions in `sanity/schemaTypes` into a Studio and configure clinical author, reviewer, and publisher permissions under clinical owner Dr Aman Sharma.
2. Use GitHub repository `app-mitwa/MITWA`, protect `main`, require the included Build workflow, and enable secret scanning.
3. Vercel project `mitwa` in team `mitwa2` deploys at `https://mitwa.vercel.app`. Connect `app-mitwa/MITWA` for automatic deployments from `main`; keep the build command `npm run build` and output directory `dist`.
4. Add `SANITY_PROJECT_ID`, `SANITY_DATASET`, and `SANITY_API_VERSION` to each Vercel environment. These values are public; never add a write token to this frontend.
5. If the Sanity dataset is private, replace the browser query with a server-side API route before connecting it. Do not expose a read token in browser JavaScript.
6. Configure Sanity CORS for the exact Vercel preview and production origins. Add a signed Sanity webhook to Vercel only when content-triggered rebuilds are required.
7. Configure the legacy Netlify site to redirect every path to the matching path on `https://mitwa.vercel.app`.

Operator: UK Dreamers Limited, company number 14886706. Contact: `app.mitwa@gmail.com`.

See `ARCHITECTURE.md` for the application map and `DECISIONS.md` for production decisions still requiring owners.
