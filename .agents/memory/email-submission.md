---
name: Website form submission
description: Website forms send directly through Web3Forms without opening an email app.
---

Website forms should validate locally and submit directly through Web3Forms; do not open a visitor's email app or store submissions in the site's own database.

**Why:** The user changed the form workflow from a manual email-app handoff to direct delivery and asked to avoid real submissions during testing because they can create junk mail and consume quota.

**How to apply:** Keep submissions in the Vite frontend, send each form's customer address under the `email` key for Reply-To, and test only with mocked requests.
