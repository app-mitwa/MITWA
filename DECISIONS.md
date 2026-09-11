# Confirmed and outstanding decisions

## Confirmed for this prototype

- First release: Phase 1 trustworthy public utility.
- Geography: UK, with content and routes separated by nation.
- Age: adults 18+.
- Product boundary: information and navigation only; no diagnosis, prescribing, test result ingestion, accounts, or live AI.
- Integration mode: Sanity project `98g4lhli` supplies governed content, GitHub repository `app-mitwa/MITWA` owns source, and Vercel team `mitwa2` owns previews and production deployment.
- GitHub default branch: `main`.
- Sanity production dataset: `production`; development and staging remain the recommended non-production dataset names.
- Named clinical owner: Dr Aman Sharma.
- Sanity Studio: `MITWA Discover` (`mitwa-discover` hostname), using BHIVA and BASHH guidance.
- Initial Sanity author, clinical reviewer, publisher and final publication authority: Dr Aman Sharma.
- Verified-service directory owner: Aman Sharma.
- Legal operator and contact: UK Dreamers Limited, company number 14886706; `app.mitwa@gmail.com`.
- Vercel project and production hostname: `mitwa` at `https://mitwa.vercel.app`.
- Legacy hosting: redirect the existing Netlify address to `https://mitwa.vercel.app`, preserving paths.

## Required before connecting production services

1. GitHub maintainers and the exact required checks; branch protection and Vercel deployment checks are approved.
2. Sanity data residency and whether to add an independent clinical reviewer before public beta; the `production` dataset is public.
3. Vercel preview access policy, environment ownership, and promotion/rollback rules; automatic deployment from protected `main` is approved.
4. Intended-purpose statement, nation-specific content owners and urgent-route approval under the confirmed BHIVA/BASHH source hierarchy.
5. Privacy position: controller/processor roles, DPIA, retention, analytics vendor/event allow-list, cookie policy, and incident ownership.
6. Verified-service data owner, verification cadence, stale-data threshold, and correction/escalation process for each UK nation.
7. Brand assets and approved privacy, terms, accessibility, and clinical-disclaimer copy.

## Explicitly deferred

- Under-18 service, accounts, unrestricted chat, personalised recommendations, partner transactions, results, clinician workspace, commissioner analytics, NHS Login, native apps, advertising, and health-data sales.
