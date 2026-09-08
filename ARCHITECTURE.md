# Application and service linkage

## Responsibilities

| Application | Owns | Connects to |
|---|---|---|
| Public/guest web app | Accessible user experience, privacy choices, task routes, approved-content display | Sanity Content API; national service links |
| Sanity Studio (`98g4lhli`) | Drafting, evidence, jurisdiction, review status, reviewer metadata | Sanity datasets; publish webhook to Vercel |
| GitHub (`app-mitwa/MITWA`) | Source code, schema definitions, change history, pull requests, CI build | Vercel Git integration; optional Sanity schema deployment workflow |
| Vercel (`@appmitwa-7817`) | Preview/production builds, environment values, headers, rollback and domains | Pulls GitHub `main`; exposes Sanity public config to the build |

## Delivery flow

1. Product code or schemas change through a GitHub pull request.
2. GitHub Actions runs syntax checks and the production build.
3. Vercel creates a preview for the commit; approved merges to `main` create production candidates.
4. Clinical content is authored and reviewed in Sanity.
5. Sanity publishes only approved records; a webhook can request a Vercel rebuild when static regeneration is introduced. This prototype reads approved records at runtime and falls back to bundled, clearly labelled prototype content.
6. Once the production hostname is final, the legacy Netlify site redirects all paths to that Vercel hostname.

## Environment map

| Environment | Git branch | Sanity dataset | Vercel target |
|---|---|---|---|
| Development | feature branches | `development` | Local / preview |
| Preview | pull requests | `staging` | Vercel preview, access-restricted |
| Production | protected `main` | `production` | Production domain |

Never put Sanity write tokens, health data, conversation text, or user identity in browser code, GitHub variables exposed to builds, URLs, analytics, or Vercel logs.
