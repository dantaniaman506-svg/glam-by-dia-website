---
name: Website form submission
description: Booking, class, and contact forms send directly through Web3Forms.
---

Booking, self-makeup class, and contact forms should validate locally and submit directly through Web3Forms. Leave the unlinked gift-card form unchanged.

**Why:** The user requested direct delivery for the three live forms, explicitly excluded the unlinked gift-card component, and asked to avoid real submissions during testing because they can create junk mail and consume quota.

**How to apply:** Keep the three live forms in the Vite frontend, send each customer's address under the `email` key for Reply-To, preserve the gift-card component, and test only with mocked requests.
