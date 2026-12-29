# MyMitwa production release • 29 December 2026

The public site at https://www.mymitwa.app uses a newer Vercel source tree than the standalone 37-topic prototype in this pull request. Do not deploy the prototype over the live site. The production changes here extend the December site and keep the 153-entry catalogue, existing clinical material, Hindi articles, account, community, installation, trust and search features.

## Recover or reproduce the release

Use the Vercel project mitwa in team mitwa2. The unmodified source snapshot is deployment dpl_BqN3yiGae28jUxGxDLxUuznBTCqS. The tested preview is dpl_2ogzPPT7KxTuFsWJzoHS5H1P9G8t. The production build is dpl_H7qC5Sx1vHnRj5NUFSz2ojEwgQvR.

This directory contains only the changes and a validation script. It requires the existing production sources and settings. Keep the production source tree intact. Add india-release.mjs at its root and use the adjacent vercel.json, which appends the patch to the previous build command. Run test.mjs from that root after generating dist. Reapply only to a fresh build. When starting from the new production snapshot the patch is already present.

The patch copies the 16 missing Hindi summaries from the corresponding published Hindi answer descriptions and uses the catalogue for titles. It does not confer clinical approval on new material. Refresh the summaries if source descriptions change. Test emergency links without making test calls. Check storage errors with a disposable browser profile. Use a preview to verify account and service availability before promoting further builds.
