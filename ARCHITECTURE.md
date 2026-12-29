# India education architecture

The HTML shell loads external styles and classic scripts in order. This keeps the hosted build compatible with the existing self-only script and style policy. The optional standalone export embeds the same assets for offline review.

| Component | Responsibility |
| --- | --- |
| src/content.js | English articles, Hindi summaries, related questions, supporting references and review status |
| src/core.js | Local multilingual search, help shortcuts, India calendar, expiry and verified storage operations |
| src/app.js | Hash routing, local UI, help and privacy controls, optional Sanity updates |
| scripts/test.mjs | Node assertions and simulated browser interactions without network access |
| scripts/build.mjs | Runs checks, builds dist, supplies public runtime configuration and optionally exports the portable HTML |

## Data boundaries

Topic identifiers can appear in URL fragments and browser history. Search text stays in memory. Bookmarks and optional menstrual records persist only in browser storage. The app verifies saved values after changes and reports deletion failures. The 90-day expiry is measured from saving and checked at app startup, on opening the log or saved space, and on new entries. It cannot remove data while the app is closed.

The host may log requests. External links open independently with referrer suppression. Phone and email actions may leave records. Quick Exit creates a neutral local screen, without clearing unrelated browser storage or contacting another site.

## Delivery

Feature branches go through draft review and CI. Preview hosts should restrict access. The portable export has no CMS request button. The hosted trust page offers a user-initiated, fixed Sanity query for India, published and clinically approved records with current reviewer details and sources. Content from that feed is never interpreted as approval of the local library.

Use the development or staging dataset for review and keep secrets outside browser configuration. Retain deployment protection on main and do not promote an unreviewed preview. See [release decisions](DECISIONS.md).
