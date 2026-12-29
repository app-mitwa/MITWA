# MITWA India release decisions

## Product and audience

The India edition supersedes the previous UK-only product direction for this branch. It provides education for adolescents and adults. Clinical treatment, diagnoses, live chat and account creation are out of scope. Help links direct people to Indian services. International articles provide background and do not define Indian eligibility or care pathways.

## Accountabilities

The existing operator is UK Dreamers Limited, company 14886706. The editorial contact is app.mitwa@gmail.com. The repository identifies Dr Aman Sharma as clinical lead and publication authority and Aman Sharma as service directory owner. Confirm accountability for India and appoint a qualified Hindi reviewer before release.

## Before public launch

- [ ] An appropriately qualified clinician must check every claim, quiz, atlas explanation, urgent care message and source against applicable Indian guidance. Record the reviewer name, credentials, date, next review date and evidence in the review record. No approvals were inferred from authorship.
- [ ] Review Hindi titles, summaries, help and language fallback with a fluent health editor. Test Hindi input on mobile keyboards.
- [ ] Confirm service eligibility, regional availability and escalation paths against the official sources in the help page. Review safeguarding for younger visitors, including coercion, abuse and image threats. Do not make test calls to emergency lines.
- [ ] Verify operator details, contact monitoring, correction handling, hosting logs, retention, privacy and applicable obligations for minors and sensitive local storage in India.
- [ ] Test keyboard and screen reader navigation, desktop and mobile browsers, widths 320, 740, 741, 1024, 1080 and 1081, text zoom, denied storage and a shared browser. Confirm what remains visible after Quick Exit and browser Back.
- [ ] Check staging Sanity roles, allowed origins, review expiry and withdrawal. Keep legacy UK records isolated from the India feed.
- [ ] After recorded approval, update the preview labels, remove the production build guard and noindex directive in a reviewed change and verify rollback before merging.

## Deployment history

GitHub repository `app-mitwa/MITWA` uses main. Vercel project `mitwa2/mitwa` and hostname `mitwa.vercel.app` were previously configured. Sanity project `98g4lhli` hosts MITWA Discover. No production deployment, schema rollout, domain change or Netlify redirect is part of this branch.
