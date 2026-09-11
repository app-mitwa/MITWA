# Sanity content layer

These schema definitions model the governed content needed by the prototype. Add them to a Sanity Studio, configure its project and dataset, and use a public dataset or a server-side read proxy. The website query returns only `clinicalContent` documents where both publication and clinical approval states are present.

The production Studio is named **MITWA Discover**. Dr Aman Sharma is the initial content owner, clinical reviewer, publisher and final publication authority. Clinical content must cite the specific BHIVA/BASHH source used; naming a guideline body alone is not sufficient evidence.

Before production, add authenticated roles, custom workflow actions, immutable publication history, scheduled review/expiry checks, emergency withdrawal, webhook-driven deployment, and clinical sign-off outside the CMS.
