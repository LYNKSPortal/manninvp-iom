# Content Review — Confirm Before Production Launch

This file lists items pulled from conflicting or incomplete historical
source material. None of these have been guessed at silently — placeholder
values are in use across the site (mainly in `src/lib/siteConfig.ts`) and
are clearly marked with `TODO` comments. Please confirm each item with the
business owner (and, where noted, a professional/legal adviser) before
production launch.

1. **Practitioner name** — confirm whether the practitioner should be
   listed as "Gemma Harland" or "Gemma Giles". Currently defaulted to
   **Gemma Harland**.

2. **Practitioner qualifications** — confirm the exact qualification
   string. Source material variously includes:
   - `RVN PgD A.Phys`
   - `RVN Dip A.phys MIAAT IRVAP`
   - `RVN PgD A.Phys MIAAT`
   Currently defaulted to **RVN PgD A.Phys MIAAT**.

3. **Professional memberships / registrations** — confirm current RCVS
   registration status and professional body memberships (e.g. MIAAT,
   IRVAP) to display accurately.

4. **Canine cancellation policy** — confirm whether the correct policy is
   a fixed £30 fee, or 50% of the appointment fee, for cancellations with
   less than 48 hours' notice.

5. **Equine cancellation policy** — confirm whether the correct policy is
   a fixed £40 fee, or 50% of the appointment fee, for cancellations with
   less than 48 hours' notice.

6. **Illness / infection notice period** — confirm whether references to a
   24-hour notice period for illness/infection situations should remain in
   the published terms.

7. **All pricing** — confirm current canine and equine pricing (initial
   consultation, follow-up, cancellation, no-show, and any multi-horse
   discount) before launch.

8. **Legal wording** — confirm current terms & conditions wording
   (confidentiality, liability, veterinary consent, Manx law, insurance,
   health, fees, payments, cancellation, treatment safety) with the
   business owner and an appropriate professional/legal adviser. Content
   has only been lightly copy-edited for grammar and readability; meaning
   has not been altered.

## Other implementation notes

- Photography is currently referenced from the previous staging WordPress
  site (`manninvp-com.lhr.stackstaging.com`) for development purposes only.
  Migrate to locally hosted / production-owned image assets before launch
  (see `next.config.ts` `images.remotePatterns`).
- Form submission endpoints (`/api/forms/*`) currently validate and log
  submissions server-side only; connect a production email/CRM provider
  (e.g. via `RESEND_API_KEY` or similar environment variable) before
  launch, and confirm data retention / GDPR handling for the Isle of Man.
