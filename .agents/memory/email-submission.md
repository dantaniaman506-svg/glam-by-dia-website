---
name: Website email submission
description: Form data is saved to Google Sheets before a prefilled email draft opens; email delivery remains manual unless Make is configured.
---

After the visitor consents and submits an active booking, class, or contact form, save the request to its matching Google Sheets tab before opening the prefilled email draft to Dia. The visitor must still tap Send; a saved row does not prove the email was delivered. The user wants automatic email without leaving the site through Make, but no Make webhook is currently configured. Use percent-encoding for the email subject and body rather than URLSearchParams so spaces appear as spaces, not plus signs, in common mobile email apps.

**Why:** The website must retain leads even when visitors do not send the email draft, while avoiding the false claim that the email reached Dia. A prior Android Gmail draft displayed plus signs instead of spaces when the URL was incorrectly encoded.

**How to apply:** Keep the Sheet write before the mailto handoff, require clear consent, and tell visitors they still need to tap Send. Only replace the draft handoff with automatic email after a Make webhook is configured securely.
