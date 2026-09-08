# Confirmed and outstanding decisions

## Confirmed for this prototype

- First release: Phase 1 trustworthy public utility.
- Geography: UK, with content and routes separated by nation.
- Age: adults 18+.
- Product boundary: information and navigation only; no diagnosis, prescribing, test result ingestion, accounts, or live AI.
- Integration mode: Sanity project `98g4lhli` supplies governed content, GitHub repository `app-mitwa/MITWA` owns source, and Vercel team `@appmitwa-7817` owns previews and production deployment.
- GitHub default branch: `main`.
- Sanity production dataset: `production`; development and staging remain the recommended non-production dataset names.
- Named clinical owner: Dr Aman Sharma.
- Legal operator and contact: UK Dreamers Limited, company number 14886706; `app.mitwa@gmail.com`.
- Legacy hosting: redirect the existing Netlify address to the final Vercel production hostname after that hostname is confirmed.

## Required before connecting production services

1. GitHub maintainers, branch protection, required checks, and whether Vercel may post deployment checks.
2. Sanity data residency, Studio hostname, editor/reviewer/publisher roles, and whether the production dataset is public or served through an authenticated proxy.
3. Vercel project name, final production hostname, preview access policy, regions, environment ownership, and promotion/rollback rules.
4. Intended-purpose statement, nation-specific content owners, source hierarchy, urgent-route approval, and publication authority delegated by the clinical owner.
5. Privacy position: controller/processor roles, DPIA, retention, analytics vendor/event allow-list, cookie policy, and incident ownership.
6. Verified-service data owner, verification cadence, stale-data threshold, and correction/escalation process for each UK nation.
7. Brand assets and approved privacy, terms, accessibility, and clinical-disclaimer copy.

## Explicitly deferred

- Under-18 service, accounts, unrestricted chat, personalised recommendations, partner transactions, results, clinician workspace, commissioner analytics, NHS Login, native apps, advertising, and health-data sales.
